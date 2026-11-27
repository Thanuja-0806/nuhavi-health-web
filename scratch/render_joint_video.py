
"""
render_joint_video.py
Renders the complete 3D medical explainer video:
"How Knee and Hip Replacement Surgery Works"
"""
import os, sys, subprocess, shutil

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_orthopedics_header_overlay.png"
master_audio = r"scratch\joint_audio\master_audio_joint.wav"
out_dir = r"scratch\joint_clips"
final_mp4 = r"public\videos\nuhavi-orthopedics-knee-hip-replacement.mp4"
root_mp4 = r"nuhavi-orthopedics-knee-hip-replacement.mp4"

os.makedirs(out_dir, exist_ok=True)

def escape_ffmpeg_text(text):
    if not text:
        return ""
    return text.replace("'", "’").replace(",", "\\,").replace(":", "\\:")

scenes = [
    {
        "id": 1,
        "image": r"scratch\joint_scenes\scene1.jpg",
        "duration": 12.25,
        "frames": 368,
        "zoom": "min(1.0+0.04*on/368,1.04)",
        "x": "iw*0.42+iw*0.16*(on/368)-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "HEALTHY JOINT VS OSTEOARTHRITIS",
        "subtitles": [
            {
                "line1": "Healthy joints are covered with smooth cartilage.",
                "line2": "In arthritis, this cartilage wears away and bone rubs on bone, causing pain and stiffness.",
                "t_start": 0.35,
                "t_end": 12.05
            }
        ]
    },
    {
        "id": 2,
        "image": r"scratch\joint_scenes\scene2.jpg",
        "duration": 11.42,
        "frames": 343,
        "zoom": "min(1.0+0.04*on/343,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.48-(ih/zoom/2)",
        "title": "TOTAL KNEE REPLACEMENT SURGERY",
        "subtitles": [
            {
                "line1": "In a knee replacement, the surgeon removes the damaged surfaces of the thigh and shin bones",
                "line2": "and fits smooth metal parts with a plastic spacer in between.",
                "t_start": 0.00,
                "t_end": 11.22
            }
        ]
    },
    {
        "id": 3,
        "image": r"scratch\joint_scenes\scene3.jpg",
        "duration": 10.18,
        "frames": 306,
        "zoom": "min(1.0+0.04*on/306,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.46-(ih/zoom/2)",
        "title": "TOTAL HIP REPLACEMENT SURGERY",
        "subtitles": [
            {
                "line1": "In a hip replacement, the worn ball and socket are replaced with a new socket in the pelvis",
                "line2": "and a ball on a stem fitted into the thigh bone.",
                "t_start": 0.00,
                "t_end": 9.98
            }
        ]
    },
    {
        "id": 4,
        "image": r"scratch\joint_scenes\scene4.jpg",
        "duration": 5.65,
        "frames": 170,
        "zoom": "min(1.0+0.03*on/170,1.03)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "RESTORED JOINT MOBILITY & ALIGNMENT",
        "subtitles": [
            {
                "line1": "RESTORED JOINT MOBILITY & ALIGNMENT",
                "line2": "Smooth low-friction articulation · Relief from chronic joint pain",
                "t_start": 0.30,
                "t_end": 5.35
            }
        ]
    }
]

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
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='HOW KNEE & HIP REPLACEMENT WORKS':fontsize=14:fontcolor=#A88B5A:x=94:y=132,"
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

# Clip 5: Closing card (3.50s = 105 frames)
clip_5 = os.path.join(out_dir, "clip_5.mp4")
clip_paths.append(clip_5)
c5_vf = (
    "drawbox=x=860:y=340:w=200:h=6:color=#A88B5A:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='NUHAVI HEALTH':fontsize=46:fontcolor=white:x=(w-text_w)/2:y=370,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Transforming Specialised Care in India':fontsize=22:fontcolor=#A88B5A:x=(w-text_w)/2:y=432,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='www.nuhavi.com':fontsize=22:fontcolor=#CBD5E1:x=(w-text_w)/2:y=490,"
    "drawbox=x=480:y=620:w=960:h=1:color=#1E293B:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Educational medical animation. Consult a qualified orthopedic surgeon for clinical advice.':fontsize=17:fontcolor=#64748B:x=(w-text_w)/2:y=645,"
    "fade=t=out:st=2.7:d=0.8"
)

cmd_c5 = [
    ffmpeg, "-y",
    "-f", "lavfi", "-i", "color=c=#0A1830:s=1920x1080:d=3.5:r=30",
    "-vf", c5_vf,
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

# Concat
concat_list = os.path.join(out_dir, "concat_list.txt")
with open(concat_list, "w") as f:
    for cp in clip_paths:
        f.write(f"file '{os.path.abspath(cp)}'\n")

print("Concatenating clips and muxing audio...")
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

shutil.copyfile(final_mp4, root_mp4)
print(f"SUCCESS! Output created: {final_mp4} ({os.path.getsize(final_mp4)} bytes)")
print(f"Copied to root: {root_mp4}")
