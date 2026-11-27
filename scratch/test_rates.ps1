
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
$synth.Voice = $voice

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

function Test-Rate($rate) {
    $text = "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement."
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="$rate">$text</prosody>
</speak>
"@
    $asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssml)
    $task = $closedMethod.Invoke($null, @($asyncOp))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fileStream = [System.IO.File]::Create("scratch\dbs_audio\test_$rate.wav")
    $netStream.CopyTo($fileStream)
    $fileStream.Flush()
    $fileStream.Close()
    $netStream.Close()
    Write-Host "Synthesized rate $rate"
}

Test-Rate "0.85"
Test-Rate "0.88"
Test-Rate "0.90"
Test-Rate "0.95"
