
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
if ($null -eq $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Gender -eq [Windows.Media.SpeechSynthesis.VoiceGender]::Female } | Select-Object -First 1
}
$synth.Voice = $voice
Write-Host "Voice selected: $($synth.Voice.DisplayName)"

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

function Synthesize-ToFile($ssmlText, $outPath) {
    $asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssmlText)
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

$scenes = @(
    @{ Id = 1; Rate = "0.95"; Text = "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement." },
    @{ Id = 2; Rate = "0.95"; Text = "Medicines often help for many years. But for some people, symptoms become harder to control over time." },
    @{ Id = 3; Rate = "0.95"; Text = "Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker." },
    @{ Id = 4; Rate = "0.95"; Text = "The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness." }
)

foreach ($sc in $scenes) {
    $text = $sc.Text
    $rate = $sc.Rate
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="$rate">$text</prosody>
</speak>
"@
    $path = "scratch\dbs_audio\scene$($sc.Id).wav"
    Synthesize-ToFile $ssml $path
    Write-Host "Generated Scene $($sc.Id) Audio"
}

# Continuous narration with natural 220ms pauses between sentences
$continuousSsml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="0.95">
    In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.
    <break time="220ms"/>
    Medicines often help for many years. But for some people, symptoms become harder to control over time.
    <break time="220ms"/>
    Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker.
    <break time="220ms"/>
    The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness.
  </prosody>
</speak>
"@

Synthesize-ToFile $continuousSsml "scratch\dbs_audio\narration_continuous.wav"
Write-Host "Continuous Audio Generated"
