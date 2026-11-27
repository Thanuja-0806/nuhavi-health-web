
"""
Create Orthopedics Header Overlay from nuhavi_header_overlay.png.
Replaces 'CARDIOLOGY' with 'ORTHOPEDICS'.
"""
import subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
src = r"scratch\nuhavi_header_overlay.png"
dst = r"scratch\nuhavi_orthopedics_header_overlay.png"

filter_complex = (
    "[0:v]drawbox=x=1300:y=0:w=620:h=120:color=#0A1830@1.0:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='KNOWLEDGE CENTRE · ORTHOPEDICS':fontsize=17:fontcolor=#CBD5E1:x=1840-tw:y=76[outv]"
)

cmd = [
    ffmpeg, "-y",
    "-i", src,
    "-filter_complex", filter_complex,
    "-map", "[outv]",
    "-frames:v", "1",
    dst
]

subprocess.run(cmd, check=True)
print("Created:", dst)
