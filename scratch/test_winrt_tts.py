import subprocess
import os

ps_script = """
Add-Type -AssemblyName System.IO
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer

# Select Microsoft Mark
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Mark*" } | Select-Object -First 1
if (-not $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*David*" } | Select-Object -First 1
}
$synth.Voice = $voice
Write-Host "Selected Voice: $($synth.Voice.DisplayName)"

$text = "When coronary arteries narrow, blood flow to the heart becomes restricted."
$op = $synth.SynthesizeTextToStreamAsync($text)
$stream = $op.AsTask().GetAwaiter().GetResult()

$reader = New-Object Windows.Storage.Streams.DataReader($stream)
$reader.LoadAsync($stream.Size).AsTask().GetAwaiter().GetResult() | Out-Null
$bytes = New-Object byte[] $stream.Size
$reader.ReadBytes($bytes)

[System.IO.File]::WriteAllBytes("scratch/test_scene1_winrt.wav", $bytes)
Write-Host "Wrote scratch/test_scene1_winrt.wav, size: $($bytes.Length)"
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("Output:\n", res.stdout)
if res.stderr:
    print("Error:\n", res.stderr)
