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
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Cancer cells grow and divide faster than most normal cells. <break time="200ms"/> Chemotherapy and radiation therapy both take advantage of this.</prosody></speak>
"@
Synth-SSML $s_1 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_1.wav"
$s_2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Chemotherapy uses medicines that travel through the bloodstream <break time="180ms"/> to reach cancer cells throughout the body.</prosody></speak>
"@
Synth-SSML $s_2 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_2.wav"
$s_3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Because some healthy cells also divide quickly, <break time="180ms"/> chemotherapy can cause tiredness, nausea or hair loss.</prosody></speak>
"@
Synth-SSML $s_3 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_3.wav"
$s_4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Radiation therapy uses targeted high-energy rays <break time="180ms"/> to damage cancer-cell DNA while protecting nearby healthy organs.</prosody></speak>
"@
Synth-SSML $s_4 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_4.wav"
$s_5 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Treatment is painless <break time="150ms"/> and usually takes a few minutes daily over several weeks.</prosody></speak>
"@
Synth-SSML $s_5 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_5.wav"
$s_6 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your cancer team plans best treatment, <break time="180ms"/> which may combine chemotherapy, radiation or surgery.</prosody></speak>
"@
Synth-SSML $s_6 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/chemo_engine/audio/shot_6.wav"