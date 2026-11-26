"""
Create high-resolution video poster for How Minimally Invasive Spine Surgery Works.
Uses Scene 3 (Tubular Retractor Access) with header overlay and clean clinical title.
"""
import subprocess, os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
scene3_img = r"scratch\spine_scenes\scene3.jpg"
header_overlay = r"scratch\nuhavi_spine_header_overlay.png"
poster_out = r"public\videos\poster-nuhavi-spine-minimally-invasive-surgery.jpg"

filter_complex = (
    "[0:v]scale=1920:1080[bg];"
    "[bg][1:v]overlay=0:0[with_hdr];"
    "[with_hdr]drawbox=x=80:y=130:w=5:h=46:color=#A88B5A:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='NUHAVI CLINICAL EXPLAINER':fontsize=15:fontcolor=#A88B5A:x=96:y=132,"
    "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='HOW MINIMALLY INVASIVE SPINE SURGERY WORKS':fontsize=26:fontcolor=white:x=96:y=154[outv]"
)

cmd = [
    ffmpeg, "-y",
    "-i", scene3_img,
    "-i", header_overlay,
    "-filter_complex", filter_complex,
    "-map", "[outv]",
    "-frames:v", "1",
    "-q:v", "2",
    poster_out
]

subprocess.run(cmd, check=True)
print("Poster created successfully:", poster_out)
