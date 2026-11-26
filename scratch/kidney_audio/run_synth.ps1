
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

[System.IO.Directory]::CreateDirectory("scratch/kidney_audio") | Out-Null

$s1 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your kidneys filter waste and extra water from your blood. <break time="220ms"/> When they fail, <break time="160ms"/> dialysis or a kidney transplant is needed.</prosody></speak>
"@

$s2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A new kidney can come from a living donor, <break time="180ms"/> usually a close family member, <break time="180ms"/> or from a deceased donor.</prosody></speak>
"@

$s3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">For a living donation, <break time="160ms"/> the donor's kidney is usually removed by keyhole surgery. <break time="220ms"/> The donor lives normally with one kidney.</prosody></speak>
"@

$s4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The new kidney is placed in the lower abdomen, <break time="180ms"/> not where the old kidneys are. <break time="220ms"/> It is connected to an artery, <break time="140ms"/> a vein, <break time="140ms"/> and the bladder. <break time="220ms"/> The old kidneys usually stay in place.</prosody></speak>
"@

Synth-SSML $s1 "scratch/kidney_audio/s1_raw.wav"
Synth-SSML $s2 "scratch/kidney_audio/s2_raw.wav"
Synth-SSML $s3 "scratch/kidney_audio/s3_raw.wav"
Synth-SSML $s4 "scratch/kidney_audio/s4_raw.wav"

Write-Host "Audio synthesis successful."
