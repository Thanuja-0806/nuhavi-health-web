import subprocess

ps_script = """
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"

[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Mark*" } | Select-Object -First 1
$synth.Voice = $voice
Write-Host "Voice: $($synth.Voice.DisplayName)"

# In WinRT, we can also use SSML with <prosody rate="1.1"> or pitch!
$ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="1.08">When coronary arteries narrow, blood flow to the heart becomes restricted.</prosody>
</speak>
"@

$op = $synth.SynthesizeSsmlToStreamAsync($ssml)
$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$task = $closedMethod.Invoke($null, @($op))
$task.Wait()
$stream = $task.Result

$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
$netStream = $asStreamMethod.Invoke($null, @($stream))
$fs = [System.IO.File]::Create("scratch/mark_onecore_scene1.wav")
$netStream.CopyTo($fs)
$fs.Close()
$netStream.Close()
Write-Host "SUCCESS! Created scratch/mark_onecore_scene1.wav with Mark!"
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("Output:\n", res.stdout)
if res.stderr:
    print("Error:\n", res.stderr)
