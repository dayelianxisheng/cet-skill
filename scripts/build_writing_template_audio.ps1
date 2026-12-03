param(
    [string]$Ffmpeg = 'ffmpeg'
)

$ErrorActionPreference = 'Stop'
$trainer = Join-Path (Split-Path -Parent $PSScriptRoot) 'web/writing-template-trainer'
$audioDir = Join-Path $trainer 'audio'
$encoder = (Get-Command $Ffmpeg -CommandType Application).Source
$clips = @'
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(process.argv[2], "utf8");
const templateData = source.slice(0, source.indexOf("const phraseSlots ="));
const templates = vm.runInNewContext(templateData + "\ntemplates;");
const sentences = templates.flatMap(template => template.paragraphs.flatMap(paragraph =>
  paragraph.sentences.map(sentence => sentence.text)));
const unique = [...new Set(sentences.flatMap(text => [
  text.replace(/\[([^\]]+)\]/g, "$1"),
  text.replace(/\[[^\]]+\]/g, "xx"),
]).map(text => text.replace(/\s+/g, " ").trim()))];
console.log(JSON.stringify(unique));
'@ | node - (Join-Path $trainer 'writing-data.js') | ConvertFrom-Json
if ($LASTEXITCODE -ne 0 -or -not $clips) { throw 'Could not read template sentences.' }

$voice = New-Object -ComObject SAPI.SpVoice
$englishVoice = $voice.GetVoices('Language=409') | Select-Object -First 1
if ($null -eq $englishVoice) { throw 'Install an English (United States) Windows speech voice.' }
$voice.Voice = $englishVoice
New-Item -ItemType Directory -Path $audioDir -Force | Out-Null
$manifest = [ordered]@{}
$clipIndex = 0
$waveFile = New-TemporaryFile
try {
    foreach ($clip in $clips) {
        $clipIndex++
        $fileName = '{0:D3}.m4a' -f $clipIndex
        $stream = New-Object -ComObject SAPI.SpFileStream
        $stream.Open($waveFile.FullName, 3, $false)
        try {
            $voice.AudioOutputStream = $stream
            $null = $voice.Speak($clip, 16) # SVSFIsNotXML
        } finally {
            $stream.Close()
        }
        & $encoder -y -hide_banner -loglevel error -i $waveFile.FullName -ac 1 -ar 24000 -codec:a aac -b:a 40k -movflags +faststart (Join-Path $audioDir $fileName)
        if ($LASTEXITCODE -ne 0) { throw "Audio encoding failed for $fileName." }
        $manifest[$clip] = $fileName
    }
} finally {
    Remove-Item -LiteralPath $waveFile.FullName
}
$entries = $manifest.GetEnumerator() | ForEach-Object {
    ConvertTo-Json -InputObject @($_.Key, $_.Value) -Compress
}
Set-Content -LiteralPath (Join-Path $audioDir 'template-audio.js') -Encoding utf8NoBOM -Value ("const templateAudio = new Map([`n  " + ($entries -join ",`n  ") + "`n]);")
Write-Output "Built $clipIndex template clips."
