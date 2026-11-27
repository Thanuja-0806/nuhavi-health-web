import os, sys
sys.path.append(os.path.abspath('scratch/engine'))
from render_topic_video import render_complete_topic_video

# 1. Config for script-02: Angioplasty and Stenting
angio_config = {
    "id": "script-02",
    "slug": "angioplasty",
    "title": "How Angioplasty and Stenting Work",
    "specialty_name": "CARDIOLOGY",
    "header_overlay": os.path.abspath("scratch/nuhavi_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-cardiology-angioplasty-stenting.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-cardiology-angioplasty-stenting.mp4"),
    "root_mp4": os.path.abspath("nuhavi-cardiology-angioplasty-stenting.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-cardiology-angioplasty-stenting.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-cardiology-angioplasty-stenting.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-cardiology-angioplasty-stenting.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-cardiology-angioplasty-stenting.jpg"),
    "poster_time": "00:00:15.000",
    "shots": [
        {
            "sub_text": "When coronary arteries narrow, blood flow to the heart becomes restricted.",
            "sub_l1": "When coronary arteries narrow,",
            "sub_l2": "blood flow to the heart becomes restricted.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When coronary arteries narrow, <break time="180ms"/> blood flow to the heart becomes restricted.</prosody></speak>',
            "kicker": "CORONARY ARTERIES & BLOOD SUPPLY",
            "headline_l1": "Arterial Narrowing",
            "headline_l2": "Restricted Cardiac Perfusion",
            "badge_text": "Plaque Stenosis",
            "badge_pos": (1200, 320, 1080, 420, 1200, 320),
            "base_image": os.path.abspath("scratch/angio40_scenes/scene1.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
            "sub_l1": "Doctors guide a thin catheter to the heart",
            "sub_l2": "and use contrast dye to locate the blockage.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Doctors guide a thin catheter to the heart <break time="180ms"/> and use contrast dye to locate the blockage.</prosody></speak>',
            "kicker": "CATHETER NAVIGATION & IMAGING",
            "headline_l1": "Precision Catheter Guidance",
            "headline_l2": "Fluoroscopic Contrast Mapping",
            "badge_text": "Micro-Catheter",
            "badge_pos": (1220, 300, 1100, 380, 1220, 300),
            "base_image": os.path.abspath("scratch/angio40_scenes/scene2.jpg"),
            "motion_type": "advancing_catheter",
            "camera": "pan_right"
        },
        {
            "sub_text": "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
            "sub_l1": "A tiny balloon inflates, widening the narrowed artery",
            "sub_l2": "and restoring space for blood flow.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A tiny balloon inflates, <break time="180ms"/> widening the narrowed artery and restoring space for blood flow.</prosody></speak>',
            "kicker": "BALLOON ANGIOPLASTY",
            "headline_l1": "Radial Balloon Inflation",
            "headline_l2": "Plaque Compression & Dilation",
            "badge_text": "Angioplasty Balloon",
            "badge_pos": (1240, 280, 1120, 360, 1240, 280),
            "base_image": os.path.abspath("scratch/angio40_scenes/scene3.jpg"),
            "motion_type": "balloon_expansion",
            "camera": "zoom_in"
        },
        {
            "sub_text": "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
            "sub_l1": "A mesh stent stays inside the artery,",
            "sub_l2": "helping keep it open and maintain blood flow.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A mesh stent stays inside the artery, <break time="180ms"/> helping keep it open and maintain blood flow.</prosody></speak>',
            "kicker": "PERMANENT STENT SCAFFOLD",
            "headline_l1": "Cobalt-Chromium Stent",
            "headline_l2": "Sustained Arterial Patency",
            "badge_text": "Drug-Eluting Stent",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/angio40_scenes/scene4.jpg"),
            "motion_type": "stent_expansion",
            "camera": "zoom_out"
        },
        {
            "sub_text": "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
            "sub_l1": "After angioplasty, prescribed medicines",
            "sub_l2": "and regular follow-up help protect your heart.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">After angioplasty, <break time="180ms"/> prescribed medicines and regular follow-up help protect your heart.</prosody></speak>',
            "kicker": "CARDIAC REHABILITATION & PROTECTION",
            "headline_l1": "Optimal Medical Therapy",
            "headline_l2": "Long-Term Heart Health",
            "badge_text": "Restored Perfusion",
            "badge_pos": (1200, 320, 1080, 410, 1200, 320),
            "base_image": os.path.abspath("scratch/angio40_scenes/scene5.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_left"
        }
    ]
}

# 2. Config for script-03: CAR-T Cell Therapy
cart_config = {
    "id": "script-03",
    "slug": "cart",
    "title": "How CAR-T Cell Therapy Works",
    "specialty_name": "ONCOLOGY",
    "header_overlay": os.path.abspath("scratch/nuhavi_oncology_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-oncology-car-t-cell-therapy.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-oncology-car-t-cell-therapy.mp4"),
    "root_mp4": os.path.abspath("nuhavi-oncology-car-t-cell-therapy.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-oncology-car-t-cell-therapy.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-oncology-car-t-cell-therapy.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg"),
    "poster_time": "00:00:18.000",
    "shots": [
        {
            "sub_text": "Your immune system uses T-cells to fight disease, but some cancer cells can hide from them.",
            "sub_l1": "Your immune system uses T-cells to fight disease,",
            "sub_l2": "but some cancer cells can hide from them.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your immune system uses T-cells to fight disease, <break time="180ms"/> but some cancer cells can hide from them.</prosody></speak>',
            "kicker": "IMMUNE SYSTEM & IMMUNE EVASION",
            "headline_l1": "Cytotoxic T-Lymphocytes",
            "headline_l2": "Cancer Immune Evasion",
            "badge_text": "Native T-Cell",
            "badge_pos": (1200, 300, 1080, 390, 1200, 300),
            "base_image": os.path.abspath("scratch/cart_scenes/scene1.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_in"
        },
        {
            "sub_text": "CAR-T therapy starts by collecting the patient's own T-cells from the blood.",
            "sub_l1": "CAR-T therapy starts by collecting",
            "sub_l2": "the patient’s own T-cells from the blood.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">CAR-T therapy starts by collecting the patient’s own T-cells from the blood.</prosody></speak>',
            "kicker": "LEUKAPHERESIS HARVESTING",
            "headline_l1": "Cellular Blood Separation",
            "headline_l2": "Autologous T-Cell Collection",
            "badge_text": "Apheresis Line",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/cart_scenes/scene2.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19.",
            "sub_l1": "In a specialised laboratory, these cells receive new receptors",
            "sub_l2": "that recognise specific cancer markers, such as CD19.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a specialised laboratory, <break time="180ms"/> these cells receive new receptors that recognise specific cancer markers, <break time="150ms"/> such as CD19.</prosody></speak>',
            "kicker": "GENETIC RECEPTOR ENGINEERING",
            "headline_l1": "Chimeric Antigen Receptor",
            "headline_l2": "CD19 Precision Targeting",
            "badge_text": "Synthetic Receptor",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/cart_scenes/scene3.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_in"
        },
        {
            "sub_text": "The modified cells are multiplied into millions.",
            "sub_l1": "The modified cells are multiplied into millions.",
            "sub_l2": "",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The modified cells <break time="150ms"/> are multiplied into millions.</prosody></speak>',
            "kicker": "BIOREACTOR CELL EXPANSION",
            "headline_l1": "Cellular Proliferation",
            "headline_l2": "Millions of Potent CAR-T Cells",
            "badge_text": "Bioreactor Culture",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/cart_scenes/scene4.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_out"
        },
        {
            "sub_text": "After preparatory chemotherapy, the CAR-T cells are infused back into the body.",
            "sub_l1": "After preparatory chemotherapy,",
            "sub_l2": "the CAR-T cells are infused back into the body.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">After preparatory chemotherapy, <break time="180ms"/> the CAR-T cells are infused back into the body.</prosody></speak>',
            "kicker": "CELLULAR INFUSION",
            "headline_l1": "Lymphodepleting Preparation",
            "headline_l2": "Living Drug Infusion",
            "badge_text": "Intravenous Infusion",
            "badge_pos": (1220, 310, 1100, 400, 1220, 310),
            "base_image": os.path.abspath("scratch/cart_scenes/scene5.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_left"
        },
        {
            "sub_text": "They recognise and attack cancer cells, then multiply to continue the fight.",
            "sub_l1": "They recognise and attack cancer cells,",
            "sub_l2": "then multiply to continue the fight.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">They recognise and attack cancer cells, <break time="180ms"/> then multiply to continue the fight.</prosody></speak>',
            "kicker": "TARGETED CYTOTOXIC ATTACK",
            "headline_l1": "Selective Cancer Cell Lysis",
            "headline_l2": "Sustained In-Vivo Expansion",
            "badge_text": "Apoptosis / Lysis",
            "badge_pos": (1240, 290, 1120, 380, 1240, 290),
            "base_image": os.path.abspath("scratch/cart_scenes/scene6.jpg"),
            "motion_type": "cellular_attack",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Close monitoring is essential. Ask a haematologist if this treatment may be suitable.",
            "sub_l1": "Close monitoring is essential.",
            "sub_l2": "Ask a haematologist if this treatment may be suitable.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Close monitoring is essential. <break time="220ms"/> Ask a haematologist if this treatment may be suitable.</prosody></speak>',
            "kicker": "CLINICAL EVALUATION & SAFETY",
            "headline_l1": "Haematologist Guidance",
            "headline_l2": "Specialised Cell Therapy Centres",
            "badge_text": "Clinical Oversight",
            "badge_pos": (1200, 320, 1080, 410, 1200, 320),
            "base_image": os.path.abspath("scratch/cart_scenes/scene7.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_right"
        }
    ]
}

if __name__ == "__main__":
    render_complete_topic_video(angio_config)
    render_complete_topic_video(cart_config)
    print("\nBATCH 1 COMPLETE: Angioplasty & CAR-T successfully rendered!")
