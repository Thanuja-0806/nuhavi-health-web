
import os, subprocess, wave, struct

out_dir = "scratch/spine_audio"
os.makedirs(out_dir, exist_ok=True)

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

# Scene 1: Understanding the problem
$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When a slipped disc or narrowing of the spine presses on a nerve, <break time="200ms"/> it can cause pain, <break time="150ms"/> numbness, <break time="150ms"/> or weakness in the arm or leg.</prosody></speak>'

# Scene 2: Treatment without surgery
$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Most people improve without surgery. <break time="220ms"/> When symptoms persist or weakness develops, <break time="180ms"/> surgery may be recommended.</prosody></speak>'

# Scene 3: Minimally invasive technique
$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Minimally invasive spine surgery uses a small incision, <break time="180ms"/> and a narrow tube that gently separates the muscles <break time="150ms"/> instead of cutting them.</prosody></speak>'

# Scene 4: Removing pressure from the nerve
$s4 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Using a microscope or a tiny camera, <break time="180ms"/> the surgeon removes the disc fragment or bone <break time="150ms"/> pressing on the nerve.</prosody></speak>'

Synth-SSML $s1 "scratch/spine_audio/s1_raw.wav"
Synth-SSML $s2 "scratch/spine_audio/s2_raw.wav"
Synth-SSML $s3 "scratch/spine_audio/s3_raw.wav"
Synth-SSML $s4 "scratch/spine_audio/s4_raw.wav"
Write-Host "Spine narration synthesized successfully."
"""

with open("scratch/synth_spine_narration.ps1", "w", encoding="utf-8") as f:
    f.write(ps_code)

res = subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", "scratch/synth_spine_narration.ps1"], capture_output=True, text=True)
print(res.stdout)
if res.stderr:
    print("ERR:", res.stderr)

# Trim function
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

for i in [1, 2, 3, 4]:
    dur = trim_wav(f"scratch/spine_audio/s{i}_raw.wav", f"scratch/spine_audio/s{i}_trimmed.wav")
    print(f"Scene {i} Trimmed Speech Duration: {dur:.3f} seconds")
