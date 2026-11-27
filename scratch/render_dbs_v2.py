
"""
render_dbs_v2.py
Renders the reconstructed DBS video where:
1. Scene durations match the exact narration length.
2. Sentences have natural 0.20s pauses.
3. No artificial silence fills scene durations.
4. Subtitles appear and disappear in millisecond sync with narration.
"""
import os, sys, subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_neurology_header_overlay.png"
master_audio = r"scratch\dbs_audio\master_audio_v2.wav"
out_dir = r"scratch\dbs_clips_v2"
final_mp4 = r"public\videos\nuhavi-neurology-deep-brain-stimulation.mp4"
root_mp4 = r"nuhavi-neurology-deep-brain-stimulation.mp4"

os.makedirs(out_dir, exist_ok=True)

def escape_ffmpeg_text(text):
    if not text:
        return ""
    return text.replace("'", "’").replace(",", "\\,").replace(":", "\\:")

scenes = [
    {
        "id": 1,
        "image": r"scratch\dbs_scenes\scene1.jpg",
        "duration": 10.80,
        "frames": 324,
        "zoom": "min(1.0+0.04*on/324,1.04)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "UNDERSTANDING THE CONDITION",
        "subtitles": [
            {
                "line1": "In conditions like Parkinson's disease and essential tremor,",
                "line2": "abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.",
                "t_start": 0.35,
                "t_end": 10.60
            }
        ]
    },
    {
        "id": 2,
        "image": r"scratch\dbs_scenes\scene2.jpg",
        "duration": 7.23,
        "frames": 217,
        "zoom": "min(1.0+0.04*on/217,1.04)",
        "x": "iw*0.48-(iw/zoom/2)",
        "y": "ih*0.52-(ih/zoom/2)",
        "title": "WHEN MEDICINES BECOME LESS EFFECTIVE",
        "subtitles": [
            {
                "line1": "Medicines often help for many years.",
                "line2": "",
                "t_start": 0.00,
                "t_end": 2.40
            },
            {
                "line1": "But for some people,",
                "line2": "symptoms become harder to control over time.",
                "t_start": 2.60,
                "t_end": 7.02
            }
        ]
    },
    {
        "id": 3,
        "image": r"scratch\dbs_scenes\scene3.jpg",
        "duration": 12.45,
        "frames": 374,
        "zoom": "min(1.0+0.04*on/374,1.04)",
        "x": "iw*0.52-(iw/zoom/2)",
        "y": "ih*0.48-(ih/zoom/2)",
        "title": "HOW DBS IS IMPLANTED: THE SYSTEM",
        "subtitles": [
            {
                "line1": "Deep Brain Stimulation places very thin electrodes",
                "line2": "in a precise target deep in the brain.",
                "t_start": 0.00,
                "t_end": 5.66
            },
            {
                "line1": "They connect to a small battery-powered device under the skin of the chest,",
                "line2": "similar to a heart pacemaker.",
                "t_start": 5.86,
                "t_end": 12.25
            }
        ]
    },
    {
        "id": 4,
        "image": r"scratch\dbs_scenes\scene4.jpg",
        "duration": 11.02,
        "frames": 331,
        "zoom": "min(1.0+0.04*on/331,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "ELECTRICAL STIMULATION AND RESULTS",
        "subtitles": [
            {
                "line1": "The device sends mild electrical pulses that help regulate abnormal brain signals,",
                "line2": "which can reduce tremor and stiffness.",
                "t_start": 0.00,
                "t_end": 7.97
            },
            {
                "line1": "RESTORED ELECTRICAL REGULATION",
                "line2": "Normalizing neural firing · Visible tremor reduction",
                "t_start": 8.20,
                "t_end": 10.80
            }
        ]
    }
]

# Render each visual scene clip
clip_paths = []
for sc in scenes:
    cid = sc["id"]
    out_clip = os.path.join(out_dir, f"clip_{cid}.mp4")
    clip_paths.append(out_clip)
    
    frames = sc["frames"]
    zoom = sc["zoom"]
    x = sc["x"]
    y = sc["y"]
    title_esc = escape_ffmpeg_text(sc["title"])
    
    fc = [
        f"[0:v]scale=2160:1215,zoompan=z='{zoom}':x='{x}':y='{y}':d={frames}:s=1920x1080:fps=30[panned]",
        "[panned][1:v]overlay=0:0[with_hdr]",
        f"[with_hdr]drawbox=x=80:y=130:w=4:h=46:color=#A88B5A:t=fill,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='HOW DEEP BRAIN STIMULATION WORKS':fontsize=14:fontcolor=#A88B5A:x=94:y=132,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{title_esc}':fontsize=24:fontcolor=white:x=94:y=152[with_title]"
    ]
    
    current_label = "[with_title]"
    sub_count = 0
    for sub in sc["subtitles"]:
        sub_count += 1
        t_s = sub["t_start"]
        t_e = sub["t_end"]
        l1 = escape_ffmpeg_text(sub["line1"])
        l2 = escape_ffmpeg_text(sub["line2"])
        
        box_y = 945 if l2 else 965
        box_h = 70 if l2 else 45
        
        box_filter = f"drawbox=x=0:y={box_y}:w=1920:h={box_h}:color=black@0.65:t=fill:enable='between(t,{t_s},{t_e})'"
        
        if l2:
            text_filter = (
                f"drawtext=fontfile='C\\:/Windows/Fonts/calibrib.ttf':text='{l1}':fontsize=27:fontcolor=white:x=(w-text_w)/2:y=952:enable='between(t,{t_s},{t_e})',"
                f"drawtext=fontfile='C\\:/Windows/Fonts/calibrib.ttf':text='{l2}':fontsize=27:fontcolor=white:x=(w-text_w)/2:y=984:enable='between(t,{t_s},{t_e})'"
            )
        else:
            text_filter = (
                f"drawtext=fontfile='C\\:/Windows/Fonts/calibrib.ttf':text='{l1}':fontsize=27:fontcolor=white:x=(w-text_w)/2:y=972:enable='between(t,{t_s},{t_e})'"
            )
            
        next_label = f"[sub_{sub_count}]"
        fc.append(f"{current_label}{box_filter},{text_filter}{next_label}")
        current_label = next_label
        
    filter_graph = ";".join(fc)
    
    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-i", sc["image"],
        "-i", header_overlay,
        "-filter_complex", filter_graph,
        "-map", current_label,
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-frames:v", str(frames),
        "-r", "30",
        out_clip
    ]
    
    print(f"Rendering Clip {cid} ({frames} frames, {sc['duration']}s)...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error on Clip {cid}:", res.stderr)
        sys.exit(1)

# Render Scene 5: Clean closing title card (3.50s = 105 frames)
clip_5 = os.path.join(out_dir, "clip_5.mp4")
clip_paths.append(clip_5)
c5_filter = (
    "color=c=#0A1830:s=1920x1080:d=3.5:r=30[bg];"
    "[bg]drawbox=x=860:y=340:w=200:h=6:color=#A88B5A:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='NUHAVI HEALTH':fontsize=46:fontcolor=white:x=(w-text_w)/2:y=370,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Transforming Specialised Care in India':fontsize=22:fontcolor=#A88B5A:x=(w-text_w)/2:y=432,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='www.nuhavi.com':fontsize=22:fontcolor=#CBD5E1:x=(w-text_w)/2:y=490,"
    "drawbox=x=480:y=620:w=960:h=1:color=#1E293B:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Educational medical animation. Consult a qualified neurologist or neurosurgeon for clinical advice.':fontsize=17:fontcolor=#64748B:x=(w-text_w)/2:y=645,"
    "fade=t=out:st=2.7:d=0.8[outv]"
)

cmd_c5 = [
    ffmpeg, "-y",
    "-f", "lavfi", "-i", c5_filter,
    "-map", "[outv]",
    "-c:v", "libx264",
    "-preset", "veryfast",
    "-crf", "18",
    "-pix_fmt", "yuv420p",
    "-frames:v", "105",
    "-r", "30",
    clip_5
]
print("Rendering Clip 5 (Ending card, 105 frames, 3.5s)...")
res5 = subprocess.run(cmd_c5, capture_output=True, text=True)
if res5.returncode != 0:
    print("Error on Clip 5:", res5.stderr)
    sys.exit(1)

# Concatenate all clips and mux master audio
concat_list = os.path.join(out_dir, "concat_list.txt")
with open(concat_list, "w") as f:
    for cp in clip_paths:
        f.write(f"file '{os.path.abspath(cp)}'\n")

print("Concatenating and muxing final video...")
cmd_final = [
    ffmpeg, "-y",
    "-f", "concat", "-safe", "0", "-i", concat_list,
    "-i", master_audio,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "48000",
    "-shortest",
    final_mp4
]

res_final = subprocess.run(cmd_final, capture_output=True, text=True)
if res_final.returncode != 0:
    print("Error concatenating:", res_final.stderr)
    sys.exit(1)

# Also copy to root
import shutil
shutil.copyfile(final_mp4, root_mp4)
print(f"SUCCESS! Output created: {final_mp4} ({os.path.getsize(final_mp4)} bytes)")
print(f"Copied to root: {root_mp4}")
