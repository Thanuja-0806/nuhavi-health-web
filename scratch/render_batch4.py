import os, sys
sys.path.append(os.path.abspath('scratch/engine'))
from render_topic_video import render_complete_topic_video

# 1. Config for script-08: IVF & Embryo Transfer
ivf_config = {
    "id": "script-08",
    "slug": "ivf",
    "title": "How IVF and Embryo Transfer Work",
    "specialty_name": "IVF & REPRODUCTIVE MEDICINE",
    "header_overlay": os.path.abspath("scratch/nuhavi_ivf_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-ivf-treatment.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-ivf-treatment.mp4"),
    "root_mp4": os.path.abspath("nuhavi-ivf-treatment.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-ivf-treatment.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-ivf-treatment.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-ivf-treatment.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-ivf-treatment.jpg"),
    "poster_time": "00:00:20.000",
    "shots": [
        {
            "sub_text": "In natural conception, an egg released from the ovary meets sperm in the fallopian tube. IVF carries out this step in a laboratory.",
            "sub_l1": "In natural conception, an egg meets sperm in the fallopian tube.",
            "sub_l2": "IVF carries out this crucial step in a specialised laboratory.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In natural conception, <break time="180ms"/> an egg released from the ovary meets sperm in the fallopian tube. <break time="200ms"/> IVF carries out this step in a laboratory.</prosody></speak>',
            "kicker": "NATURAL CONCEPTION & IVF",
            "headline_l1": "Ovulation & Fertilisation",
            "headline_l2": "Advanced Laboratory Conception",
            "badge_text": "Ovarian Follicle",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/ivf_scenes/scene1.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_in"
        },
        {
            "sub_text": "First, hormone injections help the ovaries develop several eggs. Regular scans track their growth.",
            "sub_l1": "First, hormone injections develop several eggs,",
            "sub_l2": "with regular ultrasound scans tracking follicular growth.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">First, <break time="150ms"/> hormone injections help the ovaries develop several eggs. <break time="200ms"/> Regular scans track their growth.</prosody></speak>',
            "kicker": "OVARIAN STIMULATION",
            "headline_l1": "Hormonal Follicle Maturation",
            "headline_l2": "Ultrasound Follicular Tracking",
            "badge_text": "Maturing Follicles",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/ivf_scenes/scene2.jpg"),
            "motion_type": "flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "When the eggs are ready, they are collected in a short procedure under sedation, using a thin needle guided by ultrasound.",
            "sub_l1": "When the eggs are ready, they are gently retrieved",
            "sub_l2": "using a fine needle guided by precision ultrasound.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When the eggs are ready, <break time="180ms"/> they are collected in a short procedure under sedation, <break time="180ms"/> using a thin needle guided by ultrasound.</prosody></speak>',
            "kicker": "EGG RETRIEVAL PROCEDURE",
            "headline_l1": "Ultrasound-Guided Aspiration",
            "headline_l2": "Gentle Outpatient Collection",
            "badge_text": "Aspiration Needle",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/ivf_scenes/scene3.jpg"),
            "motion_type": "spine_decompression",
            "camera": "zoom_in"
        },
        {
            "sub_text": "In the laboratory, the eggs are combined with sperm. Sometimes a single sperm is injected into each egg, a technique called ICSI.",
            "sub_l1": "In the laboratory, eggs are fertilised with sperm,",
            "sub_l2": "or a single sperm is micro-injected via ICSI.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In the laboratory, the eggs are combined with sperm. <break time="200ms"/> Sometimes a single sperm is injected into each egg, <break time="180ms"/> a technique called ICSI.</prosody></speak>',
            "kicker": "FERTILISATION & ICSI",
            "headline_l1": "Intracytoplasmic Sperm Injection",
            "headline_l2": "Embryo Culture & Cleavage",
            "badge_text": "ICSI Micropipette",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/ivf_scenes/scene4.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_out"
        },
        {
            "sub_text": "Restored conception pathway, fertilization, and expert embryology guidance.",
            "sub_l1": "Restored conception pathway, fertilization,",
            "sub_l2": "and expert embryology guidance for healthy pregnancy.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Restored conception pathway, <break time="180ms"/> fertilization, and expert embryology guidance.</prosody></speak>',
            "kicker": "EMBRYO TRANSFER & OUTCOMES",
            "headline_l1": "Gentle Blastocyst Transfer",
            "headline_l2": "Dedicated Reproductive Care",
            "badge_text": "Healthy Blastocyst",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/ivf_scenes/scene1.jpg"),
            "motion_type": "flow",
            "camera": "pan_left"
        }
    ]
}

# 2. Config for script-09: Bone Marrow Transplant
bmt_config = {
    "id": "script-09",
    "slug": "bmt",
    "title": "How Bone Marrow Transplantation Works",
    "specialty_name": "BONE MARROW TRANSPLANT",
    "header_overlay": os.path.abspath("scratch/nuhavi_bmt_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-bone-marrow-transplant.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-bone-marrow-transplant.mp4"),
    "root_mp4": os.path.abspath("nuhavi-bone-marrow-transplant.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-bone-marrow-transplant.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-bone-marrow-transplant.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-bone-marrow-transplant.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-bone-marrow-transplant.jpg"),
    "poster_time": "00:00:25.000",
    "shots": [
        {
            "sub_text": "Inside your bones is bone marrow, a soft tissue that makes all your blood cells.",
            "sub_l1": "Inside your bones is bone marrow,",
            "sub_l2": "a soft tissue that makes all your blood cells.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Inside your bones is bone marrow, <break time="180ms"/> a soft tissue that makes all your blood cells.</prosody></speak>',
            "kicker": "HEMATOPOIESIS FACTORY",
            "headline_l1": "Trabecular Bone Marrow",
            "headline_l2": "Continuous Blood Cell Production",
            "badge_text": "Medullary Cavity",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene1.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "zoom_in"
        },
        {
            "sub_text": "When cancer or disease damages this factory, abnormal cells take over.",
            "sub_l1": "When cancer or disease damages this factory,",
            "sub_l2": "abnormal cells take over.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When cancer or disease damages this factory, <break time="180ms"/> abnormal cells take over.</prosody></speak>',
            "kicker": "HEMATOLOGIC DISORDERS",
            "headline_l1": "Malignant Blast Proliferation",
            "headline_l2": "Marrow Failure & Overcrowding",
            "badge_text": "Abnormal Blasts",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene2.jpg"),
            "motion_type": "cellular",
            "camera": "pan_right"
        },
        {
            "sub_text": "A transplant replaces the diseased marrow. Healthy stem cells can come from a donor, or sometimes from your own body.",
            "sub_l1": "A transplant replaces diseased marrow with healthy stem cells,",
            "sub_l2": "sourced from a matched donor or the patient’s own body.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A transplant replaces the diseased marrow. <break time="200ms"/> Healthy stem cells can come from a donor, <break time="180ms"/> or sometimes from your own body.</prosody></speak>',
            "kicker": "STEM CELL DONATION",
            "headline_l1": "Allogeneic & Autologous Sources",
            "headline_l2": "Healthy Hematopoietic Stem Cells",
            "badge_text": "CD34+ Stem Cells",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene3.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_in"
        },
        {
            "sub_text": "First, chemotherapy or radiation clears the diseased cells to prepare the space.",
            "sub_l1": "First, conditioning chemotherapy or radiation clears",
            "sub_l2": "diseased cells to prepare space for healthy marrow.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">First, <break time="150ms"/> chemotherapy or radiation clears the diseased cells <break time="180ms"/> to prepare the space.</prosody></speak>',
            "kicker": "CONDITIONING REGIMEN",
            "headline_l1": "Marrow Clearing Therapy",
            "headline_l2": "Preparing the Cellular Bed",
            "badge_text": "Conditioning Protocol",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene4.jpg"),
            "motion_type": "radiation_beam",
            "camera": "zoom_out"
        },
        {
            "sub_text": "Then, the new stem cells are given through a simple drip, just like a blood transfusion.",
            "sub_l1": "Then, the healthy stem cells are infused through a drip,",
            "sub_l2": "just like a standard blood transfusion.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Then, <break time="150ms"/> the new stem cells are given through a simple drip, <break time="180ms"/> just like a blood transfusion.</prosody></speak>',
            "kicker": "STEM CELL INFUSION",
            "headline_l1": "Intravenous Infusion Drip",
            "headline_l2": "Safe Hematopoietic Delivery",
            "badge_text": "Infusion Catheter",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene5.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_left"
        },
        {
            "sub_text": "Over the next few weeks, the new cells travel to your bones and start producing healthy blood cells. This is called engraftment.",
            "sub_l1": "Over several weeks, new cells travel to the bones and make blood.",
            "sub_l2": "This vital milestone is called engraftment.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Over the next few weeks, <break time="180ms"/> the new cells travel to your bones and start producing healthy blood cells. <break time="220ms"/> This is called engraftment.</prosody></speak>',
            "kicker": "CELLULAR ENGRAFTMENT",
            "headline_l1": "Stem Cell Homing to Marrow",
            "headline_l2": "Restored Trilineage Hematopoiesis",
            "badge_text": "Successful Engraftment",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene6.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Full recovery takes time, but this treatment gives your body a fresh start.",
            "sub_l1": "Full recovery takes time,",
            "sub_l2": "giving your immune and blood systems a fresh start.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Full recovery takes time, <break time="180ms"/> but this treatment gives your body a fresh start.</prosody></speak>',
            "kicker": "RECOVERY & NEW LIFE",
            "headline_l1": "Long-Term Immune Reconstitution",
            "headline_l2": "A Fresh Start for Life",
            "badge_text": "Complete Remission",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/bmt_scenes/scene7.jpg"),
            "motion_type": "flow",
            "camera": "zoom_out"
        }
    ]
}

# 3. Config for script-10: Kidney Transplant
kidney_config = {
    "id": "script-10",
    "slug": "kidney",
    "title": "How Kidney Transplantation Works",
    "specialty_name": "KIDNEY TRANSPLANT",
    "header_overlay": os.path.abspath("scratch/nuhavi_kidney_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-kidney-transplant.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-kidney-transplant.mp4"),
    "root_mp4": os.path.abspath("nuhavi-kidney-transplant.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-kidney-transplant.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-kidney-transplant.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-kidney-transplant.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-kidney-transplant.jpg"),
    "poster_time": "00:00:20.000",
    "shots": [
        {
            "sub_text": "Your kidneys filter waste and extra water from your blood. When they fail, dialysis or a kidney transplant is needed.",
            "sub_l1": "Your kidneys filter waste and extra water from blood.",
            "sub_l2": "When they fail, dialysis or a transplant is essential.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your kidneys filter waste and extra water from your blood. <break time="200ms"/> When they fail, dialysis or a kidney transplant is needed.</prosody></speak>',
            "kicker": "RENAL FILTRATION & FAILURE",
            "headline_l1": "Bilateral Renal Clearance",
            "headline_l2": "End-Stage Renal Disease (ESRD)",
            "badge_text": "Native Kidneys",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/kidney_scenes/scene1.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "zoom_in"
        },
        {
            "sub_text": "A new kidney can come from a living donor, usually a close family member, or from a deceased donor.",
            "sub_l1": "A new kidney can come from a living family donor",
            "sub_l2": "or from a deceased donor.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">A new kidney can come from a living donor, <break time="180ms"/> usually a close family member, <break time="180ms"/> or from a deceased donor.</prosody></speak>',
            "kicker": "DONOR PATHWAYS",
            "headline_l1": "Living & Deceased Donation",
            "headline_l2": "HLA Matching & Compatibility",
            "badge_text": "Healthy Donor Graft",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/kidney_scenes/scene2.jpg"),
            "motion_type": "flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "For a living donation, the donor's kidney is usually removed by keyhole surgery. The donor lives normally with one kidney.",
            "sub_l1": "For a living donation, the kidney is removed via keyhole surgery,",
            "sub_l2": "allowing the donor to live a completely normal life.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">For a living donation, <break time="180ms"/> the donor’s kidney is usually removed by keyhole surgery. <break time="220ms"/> The donor lives normally with one kidney.</prosody></speak>',
            "kicker": "MINIMALLY INVASIVE DONOR SURGERY",
            "headline_l1": "Laparoscopic Nephrectomy",
            "headline_l2": "Solitary Kidney Normal Function",
            "badge_text": "Laparoscopic Port",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/kidney_scenes/scene3.jpg"),
            "motion_type": "spine_decompression",
            "camera": "zoom_in"
        },
        {
            "sub_text": "The new kidney is placed in the lower abdomen, not where the old kidneys are. It is connected to an artery, a vein and the bladder. The old kidneys usually stay in place.",
            "sub_l1": "The new kidney is placed in the lower abdomen and connected",
            "sub_l2": "to an artery, vein and bladder, while old kidneys remain.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The new kidney is placed in the lower abdomen, <break time="180ms"/> not where the old kidneys are. <break time="200ms"/> It is connected to an artery, a vein and the bladder. <break time="220ms"/> The old kidneys usually stay in place.</prosody></speak>',
            "kicker": "GRAFT IMPLANTATION & ANASTOMOSIS",
            "headline_l1": "Pelvic Iliac Vessel Anastomosis",
            "headline_l2": "Immediate Ureteral Reconnection",
            "badge_text": "Transplanted Kidney",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/kidney_scenes/scene4.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "zoom_out"
        }
    ]
}

if __name__ == "__main__":
    render_complete_topic_video(ivf_config)
    render_complete_topic_video(bmt_config)
    render_complete_topic_video(kidney_config)
    print("\nBATCH 4 COMPLETE: IVF, BMT, and Kidney successfully rendered!")
