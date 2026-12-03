import os
import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    k_content = f.read()

topics_to_check = [
    ("1. CABG – Cardiology", "cardiology", "/videos/nuhavi-cardiology-heart-bypass-surgery.mp4"),
    ("2. Angioplasty and Stenting – Cardiology", "cardiology", "/videos/nuhavi-cardiology-angioplasty-stenting.mp4"),
    ("3. CAR-T Cell Therapy – Oncology", "oncology", "/videos/nuhavi-oncology-car-t-cell-therapy.mp4"),
    ("4. Chemotherapy and Radiation – Oncology", "oncology", "/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4"),
    ("5. Deep Brain Stimulation – Neurology", "neurology", "/videos/nuhavi-neurology-deep-brain-stimulation.mp4"),
    ("6. Knee and Hip Replacement – Orthopedics", "orthopedics", "/videos/nuhavi-orthopedics-knee-hip-replacement.mp4"),
    ("7. Minimally Invasive Spine Surgery – Spine Surgery", "spine-surgery", "/videos/nuhavi-spine-minimally-invasive-surgery.mp4"),
    ("8. IVF and Embryo Transfer – IVF", "ivf", "/videos/nuhavi-ivf-treatment.mp4"),
    ("9. Bone Marrow Transplant", "bone-marrow-transplant", "/videos/nuhavi-bone-marrow-transplant.mp4"),
    ("10. Kidney Transplant", "kidney-transplant", "/videos/nuhavi-kidney-transplant.mp4"),
    ("11. Liver Transplant", "liver-transplant", "/videos/nuhavi-liver-transplant.mp4"),
    ("12. Weight-Loss Surgery", "weight-loss-surgery", "/videos/nuhavi-weight-loss-bariatric-surgery.mp4"),
    ("13. FUE Hair Transplant", "hair-transplantation", "/videos/nuhavi-hair-fue-hair-transplant.mp4"),
    ("14. Dental Implants", "dental-care", "/videos/nuhavi-dental-implants.mp4"),
    ("15. Cosmetic and Plastic Surgery", "cosmetic-surgery", "/videos/nuhavi-cosmetic-plastic-surgery.mp4"),
    ("16. Laparoscopic Surgery", "general-surgery", "/videos/nuhavi-general-surgery-laparoscopic.mp4"),
    ("17. AYUSH Wellness Therapies", "ayush-wellness", "/videos/nuhavi-ayush-wellness-therapies.mp4")
]

chunks = k_content.split('"id": "')

results = []
all_found = True
for label, spec, expected_src in topics_to_check:
    matched_articles = []
    for c in chunks[1:]:
        if f'"{expected_src}"' in c:
            slug_m = re.search(r'"slug":\s*"([^"]+)"', c)
            spec_m = re.search(r'"specialtySlug":\s*"([^"]+)"', c)
            title_m = re.search(r'"title":\s*"([^"]+)"', c)
            slug = slug_m.group(1) if slug_m else ""
            sp = spec_m.group(1) if spec_m else ""
            title = title_m.group(1) if title_m else ""
            url = f"/en/knowledge-centre/{sp}/{slug}/"
            matched_articles.append((title, url))
    
    file_exists = os.path.exists(os.path.join('public', expected_src.lstrip('/')))
    results.append({
        "label": label,
        "src": expected_src,
        "file_exists": file_exists,
        "articles": matched_articles
    })
    if not matched_articles or not file_exists:
        all_found = False

print(f"=== CHECK RESULTS: {'ALL 17 TOPICS VERIFIED' if all_found else 'SOME TOPICS FAILED'} ===")
for r in results:
    status = "OK" if (r["file_exists"] and r["articles"]) else "FAIL"
    print(f"[{status}] {r['label']}")
    print(f"       Video file: {r['src']} (Exists on disk: {r['file_exists']})")
    for t, u in r["articles"]:
        print(f"       -> {u} ({t})")
