"""
render_bmt_video.py
Renders the complete 3D medical explainer video:
"How Bone Marrow Transplantation Works"
"""
import os, sys, subprocess, shutil

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_bmt_header_overlay.png"
master_audio = r"scratch\bmt_audio\master_audio_bmt.wav"
out_dir = r"scratch\bmt_clips"
final_mp4 = r"public\videos\nuhavi-bone-marrow-transplant.mp4"
root_mp4 = r"nuhavi-bone-marrow-transplant.mp4"

os.makedirs(out_dir, exist_ok=True)

def escape_ffmpeg_text(text):
    if not text:
        return ""
    return text.replace("'", "’").replace(",", "\\,").replace(":", "\\:")

scenes = [
    {
        "id": 1,
        "image": r"scratch\bmt_scenes\scene1.jpg",
        "duration": 6.600,
        "frames": 198,
        "zoom": "min(1.0+0.03*on/198,1.03)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "WHAT IS BONE MARROW?",
        "subtitles": [
            {
                "line1": "Inside your bones is bone marrow,",
                "line2": "a soft tissue that makes all your blood cells.",
                "t_start": 0.35,
                "t_end": 6.51
            }
        ]
    },
    {
        "id": 2,
        "image": r"scratch\bmt_scenes\scene2.jpg",
        "duration": 7.800,
        "frames": 234,
        "zoom": "min(1.0+0.03*on/234,1.03)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.48-(ih/zoom/2)",
        "title": "DISEASED BONE MARROW",
        "subtitles": [
            {
                "line1": "In some blood cancers and blood disorders,",
                "line2": "the bone marrow becomes diseased or stops working properly.",
                "t_start": 0.10,
                "t_end": 7.68
            }
        ]
    },
    {
        "id": 3,
        "image": r"scratch\bmt_scenes\scene3.jpg",
        "duration": 10.700,
        "frames": 321,
        "zoom": "min(1.0+0.04*on/321,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "STEM CELL SOURCES: AUTOLOGOUS & ALLOGENEIC",
        "subtitles": [
            {
                "line1": "A bone marrow transplant replaces it with healthy stem cells,",
                "line2": "either the patient’s own, collected earlier, or cells from a matched donor.",
                "t_start": 0.09,
                "t_end": 10.60
            }
        ]
    },
    {
        "id": 4,
        "image": r"scratch\bmt_scenes\scene4.jpg",
        "duration": 7.200,
        "frames": 216,
        "zoom": "min(1.0+0.03*on/216,1.03)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.48-(ih/zoom/2)",
        "title": "CONDITIONING CHEMOTHERAPY",
        "subtitles": [
            {
                "line1": "First, high-dose chemotherapy clears the diseased marrow",
                "line2": "and makes space for the new cells.",
                "t_start": 0.10,
                "t_end": 7.12
            }
        ]
    },
    {
        "id": 5,
        "image": r"scratch\bmt_scenes\scene5.jpg",
        "duration": 9.000,
        "frames": 270,
        "zoom": "min(1.0+0.04*on/270,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.48-(ih/zoom/2)",
        "title": "STEM CELL INFUSION & HOMING",
        "subtitles": [
            {
                "line1": "The healthy stem cells are then given through a drip, like a blood transfusion.",
                "line2": "They travel to the bones on their own.",
                "t_start": 0.12,
                "t_end": 8.90
            }
        ]
    },
    {
        "id": 6,
        "image": r"scratch\bmt_scenes\scene6.jpg",
        "duration": 12.300,
        "frames": 369,
        "zoom": "min(1.0+0.04*on/369,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "ENGRAFTMENT & PROTECTIVE CARE",
        "subtitles": [
            {
                "line1": "Over two to four weeks, the new cells settle in and start making blood again.",
                "line2": "During this time, patients stay in a protective room to avoid infection.",
                "t_start": 0.10,
                "t_end": 12.18
            }
        ]
    },
    {
        "id": 7,
        "image": r"scratch\bmt_scenes\scene7.jpg",
        "duration": 12.200,
        "frames": 366,
        "zoom": "min(1.0+0.04*on/366,1.04)",
        "x": "iw*0.50-(iw/zoom/2)",
        "y": "ih*0.50-(ih/zoom/2)",
        "title": "RECOVERY & COMPREHENSIVE FOLLOW-UP",
        "subtitles": [
            {
                "line1": "Recovery continues for months, with close follow-up.",
                "line2": "Your transplant team will guide you at every step.",
                "t_start": 0.08,
                "t_end": 8.66
            },
            {
                "line1": "HEMATOPOIETIC RECONSTITUTION COMPLETE",
                "line2": "Regular outpatient follow-up · Multidisciplinary clinical transplant care",
                "t_start": 8.90,
                "t_end": 12.00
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
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='HOW BONE MARROW TRANSPLANTATION WORKS':fontsize=14:fontcolor=#A88B5A:x=94:y=132,"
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

# Clip 8: Closing card (3.50s = 105 frames)
clip_8 = os.path.join(out_dir, "clip_8.mp4")
clip_paths.append(clip_8)
c8_vf = (
    "drawbox=x=860:y=340:w=200:h=6:color=#A88B5A:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='NUHAVI HEALTH':fontsize=46:fontcolor=white:x=(w-text_w)/2:y=370,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Transforming Specialised Care in India':fontsize=22:fontcolor=#A88B5A:x=(w-text_w)/2:y=432,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='www.nuhavi.com':fontsize=22:fontcolor=#CBD5E1:x=(w-text_w)/2:y=490,"
    "drawbox=x=480:y=620:w=960:h=1:color=#1E293B:t=fill,"
    "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Educational medical animation. Consult a qualified bone marrow transplant specialist for clinical advice.':fontsize=17:fontcolor=#64748B:x=(w-text_w)/2:y=645,"
    "fade=t=out:st=2.7:d=0.8"
)

cmd_c8 = [
    ffmpeg, "-y",
    "-f", "lavfi", "-i", "color=c=#0A1830:s=1920x1080:d=3.5:r=30",
    "-vf", c8_vf,
    "-c:v", "libx264",
    "-preset", "veryfast",
    "-crf", "18",
    "-pix_fmt", "yuv420p",
    "-frames:v", "105",
    "-r", "30",
    clip_8
]
print("Rendering Clip 8 (Ending card, 105 frames, 3.5s)...")
res8 = subprocess.run(cmd_c8, capture_output=True, text=True)
if res8.returncode != 0:
    print("Error on Clip 8:", res8.stderr)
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
