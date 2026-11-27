import subprocess, os, wave, struct, math

audio_dir = "scratch/kidney_audio"
os.makedirs(audio_dir, exist_ok=True)

ps_content = r'''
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

[System.IO.Directory]::CreateDirectory("scratch/kidney_audio") | Out-Null

$s1 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your kidneys filter waste and extra water from your blood. <break time="220ms"/> When they fail, <break time="160ms"/> dialysis or a kidney transplant is needed.</prosody></speak>
"@

$s2 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A new kidney can come from a living donor, <break time="180ms"/> usually a close family member, <break time="180ms"/> or from a deceased donor.</prosody></speak>
"@

$s3 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">For a living donation, <break time="160ms"/> the donor's kidney is usually removed by keyhole surgery. <break time="220ms"/> The donor lives normally with one kidney.</prosody></speak>
"@

$s4 = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The new kidney is placed in the lower abdomen, <break time="180ms"/> not where the old kidneys are. <break time="220ms"/> It is connected to an artery, <break time="140ms"/> a vein, <break time="140ms"/> and the bladder. <break time="220ms"/> The old kidneys usually stay in place.</prosody></speak>
"@

Synth-SSML $s1 "scratch/kidney_audio/s1_raw.wav"
Synth-SSML $s2 "scratch/kidney_audio/s2_raw.wav"
Synth-SSML $s3 "scratch/kidney_audio/s3_raw.wav"
Synth-SSML $s4 "scratch/kidney_audio/s4_raw.wav"

Write-Host "Audio synthesis successful."
'''

ps_file = os.path.join(audio_dir, "run_synth.ps1")
with open(ps_file, "w", encoding="utf-8") as f:
    f.write(ps_content)

print("Synthesizing female voice narration via WinRT...")
res = subprocess.run(f'powershell -ExecutionPolicy Bypass -File "{ps_file}"', shell=True, capture_output=True, text=True)
print("STDOUT:", res.stdout.strip())
if res.stderr:
    print("STDERR:", res.stderr.strip())

# Trim leading/trailing silences
def trim_wav(in_path, out_path, threshold=250):
    with wave.open(in_path, 'rb') as wf:
        params = wf.getparams()
        nchannels, sampwidth, framerate, nframes = params[:4]
        frames = wf.readframes(nframes)
    
    total_samples = nframes * nchannels
    fmt = f"<{total_samples}h"
    samples = list(struct.unpack(fmt, frames))
    
    start = 0
    for i in range(len(samples)):
        if abs(samples[i]) > threshold:
            start = max(0, i - int(framerate * 0.05 * nchannels))
            break
            
    end = len(samples)
    for i in range(len(samples) - 1, -1, -1):
        if abs(samples[i]) > threshold:
            end = min(len(samples), i + int(framerate * 0.08 * nchannels))
            break
            
    trimmed_samples = samples[start:end]
    trimmed_frames = struct.pack(f"<{len(trimmed_samples)}h", *trimmed_samples)
    
    with wave.open(out_path, 'wb') as out_wf:
        out_wf.setnchannels(nchannels)
        out_wf.setsampwidth(sampwidth)
        out_wf.setframerate(framerate)
        out_wf.writeframes(trimmed_frames)
        
    dur = len(trimmed_samples) / (framerate * nchannels)
    return dur

sentences = [
    {"id": "s1", "text": "Your kidneys filter waste and extra water from your blood. When they fail, dialysis or a kidney transplant is needed."},
    {"id": "s2", "text": "A new kidney can come from a living donor, usually a close family member, or from a deceased donor."},
    {"id": "s3", "text": "For a living donation, the donor's kidney is usually removed by keyhole surgery. The donor lives normally with one kidney."},
    {"id": "s4", "text": "The new kidney is placed in the lower abdomen, not where the old kidneys are. It is connected to an artery, a vein and the bladder. The old kidneys usually stay in place."}
]

durations = []
print("\n--- Trimmed Sentence Durations ---")
for s in sentences:
    raw_p = os.path.join(audio_dir, f"{s['id']}_raw.wav")
    trim_p = os.path.join(audio_dir, f"{s['id']}_trimmed.wav")
    d = trim_wav(raw_p, trim_p)
    durations.append(d)
    print(f"Sentence {s['id']}: {d:.3f} s | {s['text']}")

pause_between = 0.20  # natural pause between sentences
lead_in = 0.35        # subtle lead-in
tail_hold = 3.50      # visual resolution hold on scene 4
outro_dur = 3.50      # brand outro card

current_time = lead_in
scene_starts = []
scene_ends = []

for i, d in enumerate(durations):
    scene_starts.append(current_time)
    current_time += d
    scene_ends.append(current_time)
    if i < len(durations) - 1:
        current_time += pause_between

speech_end_time = current_time
total_duration = speech_end_time + tail_hold + outro_dur

print(f"\nSpeech ends at: {speech_end_time:.3f} s")
print(f"Total video duration: {total_duration:.3f} s")

# Build master audio WAV (44100 Hz stereo 16-bit)
framerate = 44100
total_samples = int(total_duration * framerate)
left_ch = [0.0] * total_samples
right_ch = [0.0] * total_samples

for i, s in enumerate(sentences):
    trim_p = os.path.join(audio_dir, f"{s['id']}_trimmed.wav")
    with wave.open(trim_p, 'rb') as wf:
        nch, sw, fr, nf = wf.getparams()[:4]
        raw_bytes = wf.readframes(nf)
        s_samples = struct.unpack(f"<{nf*nch}h", raw_bytes)
    
    start_frame = int(scene_starts[i] * framerate)
    for f in range(nf):
        idx = start_frame + f
        if idx < total_samples:
            val = s_samples[f * nch] / 32768.0
            left_ch[idx] += val * 0.95
            right_ch[idx] += val * 0.95

# Add subtle medical harmonic drone bed
for f in range(total_samples):
    t = f / framerate
    fade_in = min(1.0, t / 2.0)
    fade_out = min(1.0, (total_duration - t) / 2.5)
    env = fade_in * fade_out
    lfo = 0.8 + 0.2 * math.sin(2 * math.pi * 0.15 * t)
    bed = (0.018 * math.sin(2 * math.pi * 110 * t) +
           0.012 * math.sin(2 * math.pi * 165 * t) +
           0.009 * math.sin(2 * math.pi * 220 * t) +
           0.005 * math.sin(2 * math.pi * 330 * t)) * env * lfo
    left_ch[f] += bed * 0.9
    right_ch[f] += bed * 1.1

master_path = os.path.join(audio_dir, "master_audio_kidney.wav")
out_bytes = bytearray()
for f in range(total_samples):
    l = max(-32767, min(32767, int(left_ch[f] * 32767)))
    r = max(-32767, min(32767, int(right_ch[f] * 32767)))
    out_bytes.extend(struct.pack("<hh", l, r))

with wave.open(master_path, 'wb') as mw:
    mw.setnchannels(2)
    mw.setsampwidth(2)
    mw.setframerate(framerate)
    mw.writeframes(out_bytes)

print(f"\nMaster audio saved: {master_path} ({os.path.getsize(master_path)} bytes, {total_duration:.2f} s)")

# Save timings to JSON for video renderer and VTT
import json
timing_info = {
    "total_duration": total_duration,
    "speech_end_time": speech_end_time,
    "scenes": []
}

for i, s in enumerate(sentences):
    timing_info["scenes"].append({
        "id": s["id"],
        "scene_num": i + 1,
        "text": s["text"],
        "speech_start": scene_starts[i],
        "speech_end": scene_ends[i],
        "duration": durations[i]
    })

with open(os.path.join(audio_dir, "timings.json"), "w", encoding="utf-8") as jf:
    json.dump(timing_info, jf, indent=2)

print("Saved timings.json")
