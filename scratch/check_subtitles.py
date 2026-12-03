import os

topics = [
  'cabg', 'angioplasty-stenting', 'car-t-cell-therapy', 'chemo-radiation',
  'deep-brain-stimulation', 'knee-hip-replacement', 'mis-spine', 'ivf-embryo-transfer',
  'bone-marrow-transplant', 'kidney-transplant', 'liver-transplant', 'weight-loss-surgery',
  'hair-transplant', 'dental-implants', 'cosmetic-surgery', 'laparoscopic-surgery', 'ayush-wellness'
]

# Check if public/subtitles has all of them
for t in topics:
    p = os.path.join('public/subtitles', t)
    if not os.path.exists(p):
        print(f"MISSING TOPIC FOLDER: {p}")
    else:
        for lang in ['en', 'hi', 'bn', 'ar', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so']:
            vtt = os.path.join(p, f"{lang}.vtt")
            if not os.path.exists(vtt):
                print(f"MISSING VTT: {vtt}")
print("Subtitle directory check complete.")
