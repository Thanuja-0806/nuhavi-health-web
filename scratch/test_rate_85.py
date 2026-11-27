
import subprocess, wave, struct

ps_code = """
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

# Rate 0.85
$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">In conditions like Parkinson''s disease and essential tremor, <break time="180ms"/> abnormal signals in deep parts of the brain can cause shaking, <break time="140ms"/> stiffness, and slow movement.</prosody></speak>'
$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">Medicines often help for many years.</prosody></speak>'
$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">But for some people, <break time="160ms"/> symptoms become harder to control over time.</prosody></speak>'
$s4 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain.</prosody></speak>'
$s5 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">They connect to a small battery-powered device under the skin of the chest, <break time="180ms"/> similar to a heart pacemaker.</prosody></speak>'
$s6 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.85">The device sends mild electrical pulses that help regulate abnormal brain signals, <break time="180ms"/> which can reduce tremor and stiffness.</prosody></speak>'

Synth-SSML $s1 "scratch/dbs_audio/rate85_s1.wav"
Synth-SSML $s2 "scratch/dbs_audio/rate85_s2.wav"
Synth-SSML $s3 "scratch/dbs_audio/rate85_s3.wav"
Synth-SSML $s4 "scratch/dbs_audio/rate85_s4.wav"
Synth-SSML $s5 "scratch/dbs_audio/rate85_s5.wav"
Synth-SSML $s6 "scratch/dbs_audio/rate85_s6.wav"
Write-Host "Synthesized 0.85 sentences."
"""

with open("scratch/synth_dbs_85.ps1", "w", encoding="utf-8") as f:
    f.write(ps_code)

subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", "scratch/synth_dbs_85.ps1"], check=True)

def trim_wav(in_wav, out_wav, threshold=400):
    with wave.open(in_wav, 'rb') as w:
        nchannels = w.getnchannels()
        sampwidth = w.getsampwidth()
        rate = w.getframerate()
        n = w.getnframes()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n*nchannels}h", data)
        win = int(rate * 0.01) * nchannels
        start_idx = 0
        end_idx = len(samples)
        for i in range(0, len(samples) - win, win):
            if (sum(s*s for s in samples[i:i+win]) / win) ** 0.5 > threshold:
                start_idx = max(0, i - int(rate * 0.03) * nchannels)
                break
        for i in range(len(samples) - win, 0, -win):
            if (sum(s*s for s in samples[i:i+win]) / win) ** 0.5 > threshold:
                end_idx = min(len(samples), i + win + int(rate * 0.05) * nchannels)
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

for i in range(1, 7):
    dur = trim_wav(f"scratch/dbs_audio/rate85_s{i}.wav", f"scratch/dbs_audio/rate85_s{i}_trimmed.wav")
    print(f"Sentence {i} (rate 0.85): {dur:.3f}s")
