import os, sys
sys.path.append(os.path.abspath('scratch/engine'))
from render_topic_video import render_complete_topic_video

# 1. Config for script-06: Knee and Hip Replacement
joint_config = {
    "id": "script-06",
    "slug": "joint",
    "title": "How Knee and Hip Replacement Surgery Works",
    "specialty_name": "ORTHOPEDICS",
    "header_overlay": os.path.abspath("scratch/nuhavi_orthopedics_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-orthopedics-knee-hip-replacement.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-orthopedics-knee-hip-replacement.mp4"),
    "root_mp4": os.path.abspath("nuhavi-orthopedics-knee-hip-replacement.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-orthopedics-knee-hip-replacement.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-orthopedics-knee-hip-replacement.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-orthopedics-knee-hip-replacement.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-orthopedics-knee-hip-replacement.jpg"),
    "poster_time": "00:00:16.000",
    "shots": [
        {
            "sub_text": "Healthy joints are covered with smooth cartilage. In arthritis, this cartilage wears away and bone rubs on bone, causing pain and stiffness.",
            "sub_l1": "Healthy joints are covered with smooth cartilage.",
            "sub_l2": "In arthritis, cartilage wears away, causing bone friction.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Healthy joints are covered with smooth cartilage. <break time="180ms"/> In arthritis, this cartilage wears away and bone rubs on bone, <break time="150ms"/> causing pain and stiffness.</prosody></speak>',
            "kicker": "UNDERSTANDING ARTHRITIS",
            "headline_l1": "Cartilage Degradation",
            "headline_l2": "Bone-on-Bone Friction",
            "badge_text": "Eroded Cartilage",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/joint_scenes/scene1.jpg"),
            "motion_type": "joint_articulation",
            "camera": "zoom_in"
        },
        {
            "sub_text": "In a knee replacement, the surgeon removes the damaged surfaces of the thigh and shin bones and fits smooth metal parts with a plastic spacer in between.",
            "sub_l1": "In a knee replacement, the surgeon resurfaces the joint,",
            "sub_l2": "fitting precision metal implants with a durable spacer.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a knee replacement, the surgeon removes the damaged surfaces of the thigh and shin bones, <break time="180ms"/> and fits smooth metal parts with a plastic spacer in between.</prosody></speak>',
            "kicker": "TOTAL KNEE ARTHROPLASTY",
            "headline_l1": "Femoral & Tibial Implants",
            "headline_l2": "Ultra-Durable Poly Spacer",
            "badge_text": "Prosthetic Joint",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/joint_scenes/scene2.jpg"),
            "motion_type": "joint_articulation",
            "camera": "pan_right"
        },
        {
            "sub_text": "In a hip replacement, the worn ball and socket are replaced with a new socket in the pelvis and a ball on a stem fitted into the thigh bone.",
            "sub_l1": "In a hip replacement, the ball and socket are replaced",
            "sub_l2": "with a pelvic socket and femoral stem with ceramic ball.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a hip replacement, the worn ball and socket are replaced <break time="180ms"/> with a new socket in the pelvis, and a ball on a stem fitted into the thigh bone.</prosody></speak>',
            "kicker": "TOTAL HIP ARTHROPLASTY",
            "headline_l1": "Acetabular Cup & Ceramic Head",
            "headline_l2": "Titanium Femoral Stem",
            "badge_text": "Ceramic Articulation",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/joint_scenes/scene3.jpg"),
            "motion_type": "joint_articulation",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Restored joint mobility, smooth articulation, and relief from chronic joint pain.",
            "sub_l1": "Restored joint mobility, smooth articulation,",
            "sub_l2": "and lasting relief from chronic joint pain.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Restored joint mobility, <break time="180ms"/> smooth articulation, and relief from chronic joint pain.</prosody></speak>',
            "kicker": "MOBILITY & QUALITY OF LIFE",
            "headline_l1": "Painless Articulation",
            "headline_l2": "Active Daily Mobility",
            "badge_text": "Restored Joint",
            "badge_pos": (1220, 300, 1100, 390, 1220, 300),
            "base_image": os.path.abspath("scratch/joint_scenes/scene4.jpg"),
            "motion_type": "joint_articulation",
            "camera": "zoom_out"
        }
    ]
}

# 2. Config for script-07: Minimally Invasive Spine Surgery
spine_config = {
    "id": "script-07",
    "slug": "spine",
    "title": "How Minimally Invasive Spine Surgery Works",
    "specialty_name": "SPINE SURGERY",
    "header_overlay": os.path.abspath("scratch/nuhavi_spine_header_overlay.png"),
    "output_mp4": os.path.abspath("public/videos/nuhavi-spine-minimally-invasive-surgery.mp4"),
    "dist_mp4": os.path.abspath("dist/videos/nuhavi-spine-minimally-invasive-surgery.mp4"),
    "root_mp4": os.path.abspath("nuhavi-spine-minimally-invasive-surgery.mp4"),
    "output_vtt": os.path.abspath("public/videos/nuhavi-spine-minimally-invasive-surgery.vtt"),
    "dist_vtt": os.path.abspath("dist/videos/nuhavi-spine-minimally-invasive-surgery.vtt"),
    "output_poster": os.path.abspath("public/videos/poster-nuhavi-spine-minimally-invasive-surgery.jpg"),
    "dist_poster": os.path.abspath("dist/videos/poster-nuhavi-spine-minimally-invasive-surgery.jpg"),
    "poster_time": "00:00:22.000",
    "shots": [
        {
            "sub_text": "When a slipped disc or narrowing of the spine presses on a nerve, it can cause pain, numbness or weakness in the arm or leg.",
            "sub_l1": "When a slipped disc or spinal narrowing presses on a nerve,",
            "sub_l2": "it causes pain, numbness or limb weakness.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">When a slipped disc or narrowing of the spine presses on a nerve, <break time="180ms"/> it can cause pain, numbness or weakness in the arm or leg.</prosody></speak>',
            "kicker": "DISC HERNIATION & COMPRESSION",
            "headline_l1": "Nerve Root Compression",
            "headline_l2": "Radiating Radicular Pain",
            "badge_text": "Compressed Nerve",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/spine_scenes/scene1.jpg"),
            "motion_type": "spine_decompression",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Most people improve without surgery. When symptoms persist or weakness develops, surgery may be recommended.",
            "sub_l1": "Most people improve without surgery.",
            "sub_l2": "When symptoms persist, surgery may be recommended.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Most people improve without surgery. <break time="200ms"/> When symptoms persist or weakness develops, surgery may be recommended.</prosody></speak>',
            "kicker": "CLINICAL EVALUATION",
            "headline_l1": "Conservative Assessment",
            "headline_l2": "Clear Surgical Indications",
            "badge_text": "Spine Alignment",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/spine_scenes/scene2.jpg"),
            "motion_type": "flow",
            "camera": "pan_right"
        },
        {
            "sub_text": "Minimally invasive spine surgery uses a small incision and a narrow tube that gently separates the muscles instead of cutting them.",
            "sub_l1": "Minimally invasive spine surgery uses a small incision",
            "sub_l2": "and a tubular retractor that separates muscles gently.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Minimally invasive spine surgery uses a small incision, <break time="180ms"/> and a narrow tube that gently separates the muscles instead of cutting them.</prosody></speak>',
            "kicker": "TUBULAR RETRACTOR SYSTEM",
            "headline_l1": "Muscle-Splitting Approach",
            "headline_l2": "Sub-Centimeter Incision",
            "badge_text": "Micro-Tubular Port",
            "badge_pos": (1240, 280, 1120, 370, 1240, 280),
            "base_image": os.path.abspath("scratch/spine_scenes/scene3.jpg"),
            "motion_type": "spine_decompression",
            "camera": "zoom_in"
        },
        {
            "sub_text": "Using a microscope or a tiny camera, the surgeon removes the disc fragment or bone pressing on the nerve.",
            "sub_l1": "Using a microscope, the surgeon removes the disc fragment",
            "sub_l2": "pressing directly on the spinal nerve.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Using a microscope or a tiny camera, <break time="180ms"/> the surgeon removes the disc fragment or bone pressing on the nerve.</prosody></speak>',
            "kicker": "MICROSCOPIC DECOMPRESSION",
            "headline_l1": "Micro-Rongeur Resection",
            "headline_l2": "Targeted Nerve Unroofing",
            "badge_text": "Decompressed Root",
            "badge_pos": (1220, 290, 1100, 380, 1220, 290),
            "base_image": os.path.abspath("scratch/spine_scenes/scene4.jpg"),
            "motion_type": "spine_decompression",
            "camera": "pan_left"
        },
        {
            "sub_text": "Restored spinal biomechanics, nerve decompression, and rapid mobility.",
            "sub_l1": "Restored spinal biomechanics, nerve decompression,",
            "sub_l2": "and rapid return to pain-free mobility.",
            "ssml": '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Restored spinal biomechanics, <break time="180ms"/> nerve decompression, and rapid mobility.</prosody></speak>',
            "kicker": "RECOVERY & OUTCOMES",
            "headline_l1": "Protected Biomechanics",
            "headline_l2": "Rapid Same-Day Recovery",
            "badge_text": "Intact Spine",
            "badge_pos": (1200, 310, 1080, 400, 1200, 310),
            "base_image": os.path.abspath("scratch/spine_scenes/scene1.jpg"),
            "motion_type": "spine_decompression",
            "camera": "zoom_out"
        }
    ]
}

if __name__ == "__main__":
    render_complete_topic_video(joint_config)
    render_complete_topic_video(spine_config)
    print("\nBATCH 3 COMPLETE: Joint Replacement & Spine Surgery successfully rendered!")
