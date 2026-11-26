import os
import subprocess

os.makedirs("scratch/angio40_audio", exist_ok=True)

scenes = [
    {
        "id": 1,
        "text": "When coronary arteries narrow, blood flow to the heart becomes restricted.",
        "start": 0.0,
        "duration": 6.0,
        "rate": 1.10
    },
    {
        "id": 2,
        "text": "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
        "start": 6.0,
        "duration": 7.0,
        "rate": 1.10
    },
    {
        "id": 3,
        "text": "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
        "start": 13.0,
        "duration": 9.0,
        "rate": 1.08
    },
    {
        "id": 4,
        "text": "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
        "start": 22.0,
        "duration": 10.0,
        "rate": 1.08
    },
    {
        "id": 5,
        "text": "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
        "start": 32.0,
        "duration": 8.0,
        "rate": 1.08
    }
]

ps_script_template = """
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"

[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Mark*" } | Select-Object -First 1
if (-not $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*David*" } | Select-Object -First 1
}
$synth.Voice = $voice
Write-Host "Voice: $($synth.Voice.DisplayName)"

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

$items = @(
REPLACE_ITEMS
)

foreach ($item in $items) {
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="$($item.rate)">$($item.text)</prosody>
</speak>
"@
    $op = $synth.SynthesizeSsmlToStreamAsync($ssml)
    $task = $closedMethod.Invoke($null, @($op))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fs = [System.IO.File]::Create($item.path)
    $netStream.CopyTo($fs)
    $fs.Close()
    $netStream.Close()
    Write-Host "Generated $($item.path) (size: $($stream.Size))"
}
"""

items_str = []
for sc in scenes:
    out_path = f"scratch/angio40_audio/scene{sc['id']}.wav".replace("/", "\\")
    items_str.append(f'    [PSCustomObject]@{{ id = {sc["id"]}; text = "{sc["text"]}"; rate = "{sc["rate"]}"; path = "{out_path}" }}')

ps_script = ps_script_template.replace("REPLACE_ITEMS", "\n".join(items_str))

with open("scratch/synth_40s.ps1", "w", encoding="utf-8") as f:
    f.write(ps_script)

res = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "scratch/synth_40s.ps1"], capture_output=True, text=True)
print("Synthesis Output:\n", res.stdout)
if res.stderr:
    print("Synthesis Error:\n", res.stderr)
