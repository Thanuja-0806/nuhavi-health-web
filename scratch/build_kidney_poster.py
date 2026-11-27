import subprocess, os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
bg_image = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\scene1_kidney_comparison_1795610588332.jpg"
header = r"scratch\nuhavi_kidney_header_overlay.png"
dst = r"public\videos\poster-nuhavi-kidney-transplant.jpg"

filter_complex = (
    f"[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080[bg];"
    f"[bg][1:v]overlay=0:0[hdr];"
    f"[hdr]drawbox=x=0:y=760:w=1920:h=320:color=#0A1830@0.85:t=fill,"
    f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='HOW KIDNEY TRANSPLANTATION WORKS':fontsize=48:fontcolor=#FFFFFF:x=(w-tw)/2:y=830,"
    f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='3D Medical Animation · Surgical & Anatomical Explainer':fontsize=22:fontcolor=#D2B27A:x=(w-tw)/2:y=900,"
    f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Kidney Function · Donor Sources · Laparoscopic Surgery · Pelvic Implantation':fontsize=18:fontcolor=#94A3B8:x=(w-tw)/2:y=945[outv]"
)

cmd = [
    ffmpeg, "-y",
    "-i", bg_image,
    "-i", header,
    "-filter_complex", filter_complex,
    "-map", "[outv]",
    "-frames:v", "1",
    "-q:v", "2",
    dst
]

subprocess.run(cmd, check=True)
print("Created poster:", dst)
