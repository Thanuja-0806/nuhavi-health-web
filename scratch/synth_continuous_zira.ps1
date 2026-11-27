
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
if ($null -eq $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Gender -eq [Windows.Media.SpeechSynthesis.VoiceGender]::Female } | Select-Object -First 1
}
if ($null -eq $voice) {
    Write-Error "No female voice found"; exit 1
}
$synth.Voice = $voice
Write-Host "Using voice: $($voice.DisplayName)"

$ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="1.10">
    When coronary arteries narrow, blood flow to the heart becomes restricted.
    <break time="350ms"/>
    Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.
    <break time="350ms"/>
    A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.
    <break time="350ms"/>
    A mesh stent stays inside the artery, helping keep it open and maintain blood flow.
    <break time="350ms"/>
    After angioplasty, prescribed medicines and regular follow-up help protect your heart.
  </prosody>
</speak>
"@

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssml)
$task = $closedMethod.Invoke($null, @($asyncOp))
$task.Wait()
$stream = $task.Result

$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
$netStream = $asStreamMethod.Invoke($null, @($stream))

$outPath = "scratch\angio40_female\narration_continuous.wav"
$fileStream = [System.IO.File]::Create($outPath)
$netStream.CopyTo($fileStream)
$fileStream.Flush()
$fileStream.Close()
$netStream.Close()
$stream.Close()

$fi = New-Object System.IO.FileInfo($outPath)
Write-Host "Written: $outPath ($($fi.Length) bytes)"
