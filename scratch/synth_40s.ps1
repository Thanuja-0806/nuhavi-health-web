
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"

[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Mark*" } | Select-Object -First 1
if (-not $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*David*" } | Select-Object -First 1
}
$synth.Voice = $voice
Write-Host "Voice: $($synth.Voice.DisplayName)"

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

$items = @(
    [PSCustomObject]@{ id = 1; text = "When coronary arteries narrow, blood flow to the heart becomes restricted."; rate = "1.1"; path = "scratch\angio40_audio\scene1.wav" }
    [PSCustomObject]@{ id = 2; text = "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage."; rate = "1.1"; path = "scratch\angio40_audio\scene2.wav" }
    [PSCustomObject]@{ id = 3; text = "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow."; rate = "1.08"; path = "scratch\angio40_audio\scene3.wav" }
    [PSCustomObject]@{ id = 4; text = "A mesh stent stays inside the artery, helping keep it open and maintain blood flow."; rate = "1.08"; path = "scratch\angio40_audio\scene4.wav" }
    [PSCustomObject]@{ id = 5; text = "After angioplasty, prescribed medicines and regular follow-up help protect your heart."; rate = "1.08"; path = "scratch\angio40_audio\scene5.wav" }
)

foreach ($item in $items) {
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="$($item.rate)">$($item.text)</prosody>
</speak>
"@
    $op = $synth.SynthesizeSsmlToStreamAsync($ssml)
    $task = $closedMethod.Invoke($null, @($op))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fs = [System.IO.File]::Create($item.path)
    $netStream.CopyTo($fs)
    $fs.Close()
    $netStream.Close()
    Write-Host "Generated $($item.path) (size: $($stream.Size))"
}
