import wave
import struct

for i in range(1, 8):
    p = f"scratch/cart_audio/scene{i}.wav"
    with wave.open(p, "rb") as w:
        nchannels = w.getnchannels()
        sampwidth = w.getsampwidth()
        rate = w.getframerate()
        nframes = w.getnframes()
        data = w.readframes(nframes)
        
    fmt = f"<{nframes * nchannels}h"
    samples = struct.unpack(fmt, data)
    
    threshold = 200  # out of 32768
    non_silent = [idx for idx, s in enumerate(samples) if abs(s) > threshold]
    
    if non_silent:
        first_frame = (non_silent[0] // nchannels)
        last_frame = (non_silent[-1] // nchannels)
        first_sec = first_frame / rate
        last_sec = last_frame / rate
        actual_dur = (last_frame - first_frame) / rate
        print(f"scene{i}.wav: total={nframes/rate:.3f}s, sound={first_sec:.3f}s to {last_sec:.3f}s (dur={actual_dur:.3f}s), tail_silence={nframes/rate - last_sec:.3f}s")
