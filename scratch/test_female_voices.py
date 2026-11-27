import subprocess
import os

ps_script = """
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null

$allVoices = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices
Write-Host "All WinRT voices count: $($allVoices.Count)"
foreach ($v in $allVoices) {
    Write-Host "Voice: $($v.DisplayName) | $($v.Language) | $($v.Gender) | $($v.Description)"
}

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

$testText = "When coronary arteries narrow, blood flow to the heart becomes restricted."

# Test Zira
$synthZira = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voiceZira = $allVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
if ($voiceZira) {
    $synthZira.Voice = $voiceZira
    $ssmlZira = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="1.12">$testText</prosody>
</speak>
"@
    $op = $synthZira.SynthesizeSsmlToStreamAsync($ssmlZira)
    $task = $closedMethod.Invoke($null, @($op))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fs = [System.IO.File]::Create("scratch/test_female_zira.wav")
    $netStream.CopyTo($fs)
    $fs.Close()
    $netStream.Close()
    Write-Host "Synthesized Zira to scratch/test_female_zira.wav (size: $($stream.Size))"
}

# Test Heera
$synthHeera = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voiceHeera = $allVoices | Where-Object { $_.DisplayName -like "*Heera*" } | Select-Object -First 1
if ($voiceHeera) {
    $synthHeera.Voice = $voiceHeera
    $ssmlHeera = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-IN">
  <prosody rate="1.10">$testText</prosody>
</speak>
"@
    $op = $synthHeera.SynthesizeSsmlToStreamAsync($ssmlHeera)
    $task = $closedMethod.Invoke($null, @($op))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fs = [System.IO.File]::Create("scratch/test_female_heera.wav")
    $netStream.CopyTo($fs)
    $fs.Close()
    $netStream.Close()
    Write-Host "Synthesized Heera to scratch/test_female_heera.wav (size: $($stream.Size))"
}
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("Output:\n", res.stdout)
if res.stderr:
    print("Error:\n", res.stderr)
