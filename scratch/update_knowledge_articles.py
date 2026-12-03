import os, re, json

print("=== UPDATING KNOWLEDGE DATA WITH ALL 17 VIDEOS ===")

kd_path = 'src/data/knowledgeData.ts'
with open(kd_path, 'r', encoding='utf-8') as f:
    kd_content = f.read()

# 1. Update art-014 and art-015 videoSrc from WhatsApp to standard nuhavi-oncology-chemotherapy-radiation-therapy.mp4
kd_content = kd_content.replace(
    '/videos/WhatsApp-Video-2026-11-24-at-6.34.23-PM.mp4',
    '/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4'
)
kd_content = kd_content.replace(
    '/videos/poster-chemo-radiation.jpg',
    '/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg'
)

# New video explainers to add into articles
articles_to_add_video = {
    # CAR-T
    'art-020': {
        'title': 'How CAR-T Cell Therapy Works',
        'duration': '59 seconds',
        'videoSrc': '/videos/nuhavi-oncology-car-t-cell-therapy.mp4',
        'posterSrc': '/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg',
        'captionsSrc': '/videos/nuhavi-oncology-car-t-cell-therapy.vtt',
        'description': 'A clinical 3D medical animation explaining how T cells are extracted, genetically re-engineered with chimeric antigen receptors, and reinfused to target cancer cells.'
    },
    'art-021': {
        'title': 'How CAR-T Cell Therapy Works',
        'duration': '59 seconds',
        'videoSrc': '/videos/nuhavi-oncology-car-t-cell-therapy.mp4',
        'posterSrc': '/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg',
        'captionsSrc': '/videos/nuhavi-oncology-car-t-cell-therapy.vtt',
        'description': 'A clinical 3D medical animation explaining how T cells are extracted, genetically re-engineered with chimeric antigen receptors, and reinfused to target cancer cells.'
    },
    # Liver Transplant
    'art-106': {
        'title': 'How Living Donor Liver Transplantation Works',
        'duration': '54 seconds',
        'videoSrc': '/videos/nuhavi-liver-transplant.mp4',
        'posterSrc': '/videos/poster-nuhavi-liver-transplant.jpg',
        'captionsSrc': '/videos/nuhavi-liver-transplant.vtt',
        'description': 'A step-by-step clinical 3D guide explaining partial liver resection from a healthy living donor, graft transplantation, and remarkable hepatic regeneration in both patients.'
    },
    'art-108': {
        'title': 'How Living Donor Liver Transplantation Works',
        'duration': '54 seconds',
        'videoSrc': '/videos/nuhavi-liver-transplant.mp4',
        'posterSrc': '/videos/poster-nuhavi-liver-transplant.jpg',
        'captionsSrc': '/videos/nuhavi-liver-transplant.vtt',
        'description': 'A step-by-step clinical 3D guide explaining partial liver resection from a healthy living donor, graft transplantation, and remarkable hepatic regeneration in both patients.'
    },
    # Bariatric
    'art-068': {
        'title': 'How Weight-Loss (Bariatric) Surgery Works',
        'duration': '52 seconds',
        'videoSrc': '/videos/nuhavi-weight-loss-bariatric-surgery.mp4',
        'posterSrc': '/videos/poster-nuhavi-weight-loss-bariatric-surgery.jpg',
        'captionsSrc': '/videos/nuhavi-weight-loss-bariatric-surgery.vtt',
        'description': 'A clear 3D animation explaining gastric sleeve gastrectomy, volume restriction, metabolic hormonal resetting, and sustained long-term weight reduction.'
    },
    'art-069': {
        'title': 'How Weight-Loss (Bariatric) Surgery Works',
        'duration': '52 seconds',
        'videoSrc': '/videos/nuhavi-weight-loss-bariatric-surgery.mp4',
        'posterSrc': '/videos/poster-nuhavi-weight-loss-bariatric-surgery.jpg',
        'captionsSrc': '/videos/nuhavi-weight-loss-bariatric-surgery.vtt',
        'description': 'A clear 3D animation explaining gastric bypass and sleeve procedures, volume restriction, and metabolic improvement.'
    },
    # Hair Transplant
    'art-057': {
        'title': 'How FUE Hair Transplantation Works',
        'duration': '48 seconds',
        'videoSrc': '/videos/nuhavi-hair-fue-hair-transplant.mp4',
        'posterSrc': '/videos/poster-nuhavi-hair-fue-hair-transplant.jpg',
        'captionsSrc': '/videos/nuhavi-hair-fue-hair-transplant.vtt',
        'description': 'A detailed 3D visualization showing Follicular Unit Extraction (FUE) graft harvesting, graft preservation, micro-slit recipient site creation, and natural hairline restoration.'
    },
    'art-059': {
        'title': 'How FUE Hair Transplantation Works',
        'duration': '48 seconds',
        'videoSrc': '/videos/nuhavi-hair-fue-hair-transplant.mp4',
        'posterSrc': '/videos/poster-nuhavi-hair-fue-hair-transplant.jpg',
        'captionsSrc': '/videos/nuhavi-hair-fue-hair-transplant.vtt',
        'description': 'A detailed 3D visualization showing Follicular Unit Extraction (FUE) graft harvesting, graft preservation, micro-slit recipient site creation, and natural hairline restoration.'
    },
    # Dental Implants
    'art-116': {
        'title': 'How Dental Implants Work',
        'duration': '46 seconds',
        'videoSrc': '/videos/nuhavi-dental-implants.mp4',
        'posterSrc': '/videos/poster-nuhavi-dental-implants.jpg',
        'captionsSrc': '/videos/nuhavi-dental-implants.vtt',
        'description': 'An anatomical 3D explainer showing titanium implant fixture placement into the alveolar bone, osseointegration, abutment connection, and natural prosthetic crown placement.'
    },
    'art-117': {
        'title': 'How Dental Implants Work',
        'duration': '46 seconds',
        'videoSrc': '/videos/nuhavi-dental-implants.mp4',
        'posterSrc': '/videos/poster-nuhavi-dental-implants.jpg',
        'captionsSrc': '/videos/nuhavi-dental-implants.vtt',
        'description': 'An anatomical 3D explainer showing titanium implant fixture placement into the alveolar bone, osseointegration, abutment connection, and natural prosthetic crown placement.'
    },
    # Cosmetic Surgery
    'art-146': {
        'title': 'Cosmetic and Plastic Surgery Overview',
        'duration': '55 seconds',
        'videoSrc': '/videos/nuhavi-cosmetic-plastic-surgery.mp4',
        'posterSrc': '/videos/poster-nuhavi-cosmetic-plastic-surgery.jpg',
        'captionsSrc': '/videos/nuhavi-cosmetic-plastic-surgery.vtt',
        'description': 'A clinical 3D medical guide covering aesthetic surgical planning, precise anatomical contouring, board-certified surgical standards, and safe post-operative international travel timelines.'
    },
    'art-153': {
        'title': 'Cosmetic and Plastic Surgery Overview',
        'duration': '55 seconds',
        'videoSrc': '/videos/nuhavi-cosmetic-plastic-surgery.mp4',
        'posterSrc': '/videos/poster-nuhavi-cosmetic-plastic-surgery.jpg',
        'captionsSrc': '/videos/nuhavi-cosmetic-plastic-surgery.vtt',
        'description': 'A clinical 3D medical guide covering aesthetic surgical planning, precise anatomical contouring, board-certified surgical standards, and safe post-operative international travel timelines.'
    },
    # General Surgery
    'art-136': {
        'title': 'How Laparoscopic Keyhole Surgery Works',
        'duration': '51 seconds',
        'videoSrc': '/videos/nuhavi-general-surgery-laparoscopic.mp4',
        'posterSrc': '/videos/poster-nuhavi-general-surgery-laparoscopic.jpg',
        'captionsSrc': '/videos/nuhavi-general-surgery-laparoscopic.vtt',
        'description': 'A 3D surgical explainer illustrating mini-incision trocar entry, abdominal insufflation, high-definition laparoscopy visualization, and precise ultrasonic micro-instrument dissection.'
    },
    'art-137': {
        'title': 'How Laparoscopic Keyhole Surgery Works',
        'duration': '51 seconds',
        'videoSrc': '/videos/nuhavi-general-surgery-laparoscopic.mp4',
        'posterSrc': '/videos/poster-nuhavi-general-surgery-laparoscopic.jpg',
        'captionsSrc': '/videos/nuhavi-general-surgery-laparoscopic.vtt',
        'description': 'A 3D surgical explainer illustrating mini-incision trocar entry, abdominal insufflation, high-definition laparoscopy visualization, and precise ultrasonic micro-instrument dissection.'
    },
    # AYUSH
    'art-127': {
        'title': 'AYUSH Wellness and Holistic Therapies',
        'duration': '51 seconds',
        'videoSrc': '/videos/nuhavi-ayush-wellness-therapies.mp4',
        'posterSrc': '/videos/poster-nuhavi-ayush-wellness-therapies.jpg',
        'captionsSrc': '/videos/nuhavi-ayush-wellness-therapies.vtt',
        'description': 'A serene medical animation illustrating authentic classical Panchakarma detoxification, herbal oil therapies, dosha rebalancing, and post-treatment rejuvenation protocols.'
    },
    'art-128': {
        'title': 'AYUSH Wellness and Holistic Therapies',
        'duration': '51 seconds',
        'videoSrc': '/videos/nuhavi-ayush-wellness-therapies.mp4',
        'posterSrc': '/videos/poster-nuhavi-ayush-wellness-therapies.jpg',
        'captionsSrc': '/videos/nuhavi-ayush-wellness-therapies.vtt',
        'description': 'A serene medical animation illustrating authentic classical Panchakarma detoxification, herbal oil therapies, dosha rebalancing, and post-treatment rejuvenation protocols.'
    }
}

for art_id, vdata in articles_to_add_video.items():
    pattern = rf'(\"id\":\s*\"{art_id}\".*?\"overview\":\s*\"[^\"]+\",)'
    match = re.search(pattern, kd_content, re.DOTALL)
    if match:
        ve_code = f'\n    "videoExplainer": {{\n      "title": "{vdata["title"]}",\n      "duration": "{vdata["duration"]}",\n      "videoSrc": "{vdata["videoSrc"]}",\n      "posterSrc": "{vdata["posterSrc"]}",\n      "captionsSrc": "{vdata["captionsSrc"]}",\n      "description": "{vdata["description"]}"\n    }},'
        target_str = match.group(1)
        if '"videoExplainer"' not in kd_content[match.start():match.start()+1500]:
            kd_content = kd_content[:match.end()] + ve_code + kd_content[match.end():]
            print(f"Added videoExplainer to [{art_id}]")
        else:
            print(f"[{art_id}] already has videoExplainer, updating...")

with open(kd_path, 'w', encoding='utf-8') as f:
    f.write(kd_content)

print("knowledgeData.ts successfully updated.")
