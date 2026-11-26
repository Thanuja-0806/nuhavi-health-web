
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

$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">In conditions like Parkinson''s disease and essential tremor, <break time="180ms"/> abnormal signals in deep parts of the brain can cause shaking, <break time="120ms"/> stiffness and slow movement.</prosody></speak>'
$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">Medicines often help for many years.</prosody></speak>'
$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">But for some people, <break time="160ms"/> symptoms become harder to control over time.</prosody></speak>'
$s4 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain.</prosody></speak>'
$s5 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">They connect to a small battery-powered device under the skin of the chest, <break time="180ms"/> similar to a heart pacemaker.</prosody></speak>'
$s6 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.88">The device sends mild electrical pulses that help regulate abnormal brain signals, <break time="180ms"/> which can reduce tremor and stiffness.</prosody></speak>'

Synth-SSML $s1 "scratch/dbs_audio/sent1.wav"
Synth-SSML $s2 "scratch/dbs_audio/sent2.wav"
Synth-SSML $s3 "scratch/dbs_audio/sent3.wav"
Synth-SSML $s4 "scratch/dbs_audio/sent4.wav"
Synth-SSML $s5 "scratch/dbs_audio/sent5.wav"
Synth-SSML $s6 "scratch/dbs_audio/sent6.wav"
Write-Host "Synthesized all 6 sentences at rate 0.88 with natural phrasing."
