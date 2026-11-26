
import os, subprocess, wave, struct

ps_script = """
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
"""

with open("scratch/synth_dbs_v2.ps1", "w", encoding="utf-8") as f:
    f.write(ps_script)

res = subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", "scratch/synth_dbs_v2.ps1"], capture_output=True, text=True)
print(res.stdout)
if res.stderr:
    print("ERR:", res.stderr)

# Measure speech bounds and trim silence
def trim_wav(in_wav, out_wav, threshold=400):
    with wave.open(in_wav, 'rb') as w:
        nchannels = w.getnchannels()
        sampwidth = w.getsampwidth()
        rate = w.getframerate()
        n = w.getnframes()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n*nchannels}h", data)
        
        # Window size 10ms
        win = int(rate * 0.01) * nchannels
        start_idx = 0
        end_idx = len(samples)
        
        for i in range(0, len(samples) - win, win):
            rms = (sum(s*s for s in samples[i:i+win]) / win) ** 0.5
            if rms > threshold:
                start_idx = max(0, i - int(rate * 0.03) * nchannels) # 30ms lead
                break
                
        for i in range(len(samples) - win, 0, -win):
            rms = (sum(s*s for s in samples[i:i+win]) / win) ** 0.5
            if rms > threshold:
                end_idx = min(len(samples), i + win + int(rate * 0.05) * nchannels) # 50ms trail
                break
                
        trimmed_samples = samples[start_idx:end_idx]
        trimmed_data = struct.pack(f"<{len(trimmed_samples)}h", *trimmed_samples)
        
    with wave.open(out_wav, 'wb') as out_w:
        out_w.setnchannels(nchannels)
        out_w.setsampwidth(sampwidth)
        out_w.setframerate(rate)
        out_w.writeframes(trimmed_data)
        
    dur = len(trimmed_samples) / float(rate * nchannels)
    return dur

sentences = [
    ("scratch/dbs_audio/sent1.wav", "scratch/dbs_audio/sent1_trimmed.wav", "Scene 1: S1 (Parkinson's & essential tremor)"),
    ("scratch/dbs_audio/sent2.wav", "scratch/dbs_audio/sent2_trimmed.wav", "Scene 2: S2 (Medicines often help)"),
    ("scratch/dbs_audio/sent3.wav", "scratch/dbs_audio/sent3_trimmed.wav", "Scene 2: S3 (Harder to control over time)"),
    ("scratch/dbs_audio/sent4.wav", "scratch/dbs_audio/sent4_trimmed.wav", "Scene 3: S4 (Thin electrodes precise target)"),
    ("scratch/dbs_audio/sent5.wav", "scratch/dbs_audio/sent5_trimmed.wav", "Scene 3: S5 (Connect to battery device in chest)"),
    ("scratch/dbs_audio/sent6.wav", "scratch/dbs_audio/sent6_trimmed.wav", "Scene 4: S6 (Mild electrical pulses regulate)"),
]

print("\n--- Trimmed Sentence Durations ---")
total_speech = 0
for in_f, out_f, desc in sentences:
    dur = trim_wav(in_f, out_f)
    total_speech += dur
    print(f"{desc}: {dur:.3f}s")
print(f"Total pure speech duration: {total_speech:.3f}s")
