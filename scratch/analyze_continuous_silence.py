import wave, struct

p = "scratch/cart_audio/narration_continuous_112.wav"
with wave.open(p, "rb") as w:
    rate = w.getframerate()
    nchannels = w.getnchannels()
    nframes = w.getnframes()
    data = w.readframes(nframes)

fmt = f"<{nframes * nchannels}h"
samples = struct.unpack(fmt, data)

window_size = int(rate * 0.05) # 50ms window
step = int(rate * 0.02) # 20ms step
threshold = 300

energies = []
for i in range(0, len(samples) - window_size, step * nchannels):
    sub = samples[i:i + window_size]
    max_amp = max(abs(s) for s in sub)
    t = (i // nchannels) / rate
    energies.append((t, max_amp))

# Find silent intervals > 150ms
in_silence = False
sil_start = 0
silences = []
for t, amp in energies:
    if amp < threshold:
        if not in_silence:
            in_silence = True
            sil_start = t
    else:
        if in_silence:
            in_silence = False
            sil_dur = t - sil_start
            if sil_dur > 0.15:
                silences.append((sil_start, t, sil_dur))

print(f"Detected {len(silences)} silence intervals:")
for s, e, d in silences:
    print(f"  {s:.2f}s -> {e:.2f}s (duration: {d:.2f}s)")
