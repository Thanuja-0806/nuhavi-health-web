import os, sys
sys.path.append(os.path.abspath('scratch/engine'))
from render_topic_video import render_complete_topic_video

# 1. Config for script-04: Chemotherapy and Radiation Therapy
chemo_config = {
    "id": "script-04",
    "slug": "chemo",
    "title": "How Chemotherapy and Radiation Therapy Work",
    "specialty_name": "ONCOLOGY",
    "header_overlay": os.path.abspath("scratch/nuhavi_oncology_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4"),
    "root_mp4": os.path.abspath("nuhavi-oncology-chemotherapy-radiation-therapy.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg"),
    "poster_time": "00:00:22.000",
    "shots": [
        {
            "sub_text": "Cancer cells grow and divide faster than most normal cells. Chemotherapy and radiation therapy both take advantage of this.",
            "sub_l1": "Cancer cells grow and divide faster than most normal cells.",
            "sub_l2": "Chemotherapy and radiation therapy both take advantage of this.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Cancer cells grow and divide faster than most normal cells. <break time="200ms"/> Chemotherapy and radiation therapy both take advantage of this.</prosody></speak>',
            "kicker": "CELLULAR PROLIFERATION",
            "headline_l1": "Rapid Mitotic Division",
            "headline_l2": "Targeting Biological Vulnerability",
            "badge_text": "Malignant Cells",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_01.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Chemotherapy uses medicines that travel through the bloodstream to reach cancer cells throughout the body.",
            "sub_l1": "Chemotherapy uses medicines that travel through the bloodstream",
            "sub_l2": "to reach cancer cells throughout the body.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Chemotherapy uses medicines that travel through the bloodstream <break time="180ms"/> to reach cancer cells throughout the body.</prosody></speak>',
            "kicker": "SYSTEMIC CHEMOTHERAPY",
            "headline_l1": "Circulatory Drug Distribution",
            "headline_l2": "Systemic Anti-Cancer Delivery",
            "badge_text": "Intravenous Agent",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_05.jpg"),
            "motion_type": "pulsing_blood_flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "Because some healthy cells also divide quickly, chemotherapy can cause tiredness, nausea or hair loss.",
            "sub_l1": "Because some healthy cells also divide quickly,",
            "sub_l2": "chemotherapy can cause tiredness, nausea or hair loss.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Because some healthy cells also divide quickly, <break time="180ms"/> chemotherapy can cause tiredness, nausea or hair loss.</prosody></speak>',
            "kicker": "HEALTHY CELLULAR TURNOVER",
            "headline_l1": "Managing Side Effects",
            "headline_l2": "Supportive Care & Protection",
            "badge_text": "Normal Tissue Recovery",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_12.jpg"),
            "motion_type": "cellular",
            "camera": "zoom_out"
        },
        {
            "sub_text": "Radiation therapy uses targeted high-energy rays to damage cancer-cell DNA while protecting nearby healthy organs.",
            "sub_l1": "Radiation therapy uses targeted high-energy rays",
            "sub_l2": "to damage cancer-cell DNA while protecting nearby healthy organs.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Radiation therapy uses targeted high-energy rays <break time="180ms"/> to damage cancer-cell DNA while protecting nearby healthy organs.</prosody></speak>',
            "kicker": "PRECISION RADIOTHERAPY",
            "headline_l1": "Targeted Ionizing Energy",
            "headline_l2": "DNA Disruption & Organ Sparing",
            "badge_text": "Focused Linear Beam",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_20.jpg"),
            "motion_type": "radiation_beam",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Treatment is painless and usually takes a few minutes daily over several weeks.",
            "sub_l1": "Treatment is painless and usually takes",
            "sub_l2": "a few minutes daily over several weeks.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Treatment is painless <break time="150ms"/> and usually takes a few minutes daily over several weeks.</prosody></speak>',
            "kicker": "DAILY OUTPATIENT SESSIONS",
            "headline_l1": "Painless Delivery",
            "headline_l2": "Fractionated Treatment Schedule",
            "badge_text": "LINAC Gantry Arc",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_28.jpg"),
            "motion_type": "radiation_beam",
            "camera": "pan_left"
        },
        {
            "sub_text": "Your cancer team plans best treatment, which may combine chemotherapy, radiation or surgery.",
            "sub_l1": "Your cancer team plans best treatment,",
            "sub_l2": "which may combine chemotherapy, radiation or surgery.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Your cancer team plans best treatment, <break time="180ms"/> which may combine chemotherapy, radiation or surgery.</prosody></speak>',
            "kicker": "MULTIDISCIPLINARY CARE",
            "headline_l1": "Personalised Oncology Plan",
            "headline_l2": "Integrated Multimodal Therapy",
            "badge_text": "Oncology Team",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/chemo_frames/frame_36.jpg"),
            "motion_type": "flow",
            "camera": "zoom_out"
        }
    ]
}

# 2. Config for script-05: Deep Brain Stimulation
dbs_config = {
    "id": "script-05",
    "slug": "dbs",
    "title": "How Deep Brain Stimulation Works",
    "specialty_name": "NEUROLOGY",
    "header_overlay": os.path.abspath("scratch/nuhavi_neurology_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-neurology-deep-brain-stimulation.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-neurology-deep-brain-stimulation.mp4"),
    "root_mp4": os.path.abspath("nuhavi-neurology-deep-brain-stimulation.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-neurology-deep-brain-stimulation.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-neurology-deep-brain-stimulation.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-neurology-deep-brain-stimulation.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-neurology-deep-brain-stimulation.jpg"),
    "poster_time": "00:00:20.000",
    "shots": [
        {
            "sub_text": "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.",
            "sub_l1": "In conditions like Parkinson’s disease and essential tremor,",
            "sub_l2": "abnormal signals in deep parts of the brain cause symptoms.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In conditions like Parkinson’s disease and essential tremor, <break time="200ms"/> abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.</prosody></speak>',
            "kicker": "UNDERSTANDING MOVEMENT DISORDERS",
            "headline_l1": "Basal Ganglia Disruption",
            "headline_l2": "Erratic Neural Oscillations",
            "badge_text": "Deep Brain Nucleus",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/dbs_scenes/scene1.jpg"),
            "motion_type": "dbs_stimulation",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Medicines often help for many years. But for some people, symptoms become harder to control over time.",
            "sub_l1": "Medicines often help for many years.",
            "sub_l2": "But for some people, symptoms become harder to control.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Medicines often help for many years. <break time="220ms"/> But for some people, symptoms become harder to control over time.</prosody></speak>',
            "kicker": "MOTOR FLUCTUATIONS",
            "headline_l1": "Medication Limitations",
            "headline_l2": "Managing Advanced Symptoms",
            "badge_text": "Dopamine Pathway",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/dbs_scenes/scene2.jpg"),
            "motion_type": "flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker.",
            "sub_l1": "Deep Brain Stimulation places thin electrodes deep in the brain,",
            "sub_l2": "connected to a neurostimulator under the skin of the chest.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. <break time="220ms"/> They connect to a small battery-powered device under the skin of the chest, <break time="180ms"/> similar to a heart pacemaker.</prosody></speak>',
            "kicker": "PRECISION IMPLANTATION",
            "headline_l1": "Stereotactic Lead Placement",
            "headline_l2": "Implantable Pulse Generator",
            "badge_text": "Electrode Array",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/dbs_scenes/scene3.jpg"),
            "motion_type": "dbs_stimulation",
            "camera": "zoom_in"
        },
        {
            "sub_text": "The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness.",
            "sub_l1": "The device sends mild electrical pulses to regulate signals,",
            "sub_l2": "significantly reducing tremor and muscle stiffness.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">The device sends mild electrical pulses that help regulate abnormal brain signals, <break time="180ms"/> which can reduce tremor and stiffness.</prosody></speak>',
            "kicker": "ELECTRICAL NEUROMODULATION",
            "headline_l1": "Restored Neural Circuitry",
            "headline_l2": "Significant Tremor & Rigidity Relief",
            "badge_text": "High-Frequency Pulses",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/dbs_scenes/scene4.jpg"),
            "motion_type": "dbs_stimulation",
            "camera": "zoom_out"
        }
    ]
}

if __name__ == "__main__":
    render_complete_topic_video(chemo_config)
    render_complete_topic_video(dbs_config)
    print("\nBATCH 2 COMPLETE: Chemo & DBS successfully rendered!")
