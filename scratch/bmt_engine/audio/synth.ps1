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
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Inside your bones is bone marrow, <break time="180ms"/> a soft tissue that makes all your blood cells.</prosody></speak>
"@
Synth-SSML $s_1 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_1.wav"
$s_2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When cancer or disease damages this factory, <break time="180ms"/> abnormal cells take over.</prosody></speak>
"@
Synth-SSML $s_2 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_2.wav"
$s_3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A transplant replaces the diseased marrow. <break time="200ms"/> Healthy stem cells can come from a donor, <break time="180ms"/> or sometimes from your own body.</prosody></speak>
"@
Synth-SSML $s_3 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_3.wav"
$s_4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">First, <break time="150ms"/> chemotherapy or radiation clears the diseased cells <break time="180ms"/> to prepare the space.</prosody></speak>
"@
Synth-SSML $s_4 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_4.wav"
$s_5 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Then, <break time="150ms"/> the new stem cells are given through a simple drip, <break time="180ms"/> just like a blood transfusion.</prosody></speak>
"@
Synth-SSML $s_5 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_5.wav"
$s_6 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Over the next few weeks, <break time="180ms"/> the new cells travel to your bones and start producing healthy blood cells. <break time="220ms"/> This is called engraftment.</prosody></speak>
"@
Synth-SSML $s_6 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_6.wav"
$s_7 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Full recovery takes time, <break time="180ms"/> but this treatment gives your body a fresh start.</prosody></speak>
"@
Synth-SSML $s_7 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/bmt_engine/audio/shot_7.wav"