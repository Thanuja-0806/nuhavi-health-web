import wave, struct

p = "scratch/chemo_audio.wav"
with wave.open(p, "rb") as w:
    rate = w.getframerate()
    nchannels = w.getnchannels()
    nframes = w.getnframes()
    data = w.readframes(nframes)

fmt = f"<{nframes * nchannels}h"
samples = struct.unpack(fmt, data)

window_size = int(rate * 0.1) # 100ms
step = int(rate * 0.05) # 50ms
threshold = 400

energies = []
for i in range(0, len(samples) - window_size, step * nchannels):
    sub = samples[i:i + window_size]
    max_amp = max(abs(s) for s in sub)
    t = (i // nchannels) / rate
    energies.append((t, max_amp))

# Print speech segments
in_speech = False
speech_start = 0
segments = []
for t, amp in energies:
    if amp >= threshold:
        if not in_speech:
            in_speech = True
            speech_start = t
    else:
        if in_speech:
            in_speech = False
            dur = t - speech_start
            if dur > 0.4:
                segments.append((speech_start, t, dur))

print(f"Total duration: {nframes/rate:.2f}s")
print(f"Detected {len(segments)} speech segments:")
for s, e, d in segments:
    print(f"  {s:.2f}s -> {e:.2f}s ({d:.2f}s)")
