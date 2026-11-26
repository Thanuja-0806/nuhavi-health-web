import subprocess, os

ps_content = r'''
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
$synth.Voice = $voice

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

function Synth-SSML($ssml, $outPath) {
    $asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssml)
    $task = $closedMethod.Invoke($null, @($asyncOp))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fileStream = [System.IO.File]::Create($outPath)
    $netStream.CopyTo($fileStream)
    $fileStream.Flush()
    $fileStream.Close()
    $netStream.Close()
}

[System.IO.Directory]::CreateDirectory("scratch/bmt_audio") | Out-Null

$s1 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Inside your bones is bone marrow, <break time="200ms"/> a soft tissue that makes all your blood cells.</prosody></speak>
"@

$s2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In some blood cancers and blood disorders, <break time="180ms"/> the bone marrow becomes diseased or stops working properly.</prosody></speak>
"@

$s3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A bone marrow transplant replaces it with healthy stem cells, <break time="180ms"/> either the patient's own, collected earlier, <break time="180ms"/> or cells from a matched donor.</prosody></speak>
"@

$s4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">First, <break time="150ms"/> high-dose chemotherapy clears the diseased marrow <break time="180ms"/> and makes space for the new cells.</prosody></speak>
"@

$s5 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The healthy stem cells are then given through a drip, <break time="180ms"/> like a blood transfusion. <break time="220ms"/> They travel to the bones on their own.</prosody></speak>
"@

$s6 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Over two to four weeks, <break time="180ms"/> the new cells settle in and start making blood again. <break time="220ms"/> During this time, <break time="150ms"/> patients stay in a protective room to avoid infection.</prosody></speak>
"@

$s7 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Recovery continues for months, <break time="180ms"/> with close follow-up. <break time="220ms"/> Your transplant team will guide you at every step.</prosody></speak>
"@

Synth-SSML $s1 "scratch/bmt_audio/s1.wav"
Synth-SSML $s2 "scratch/bmt_audio/s2.wav"
Synth-SSML $s3 "scratch/bmt_audio/s3.wav"
Synth-SSML $s4 "scratch/bmt_audio/s4.wav"
Synth-SSML $s5 "scratch/bmt_audio/s5.wav"
Synth-SSML $s6 "scratch/bmt_audio/s6.wav"
Synth-SSML $s7 "scratch/bmt_audio/s7.wav"

Write-Host "BMT narration synthesized successfully."
'''

with open("scratch/synth_bmt_audio.ps1", "w", encoding="utf-8") as f:
    f.write(ps_content)

print("Running PowerShell synthesis...")
res = subprocess.run(["powershell", "-File", "scratch/synth_bmt_audio.ps1"], capture_output=True, text=True)
print("Returncode:", res.returncode)
print("Output:", res.stdout)
if res.stderr:
    print("Stderr:", res.stderr)
