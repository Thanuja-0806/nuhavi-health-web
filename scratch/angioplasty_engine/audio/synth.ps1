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
$s_1 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When coronary arteries narrow, <break time="180ms"/> blood flow to the heart becomes restricted.</prosody></speak>
"@
Synth-SSML $s_1 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/angioplasty_engine/audio/shot_1.wav"
$s_2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Doctors guide a thin catheter to the heart <break time="180ms"/> and use contrast dye to locate the blockage.</prosody></speak>
"@
Synth-SSML $s_2 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/angioplasty_engine/audio/shot_2.wav"
$s_3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A tiny balloon inflates, <break time="180ms"/> widening the narrowed artery and restoring space for blood flow.</prosody></speak>
"@
Synth-SSML $s_3 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/angioplasty_engine/audio/shot_3.wav"
$s_4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A mesh stent stays inside the artery, <break time="180ms"/> helping keep it open and maintain blood flow.</prosody></speak>
"@
Synth-SSML $s_4 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/angioplasty_engine/audio/shot_4.wav"
$s_5 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">After angioplasty, <break time="180ms"/> prescribed medicines and regular follow-up help protect your heart.</prosody></speak>
"@
Synth-SSML $s_5 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/angioplasty_engine/audio/shot_5.wav"