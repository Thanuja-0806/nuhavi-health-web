import wave, struct, os

trimmed_durations = []
os.makedirs("scratch/cart_trimmed", exist_ok=True)

for i in range(1, 8):
    in_path = f"scratch/cart_audio/scene{i}.wav"
    out_path = f"scratch/cart_trimmed/scene{i}_trimmed.wav"
    with wave.open(in_path, "rb") as w:
        nchannels = w.getnchannels()
        sampwidth = w.getsampwidth()
        rate = w.getframerate()
        nframes = w.getnframes()
        data = w.readframes(nframes)
    
    fmt = f"<{nframes * nchannels}h"
    samples = struct.unpack(fmt, data)
    threshold = 200
    
    non_silent = [idx for idx, s in enumerate(samples) if abs(s) > threshold]
    first_frame = max(0, (non_silent[0] // nchannels) - int(rate * 0.03)) # 30ms lead pad
    last_frame = min(nframes, (non_silent[-1] // nchannels) + int(rate * 0.05)) # 50ms tail pad
    
    trimmed_data = data[first_frame * nchannels * sampwidth : last_frame * nchannels * sampwidth]
    
    with wave.open(out_path, "wb") as out_w:
        out_w.setnchannels(nchannels)
        out_w.setsampwidth(sampwidth)
        out_w.setframerate(rate)
        out_w.writeframes(trimmed_data)
        
    dur = (last_frame - first_frame) / rate
    trimmed_durations.append(dur)
    print(f"Scene {i}: trimmed duration = {dur:.3f}s")

print(f"Total pure speech duration: {sum(trimmed_durations):.3f}s")
