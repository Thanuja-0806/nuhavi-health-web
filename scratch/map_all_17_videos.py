import os, re, json

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    kd_text = f.read()

articles = re.split(r'\n\s*\{\s*\"id\":\s*\"(art-\d+)\"', kd_text)

article_list = []
for i in range(1, len(articles), 2):
    art_id = articles[i]
    content = articles[i+1]
    title_m = re.search(r'\"title\":\s*\"([^\"]+)\"', content)
    slug_m = re.search(r'\"slug\":\s*\"([^\"]+)\"', content)
    spec_m = re.search(r'\"specialtySlug\":\s*\"([^\"]+)\"', content)
    has_video = 'videoExplainer' in content
    v_src = re.search(r'\"videoSrc\":\s*\"([^\"]+)\"', content)
    article_list.append({
        'id': art_id,
        'title': title_m.group(1) if title_m else '',
        'slug': slug_m.group(1) if slug_m else '',
        'specialty': spec_m.group(1) if spec_m else '',
        'has_video': has_video,
        'videoSrc': v_src.group(1) if v_src else None
    })

print(f"Total articles parsed: {len(article_list)}")

# Defined 17 videos list
video_specs = [
    {
        'num': 1,
        'topic': 'Heart bypass surgery (CABG)',
        'zip_file': None, # Video 1 already on site
        'target_file': 'nuhavi-cardiology-heart-bypass-surgery.mp4',
        'specialty': 'cardiology',
        'keywords': ['coronary', 'bypass', 'cabg']
    },
    {
        'num': 2,
        'topic': 'Angioplasty and stenting',
        'zip_file': 'Nuhavi-Cardiology-02-Angioplasty-Stenting-English.mp4',
        'target_file': 'nuhavi-cardiology-angioplasty-stenting.mp4',
        'specialty': 'cardiology',
        'keywords': ['angioplasty', 'stenting', 'stent']
    },
    {
        'num': 3,
        'topic': 'CAR-T cell therapy',
        'zip_file': 'Nuhavi-Oncology-03-CAR-T-Cell-Therapy-English.mp4',
        'target_file': 'nuhavi-oncology-car-t-cell-therapy.mp4',
        'specialty': 'oncology',
        'keywords': ['car-t', 'cart']
    },
    {
        'num': 4,
        'topic': 'Chemotherapy and radiation',
        'zip_file': 'Nuhavi-Oncology-04-Chemotherapy-and-Radiation-English.mp4',
        'target_file': 'nuhavi-oncology-chemotherapy-radiation-therapy.mp4',
        'specialty': 'oncology',
        'keywords': ['chemotherapy', 'radiation']
    },
    {
        'num': 5,
        'topic': 'Deep brain stimulation',
        'zip_file': 'Nuhavi-Neurology-05-Deep-Brain-Stimulation-English.mp4',
        'target_file': 'nuhavi-neurology-deep-brain-stimulation.mp4',
        'specialty': 'neurology',
        'keywords': ['deep brain stimulation', 'dbs', 'parkinson']
    },
    {
        'num': 6,
        'topic': 'Knee and hip replacement',
        'zip_file': 'Nuhavi-Orthopedics-06-Knee-and-Hip-Replacement-English.mp4',
        'target_file': 'nuhavi-orthopedics-knee-hip-replacement.mp4',
        'specialty': 'orthopedics',
        'keywords': ['knee replacement', 'hip replacement', 'joint replacement', 'osteoarthritis']
    },
    {
        'num': 7,
        'topic': 'Minimally invasive spine surgery',
        'zip_file': 'Nuhavi-Spine-07-Minimally-Invasive-Spine-Surgery-English.mp4',
        'target_file': 'nuhavi-spine-minimally-invasive-surgery.mp4',
        'specialty': 'spine-surgery',
        'keywords': ['minimally invasive spine', 'slip disc', 'spine decompression']
    },
    {
        'num': 8,
        'topic': 'IVF and embryo transfer',
        'zip_file': 'Nuhavi-IVF-08-IVF-and-Embryo-Transfer-English.mp4',
        'target_file': 'nuhavi-ivf-treatment.mp4',
        'specialty': 'ivf',
        'keywords': ['ivf', 'embryo transfer', 'infertility']
    },
    {
        'num': 9,
        'topic': 'Bone marrow transplant',
        'zip_file': 'Nuhavi-BMT-09-Bone-Marrow-Transplant-English.mp4',
        'target_file': 'nuhavi-bone-marrow-transplant.mp4',
        'specialty': 'bone-marrow-transplant',
        'keywords': ['bone marrow', 'stem cell transplantation']
    },
    {
        'num': 10,
        'topic': 'Kidney transplant',
        'zip_file': 'Nuhavi-Kidney-10-Kidney-Transplant-English.mp4',
        'target_file': 'nuhavi-kidney-transplant.mp4',
        'specialty': 'kidney-transplant',
        'keywords': ['kidney transplant']
    },
    {
        'num': 11,
        'topic': 'Liver transplant (living donor)',
        'zip_file': 'Nuhavi-Liver-11-Liver-Transplant-English.mp4',
        'target_file': 'nuhavi-liver-transplant.mp4',
        'specialty': 'liver-transplant',
        'keywords': ['liver transplant', 'liver']
    },
    {
        'num': 12,
        'topic': 'Weight-loss surgery (sleeve and bypass)',
        'zip_file': 'Nuhavi-Weight-Loss-12-Bariatric-Surgery-English.mp4',
        'target_file': 'nuhavi-weight-loss-bariatric-surgery.mp4',
        'specialty': 'weight-loss-surgery',
        'keywords': ['bariatric', 'gastric sleeve', 'bypass', 'weight loss']
    },
    {
        'num': 13,
        'topic': 'FUE hair transplant',
        'zip_file': 'Nuhavi-Hair-13-FUE-Hair-Transplant-English.mp4',
        'target_file': 'nuhavi-hair-fue-hair-transplant.mp4',
        'specialty': 'hair-transplantation',
        'keywords': ['hair transplant', 'fue']
    },
    {
        'num': 14,
        'topic': 'Dental implants',
        'zip_file': 'Nuhavi-Dental-14-Dental-Implants-English.mp4',
        'target_file': 'nuhavi-dental-implants.mp4',
        'specialty': 'dental-care',
        'keywords': ['dental implant', 'dental', 'teeth']
    },
    {
        'num': 15,
        'topic': 'Cosmetic and plastic surgery',
        'zip_file': 'Nuhavi-Cosmetic-15-Cosmetic-and-Plastic-Surgery-English.mp4',
        'target_file': 'nuhavi-cosmetic-plastic-surgery.mp4',
        'specialty': 'cosmetic-surgery',
        'keywords': ['cosmetic', 'plastic surgery', 'rhinoplasty', 'liposuction']
    },
    {
        'num': 16,
        'topic': 'Laparoscopic (keyhole) surgery',
        'zip_file': 'Nuhavi-General-Surgery-16-Laparoscopic-Surgery-English.mp4',
        'target_file': 'nuhavi-general-surgery-laparoscopic.mp4',
        'specialty': 'general-surgery',
        'keywords': ['laparoscopic', 'gallbladder', 'hernia', 'keyhole']
    },
    {
        'num': 17,
        'topic': 'AYUSH wellness therapies',
        'zip_file': 'Nuhavi-AYUSH-17-AYUSH-Wellness-Therapies-English.mp4',
        'target_file': 'nuhavi-ayush-wellness-therapies.mp4',
        'specialty': 'ayush-wellness',
        'keywords': ['ayush', 'ayurveda', 'panchakarma', 'wellness']
    }
]

print("\n=== MATCHING VIDEOS TO ARTICLES ===")
for v in video_specs:
    spec = v['specialty']
    matching_articles = [a for a in article_list if a['specialty'] == spec]
    # Filter by keywords
    keyword_matches = []
    for a in matching_articles:
        if any(kw in a['title'].lower() or kw in a['slug'].lower() for kw in v['keywords']):
            keyword_matches.append(a)
    
    print(f"\n[Video {v['num']}: {v['topic']}] ({spec})")
    print(f"  Target File: /videos/{v['target_file']}")
    print(f"  Zip File: {v['zip_file']}")
    print(f"  Total Articles in Specialty: {len(matching_articles)}")
    print(f"  Best Matching Articles ({len(keyword_matches)}):")
    for km in keyword_matches[:4]:
        print(f"    - [{km['id']}] {km['title']} (/en/knowledge-centre/{spec}/{km['slug']}/)")
