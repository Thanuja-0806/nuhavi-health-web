import os, glob, subprocess, json

ffmpeg = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

videos = [
    {
        "id": "script-02",
        "file": "public/videos/nuhavi-cardiology-angioplasty-stenting.mp4",
        "vtt": "public/videos/nuhavi-cardiology-angioplasty-stenting.vtt",
        "poster": "public/videos/poster-nuhavi-cardiology-angioplasty-stenting.jpg",
        "specialty": "Cardiology",
        "title": "How Angioplasty and Stenting Work"
    },
    {
        "id": "script-03",
        "file": "public/videos/nuhavi-oncology-car-t-cell-therapy.mp4",
        "vtt": "public/videos/nuhavi-oncology-car-t-cell-therapy.vtt",
        "poster": "public/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg",
        "specialty": "Oncology",
        "title": "How CAR-T Cell Therapy Works"
    },
    {
        "id": "script-04",
        "file": "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
        "vtt": "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt",
        "poster": "public/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg",
        "specialty": "Oncology",
        "title": "How Chemotherapy and Radiation Therapy Work"
    },
    {
        "id": "script-05",
        "file": "public/videos/nuhavi-neurology-deep-brain-stimulation.mp4",
        "vtt": "public/videos/nuhavi-neurology-deep-brain-stimulation.vtt",
        "poster": "public/videos/poster-nuhavi-neurology-deep-brain-stimulation.jpg",
        "specialty": "Neurology",
        "title": "How Deep Brain Stimulation Works"
    },
    {
        "id": "script-06",
        "file": "public/videos/nuhavi-orthopedics-knee-hip-replacement.mp4",
        "vtt": "public/videos/nuhavi-orthopedics-knee-hip-replacement.vtt",
        "poster": "public/videos/poster-nuhavi-orthopedics-knee-hip-replacement.jpg",
        "specialty": "Orthopedics",
        "title": "How Knee and Hip Replacement Surgery Works"
    },
    {
        "id": "script-07",
        "file": "public/videos/nuhavi-spine-minimally-invasive-surgery.mp4",
        "vtt": "public/videos/nuhavi-spine-minimally-invasive-surgery.vtt",
        "poster": "public/videos/poster-nuhavi-spine-minimally-invasive-surgery.jpg",
        "specialty": "Spine Surgery",
        "title": "How Minimally Invasive Spine Surgery Works"
    },
    {
        "id": "script-08",
        "file": "public/videos/nuhavi-ivf-treatment.mp4",
        "vtt": "public/videos/nuhavi-ivf-treatment.vtt",
        "poster": "public/videos/poster-nuhavi-ivf-treatment.jpg",
        "specialty": "IVF & Reproductive Medicine",
        "title": "How IVF and Embryo Transfer Work"
    },
    {
        "id": "script-09",
        "file": "public/videos/nuhavi-bone-marrow-transplant.mp4",
        "vtt": "public/videos/nuhavi-bone-marrow-transplant.vtt",
        "poster": "public/videos/poster-nuhavi-bone-marrow-transplant.jpg",
        "specialty": "Bone Marrow Transplant",
        "title": "How Bone Marrow Transplantation Works"
    },
    {
        "id": "script-10",
        "file": "public/videos/nuhavi-kidney-transplant.mp4",
        "vtt": "public/videos/nuhavi-kidney-transplant.vtt",
        "poster": "public/videos/poster-nuhavi-kidney-transplant.jpg",
        "specialty": "Kidney Transplant",
        "title": "How Kidney Transplantation Works"
    }
]

print(f"{'ID':<10} | {'EXISTS':<6} | {'SIZE (MB)':<10} | {'VTT':<5} | {'POSTER':<6} | {'TITLE'}")
print("-" * 75)
for v in videos:
    ex = os.path.exists(v['file'])
    sz = f"{os.path.getsize(v['file'])/(1024*1024):.2f}" if ex else "0.00"
    vtt_ex = "YES" if os.path.exists(v['vtt']) else "NO"
    pos_ex = "YES" if os.path.exists(v['poster']) else "NO"
    print(f"{v['id']:<10} | {str(ex):<6} | {sz:<10} | {vtt_ex:<5} | {pos_ex:<6} | {v['title']}")

with open('scratch/audit_report.json', 'w') as f:
    json.dump(videos, f, indent=2)
print("\nAudit list written to scratch/audit_report.json")
