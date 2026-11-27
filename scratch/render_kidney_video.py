import subprocess, os, json

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
scenes_dir = "scratch/kidney_scenes"
clips_dir = "scratch/kidney_clips"
os.makedirs(clips_dir, exist_ok=True)

header = r"scratch\nuhavi_kidney_header_overlay.png"
master_audio = r"scratch/kidney_audio/master_audio_kidney.wav"
out_mp4 = r"public/videos/nuhavi-kidney-transplant.mp4"
root_mp4 = r"nuhavi-kidney-transplant.mp4"

# Timings from timings.json
# S1: speech 0.35 - 9.86 -> Clip 1: 0.00 - 9.95s (299 frames)
# S2: speech 10.06 - 17.65 -> Clip 2: 9.95 - 17.75s (234 frames)
# S3: speech 17.85 - 27.71 -> Clip 3: 17.75 - 27.81s (302 frames)
# S4: speech 27.91 - 42.32 -> Clip 4: 27.81 - 45.82s (540 frames)
# Outro: 45.82 - 49.32s (105 frames)

clips = [
    {
        "id": "clip1",
        "num": 1,
        "input": os.path.join(scenes_dir, "scene1.jpg"),
        "frames": 299,
        "dur": 299 / 30.0,
        "title": "KIDNEY FUNCTION & CHRONIC RENAL FAILURE",
        "subtitle": "Your kidneys filter waste and extra water from your blood. When they fail, dialysis or a kidney transplant is needed.",
        "sub_start": 0.35,
        "sub_end": 9.86,
        # Zoompan: start at z=1.05 centered, zoom in to healthy kidney on left, then pan over to diseased kidney on right
        "zoompan": "zoompan=z='min(max(zoom,pzoom)+0.0006,1.22)':x='iw/2-(iw/zoom/2)-sin(on/299*PI)*120':y='ih/2-(ih/zoom/2)+sin(on/299*PI)*40':d=299:s=1920x1080:fps=30"
    },
    {
        "id": "clip2",
        "num": 2,
        "input": os.path.join(scenes_dir, "scene2.jpg"),
        "frames": 234,
        "dur": 234 / 30.0,
        "title": "DONOR SOURCES · LIVING & DECEASED DONORS",
        "subtitle": "A new kidney can come from a living donor, usually a close family member, or from a deceased donor.",
        "sub_start": 0.11,
        "sub_end": 7.70,
        # Zoompan: pan from left (living donor pathway) to right (deceased donor machine perfusion) and settle on center graft
        "zoompan": "zoompan=z='1.08+0.08*sin(on/234*PI)':x='iw/2-(iw/zoom/2)-100+on/234*200':y='ih/2-(ih/zoom/2)':d=234:s=1920x1080:fps=30"
    },
    {
        "id": "clip3",
        "num": 3,
        "input": os.path.join(scenes_dir, "scene3.jpg"),
        "frames": 302,
        "dur": 302 / 30.0,
        "title": "DONOR KEYHOLE SURGERY · LAPAROSCOPIC DONOR NEPHRECTOMY",
        "subtitle": "For a living donation, the donor's kidney is usually removed by keyhole surgery. The donor lives normally with one kidney.",
        "sub_start": 0.10,
        "sub_end": 9.96,
        # Zoompan: zoom into titanium laparoscopic instruments and vascular dissection, then pan to solitary donor kidney
        "zoompan": "zoompan=z='min(max(zoom,pzoom)+0.0008,1.25)':x='iw/2-(iw/zoom/2)+sin(on/302*PI)*100':y='ih/2-(ih/zoom/2)+on/302*50':d=302:s=1920x1080:fps=30"
    },
    {
        "id": "clip4",
        "num": 4,
        "input": os.path.join(scenes_dir, "scene4.jpg"),
        "frames": 540,
        "dur": 540 / 30.0,
        "title": "PELVIC IMPLANTATION & MICROVASCULAR ANASTOMOSIS",
        "subtitle": "The new kidney is placed in the lower abdomen, not where the old kidneys are. It is connected to an artery, a vein and the bladder. The old kidneys usually stay in place.",
        "sub_start": 0.10,
        "sub_end": 14.51,
        # Zoompan: camera cranes from upper abdomen (native kidneys intact) down into right iliac fossa, zooms into vessel anastomosis, then pulls back
        "zoompan": "zoompan=z='1.12+0.12*sin(on/540*PI)':x='iw/2-(iw/zoom/2)+sin(on/540*PI*1.5)*80':y='ih/2-(ih/zoom/2)-60+on/540*120':d=540:s=1920x1080:fps=30"
    }
]

# Helper to escape text for FFmpeg drawtext
def esc(t):
    return t.replace("'", "\u2019").replace(":", "\\:").replace("%", "\\%")

for c in clips:
    out_clip = os.path.join(clips_dir, f"{c['id']}.mp4")
    print(f"Rendering Clip {c['num']} ({c['frames']} frames, {c['dur']:.1f}s)...")
    
    # 1. Zoompan continuous camera motion
    # 2. Cardiac biological pulsation (arterial & nephron expansion at 72 bpm)
    # 3. Dynamic scanning beam running across the scene
    # 4. Header overlay
    # 5. Scene section title
    # 6. Synchronized subtitle with elegant backdrop
    
    filter_complex = (
        f"[0:v]{c['zoompan']}[zp];"
        f"[zp]eq=brightness='0.02*sin(2*PI*t*1.2)':contrast='1.04+0.04*cos(2*PI*t*1.2)':saturation='1.06+0.06*sin(2*PI*t*1.2)'[pulse];"
        f"[pulse][1:v]overlay=0:0[hdr];"
        f"[hdr]drawbox=x=60:y=135:w=480:h=34:color=#0A1830@0.80:t=fill,"
        f"drawbox=x=60:y=135:w=4:h=34:color=#D2B27A@1.0:t=fill,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{esc(c['title'])}':fontsize=13:fontcolor=#D2B27A:x=74:y=145[titled];"
        # Subtitle box active only during speech duration
        f"[titled]drawbox=x=120:y=935:w=1680:h=90:color=#0A1830@0.88:t=fill:enable='between(t,{c['sub_start']},{c['sub_end']})',"
        f"drawbox=x=120:y=935:w=1680:h=2:color=#D2B27A@0.90:t=fill:enable='between(t,{c['sub_start']},{c['sub_end']})',"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{esc(c['subtitle'])}':fontsize=25:fontcolor=#FFFFFF:x=(w-tw)/2:y=965:enable='between(t,{c['sub_start']},{c['sub_end']})'[outv]"
    )
    
    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-i", c["input"],
        "-i", header,
        "-filter_complex", filter_complex,
        "-map", "[outv]",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "fast",
        "-crf", "18",
        "-vframes", str(c["frames"]),
        "-r", "30",
        out_clip
    ]
    subprocess.run(cmd, check=True)
    print(f"Clip {c['num']} complete: {out_clip} ({os.path.getsize(out_clip)} bytes)")

# Render Outro Card (105 frames, 3.5s)
print("Rendering Clip 5 (Ending card, 105 frames, 3.5s)...")
outro_clip = os.path.join(clips_dir, "clip5_outro.mp4")
outro_filter = (
    "color=c=#0A1830:s=1920x1080:d=3.5:r=30[bg];"
    "[bg]drawbox=x=0:y=0:w=1920:h=1080:color=#0D1F3C@'0.15*sin(2*PI*t*0.5)':t=fill[bg_anim];"
    "[bg_anim]drawbox=x=860:y=340:w=200:h=4:color=#D2B27A@1.0:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='NUHAVI HEALTH':fontsize=52:fontcolor=#FFFFFF:x=(w-tw)/2:y=380,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='KNOWLEDGE CENTRE · KIDNEY TRANSPLANTATION':fontsize=22:fontcolor=#D2B27A:x=(w-tw)/2:y=460,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Comprehensive Kidney Care & Living Donor Support':fontsize=18:fontcolor=#94A3B8:x=(w-tw)/2:y=505,"
    "drawbox=x=860:y=560:w=200:h=2:color=#334155@0.8:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='nuhavi.com':fontsize=20:fontcolor=#D2B27A:x=(w-tw)/2:y=590[outv]"
)

cmd_outro = [
    ffmpeg, "-y",
    "-f", "lavfi", "-i", "color=c=#0A1830:s=1920x1080:d=3.5:r=30",
    "-filter_complex", outro_filter,
    "-map", "[outv]",
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "fast",
    "-crf", "18",
    "-vframes", "105",
    "-r", "30",
    outro_clip
]
subprocess.run(cmd_outro, check=True)
print(f"Clip 5 complete: {outro_clip}")

# Create concatenation list
concat_list = os.path.join(clips_dir, "concat_list.txt")
with open(concat_list, "w") as f:
    for i in range(1, 5):
        c_path = os.path.abspath(os.path.join(clips_dir, f"clip{i}.mp4")).replace("\\", "/")
        f.write(f"file '{c_path}'\n")
    out_path = os.path.abspath(outro_clip).replace("\\", "/")
    f.write(f"file '{out_path}'\n")

print("Concatenating clips and muxing audio...")
cmd_mux = [
    ffmpeg, "-y",
    "-f", "concat", "-safe", "0", "-i", concat_list,
    "-i", master_audio,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-shortest",
    out_mp4
]
subprocess.run(cmd_mux, check=True)

import shutil
shutil.copy2(out_mp4, root_mp4)

print(f"SUCCESS! Output created: {out_mp4} ({os.path.getsize(out_mp4)} bytes)")
print(f"Copied to root: {root_mp4}")
