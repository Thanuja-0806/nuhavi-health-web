"""
Synthesize CAR-T Cell Therapy narration audio using Microsoft Zira (WinRT).
Generates:
1. Individual scene WAVs for Scenes 1-7
2. Continuous narration WAV with 350ms pauses
"""
import subprocess, os, sys

script = r"""
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
if ($null -eq $voice) {
    $voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Gender -eq [Windows.Media.SpeechSynthesis.VoiceGender]::Female } | Select-Object -First 1
}
$synth.Voice = $voice
Write-Host "Using voice: $($voice.DisplayName)"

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
    Write-Host "Generated: $outPath ($((Get-Item $outPath).Length) bytes)"
}

$scenes = @(
    @{ Id = 1; Text = "Your immune system uses T-cells to fight disease, but some cancer cells can hide from them." },
    @{ Id = 2; Text = "CAR-T therapy starts by collecting the patient's own T-cells from the blood." },
    @{ Id = 3; Text = "In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19." },
    @{ Id = 4; Text = "The modified cells are multiplied into millions." },
    @{ Id = 5; Text = "After preparatory chemotherapy, the CAR-T cells are infused back into the body." },
    @{ Id = 6; Text = "They recognise and attack cancer cells, then multiply to continue the fight." },
    @{ Id = 7; Text = "Close monitoring is essential. Ask a haematologist if this treatment may be suitable." }
)

foreach ($sc in $scenes) {
    $text = $sc.Text
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="1.05">$text</prosody>
</speak>
"@
    $path = "scratch\cart_audio\scene$($sc.Id).wav"
    Synthesize-ToFile $ssml $path
}

# Continuous version
$continuousSsml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody rate="1.05">
    Your immune system uses T-cells to fight disease, but some cancer cells can hide from them.
    <break time="300ms"/>
    CAR-T therapy starts by collecting the patient's own T-cells from the blood.
    <break time="300ms"/>
    In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19.
    <break time="300ms"/>
    The modified cells are multiplied into millions.
    <break time="300ms"/>
    After preparatory chemotherapy, the CAR-T cells are infused back into the body.
    <break time="300ms"/>
    They recognise and attack cancer cells, then multiply to continue the fight.
    <break time="300ms"/>
    Close monitoring is essential. Ask a haematologist if this treatment may be suitable.
  </prosody>
</speak>
"@

Synthesize-ToFile $continuousSsml "scratch\cart_audio\narration_continuous.wav"
Write-Host "All audio synthesis complete!"
"""

ps1_path = os.path.join("scratch", "synth_cart_audio.ps1")
with open(ps1_path, "w", encoding="utf-8") as f:
    f.write(script)

result = subprocess.run(
    ["powershell", "-ExecutionPolicy", "Bypass", "-File", ps1_path],
    capture_output=True, text=True
)
print("STDOUT:", result.stdout)
print("STDERR:", result.stderr)
