import subprocess, os, shutil

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
clips_dir = "scratch/kidney_clips"
master_audio = r"scratch/kidney_audio/master_audio_kidney.wav"
out_mp4 = r"public/videos/nuhavi-kidney-transplant.mp4"
root_mp4 = r"nuhavi-kidney-transplant.mp4"

# Render Outro Card (105 frames, 3.5s)
print("Rendering Clip 5 (Ending card, 105 frames, 3.5s)...")
outro_clip = os.path.join(clips_dir, "clip5_outro.mp4")
outro_filter = (
    "color=c=#0A1830:s=1920x1080:d=3.5:r=30[bg];"
    "[bg]drawbox=x=860:y=340:w=200:h=4:color=#D2B27A@1.0:t=fill,"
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

shutil.copy2(out_mp4, root_mp4)

print(f"SUCCESS! Output created: {out_mp4} ({os.path.getsize(out_mp4)} bytes)")
print(f"Copied to root: {root_mp4}")
