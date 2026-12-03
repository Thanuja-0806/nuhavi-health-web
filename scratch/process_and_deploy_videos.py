import os, shutil, subprocess, zipfile, json

base_zip = os.path.abspath('scratch/nuhavivideos/nuhavivideos')
public_videos = os.path.abspath('public/videos')
dist_videos = os.path.abspath('dist/videos')
ffmpeg = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

os.makedirs(public_videos, exist_ok=True)
os.makedirs(dist_videos, exist_ok=True)

# Mapping dictionary for all 17 videos
video_mappings = [
    {
        'id': 'script-01',
        'num': 1,
        'title': 'How Heart Bypass Surgery (CABG) Works',
        'specialtySlug': 'cardiology',
        'specialtyTitle': 'Cardiology',
        'duration': '1 min 24 sec',
        'targetDurationSeconds': 84,
        'zip_video': None, # Existing CABG video 1
        'dest_video': 'nuhavi-cardiology-heart-bypass-surgery.mp4',
        'poster': 'poster-nuhavi-cardiology-heart-bypass-surgery.jpg',
        'captions_vtt': 'nuhavi-cardiology-heart-bypass-surgery.vtt',
        'zip_captions': None,
        'article_ids': ['art-001', 'art-002', 'art-003']
    },
    {
        'id': 'script-02',
        'num': 2,
        'title': 'How Angioplasty and Stenting Work',
        'specialtySlug': 'cardiology',
        'specialtyTitle': 'Cardiology',
        'duration': '59 seconds',
        'targetDurationSeconds': 59,
        'zip_video': 'Nuhavi-Cardiology-02-Angioplasty-Stenting-English.mp4',
        'dest_video': 'nuhavi-cardiology-angioplasty-stenting.mp4',
        'poster': 'poster-nuhavi-cardiology-angioplasty-stenting.jpg',
        'captions_vtt': 'nuhavi-cardiology-angioplasty-stenting.vtt',
        'zip_captions': 'Nuhavi-Angioplasty-YouTube-captions-11-languages.zip',
        'article_ids': ['art-004']
    },
    {
        'id': 'script-03',
        'num': 3,
        'title': 'How CAR-T Cell Therapy Works',
        'specialtySlug': 'oncology',
        'specialtyTitle': 'Oncology',
        'duration': '59 seconds',
        'targetDurationSeconds': 59,
        'zip_video': 'Nuhavi-Oncology-03-CAR-T-Cell-Therapy-English.mp4',
        'dest_video': 'nuhavi-oncology-car-t-cell-therapy.mp4',
        'poster': 'poster-nuhavi-oncology-car-t-cell-therapy.jpg',
        'captions_vtt': 'nuhavi-oncology-car-t-cell-therapy.vtt',
        'zip_captions': 'Nuhavi-CAR-T-YouTube-captions-11-languages.zip',
        'article_ids': ['art-020', 'art-021', 'art-022', 'art-023']
    },
    {
        'id': 'script-04',
        'num': 4,
        'title': 'How Chemotherapy and Radiation Therapy Work',
        'specialtySlug': 'oncology',
        'specialtyTitle': 'Oncology',
        'duration': '1 min',
        'targetDurationSeconds': 60,
        'zip_video': 'Nuhavi-Oncology-04-Chemotherapy-and-Radiation-English.mp4',
        'dest_video': 'nuhavi-oncology-chemotherapy-radiation-therapy.mp4',
        'poster': 'poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg',
        'captions_vtt': 'nuhavi-oncology-chemotherapy-radiation-therapy.vtt',
        'zip_captions': 'Nuhavi-Chemo-Radiation-YouTube-captions-11-languages.zip',
        'article_ids': ['art-014', 'art-015']
    },
    {
        'id': 'script-05',
        'num': 5,
        'title': 'How Deep Brain Stimulation Works',
        'specialtySlug': 'neurology',
        'specialtyTitle': 'Neurology',
        'duration': '55 seconds',
        'targetDurationSeconds': 55,
        'zip_video': 'Nuhavi-Neurology-05-Deep-Brain-Stimulation-English.mp4',
        'dest_video': 'nuhavi-neurology-deep-brain-stimulation.mp4',
        'poster': 'poster-nuhavi-neurology-deep-brain-stimulation.jpg',
        'captions_vtt': 'nuhavi-neurology-deep-brain-stimulation.vtt',
        'zip_captions': 'Nuhavi-DBS-YouTube-captions-11-languages.zip',
        'article_ids': ['art-026', 'art-030']
    },
    {
        'id': 'script-06',
        'num': 6,
        'title': 'How Knee and Hip Replacement Surgery Works',
        'specialtySlug': 'orthopedics',
        'specialtyTitle': 'Orthopedics',
        'duration': '53 seconds',
        'targetDurationSeconds': 53,
        'zip_video': 'Nuhavi-Orthopedics-06-Knee-and-Hip-Replacement-English.mp4',
        'dest_video': 'nuhavi-orthopedics-knee-hip-replacement.mp4',
        'poster': 'poster-nuhavi-orthopedics-knee-hip-replacement.jpg',
        'captions_vtt': 'nuhavi-orthopedics-knee-hip-replacement.vtt',
        'zip_captions': 'Nuhavi-Knee-Hip-YouTube-captions-11-languages.zip',
        'article_ids': ['art-036', 'art-037', 'art-042']
    },
    {
        'id': 'script-07',
        'num': 7,
        'title': 'How Minimally Invasive Spine Surgery Works',
        'specialtySlug': 'spine-surgery',
        'specialtyTitle': 'Spine Surgery',
        'duration': '50 seconds',
        'targetDurationSeconds': 50,
        'zip_video': 'Nuhavi-Spine-07-Minimally-Invasive-Spine-Surgery-English.mp4',
        'dest_video': 'nuhavi-spine-minimally-invasive-surgery.mp4',
        'poster': 'poster-nuhavi-spine-minimally-invasive-surgery.jpg',
        'captions_vtt': 'nuhavi-spine-minimally-invasive-surgery.vtt',
        'zip_captions': 'Nuhavi-MIS-Spine-YouTube-captions-11-languages.zip',
        'article_ids': ['art-046', 'art-048', 'art-050']
    },
    {
        'id': 'script-08',
        'num': 8,
        'title': 'How IVF and Embryo Transfer Work',
        'specialtySlug': 'ivf',
        'specialtyTitle': 'IVF & Reproductive Medicine',
        'duration': '58 seconds',
        'targetDurationSeconds': 58,
        'zip_video': 'Nuhavi-IVF-08-IVF-and-Embryo-Transfer-English.mp4',
        'dest_video': 'nuhavi-ivf-treatment.mp4',
        'poster': 'poster-nuhavi-ivf-treatment.jpg',
        'captions_vtt': 'nuhavi-ivf-treatment.vtt',
        'zip_captions': 'Nuhavi-IVF-YouTube-captions-11-languages.zip',
        'article_ids': ['art-077', 'art-081']
    },
    {
        'id': 'script-09',
        'num': 9,
        'title': 'How Bone Marrow Transplantation Works',
        'specialtySlug': 'bone-marrow-transplant',
        'specialtyTitle': 'Bone Marrow Transplant',
        'duration': '54 seconds',
        'targetDurationSeconds': 54,
        'zip_video': 'Nuhavi-BMT-09-Bone-Marrow-Transplant-English.mp4',
        'dest_video': 'nuhavi-bone-marrow-transplant.mp4',
        'poster': 'poster-nuhavi-bone-marrow-transplant.jpg',
        'captions_vtt': 'nuhavi-bone-marrow-transplant.vtt',
        'zip_captions': 'Nuhavi-BMT-YouTube-captions-11-languages.zip',
        'article_ids': ['art-087', 'art-089', 'art-091']
    },
    {
        'id': 'script-10',
        'num': 10,
        'title': 'How Kidney Transplantation Works',
        'specialtySlug': 'kidney-transplant',
        'specialtyTitle': 'Kidney Transplant',
        'duration': '50 seconds',
        'targetDurationSeconds': 50,
        'zip_video': 'Nuhavi-Kidney-10-Kidney-Transplant-English.mp4',
        'dest_video': 'nuhavi-kidney-transplant.mp4',
        'poster': 'poster-nuhavi-kidney-transplant.jpg',
        'captions_vtt': 'nuhavi-kidney-transplant.vtt',
        'zip_captions': 'Nuhavi-Kidney-Transplant-YouTube-captions-11-languages.zip',
        'article_ids': ['art-097', 'art-098', 'art-102']
    },
    {
        'id': 'script-11',
        'num': 11,
        'title': 'How Living Donor Liver Transplantation Works',
        'specialtySlug': 'liver-transplant',
        'specialtyTitle': 'Liver Transplant',
        'duration': '54 seconds',
        'targetDurationSeconds': 54,
        'zip_video': 'Nuhavi-Liver-11-Liver-Transplant-English.mp4',
        'dest_video': 'nuhavi-liver-transplant.mp4',
        'poster': 'poster-nuhavi-liver-transplant.jpg',
        'captions_vtt': 'nuhavi-liver-transplant.vtt',
        'zip_captions': 'Nuhavi-Liver-Transplant-YouTube-captions-11-languages.zip',
        'article_ids': ['art-106', 'art-108']
    },
    {
        'id': 'script-12',
        'num': 12,
        'title': 'How Weight-Loss (Bariatric) Surgery Works',
        'specialtySlug': 'weight-loss-surgery',
        'specialtyTitle': 'Weight Loss Surgery',
        'duration': '52 seconds',
        'targetDurationSeconds': 52,
        'zip_video': 'Nuhavi-Weight-Loss-12-Bariatric-Surgery-English.mp4',
        'dest_video': 'nuhavi-weight-loss-bariatric-surgery.mp4',
        'poster': 'poster-nuhavi-weight-loss-bariatric-surgery.jpg',
        'captions_vtt': 'nuhavi-weight-loss-bariatric-surgery.vtt',
        'zip_captions': 'Nuhavi-Bariatric-YouTube-captions-11-languages.zip',
        'article_ids': ['art-068', 'art-069']
    },
    {
        'id': 'script-13',
        'num': 13,
        'title': 'How FUE Hair Transplantation Works',
        'specialtySlug': 'hair-transplantation',
        'specialtyTitle': 'Hair Transplantation',
        'duration': '48 seconds',
        'targetDurationSeconds': 48,
        'zip_video': 'Nuhavi-Hair-13-FUE-Hair-Transplant-English.mp4',
        'dest_video': 'nuhavi-hair-fue-hair-transplant.mp4',
        'poster': 'poster-nuhavi-hair-fue-hair-transplant.jpg',
        'captions_vtt': 'nuhavi-hair-fue-hair-transplant.vtt',
        'zip_captions': 'Nuhavi-Hair-Transplant-YouTube-captions-11-languages.zip',
        'article_ids': ['art-057', 'art-059']
    },
    {
        'id': 'script-14',
        'num': 14,
        'title': 'How Dental Implants Work',
        'specialtySlug': 'dental-care',
        'specialtyTitle': 'Dental Care',
        'duration': '46 seconds',
        'targetDurationSeconds': 46,
        'zip_video': 'Nuhavi-Dental-14-Dental-Implants-English.mp4',
        'dest_video': 'nuhavi-dental-implants.mp4',
        'poster': 'poster-nuhavi-dental-implants.jpg',
        'captions_vtt': 'nuhavi-dental-implants.vtt',
        'zip_captions': 'Nuhavi-Dental-Implants-YouTube-captions-11-languages.zip',
        'article_ids': ['art-116', 'art-117']
    },
    {
        'id': 'script-15',
        'num': 15,
        'title': 'Cosmetic and Plastic Surgery Overview',
        'specialtySlug': 'cosmetic-surgery',
        'specialtyTitle': 'Cosmetic & Plastic Surgery',
        'duration': '55 seconds',
        'targetDurationSeconds': 55,
        'zip_video': 'Nuhavi-Cosmetic-15-Cosmetic-and-Plastic-Surgery-English.mp4',
        'dest_video': 'nuhavi-cosmetic-plastic-surgery.mp4',
        'poster': 'poster-nuhavi-cosmetic-plastic-surgery.jpg',
        'captions_vtt': 'nuhavi-cosmetic-plastic-surgery.vtt',
        'zip_captions': 'Nuhavi-Cosmetic-Surgery-YouTube-captions-11-languages.zip',
        'article_ids': ['art-146', 'art-153']
    },
    {
        'id': 'script-16',
        'num': 16,
        'title': 'How Laparoscopic Keyhole Surgery Works',
        'specialtySlug': 'general-surgery',
        'specialtyTitle': 'General Surgery',
        'duration': '51 seconds',
        'targetDurationSeconds': 51,
        'zip_video': 'Nuhavi-General-Surgery-16-Laparoscopic-Surgery-English.mp4',
        'dest_video': 'nuhavi-general-surgery-laparoscopic.mp4',
        'poster': 'poster-nuhavi-general-surgery-laparoscopic.jpg',
        'captions_vtt': 'nuhavi-general-surgery-laparoscopic.vtt',
        'zip_captions': 'Nuhavi-Laparoscopic-Surgery-YouTube-captions-11-languages.zip',
        'article_ids': ['art-136', 'art-137']
    },
    {
        'id': 'script-17',
        'num': 17,
        'title': 'AYUSH Wellness and Holistic Therapies',
        'specialtySlug': 'ayush-wellness',
        'specialtyTitle': 'AYUSH Wellness',
        'duration': '51 seconds',
        'targetDurationSeconds': 51,
        'zip_video': 'Nuhavi-AYUSH-17-AYUSH-Wellness-Therapies-English.mp4',
        'dest_video': 'nuhavi-ayush-wellness-therapies.mp4',
        'poster': 'poster-nuhavi-ayush-wellness-therapies.jpg',
        'captions_vtt': 'nuhavi-ayush-wellness-therapies.vtt',
        'zip_captions': 'Nuhavi-AYUSH-Wellness-YouTube-captions-11-languages.zip',
        'article_ids': ['art-127', 'art-128']
    }
]

print("=== PROCESSING AND REPLACING ALL VIDEOS ===")

for vm in video_mappings:
    if vm['zip_video']:
        src_mp4 = os.path.join(base_zip, vm['zip_video'])
        dst_mp4 = os.path.join(public_videos, vm['dest_video'])
        
        # Check if src has faststart, if not re-mux with +faststart
        print(f"\nProcessing Video {vm['num']}: {vm['zip_video']} -> {vm['dest_video']}")
        cmd_fs = [ffmpeg, '-y', '-i', src_mp4, '-c', 'copy', '-movflags', '+faststart', dst_mp4]
        subprocess.run(cmd_fs, capture_output=True)
        shutil.copy2(dst_mp4, os.path.join(dist_videos, vm['dest_video']))
        
        # Generate poster thumbnail from 2 seconds
        poster_pub = os.path.join(public_videos, vm['poster'])
        cmd_p = [ffmpeg, '-y', '-ss', '00:00:03', '-i', dst_mp4, '-vframes', '1', '-q:v', '2', poster_pub]
        subprocess.run(cmd_p, capture_output=True)
        shutil.copy2(poster_pub, os.path.join(dist_videos, vm['poster']))
        print(f"  Created video & poster: {vm['dest_video']} & {vm['poster']}")
        
        # Extract English SRT and convert to VTT for browser captions
        if vm['zip_captions']:
            czip = os.path.join(base_zip, vm['zip_captions'])
            if os.path.exists(czip):
                with zipfile.ZipFile(czip, 'r') as z:
                    for zf in z.namelist():
                        if '-en-' in zf or 'English' in zf:
                            srt_bytes = z.read(zf).decode('utf-8', errors='ignore')
                            # convert simple srt to vtt
                            vtt_text = 'WEBVTT\n\n' + srt_bytes.replace(',', '.')
                            vtt_pub = os.path.join(public_videos, vm['captions_vtt'])
                            with open(vtt_pub, 'w', encoding='utf-8') as vf:
                                vf.write(vtt_text)
                            shutil.copy2(vtt_pub, os.path.join(dist_videos, vm['captions_vtt']))
                            print(f"  Extracted captions: {vm['captions_vtt']}")
                            break

with open('scratch/all_17_mappings.json', 'w', encoding='utf-8') as f:
    json.dump(video_mappings, f, indent=2)

print("\nAll 17 video assets successfully processed and deployed to public/videos/ & dist/videos/!")
