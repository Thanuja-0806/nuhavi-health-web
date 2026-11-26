"""
Synthesize individual sentences for DBS with exact duration measurements.
"""
import os, subprocess, wave

script = r"""
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
$synth.Voice = $voice

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

function Synthesize-ToFile($text, $rate, $outPath) {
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
    $fileStream = [System.IO.File]::Create($outPath)
    $netStream.CopyTo($fileStream)
    $fileStream.Flush()
    $fileStream.Close()
    $netStream.Close()
}

# Scene 1: 1 sentence
Synthesize-ToFile "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement." "0.95" "scratch\dbs_audio\s1_sentence1.wav"

# Scene 2: 2 sentences
Synthesize-ToFile "Medicines often help for many years." "0.95" "scratch\dbs_audio\s2_sentence1.wav"
Synthesize-ToFile "But for some people, symptoms become harder to control over time." "0.95" "scratch\dbs_audio\s2_sentence2.wav"

# Scene 3: 2 sentences
Synthesize-ToFile "Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain." "0.95" "scratch\dbs_audio\s3_sentence1.wav"
Synthesize-ToFile "They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker." "0.95" "scratch\dbs_audio\s3_sentence2.wav"

# Scene 4: 1 sentence
Synthesize-ToFile "The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness." "0.95" "scratch\dbs_audio\s4_sentence1.wav"

Write-Host "All individual sentences synthesized."
"""

ps1 = "scratch/synth_dbs_sentences.ps1"
with open(ps1, "w", encoding="utf-8") as f:
    f.write(script)

subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", ps1], check=True)

files = [
    ("s1_sentence1.wav", "Scene 1, Sent 1"),
    ("s2_sentence1.wav", "Scene 2, Sent 1"),
    ("s2_sentence2.wav", "Scene 2, Sent 2"),
    ("s3_sentence1.wav", "Scene 3, Sent 1"),
    ("s3_sentence2.wav", "Scene 3, Sent 2"),
    ("s4_sentence1.wav", "Scene 4, Sent 1"),
]

for fname, label in files:
    p = os.path.join("scratch/dbs_audio", fname)
    with wave.open(p, 'rb') as w:
        dur = w.getnframes() / float(w.getframerate())
        print(f"{label} ({fname}): {dur:.3f} seconds")
