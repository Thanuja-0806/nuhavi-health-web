import os
import zipfile
import re

user_upload_dir = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded"
dest_subtitles_dir = "public/subtitles"
os.makedirs(dest_subtitles_dir, exist_ok=True)

topic_zips = [
    ("ayush-wellness", "media_1795875248494_756c08b9.zip"),
    ("laparoscopic-surgery", "media_1795875248496_736d774f.zip"),
    ("cosmetic-surgery", "media_1795875248503_ec369bc6.zip"),
    ("hair-transplant", "media_1795875248505_5a2a4eef.zip"),
    ("dental-implants", "media_1795875248509_4096b895.zip"),
    ("angioplasty-stenting", "media_1795875248510_5aeca7a8.zip"),
    ("mis-spine", "media_1795875248513_02f3a4a6.zip"),
    ("deep-brain-stimulation", "media_1795875248516_3608f348.zip"),
    ("car-t-cell-therapy", "media_1795875248538_33a08241.zip"),
    ("ivf-embryo-transfer", "media_1795875248538_7967571a.zip"),
    ("liver-transplant", "media_1795875248538_7aeb089c.zip"),
    ("bone-marrow-transplant", "media_1795875248539_2dab7a7f.zip"),
    ("kidney-transplant", "media_1795875248539_9ccdf9d5.zip"),
    ("knee-hip-replacement", "media_1795875248540_47006bdf.zip"),
    ("chemo-radiation", "media_1795875248543_e728b03b.zip"),
]

lang_map = {
    'ar': ('Arabic', 'العربية', 'rtl'),
    'bn': ('Bengali', 'বাংলা', 'ltr'),
    'en': ('English', 'English', 'ltr'),
    'es': ('Spanish', 'Español', 'ltr'),
    'fr': ('French', 'Français', 'ltr'),
    'hi': ('Hindi', 'हिन्दी', 'ltr'),
    'pt': ('Portuguese', 'Português', 'ltr'),
    'ru': ('Russian', 'Русский', 'ltr'),
    'so': ('Somali', 'Soomaali', 'ltr'),
    'sw': ('Swahili', 'Kiswahili', 'ltr'),
    'uz': ('Uzbek', "O'zbek", 'ltr')
}

def srt_to_vtt(srt_text: str) -> str:
    # Remove BOM if present
    srt_text = srt_text.lstrip('\ufeff')
    # Standardize line endings
    srt_text = srt_text.replace('\r\n', '\n').replace('\r', '\n')
    # Convert comma in timestamps to dot
    # Pattern: 00:00:00,500 --> 00:00:05,669
    vtt_text = re.sub(r'(\d{2}:\d{2}:\d{2}),(\d{3})', r'\1.\2', srt_text)
    return "WEBVTT\n\n" + vtt_text.strip() + "\n"

extracted_manifest = {}

for topic_id, zip_filename in topic_zips:
    zip_path = os.path.join(user_upload_dir, zip_filename)
    topic_dest = os.path.join(dest_subtitles_dir, topic_id)
    os.makedirs(topic_dest, exist_ok=True)
    extracted_manifest[topic_id] = {}
    
    with zipfile.ZipFile(zip_path, 'r') as z:
        for fname in z.namelist():
            if not fname.endswith('.srt'):
                continue
            # extract lang code: e.g. "AYUSH-Wellness-captions-ar-Arabic.srt"
            # match -([a-z]{2})-
            m = re.search(r'-([a-z]{2})-[A-Za-z]+\.srt', fname, re.IGNORECASE)
            if not m:
                # alternative: e.g. "captions-ar"
                m = re.search(r'-([a-z]{2})\.', fname, re.IGNORECASE)
            if m:
                lang_code = m.group(1).lower()
                raw_srt = z.read(fname).decode('utf-8', errors='replace')
                vtt_content = srt_to_vtt(raw_srt)
                vtt_filename = f"{lang_code}.vtt"
                vtt_path = os.path.join(topic_dest, vtt_filename)
                with open(vtt_path, 'w', encoding='utf-8') as out_f:
                    out_f.write(vtt_content)
                extracted_manifest[topic_id][lang_code] = f"/subtitles/{topic_id}/{vtt_filename}"

# Also check CABG and Weight Loss
cabg_dest = os.path.join(dest_subtitles_dir, "cabg")
os.makedirs(cabg_dest, exist_ok=True)
if os.path.exists('public/videos/cabg-explainer.vtt'):
    with open('public/videos/cabg-explainer.vtt', 'r', encoding='utf-8') as f:
        cabg_vtt = f.read()
    with open(os.path.join(cabg_dest, 'en.vtt'), 'w', encoding='utf-8') as out_f:
        out_f.write(cabg_vtt)
    extracted_manifest["cabg"] = {"en": "/subtitles/cabg/en.vtt"}

wl_dest = os.path.join(dest_subtitles_dir, "weight-loss-surgery")
os.makedirs(wl_dest, exist_ok=True)
if os.path.exists('public/videos/nuhavi-weight-loss-bariatric-surgery.vtt'):
    with open('public/videos/nuhavi-weight-loss-bariatric-surgery.vtt', 'r', encoding='utf-8') as f:
        wl_vtt = f.read()
    with open(os.path.join(wl_dest, 'en.vtt'), 'w', encoding='utf-8') as out_f:
        out_f.write(wl_vtt)
    extracted_manifest["weight-loss-surgery"] = {"en": "/subtitles/weight-loss-surgery/en.vtt"}

print("=== EXTRACTED SUBTITLES MANIFEST ===")
total_vtt_count = 0
for topic, langs in extracted_manifest.items():
    print(f"Topic '{topic}': {len(langs)} languages -> {sorted(langs.keys())}")
    total_vtt_count += len(langs)

print(f"\nTotal VTT subtitle files created: {total_vtt_count}")
