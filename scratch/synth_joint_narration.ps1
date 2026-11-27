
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

# Scene 1: Healthy joint vs arthritis
$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.86">Healthy joints are covered with smooth cartilage. <break time="180ms"/> In arthritis, <break time="150ms"/> this cartilage wears away and bone rubs on bone, <break time="150ms"/> causing pain and stiffness.</prosody></speak>'

# Scene 2: Knee replacement surgery
$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.86">In a knee replacement, <break time="160ms"/> the surgeon removes the damaged surfaces of the thigh and shin bones, <break time="180ms"/> and fits smooth metal parts with a plastic spacer in between.</prosody></speak>'

# Scene 3: Hip replacement surgery
$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.86">In a hip replacement, <break time="160ms"/> the worn ball and socket are replaced with a new socket in the pelvis, <break time="180ms"/> and a ball on a stem fitted into the thigh bone.</prosody></speak>'

Synth-SSML $s1 "scratch/joint_audio/s1_raw.wav"
Synth-SSML $s2 "scratch/joint_audio/s2_raw.wav"
Synth-SSML $s3 "scratch/joint_audio/s3_raw.wav"
Write-Host "Joint narration synthesized successfully."
