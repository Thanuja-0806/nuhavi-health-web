import os, struct

def get_mp4_duration(filepath):
    try:
        with open(filepath, 'rb') as f:
            while True:
                header = f.read(8)
                if len(header) < 8:
                    break
                size, atom_type = struct.unpack('>I4s', header)
                if atom_type == b'moov':
                    # search within moov
                    moov_data = f.read(size - 8)
                    mvhd_idx = moov_data.find(b'mvhd')
                    if mvhd_idx != -1:
                        # mvhd box starts 4 bytes before 'mvhd' (the size)
                        # atom data starts 4 bytes after 'mvhd'
                        # version is at offset 0 of atom data (mvhd_idx + 4)
                        version = moov_data[mvhd_idx + 4]
                        if version == 0:
                            timescale, duration = struct.unpack('>II', moov_data[mvhd_idx + 16:mvhd_idx + 24])
                        else:
                            timescale, duration = struct.unpack('>IQ', moov_data[mvhd_idx + 24:mvhd_idx + 36])
                        return duration / timescale
                    break
                elif size == 1:
                    # 64-bit size
                    size = struct.unpack('>Q', f.read(8))[0]
                    f.seek(size - 16, 1)
                elif size == 0:
                    break
                else:
                    f.seek(size - 8, 1)
    except Exception as e:
        return None
    return None

videos_dir = 'public/videos'
videos = [f for f in os.listdir(videos_dir) if f.endswith('.mp4')]

print(f"{'Filename':<18} | {'Format':<6} | {'Size (MB)':<10} | {'Duration (s)':<12} | {'Category'}")
print("-" * 65)
for v in sorted(videos):
    fp = os.path.join(videos_dir, v)
    sz = os.path.getsize(fp) / (1024 * 1024)
    dur = get_mp4_duration(fp)
    dur_str = f"{dur:.2f}s" if dur else "N/A"
    cat = "How It Works" if v.startswith("hiw") else "Travel, Visa & Stay"
    print(f"{v:<18} | MP4    | {sz:<10.2f} | {dur_str:<12} | {cat}")
