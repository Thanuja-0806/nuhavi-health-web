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
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your immune system uses T-cells to fight disease, <break time="180ms"/> but some cancer cells can hide from them.</prosody></speak>
"@
Synth-SSML $s_1 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_1.wav"
$s_2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">CAR-T therapy starts by collecting the patient’s own T-cells from the blood.</prosody></speak>
"@
Synth-SSML $s_2 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_2.wav"
$s_3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a specialised laboratory, <break time="180ms"/> these cells receive new receptors that recognise specific cancer markers, <break time="150ms"/> such as CD19.</prosody></speak>
"@
Synth-SSML $s_3 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_3.wav"
$s_4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The modified cells <break time="150ms"/> are multiplied into millions.</prosody></speak>
"@
Synth-SSML $s_4 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_4.wav"
$s_5 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">After preparatory chemotherapy, <break time="180ms"/> the CAR-T cells are infused back into the body.</prosody></speak>
"@
Synth-SSML $s_5 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_5.wav"
$s_6 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">They recognise and attack cancer cells, <break time="180ms"/> then multiply to continue the fight.</prosody></speak>
"@
Synth-SSML $s_6 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_6.wav"
$s_7 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Close monitoring is essential. <break time="220ms"/> Ask a haematologist if this treatment may be suitable.</prosody></speak>
"@
Synth-SSML $s_7 "C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/cart_engine/audio/shot_7.wav"