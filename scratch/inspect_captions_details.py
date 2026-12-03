import os
import zipfile

user_upload_dir = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded"

zips = [
    ("AYUSH-Wellness", "media_1795875248494_756c08b9.zip"),
    ("Laparoscopic-Surgery", "media_1795875248496_736d774f.zip"),
    ("Cosmetic-Surgery", "media_1795875248503_ec369bc6.zip"),
    ("Hair-Transplant", "media_1795875248505_5a2a4eef.zip"),
    ("Dental-Implants", "media_1795875248509_4096b895.zip"),
    ("Angioplasty", "media_1795875248510_5aeca7a8.zip"),
    ("MIS-Spine", "media_1795875248513_02f3a4a6.zip"),
    ("DBS", "media_1795875248516_3608f348.zip"),
    ("CAR-T", "media_1795875248538_33a08241.zip"),
    ("IVF", "media_1795875248538_7967571a.zip"),
    ("Liver-Transplant", "media_1795875248538_7aeb089c.zip"),
    ("BMT", "media_1795875248539_2dab7a7f.zip"),
    ("Kidney-Transplant", "media_1795875248539_9ccdf9d5.zip"),
    ("Knee-Hip", "media_1795875248540_47006bdf.zip"),
    ("Chemo-Radiation", "media_1795875248543_e728b03b.zip"),
]

for topic, zname in zips:
    zpath = os.path.join(user_upload_dir, zname)
    with zipfile.ZipFile(zpath, 'r') as z:
        print(f"\n=== {topic} ({zname}) ===")
        for info in z.infolist():
            print(f"  {info.filename} ({info.file_size} bytes)")
            # If not .srt, let's print content
            if not info.filename.endswith('.srt'):
                content = z.read(info.filename)
                print(f"    NON-SRT content preview: {content[:200]}")
            else:
                # read first 2 lines of srt
                content = z.read(info.filename).decode('utf-8', errors='ignore')
                first_lines = [l.strip() for l in content.splitlines() if l.strip()][:4]
                print(f"    Sample: {first_lines}")
