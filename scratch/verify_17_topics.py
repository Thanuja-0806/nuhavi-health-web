import json
import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# We want to check the 17 topics:
expected_topics = [
    ("CABG – Cardiology", "cardiology", "heart-bypass-surgery"),
    ("Angioplasty and Stenting – Cardiology", "cardiology", "angioplasty-stenting"),
    ("CAR-T Cell Therapy – Oncology", "oncology", "car-t-cell-therapy"),
    ("Chemotherapy and Radiation – Oncology", "oncology", "chemotherapy-radiation-therapy"),
    ("Deep Brain Stimulation – Neurology", "neurology", "deep-brain-stimulation"),
    ("Knee and Hip Replacement – Orthopedics", "orthopedics", "knee-hip-replacement"),
    ("Minimally Invasive Spine Surgery – Spine Surgery", "spine-surgery", "minimally-invasive-surgery"),
    ("IVF and Embryo Transfer – IVF", "ivf", "ivf-treatment"),
    ("Bone Marrow Transplant", "bone-marrow-transplant", "bone-marrow-transplant"),
    ("Kidney Transplant", "kidney-transplant", "kidney-transplant"),
    ("Liver Transplant", "liver-transplant", "liver-transplant"),
    ("Weight-Loss Surgery", "weight-loss-surgery", "weight-loss-bariatric-surgery"),
    ("FUE Hair Transplant", "hair-transplantation", "hair-fue-hair-transplant"),
    ("Dental Implants", "dental-care", "dental-implants"),
    ("Cosmetic and Plastic Surgery", "cosmetic-surgery", "cosmetic-plastic-surgery"),
    ("Laparoscopic Surgery", "general-surgery", "general-surgery-laparoscopic"),
    ("AYUSH Wellness Therapies", "ayush-wellness", "ayush-wellness-therapies")
]

# Let's verify for each topic which articles have videoExplainer with matching videoSrc
for name, spec, vid_keyword in expected_topics:
    pattern = rf'slug":\s*"([^"]+)"[\s\S]*?"specialtySlug":\s*"{spec}"[\s\S]*?"videoExplainer":\s*\{{[^}}]*"videoSrc":\s*"([^"]*{vid_keyword}[^"]*)"'
    # Actually let's search in article chunks
    chunks = text.split('"id": "')
    found_articles = []
    for c in chunks[1:]:
        if f'"specialtySlug": "{spec}"' in c or f'"specialtySlug": "{spec}' in c:
            if vid_keyword in c and '"videoExplainer":' in c:
                sm = re.search(r'"slug":\s*"([^"]+)"', c)
                tm = re.search(r'"title":\s*"([^"]+)"', c)
                vsm = re.search(r'"videoSrc":\s*"([^"]+)"', c)
                pm = re.search(r'"posterSrc":\s*"([^"]+)"', c)
                found_articles.append((sm.group(1) if sm else "", tm.group(1) if tm else "", vsm.group(1) if vsm else "", pm.group(1) if pm else ""))
    print(f"\nTopic: {name}")
    if found_articles:
        for slug, title, vsrc, psrc in found_articles:
            print(f"  -> Article: {slug} ('{title}')\n     Video: {vsrc}\n     Poster: {psrc}")
    else:
        print(f"  [MISSING!] No article found for {name} with keyword {vid_keyword}")
