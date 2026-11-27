"""
Test 1-second clip render with drawtext enable expression.
"""
import subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
scene1 = r"scratch\dbs_scenes\scene1.jpg"
overlay = r"scratch\nuhavi_neurology_header_overlay.png"

s1 = "In conditions like Parkinson’s disease and essential tremor\\,"
s2 = "abnormal signals in deep parts of the brain can cause shaking\\, stiffness and slow movement."

draw_filters = [
    "drawbox=x=80:y=130:w=5:h=46:color=#A88B5A:t=fill",
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='NUHAVI CLINICAL EXPLAINER':fontsize=15:fontcolor=#A88B5A:x=96:y=132",
    "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='UNDERSTANDING THE CONDITION':fontsize=27:fontcolor=white:x=96:y=154",
    f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{s1}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=945:enable='between(t\\,0.5\\,2.5)'",
    f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{s2}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=984:enable='between(t\\,0.5\\,2.5)'"
]

draw_chain = ",".join(draw_filters)

filter_complex = (
    f"[0:v]scale=1920:1080[bg];"
    f"[bg][1:v]overlay=0:0[with_hdr];"
    f"[with_hdr]{draw_chain}[v]"
)

cmd = [
    ffmpeg, "-y",
    "-loop", "1", "-i", scene1,
    "-loop", "1", "-i", overlay,
    "-filter_complex", filter_complex,
    "-map", "[v]",
    "-t", "1.0",
    "-c:v", "libx264", "-pix_fmt", "yuv420p",
    "scratch/test_clip.mp4"
]

r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode != 0:
    print("Error:", r.stderr[-1000:])
else:
    print("Test clip rendered successfully!")
