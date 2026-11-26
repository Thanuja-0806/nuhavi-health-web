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

$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In natural conception, <break time="180ms"/> an egg released from the ovary meets sperm in the fallopian tube. <break time="220ms"/> IVF carries out this step in a laboratory.</prosody></speak>'

$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">First, <break time="150ms"/> hormone injections help the ovaries develop several eggs. <break time="220ms"/> Regular scans track their growth.</prosody></speak>'

$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When the eggs are ready, <break time="180ms"/> they are collected in a short procedure under sedation, <break time="200ms"/> using a thin needle guided by ultrasound.</prosody></speak>'

$s4 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In the laboratory, <break time="180ms"/> the eggs are combined with sperm. <break time="220ms"/> Sometimes a single sperm is injected into each egg, <break time="180ms"/> a technique called ICSI.</prosody></speak>'

Synth-SSML $s1 "scratch/ivf_audio/s1.wav"
Synth-SSML $s2 "scratch/ivf_audio/s2.wav"
Synth-SSML $s3 "scratch/ivf_audio/s3.wav"
Synth-SSML $s4 "scratch/ivf_audio/s4.wav"

Write-Host "IVF narration synthesized successfully."
