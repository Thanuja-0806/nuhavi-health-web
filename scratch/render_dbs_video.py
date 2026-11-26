"""
Render Complete 65-Second Deep Brain Stimulation (DBS) Explainer Video.
Exact duration: 65.00s (1950 frames @ 30 FPS).
Full HD 1920x1080. Synchronized subtitles, consistent female narration, ambient sound bed.
"""
import os, sys, time, subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_neurology_header_overlay.png"
master_audio = r"scratch\dbs_audio\master_audio_65s.wav"
out_dir = r"scratch\dbs_clips"
final_mp4 = r"public\videos\nuhavi-neurology-deep-brain-stimulation.mp4"
root_mp4 = r"nuhavi-neurology-deep-brain-stimulation.mp4"

os.makedirs(out_dir, exist_ok=True)

def escape_ffmpeg_text(text):
    if not text:
        return ""
    return text.replace("'", "’").replace(",", "\\,").replace(":", "\\:")

# -------------------------------------------------------------------------
# Scene definitions (Total = 1950 frames @ 30 fps = 65.00 seconds)
# -------------------------------------------------------------------------
scenes = [
    {
        "id": 1,
        "image": r"scratch\dbs_scenes\scene1.jpg",
        "duration": 15.0,
        "frames": 450,
        "zoom": "min(1.0+0.04*on/450,1.04)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "UNDERSTANDING THE CONDITION",
        "subtitles": [
            {
                "line1": "In conditions like Parkinson's disease and essential tremor,",
                "line2": "abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.",
                "t_start": 1.06,
                "t_end": 9.62
            }
        ]
    },
    {
        "id": 2,
        "image": r"scratch\dbs_scenes\scene2.jpg",
        "duration": 15.0,
        "frames": 450,
        "zoom": "min(1.0+0.04*on/450,1.04)",
        "x": "iw*0.48-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "WHEN MEDICINES BECOME LESS EFFECTIVE",
        "subtitles": [
            {
                "line1": "Medicines often help for many years.",
                "line2": "",
                "t_start": 1.06,
                "t_end": 3.23
            },
            {
                "line1": "But for some people, symptoms become harder to control over time.",
                "line2": "",
                "t_start": 3.54,
                "t_end": 7.37
            }
        ]
    },
    {
        "id": 3,
        "image": r"scratch\dbs_scenes\scene3.jpg",
        "duration": 20.0,
        "frames": 600,
        "zoom": "min(1.0+0.05*on/600,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih*0.46-(ih/zoom/2)",
        "title": "HOW DBS IS IMPLANTED",
        "subtitles": [
            {
                "line1": "Deep Brain Stimulation places very thin electrodes",
                "line2": "in a precise target deep in the brain.",
                "t_start": 1.05,
                "t_end": 6.14
            },
            {
                "line1": "They connect to a small battery-powered device",
                "line2": "under the skin of the chest, similar to a heart pacemaker.",
                "t_start": 6.44,
                "t_end": 11.99
            }
        ]
    },
    {
        "id": 4,
        "image": r"scratch\dbs_scenes\scene4.jpg",
        "duration": 15.0,
        "frames": 450,
        "zoom": "min(1.0+0.04*on/450,1.04)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "ELECTRICAL REGULATION & RESULTS",
        "subtitles": [
            {
                "line1": "The device sends mild electrical pulses that help regulate",
                "line2": "abnormal brain signals, which can reduce tremor and stiffness.",
                "t_start": 1.08,
                "t_end": 8.03
            }
        ]
    }
]

print("=== STEP 1: RENDERING 4 SCENE CLIPS (65.0s TOTAL) ===")
clip_files = []

for sc in scenes:
    clip_path = os.path.join(out_dir, f"clip_{sc['id']}.mp4")
    clip_files.append(clip_path)
    print(f"[{sc['id']}/4] Rendering Scene {sc['id']}: {sc['title']} ({sc['duration']}s, {sc['frames']} frames)...")
    t0 = time.time()

    title_escaped = escape_ffmpeg_text(sc['title'])

    draw_filters = [
        "drawbox=x=80:y=130:w=5:h=46:color=#A88B5A:t=fill",
        "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='NUHAVI CLINICAL EXPLAINER':fontsize=15:fontcolor=#A88B5A:x=96:y=132",
        f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{title_escaped}':fontsize=27:fontcolor=white:x=96:y=154"
    ]

    # Add synchronized subtitles
    for sub in sc['subtitles']:
        s1 = escape_ffmpeg_text(sub['line1'])
        s2 = escape_ffmpeg_text(sub['line2'])
        t_start = sub['t_start']
        t_end = sub['t_end']
        enable_expr = f"between(t\\,{t_start:.2f}\\,{t_end:.2f})"

        if s2:
            draw_filters.extend([
                f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{s1}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=945:enable='{enable_expr}'",
                f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{s2}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=984:enable='{enable_expr}'"
            ])
        else:
            draw_filters.append(
                f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{s1}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=960:enable='{enable_expr}'"
            )

    draw_chain = ",".join(draw_filters)

    filter_complex = (
        f"[0:v]scale=1920:1080,zoompan=z='{sc['zoom']}':x='{sc['x']}':y='{sc['y']}':d={sc['frames']}:s=1920x1080:fps=30[bg];"
        f"[bg][1:v]overlay=0:0[with_hdr];"
        f"[with_hdr]{draw_chain}[v]"
    )

    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-i", sc["image"],
        "-loop", "1", "-i", header_overlay,
        "-filter_complex", filter_complex,
        "-map", "[v]",
        "-t", str(sc["duration"]),
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18",
        clip_path
    ]

    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"Error rendering Scene {sc['id']}:", r.stderr[-2000:])
        sys.exit(1)
    print(f"  -> Done in {time.time()-t0:.1f}s ({os.path.getsize(clip_path):,} bytes)")

print("\n=== STEP 2: CONCATENATING 4 CLIPS INTO 65-SECOND VIDEO TRACK ===")
concat_list_path = os.path.join(out_dir, "concat_list.txt")
with open(concat_list_path, "w", encoding="utf-8") as f:
    for c in clip_files:
        abs_c = os.path.abspath(c).replace("\\", "/")
        f.write(f"file '{abs_c}'\n")

video_track_path = os.path.join(out_dir, "video_track_65s.mp4")
cmd_concat = [
    ffmpeg, "-y",
    "-f", "concat", "-safe", "0",
    "-i", concat_list_path,
    "-c", "copy",
    video_track_path
]
subprocess.run(cmd_concat, check=True)
print(f"Concatenated video track created: {video_track_path} ({os.path.getsize(video_track_path):,} bytes)")

print("\n=== STEP 3: MUXING VIDEO TRACK WITH MASTER AUDIO ===")
cmd_mux = [
    ffmpeg, "-y",
    "-i", video_track_path,
    "-i", master_audio,
    "-map", "0:v:0",
    "-map", "1:a:0",
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest",
    final_mp4
]
subprocess.run(cmd_mux, check=True)
print(f"Final MP4 written to: {final_mp4} ({os.path.getsize(final_mp4):,} bytes)")

# Also copy to root for redundancy
import shutil
shutil.copyfile(final_mp4, root_mp4)
print(f"Copied to root: {root_mp4}")

# Final inspection
probe_cmd = [ffmpeg, "-i", final_mp4]
p = subprocess.run(probe_cmd, capture_output=True, text=True)
print("\n=== FINAL VIDEO VERIFICATION ===")
for line in p.stderr.splitlines():
    if "Duration:" in line or "Stream #" in line:
        print(" ", line.strip())
