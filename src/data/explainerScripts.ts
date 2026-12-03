/**
 * src/data/explainerScripts.ts
 * Nuhavi Health — 10 Explainer Video Scripts (60-120s Patient Education Format)
 * Extracted directly from Nuhavi-Knowledge-Centre-All-Articles.pdf (Pages 224-230).
 *
 * Designed for 2D animation studios with subtitles and warm, clear clinical narrative.
 */

export interface ExplainerScriptScene {
  time: string;
  visual: string;
  narration: string;
  timestamp: string;
  visualDirection: string;
  audioVoiceover: string;
  onScreenGraphics: string;
}

export interface ExplainerScript {
  id: string;
  title: string;
  specialtySlug: string;
  specialtyTitle: string;
  duration: string;
  targetDurationSeconds: number;
  wordCount: string;
  style: string;
  coreMessage: string;
  targetAudience: string;
  scenes: ExplainerScriptScene[];
  isProduced?: boolean;
  videoSrc?: string;
  posterSrc?: string;
  captionsSrc?: string;
}

export const explainerScriptsList: ExplainerScript[] = [
  {
    "id": "script-01",
    "title": "How Heart Bypass Surgery (CABG) Works",
    "specialtySlug": "cardiology",
    "specialtyTitle": "Cardiology",
    "duration": "1 min 24 sec",
    "targetDurationSeconds": 84,
    "wordCount": "173 narration words",
    "style": "2D animation, warm medical palette, on-screen captions; no surgical footage",
    "coreMessage": "Plain-language 60-120s animated clinical explainer: How Heart Bypass Surgery (CABG) Works.",
    "targetAudience": "Patients and families exploring Cardiology treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-cardiology-heart-bypass-surgery.mp4",
    "posterSrc": "/videos/poster-nuhavi-cardiology-heart-bypass-surgery.jpg",
    "scenes": [
      {
        "time": "0:00-0:10",
        "visual": "A beating heart; camera zooms to the coronary arteries on its surface",
        "narration": "Your heart is a muscle, and like every muscle it needs a steady supply of blood. That blood flows through small vessels called coronary arteries.",
        "timestamp": "0:00-0:10",
        "visualDirection": "A beating heart; camera zooms to the coronary arteries on its surface",
        "audioVoiceover": "Your heart is a muscle, and like every muscle it needs a steady supply of blood. That blood flows through small vessels called coronary arteries.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      },
      {
        "time": "0:10-0:25",
        "visual": "Plaque slowly builds inside an artery; blood flow thins to a trickle",
        "narration": "Over time, fatty plaque can build up inside these arteries, narrowing them. Less blood reaches the heart, which can cause chest pain, breathlessness or a heart attack.",
        "timestamp": "0:10-0:25",
        "visualDirection": "Plaque slowly builds inside an artery; blood flow thins to a trickle",
        "audioVoiceover": "Over time, fatty plaque can build up inside these arteries, narrowing them. Less blood reaches the heart, which can cause chest pain, breathlessness or a heart attack.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      },
      {
        "time": "0:25-0:40",
        "visual": "Animated road map with a traffic jam and a new bypass road",
        "narration": "When several arteries are badly blocked, doctors may recommend bypass surgery. Just like a road bypass lets traffic avoid a jam, a surgical bypass lets blood flow around a blockage.",
        "timestamp": "0:25-0:40",
        "visualDirection": "Animated road map with a traffic jam and a new bypass road",
        "audioVoiceover": "When several arteries are badly blocked, doctors may recommend bypass surgery. Just like a road bypass lets traffic avoid a jam, a surgical bypass lets blood flow around a blockage.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      },
      {
        "time": "0:40-0:55",
        "visual": "Highlight graft sources: chest wall artery, leg vein, forearm artery",
        "narration": "The surgeon uses a healthy blood vessel called a graft, usually taken from inside the chest wall, the leg or the forearm.",
        "timestamp": "0:40-0:55",
        "visualDirection": "Highlight graft sources: chest wall artery, leg vein, forearm artery",
        "audioVoiceover": "The surgeon uses a healthy blood vessel called a graft, usually taken from inside the chest wall, the leg or the forearm.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      },
      {
        "time": "0:55-1:10",
        "visual": "Graft attached above and below the blockage; blood flows freely",
        "narration": "One end of the graft is attached above the blockage and the other end below it. Blood now has a new path to reach the heart muscle.",
        "timestamp": "0:55-1:10",
        "visualDirection": "Graft attached above and below the blockage; blood flows freely",
        "audioVoiceover": "One end of the graft is attached above the blockage and the other end below it. Blood now has a new path to reach the heart muscle.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      },
      {
        "time": "1:10-1:30",
        "visual": "Patient walking, attending cardiac rehab, taking medicines",
        "narration": "Most patients spend a few days in hospital and recover over two to three months. Medicines, cardiac rehabilitation and healthy habits help keep the new grafts open for years. Talk to your heart specialist about whether bypass surgery is right for you.",
        "timestamp": "1:10-1:30",
        "visualDirection": "Patient walking, attending cardiac rehab, taking medicines",
        "audioVoiceover": "Most patients spend a few days in hospital and recover over two to three months. Medicines, cardiac rehabilitation and healthy habits help keep the new grafts open for years. Talk to your heart specialist about whether bypass surgery is right for you.",
        "onScreenGraphics": "Nuhavi Health · How Heart Bypass Surgery (CABG) Works"
      }
    ]
  },
  {
    "id": "script-02",
    "title": "How Angioplasty and Stenting Work",
    "specialtySlug": "cardiology",
    "specialtyTitle": "Cardiology",
    "duration": "40 seconds",
    "targetDurationSeconds": 40,
    "wordCount": "68 narration words",
    "style": "Photorealistic 3D medical animation; captions",
    "coreMessage": "Plain-language 40s 3D animated clinical explainer: How Angioplasty and Stenting Work.",
    "targetAudience": "Patients and families exploring Cardiology treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-cardiology-angioplasty-stenting.mp4",
    "posterSrc": "/videos/poster-nuhavi-cardiology-angioplasty-stenting.jpg",
    "captionsSrc": "/videos/nuhavi-cardiology-angioplasty-stenting.vtt",
    "scenes": [
      {
        "time": "0:00-0:06",
        "visual": "Detailed 3D coronary artery with fatty plaque narrowing the passage and reduced red blood cell flow",
        "narration": "When coronary arteries narrow, blood flow to the heart becomes restricted.",
        "timestamp": "0:00-0:06",
        "visualDirection": "Detailed 3D coronary artery with fatty plaque narrowing the passage and reduced red blood cell flow",
        "audioVoiceover": "When coronary arteries narrow, blood flow to the heart becomes restricted.",
        "onScreenGraphics": "CORONARY ARTERY BLOCKAGE"
      },
      {
        "time": "0:06-0:13",
        "visual": "A medical catheter and guidewire advance toward the coronary artery with contrast dye highlighting the blockage",
        "narration": "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
        "timestamp": "0:06-0:13",
        "visualDirection": "A medical catheter and guidewire advance toward the coronary artery with contrast dye highlighting the blockage",
        "audioVoiceover": "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
        "onScreenGraphics": "LOCATING THE BLOCKAGE"
      },
      {
        "time": "0:13-0:22",
        "visual": "Guidewire crosses blockage; tiny balloon inflates and presses plaque against the artery wall, opening the vessel",
        "narration": "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
        "timestamp": "0:13-0:22",
        "visualDirection": "Guidewire crosses blockage; tiny balloon inflates and presses plaque against the artery wall, opening the vessel",
        "audioVoiceover": "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
        "onScreenGraphics": "BALLOON ANGIOPLASTY"
      },
      {
        "time": "0:22-0:32",
        "visual": "Metallic mesh stent expands inside the artery; balloon deflates and is removed, leaving stent in place with free blood flow",
        "narration": "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
        "timestamp": "0:22-0:32",
        "visualDirection": "Metallic mesh stent expands inside the artery; balloon deflates and is removed, leaving stent in place with free blood flow",
        "audioVoiceover": "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
        "onScreenGraphics": "STENT PLACEMENT"
      },
      {
        "time": "0:32-0:40",
        "visual": "Before-and-after comparison of narrowed vs stented artery with premium 3D heart model and restored perfusion",
        "narration": "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
        "timestamp": "0:32-0:40",
        "visualDirection": "Before-and-after comparison of narrowed vs stented artery with premium 3D heart model and restored perfusion",
        "audioVoiceover": "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
        "onScreenGraphics": "BETTER BLOOD FLOW. BETTER HEART CARE."
      }
    ]
  },
  {
    "id": "script-03",
    "title": "How CAR-T Cell Therapy Works",
    "specialtySlug": "oncology",
    "specialtyTitle": "Oncology",
    "duration": "40 seconds",
    "targetDurationSeconds": 40,
    "wordCount": "91 narration words",
    "style": "3D medical animation, dark cinematic navy palette, on-screen safety guidance, no human characters",
    "coreMessage": "Plain-language 40s animated clinical explainer: How CAR-T Cell Therapy Works.",
    "targetAudience": "Patients and families exploring Oncology treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-oncology-car-t-cell-therapy.mp4",
    "posterSrc": "/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg",
    "captionsSrc": "/videos/nuhavi-oncology-car-t-cell-therapy.vtt",
    "scenes": [
      {
        "time": "0:00-0:06",
        "visual": "Cinematic microscopic view inside a bloodstream; T-cells move through blood vessels and pass disguised cancer cells",
        "narration": "Your immune system uses T-cells to fight disease, but some cancer cells can hide from them.",
        "timestamp": "0:00-0:06",
        "visualDirection": "Cinematic microscopic view inside a bloodstream; T-cells move through blood vessels and pass disguised cancer cells",
        "audioVoiceover": "Your immune system uses T-cells to fight disease, but some cancer cells can hide from them.",
        "onScreenGraphics": "THE IMMUNE SYSTEM & CANCER"
      },
      {
        "time": "0:06-0:12",
        "visual": "Realistic 3D medical animation of blood flowing through an apheresis machine, separating T-cells and returning the remaining blood",
        "narration": "CAR-T therapy starts by collecting the patient's own T-cells from the blood.",
        "timestamp": "0:06-0:12",
        "visualDirection": "Realistic 3D medical animation of blood flowing through an apheresis machine, separating T-cells and returning the remaining blood",
        "audioVoiceover": "CAR-T therapy starts by collecting the patient's own T-cells from the blood.",
        "onScreenGraphics": "APHERESIS & T-CELL EXTRACTION"
      },
      {
        "time": "0:12-0:19",
        "visual": "Close-up laboratory animation: A T-cell receives a new CAR receptor, shown fitting a specific cancer-cell marker like a key",
        "narration": "In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19.",
        "timestamp": "0:12-0:19",
        "visualDirection": "Close-up laboratory animation: A T-cell receives a new CAR receptor, shown fitting a specific cancer-cell marker like a key",
        "audioVoiceover": "In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19.",
        "onScreenGraphics": "CHIMERIC ANTIGEN RECEPTOR (CAR)"
      },
      {
        "time": "0:19-0:24",
        "visual": "Modified T-cells multiplying into a large group, with a smooth microscopic zoom",
        "narration": "The modified cells are multiplied into millions.",
        "timestamp": "0:19-0:24",
        "visualDirection": "Modified T-cells multiplying into a large group, with a smooth microscopic zoom",
        "audioVoiceover": "The modified cells are multiplied into millions.",
        "onScreenGraphics": "CELLULAR EXPANSION"
      },
      {
        "time": "0:24-0:30",
        "visual": "Medical infusion bag and tubing, followed by CAR-T cells entering a bloodstream; strictly no human body or patient shown",
        "narration": "After preparatory chemotherapy, the CAR-T cells are infused back into the body.",
        "timestamp": "0:24-0:30",
        "visualDirection": "Medical infusion bag and tubing, followed by CAR-T cells entering a bloodstream; strictly no human body or patient shown",
        "audioVoiceover": "After preparatory chemotherapy, the CAR-T cells are infused back into the body.",
        "onScreenGraphics": "PATIENT INFUSION"
      },
      {
        "time": "0:30-0:36",
        "visual": "CAR-T cells recognise, attach to and destroy cancer cells, followed by T-cell multiplication",
        "narration": "They recognise and attack cancer cells, then multiply to continue the fight.",
        "timestamp": "0:30-0:36",
        "visualDirection": "CAR-T cells recognise, attach to and destroy cancer cells, followed by T-cell multiplication",
        "audioVoiceover": "They recognise and attack cancer cells, then multiply to continue the fight.",
        "onScreenGraphics": "TARGETED CANCER DESTRUCTION"
      },
      {
        "time": "0:36-0:40",
        "visual": "Elegant navy medical background with animated cells and concise on-screen safety text",
        "narration": "Close monitoring is essential. Ask a haematologist if this treatment may be suitable.",
        "timestamp": "0:36-0:40",
        "visualDirection": "Elegant navy medical background with animated cells and concise on-screen safety text",
        "audioVoiceover": "Close monitoring is essential. Ask a haematologist if this treatment may be suitable.",
        "onScreenGraphics": "Close monitoring is essential | Possible side effects: fever and confusion | Suitable only for certain blood cancers"
      }
    ]
  },
  {
    "id": "script-04",
    "title": "How Chemotherapy and Radiation Therapy Work",
    "specialtySlug": "oncology",
    "specialtyTitle": "Oncology",
    "duration": "45 seconds",
    "targetDurationSeconds": 45,
    "wordCount": "95 narration words",
    "style": "3D medical animation, dark cinematic navy palette, on-screen guidance",
    "coreMessage": "Plain-language 45s animated clinical explainer: How Chemotherapy and Radiation Therapy Work.",
    "targetAudience": "Patients and families exploring Oncology treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
    "posterSrc": "/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg",
    "captionsSrc": "/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt",
    "scenes": [
      {
        "time": "0:00-0:09",
        "visual": "Normal cells dividing in order; cancer cells dividing rapidly with red cellular illumination",
        "narration": "Cancer cells grow and divide faster than most normal cells. Chemotherapy and radiation therapy both take advantage of this.",
        "timestamp": "0:00-0:09",
        "visualDirection": "Normal cells dividing in order; cancer cells dividing rapidly with red cellular illumination",
        "audioVoiceover": "Cancer cells grow and divide faster than most normal cells. Chemotherapy and radiation therapy both take advantage of this.",
        "onScreenGraphics": "HOW CANCER GROWS"
      },
      {
        "time": "0:09-0:15",
        "visual": "Chemotherapy medicines and glowing particles travelling through the bloodstream to cancer cells",
        "narration": "Chemotherapy uses medicines that travel through the bloodstream to reach cancer cells throughout the body.",
        "timestamp": "0:09-0:15",
        "visualDirection": "Chemotherapy medicines and glowing particles travelling through the bloodstream to cancer cells",
        "audioVoiceover": "Chemotherapy uses medicines that travel through the bloodstream to reach cancer cells throughout the body.",
        "onScreenGraphics": "HOW CHEMOTHERAPY WORKS"
      },
      {
        "time": "0:15-0:22",
        "visual": "Anatomical skin cross-section with hair follicle, blood vessels and side effect icons",
        "narration": "Because some healthy cells also divide quickly, chemotherapy can cause tiredness, nausea or hair loss.",
        "timestamp": "0:15-0:22",
        "visualDirection": "Anatomical skin cross-section with hair follicle, blood vessels and side effect icons",
        "audioVoiceover": "Because some healthy cells also divide quickly, chemotherapy can cause tiredness, nausea or hair loss.",
        "onScreenGraphics": "CHEMOTHERAPY SIDE EFFECTS"
      },
      {
        "time": "0:22-0:30",
        "visual": "Radiation machine linear accelerator delivers high-energy rays directly into cancer-cell DNA helix",
        "narration": "Radiation therapy uses targeted high-energy rays to damage cancer-cell DNA while protecting nearby healthy organs.",
        "timestamp": "0:22-0:30",
        "visualDirection": "Radiation machine linear accelerator delivers high-energy rays directly into cancer-cell DNA helix",
        "audioVoiceover": "Radiation therapy uses targeted high-energy rays to damage cancer-cell DNA while protecting nearby healthy organs.",
        "onScreenGraphics": "INTRODUCING RADIATION THERAPY"
      },
      {
        "time": "0:30-0:38",
        "visual": "Patient in linear accelerator treatment suite with calendar schedule of daily treatment sessions",
        "narration": "Treatment is painless and usually takes a few minutes daily over several weeks.",
        "timestamp": "0:30-0:38",
        "visualDirection": "Patient in linear accelerator treatment suite with calendar schedule of daily treatment sessions",
        "audioVoiceover": "Treatment is painless and usually takes a few minutes daily over several weeks.",
        "onScreenGraphics": "RADIATION TREATMENT PROCESS"
      },
      {
        "time": "0:38-0:45",
        "visual": "Clinical oncology team reviewing multimodal personalized treatment plan combining chemo, radiation and surgery",
        "narration": "Your cancer team plans best treatment, which may combine chemotherapy, radiation or surgery.",
        "timestamp": "0:38-0:45",
        "visualDirection": "Clinical oncology team reviewing multimodal personalized treatment plan combining chemo, radiation and surgery",
        "audioVoiceover": "Your cancer team plans best treatment, which may combine chemotherapy, radiation or surgery.",
        "onScreenGraphics": "PERSONALIZED CANCER TREATMENT"
      }
    ]
  },
  {
    "id": "script-05",
    "title": "How Deep Brain Stimulation Works",
    "specialtySlug": "neurology",
    "specialtyTitle": "Neurology",
    "duration": "45 seconds",
    "targetDurationSeconds": 45,
    "wordCount": "89 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Deep Brain Stimulation Works.",
    "targetAudience": "Patients and families exploring Neurology treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-neurology-deep-brain-stimulation.mp4",
    "posterSrc": "/videos/poster-nuhavi-neurology-deep-brain-stimulation.jpg",
    "captionsSrc": "/videos/nuhavi-neurology-deep-brain-stimulation.vtt",
    "scenes": [
      {
        "time": "0:00-0:11",
        "visual": "Realistic 3D human brain and hand with tremor; abnormal electrical signals in deep brain regions shown using subtle flashes",
        "narration": "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.",
        "timestamp": "0:00-0:11",
        "visualDirection": "Realistic 3D human brain and hand with tremor; abnormal electrical signals in deep brain regions shown using subtle flashes",
        "audioVoiceover": "In conditions like Parkinson's disease and essential tremor, abnormal signals in deep parts of the brain can cause shaking, stiffness and slow movement.",
        "onScreenGraphics": "Nuhavi Health · How Deep Brain Stimulation Works"
      },
      {
        "time": "0:11-0:18",
        "visual": "Medication timeline; initially symptoms improve, then gradually fluctuate throughout the day",
        "narration": "Medicines often help for many years. But for some people, symptoms become harder to control over time.",
        "timestamp": "0:11-0:18",
        "visualDirection": "Medication timeline; initially symptoms improve, then gradually fluctuate throughout the day",
        "audioVoiceover": "Medicines often help for many years. But for some people, symptoms become harder to control over time.",
        "onScreenGraphics": "Nuhavi Health · How Deep Brain Stimulation Works"
      },
      {
        "time": "0:18-0:30",
        "visual": "Realistic anatomical 3D brain; thin electrode placed into precise deep-brain target, connecting wire travelling beneath skin towards small neurostimulator under chest skin",
        "narration": "Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker.",
        "timestamp": "0:18-0:30",
        "visualDirection": "Realistic anatomical 3D brain; thin electrode placed into precise deep-brain target, connecting wire travelling beneath skin towards small neurostimulator under chest skin",
        "audioVoiceover": "Deep Brain Stimulation places very thin electrodes in a precise target deep in the brain. They connect to a small battery-powered device under the skin of the chest, similar to a heart pacemaker.",
        "onScreenGraphics": "Nuhavi Health · How Deep Brain Stimulation Works"
      },
      {
        "time": "0:30-0:45",
        "visual": "Device sending gentle electrical pulses through electrode; abnormal brain signals become regular, hand tremor visibly reducing, clean anatomical illustration",
        "narration": "The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness.",
        "timestamp": "0:30-0:45",
        "visualDirection": "Device sending gentle electrical pulses through electrode; abnormal brain signals become regular, hand tremor visibly reducing, clean anatomical illustration",
        "audioVoiceover": "The device sends mild electrical pulses that help regulate abnormal brain signals, which can reduce tremor and stiffness.",
        "onScreenGraphics": "Nuhavi Health · How Deep Brain Stimulation Works"
      }
    ]
  },
  {
    "id": "script-06",
    "title": "How Knee and Hip Replacement Surgery Works",
    "specialtySlug": "orthopedics",
    "specialtyTitle": "Orthopedics",
    "duration": "43 seconds",
    "targetDurationSeconds": 43,
    "wordCount": "72 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Knee and Hip Replacement Surgery Works.",
    "targetAudience": "Patients and families exploring Orthopedics treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-orthopedics-knee-hip-replacement.mp4",
    "posterSrc": "/videos/poster-nuhavi-orthopedics-knee-hip-replacement.jpg",
    "captionsSrc": "/videos/nuhavi-orthopedics-knee-hip-replacement.vtt",
    "scenes": [
      {
        "time": "0:00-0:12",
        "visual": "Healthy knee with smooth cartilage vs arthritic knee with worn cartilage and bones rubbing together",
        "narration": "Healthy joints are covered with smooth cartilage. In arthritis, this cartilage wears away and bone rubs on bone, causing pain and stiffness.",
        "timestamp": "0:00-0:12",
        "visualDirection": "Healthy knee with smooth cartilage vs arthritic knee with worn cartilage and bones rubbing together",
        "audioVoiceover": "Healthy joints are covered with smooth cartilage. In arthritis, this cartilage wears away and bone rubs on bone, causing pain and stiffness.",
        "onScreenGraphics": "Nuhavi Health · How Knee & Hip Replacement Works"
      },
      {
        "time": "0:12-0:23",
        "visual": "Damaged surfaces of thigh and shin bones removed; smooth metal components and plastic spacer fitted",
        "narration": "In a knee replacement, the surgeon removes the damaged surfaces of the thigh and shin bones and fits smooth metal parts with a plastic spacer in between.",
        "timestamp": "0:12-0:23",
        "visualDirection": "Damaged surfaces of thigh and shin bones removed; smooth metal components and plastic spacer fitted",
        "audioVoiceover": "In a knee replacement, the surgeon removes the damaged surfaces of the thigh and shin bones and fits smooth metal parts with a plastic spacer in between.",
        "onScreenGraphics": "Nuhavi Health · How Knee & Hip Replacement Works"
      },
      {
        "time": "0:23-0:34",
        "visual": "Worn ball and socket replaced with pelvic cup, liner, and femoral ball on stem fitted into the thigh bone",
        "narration": "In a hip replacement, the worn ball and socket are replaced with a new socket in the pelvis and a ball on a stem fitted into the thigh bone.",
        "timestamp": "0:23-0:34",
        "visualDirection": "Worn ball and socket replaced with pelvic cup, liner, and femoral ball on stem fitted into the thigh bone",
        "audioVoiceover": "In a hip replacement, the worn ball and socket are replaced with a new socket in the pelvis and a ball on a stem fitted into the thigh bone.",
        "onScreenGraphics": "Nuhavi Health · How Knee & Hip Replacement Works"
      },
      {
        "time": "0:34-0:43",
        "visual": "Restored joint biomechanics and mobility vectors; smooth articulation, Nuhavi Health outro",
        "narration": "Restored joint mobility, smooth articulation, and relief from chronic joint pain.",
        "timestamp": "0:34-0:43",
        "visualDirection": "Restored joint biomechanics and mobility vectors; smooth articulation, Nuhavi Health outro",
        "audioVoiceover": "Restored joint mobility, smooth articulation, and relief from chronic joint pain.",
        "onScreenGraphics": "RESTORED JOINT MOBILITY & ALIGNMENT"
      }
    ]
  },
  {
    "id": "script-07",
    "title": "How Minimally Invasive Spine Surgery Works",
    "specialtySlug": "spine-surgery",
    "specialtyTitle": "Spine Surgery",
    "duration": "45 seconds",
    "targetDurationSeconds": 45,
    "wordCount": "62 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Minimally Invasive Spine Surgery Works.",
    "targetAudience": "Patients and families exploring Spine Surgery treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-spine-minimally-invasive-surgery.mp4",
    "posterSrc": "/videos/poster-nuhavi-spine-minimally-invasive-surgery.jpg",
    "captionsSrc": "/videos/nuhavi-spine-minimally-invasive-surgery.vtt",
    "scenes": [
      {
        "time": "0:00-0:10",
        "visual": "Lumbar spine cross-section with herniated lumbar disc compressing the exiting nerve root and radiating pain pathway",
        "narration": "When a slipped disc or narrowing of the spine presses on a nerve, it can cause pain, numbness or weakness in the arm or leg.",
        "timestamp": "0:00-0:10",
        "visualDirection": "Lumbar spine cross-section with herniated lumbar disc compressing the exiting nerve root and radiating pain pathway",
        "audioVoiceover": "When a slipped disc or narrowing of the spine presses on a nerve, it can cause pain, numbness or weakness in the arm or leg.",
        "onScreenGraphics": "UNDERSTANDING THE PROBLEM: NERVE COMPRESSION"
      },
      {
        "time": "0:10-0:19",
        "visual": "Conditioning paraspinal muscles and kinetic stabilization vectors for conservative spinal rehabilitation",
        "narration": "Most people improve without surgery. When symptoms persist or weakness develops, surgery may be recommended.",
        "timestamp": "0:10-0:19",
        "visualDirection": "Conditioning paraspinal muscles and kinetic stabilization vectors for conservative spinal rehabilitation",
        "audioVoiceover": "Most people improve without surgery. When symptoms persist or weakness develops, surgery may be recommended.",
        "onScreenGraphics": "CONSERVATIVE CARE & PHYSIOTHERAPY"
      },
      {
        "time": "0:19-0:29",
        "visual": "Micro-incision with cylindrical tubular retractor gently dilating and parting paraspinal muscle fibers without cutting",
        "narration": "Minimally invasive spine surgery uses a small incision and a narrow tube that gently separates the muscles instead of cutting them.",
        "timestamp": "0:19-0:29",
        "visualDirection": "Micro-incision with cylindrical tubular retractor gently dilating and parting paraspinal muscle fibers without cutting",
        "audioVoiceover": "Minimally invasive spine surgery uses a small incision and a narrow tube that gently separates the muscles instead of cutting them.",
        "onScreenGraphics": "MINIMALLY INVASIVE ACCESS: TUBULAR RETRACTOR"
      },
      {
        "time": "0:29-0:41",
        "visual": "High-magnification surgical microscopic visualization through tubular retractor extracting disc fragment and fully decompressing the nerve root",
        "narration": "Using a microscope or a tiny camera, the surgeon removes the disc fragment or bone pressing on the nerve.",
        "timestamp": "0:29-0:41",
        "visualDirection": "High-magnification surgical microscopic visualization through tubular retractor extracting disc fragment and fully decompressing the nerve root",
        "audioVoiceover": "Using a microscope or a tiny camera, the surgeon removes the disc fragment or bone pressing on the nerve.",
        "onScreenGraphics": "MICROSCOPIC NERVE DECOMPRESSION · NERVE ROOT FULLY DECOMPRESSED"
      },
      {
        "time": "0:41-0:45",
        "visual": "Nuhavi Health clinical outro with brand crest, website URL and educational disclaimer",
        "narration": "Restored spinal biomechanics, nerve decompression, and rapid mobility.",
        "timestamp": "0:41-0:45",
        "visualDirection": "Nuhavi Health clinical outro with brand crest, website URL and educational disclaimer",
        "audioVoiceover": "Restored spinal biomechanics, nerve decompression, and rapid mobility.",
        "onScreenGraphics": "NUHAVI HEALTH · Transforming Specialised Care in India"
      }
    ]
  },
  {
    "id": "script-08",
    "title": "How IVF and Embryo Transfer Work",
    "specialtySlug": "ivf",
    "specialtyTitle": "IVF & Reproductive Medicine",
    "duration": "52 seconds",
    "targetDurationSeconds": 52,
    "wordCount": "68 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How IVF and Embryo Transfer Work.",
    "targetAudience": "Patients and families exploring IVF & Reproductive Medicine treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-ivf-treatment.mp4",
    "posterSrc": "/videos/poster-nuhavi-ivf-treatment.jpg",
    "captionsSrc": "/videos/nuhavi-ivf-treatment.vtt",
    "scenes": [
      {
        "time": "0:00-0:11",
        "visual": "Ovary releasing an egg into the fallopian tube with motile sperm cells migrating to meet the egg",
        "narration": "In natural conception, an egg released from the ovary meets sperm in the fallopian tube. IVF carries out this step in a laboratory.",
        "timestamp": "0:00-0:11",
        "visualDirection": "Ovary releasing an egg into the fallopian tube with motile sperm cells migrating to meet the egg",
        "audioVoiceover": "In natural conception, an egg released from the ovary meets sperm in the fallopian tube. IVF carries out this step in a laboratory.",
        "onScreenGraphics": "NATURAL CONCEPTION: OOCYTE & SPERM"
      },
      {
        "time": "0:11-0:20",
        "visual": "Hormonal stimulation of ovaries with several follicles maturing and tracked with ultrasound scanning",
        "narration": "First, hormone injections help the ovaries develop several eggs. Regular scans track their growth.",
        "timestamp": "0:11-0:20",
        "visualDirection": "Hormonal stimulation of ovaries with several follicles maturing and tracked with ultrasound scanning",
        "audioVoiceover": "First, hormone injections help the ovaries develop several eggs. Regular scans track their growth.",
        "onScreenGraphics": "OVARIAN STIMULATION & MONITORING"
      },
      {
        "time": "0:20-0:29",
        "visual": "Ultrasound-guided thin aspiration needle collecting mature eggs under sedation in a controlled clinical procedure",
        "narration": "When the eggs are ready, they are collected in a short procedure under sedation, using a thin needle guided by ultrasound.",
        "timestamp": "0:20-0:29",
        "visualDirection": "Ultrasound-guided thin aspiration needle collecting mature eggs under sedation in a controlled clinical procedure",
        "audioVoiceover": "When the eggs are ready, they are collected in a short procedure under sedation, using a thin needle guided by ultrasound.",
        "onScreenGraphics": "ULTRASOUND-GUIDED EGG COLLECTION"
      },
      {
        "time": "0:29-0:48",
        "visual": "Collected eggs combined with sperm in laboratory dish, and close-up ICSI micromanipulation injecting single sperm",
        "narration": "In the laboratory, the eggs are combined with sperm. Sometimes a single sperm is injected into each egg, a technique called ICSI.",
        "timestamp": "0:29-0:48",
        "visualDirection": "Collected eggs combined with sperm in laboratory dish, and close-up ICSI micromanipulation injecting single sperm",
        "audioVoiceover": "In the laboratory, the eggs are combined with sperm. Sometimes a single sperm is injected into each egg, a technique called ICSI.",
        "onScreenGraphics": "LABORATORY FERTILISATION & ICSI · FERTILISATION & BLASTOCYST DEVELOPMENT"
      },
      {
        "time": "0:48-0:52",
        "visual": "Nuhavi Health clinical outro with brand crest, website URL and educational reproductive medicine guidance",
        "narration": "Restored conception pathway, fertilization, and expert embryology guidance.",
        "timestamp": "0:48-0:52",
        "visualDirection": "Nuhavi Health clinical outro with brand crest, website URL and educational reproductive medicine guidance",
        "audioVoiceover": "Restored conception pathway, fertilization, and expert embryology guidance.",
        "onScreenGraphics": "NUHAVI HEALTH · Transforming Specialised Care in India"
      }
    ]
  },
  {
    "id": "script-09",
    "title": "How Bone Marrow Transplantation Works",
    "specialtySlug": "bone-marrow-transplant",
    "specialtyTitle": "Bone Marrow Transplant",
    "duration": "69 seconds",
    "targetDurationSeconds": 69,
    "wordCount": "109 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language 69s 3D animated clinical explainer: How Bone Marrow Transplantation Works.",
    "targetAudience": "Patients and families exploring Bone Marrow Transplant treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-bone-marrow-transplant.mp4",
    "posterSrc": "/videos/poster-nuhavi-bone-marrow-transplant.jpg",
    "captionsSrc": "/videos/nuhavi-bone-marrow-transplant.vtt",
    "scenes": [
      {
        "time": "0:00-0:07",
        "visual": "3D cross-section of femur revealing soft bone marrow and continuous blood cell production",
        "narration": "Inside your bones is bone marrow, a soft tissue that makes all your blood cells.",
        "timestamp": "0:00-0:07",
        "visualDirection": "3D cross-section of femur revealing soft bone marrow and continuous blood cell production",
        "audioVoiceover": "Inside your bones is bone marrow, a soft tissue that makes all your blood cells.",
        "onScreenGraphics": "Nuhavi Health · Bone Marrow Function"
      },
      {
        "time": "0:07-0:14",
        "visual": "Diseased marrow environment with abnormal malignant cells multiplying and displacing healthy haematopoiesis",
        "narration": "When cancer or disease damages this factory, abnormal cells take over.",
        "timestamp": "0:07-0:14",
        "visualDirection": "Diseased marrow environment with abnormal malignant cells multiplying and displacing healthy haematopoiesis",
        "audioVoiceover": "When cancer or disease damages this factory, abnormal cells take over.",
        "onScreenGraphics": "Nuhavi Health · Diseased Marrow"
      },
      {
        "time": "0:14-0:25",
        "visual": "Healthy stem cell source isolation: apheresis machine harvesting stem cells or matched donor infusion unit",
        "narration": "A transplant replaces the diseased marrow. Healthy stem cells can come from a donor, or sometimes from your own body.",
        "timestamp": "0:14-0:25",
        "visualDirection": "Healthy stem cell source isolation: apheresis machine harvesting stem cells or matched donor infusion unit",
        "audioVoiceover": "A transplant replaces the diseased marrow. Healthy stem cells can come from a donor, or sometimes from your own body.",
        "onScreenGraphics": "Nuhavi Health · Stem Cell Sources"
      },
      {
        "time": "0:25-0:32",
        "visual": "Targeted conditioning therapy clearing abnormal cells from marrow cavities and preparing immunological space",
        "narration": "First, chemotherapy or radiation clears the diseased cells to prepare the space.",
        "timestamp": "0:25-0:32",
        "visualDirection": "Targeted conditioning therapy clearing abnormal cells from marrow cavities and preparing immunological space",
        "audioVoiceover": "First, chemotherapy or radiation clears the diseased cells to prepare the space.",
        "onScreenGraphics": "Nuhavi Health · Conditioning Regimen"
      },
      {
        "time": "0:32-0:41",
        "visual": "Stem cell intravenous infusion through central venous line, navigating bloodstream and homing to bone marrow",
        "narration": "Then, the new stem cells are given through a simple drip, just like a blood transfusion.",
        "timestamp": "0:32-0:41",
        "visualDirection": "Stem cell intravenous infusion through central venous line, navigating bloodstream and homing to bone marrow",
        "audioVoiceover": "Then, the new stem cells are given through a simple drip, just like a blood transfusion.",
        "onScreenGraphics": "Nuhavi Health · Stem Cell Infusion"
      },
      {
        "time": "0:41-0:54",
        "visual": "Engraftment process inside bone marrow: stem cells multiplying and restoring healthy white cells, red cells, and platelets",
        "narration": "Over the next few weeks, the new cells travel to your bones and start producing healthy blood cells. This is called engraftment.",
        "timestamp": "0:41-0:54",
        "visualDirection": "Engraftment process inside bone marrow: stem cells multiplying and restoring healthy white cells, red cells, and platelets",
        "audioVoiceover": "Over the next few weeks, the new cells travel to your bones and start producing healthy blood cells. This is called engraftment.",
        "onScreenGraphics": "Nuhavi Health · Engraftment"
      },
      {
        "time": "0:54-1:09",
        "visual": "Long-term cellular immune reconstitution and recovery milestone follow-up with multidisciplinary medical support",
        "narration": "Full recovery takes time, but this treatment gives your body a fresh start.",
        "timestamp": "0:54-1:09",
        "visualDirection": "Long-term cellular immune reconstitution and recovery milestone follow-up with multidisciplinary medical support",
        "audioVoiceover": "Full recovery takes time, but this treatment gives your body a fresh start.",
        "onScreenGraphics": "Nuhavi Health · Recovery & Cellular Rebirth"
      }
    ]
  },
  {
    "id": "script-10",
    "title": "How Kidney Transplantation Works",
    "specialtySlug": "kidney-transplant",
    "specialtyTitle": "Kidney Transplant",
    "duration": "49 seconds",
    "targetDurationSeconds": 49,
    "wordCount": "83 narration words",
    "style": "Cinematic 3D medical animation, deep navy background, on-screen subtitles; no surgical footage",
    "coreMessage": "Plain-language 49s 3D animated clinical explainer: How Kidney Transplantation Works.",
    "targetAudience": "Patients and families exploring Kidney Transplant treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-kidney-transplant.mp4",
    "posterSrc": "/videos/poster-nuhavi-kidney-transplant.jpg",
    "captionsSrc": "/videos/nuhavi-kidney-transplant.vtt",
    "scenes": [
      {
        "time": "0:00-0:10",
        "visual": "3D anatomical view of bilateral kidneys with aorta and vena cava, filtration nephrons glowing, transitioning to chronic renal failure with dusky texture",
        "narration": "Your kidneys filter waste and extra water from your blood. When they fail, dialysis or a kidney transplant is needed.",
        "timestamp": "0:00-0:10",
        "visualDirection": "3D anatomical view of bilateral kidneys with aorta and vena cava, filtration nephrons glowing, transitioning to chronic renal failure with dusky texture",
        "audioVoiceover": "Your kidneys filter waste and extra water from your blood. When they fail, dialysis or a kidney transplant is needed.",
        "onScreenGraphics": "Nuhavi Health · Kidney Function & Renal Failure"
      },
      {
        "time": "0:10-0:18",
        "visual": "Split dual pathway: living donor kidney with cellular compatibility emblem, and deceased donor organ preservation with hypothermic machine perfusion",
        "narration": "A new kidney can come from a living donor, usually a close family member, or from a deceased donor.",
        "timestamp": "0:10-0:18",
        "visualDirection": "Split dual pathway: living donor kidney with cellular compatibility emblem, and deceased donor organ preservation with hypothermic machine perfusion",
        "audioVoiceover": "A new kidney can come from a living donor, usually a close family member, or from a deceased donor.",
        "onScreenGraphics": "Nuhavi Health · Donor Sources"
      },
      {
        "time": "0:18-0:28",
        "visual": "Laparoscopic keyhole surgery with slender titanium instruments dissecting around renal vessels, followed by the donor's robust solitary remaining kidney",
        "narration": "For a living donation, the donor's kidney is usually removed by keyhole surgery. The donor lives normally with one kidney.",
        "timestamp": "0:18-0:28",
        "visualDirection": "Laparoscopic keyhole surgery with slender titanium instruments dissecting around renal vessels, followed by the donor's robust solitary remaining kidney",
        "audioVoiceover": "For a living donation, the donor's kidney is usually removed by keyhole surgery. The donor lives normally with one kidney.",
        "onScreenGraphics": "Nuhavi Health · Donor Keyhole Surgery"
      },
      {
        "time": "0:28-0:49",
        "visual": "Transplanted kidney placed in right iliac fossa (lower abdomen), microvascular connection to iliac artery and vein, ureter joined to bladder with immediate urine flow, native kidneys undisturbed above",
        "narration": "The new kidney is placed in the lower abdomen, not where the old kidneys are. It is connected to an artery, a vein and the bladder. The old kidneys usually stay in place.",
        "timestamp": "0:28-0:49",
        "visualDirection": "Transplanted kidney placed in right iliac fossa (lower abdomen), microvascular connection to iliac artery and vein, ureter joined to bladder with immediate urine flow, native kidneys undisturbed above",
        "audioVoiceover": "The new kidney is placed in the lower abdomen, not where the old kidneys are. It is connected to an artery, a vein and the bladder. The old kidneys usually stay in place.",
        "onScreenGraphics": "Nuhavi Health · Pelvic Implantation & Anastomosis"
      }
    ]
  }
,
  {
    "id": "script-11",
    "title": "How Living Donor Liver Transplantation Works",
    "specialtySlug": "liver-transplant",
    "specialtyTitle": "Liver Transplant",
    "duration": "54 seconds",
    "targetDurationSeconds": 54,
    "wordCount": "123 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Living Donor Liver Transplantation Works.",
    "targetAudience": "Patients and families exploring Liver Transplant treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-liver-transplant.mp4",
    "posterSrc": "/videos/poster-nuhavi-liver-transplant.jpg",
    "captionsSrc": "/videos/nuhavi-liver-transplant.vtt",
    "scenes": [
        {
            "time": "0:00-0:54",
            "visual": "3D medical animation detailing How Living Donor Liver Transplantation Works",
            "narration": "Your liver cleans the blood, makes important proteins and helps digest food. When it fails, a liver transplant may be the best option. The new liver can come from a deceased donor, or from a living donor, usually a close family member, who gives part of their liver. In a living-donor transplant, surgeons remove a portion of the donor's liver, usually the right or left lobe. The diseased liver is removed, and the new part is connected to the recipient's blood vessels and bile duct. Remarkably, the liver regrows. Within a few months, both the donor's and the recipient's livers grow back close to their normal size. Recipients take anti-rejection medicines for life, and a transplant team carefully assesses both donor and recipient.",
            "timestamp": "0:00-0:54",
            "visualDirection": "3D realistic medical animation illustrating How Living Donor Liver Transplantation Works and procedure steps",
            "audioVoiceover": "Your liver cleans the blood, makes important proteins and helps digest food. When it fails, a liver transplant may be the best option. The new liver can come from a deceased donor, or from a living donor, usually a close family member, who gives part of their liver. In a living-donor transplant, surgeons remove a portion of the donor's liver, usually the right or left lobe. The diseased liver is removed, and the new part is connected to the recipient's blood vessels and bile duct. Remarkably, the liver regrows. Within a few months, both the donor's and the recipient's livers grow back close to their normal size. Recipients take anti-rejection medicines for life, and a transplant team carefully assesses both donor and recipient.",
            "onScreenGraphics": "Nuhavi Health \u00b7 How Living Donor Liver Transplantation Works"
        }
    ]
},
  {
    "id": "script-12",
    "title": "How Weight-Loss (Bariatric) Surgery Works",
    "specialtySlug": "weight-loss-surgery",
    "specialtyTitle": "Weight Loss Surgery",
    "duration": "52 seconds",
    "targetDurationSeconds": 52,
    "wordCount": "112 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Weight-Loss (Bariatric) Surgery Works.",
    "targetAudience": "Patients and families exploring Weight Loss Surgery treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-weight-loss-bariatric-surgery.mp4",
    "posterSrc": "/videos/poster-nuhavi-weight-loss-bariatric-surgery.jpg",
    "captionsSrc": "/videos/nuhavi-weight-loss-bariatric-surgery.vtt",
    "scenes": [
        {
            "time": "0:00-0:52",
            "visual": "3D medical animation detailing How Weight-Loss (Bariatric) Surgery Works",
            "narration": "Weight-loss surgery can help people living with severe obesity, especially when diet, exercise and medicines have not been enough. In a sleeve gastrectomy, about three quarters of the stomach is removed, leaving a narrow tube, or sleeve. You feel full sooner, and hunger hormones fall. In a gastric bypass, a small stomach pouch is made and joined directly to the small intestine, so food bypasses most of the stomach. Both are usually done by keyhole surgery, through a few small cuts. Most patients go home within a few days. Lifelong healthy eating, vitamins and regular follow-up are essential. A bariatric team will help decide which option, if any, is right for you.",
            "timestamp": "0:00-0:52",
            "visualDirection": "3D realistic medical animation illustrating How Weight-Loss (Bariatric) Surgery Works and procedure steps",
            "audioVoiceover": "Weight-loss surgery can help people living with severe obesity, especially when diet, exercise and medicines have not been enough. In a sleeve gastrectomy, about three quarters of the stomach is removed, leaving a narrow tube, or sleeve. You feel full sooner, and hunger hormones fall. In a gastric bypass, a small stomach pouch is made and joined directly to the small intestine, so food bypasses most of the stomach. Both are usually done by keyhole surgery, through a few small cuts. Most patients go home within a few days. Lifelong healthy eating, vitamins and regular follow-up are essential. A bariatric team will help decide which option, if any, is right for you.",
            "onScreenGraphics": "Nuhavi Health \u00b7 How Weight-Loss (Bariatric) Surgery Works"
        }
    ]
},
  {
    "id": "script-13",
    "title": "How FUE Hair Transplantation Works",
    "specialtySlug": "hair-transplantation",
    "specialtyTitle": "Hair Transplantation",
    "duration": "48 seconds",
    "targetDurationSeconds": 48,
    "wordCount": "106 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How FUE Hair Transplantation Works.",
    "targetAudience": "Patients and families exploring Hair Transplantation treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-hair-fue-hair-transplant.mp4",
    "posterSrc": "/videos/poster-nuhavi-hair-fue-hair-transplant.jpg",
    "captionsSrc": "/videos/nuhavi-hair-fue-hair-transplant.vtt",
    "scenes": [
        {
            "time": "0:00-0:48",
            "visual": "3D medical animation detailing How FUE Hair Transplantation Works",
            "narration": "In common hair loss, some hair follicles shrink over time, while those at the back and sides of the head usually keep growing. In FUE hair transplantation, follicles are taken one by one from this donor area, using a tiny punch, under local anaesthetic. Each follicle is then placed into a tiny opening in the thinning area, following the natural direction of hair growth. Transplanted hairs usually shed within a few weeks. New growth starts after about three months, with fuller results by around a year. Results vary from person to person. Talk to a qualified hair restoration surgeon about whether you are a good candidate.",
            "timestamp": "0:00-0:48",
            "visualDirection": "3D realistic medical animation illustrating How FUE Hair Transplantation Works and procedure steps",
            "audioVoiceover": "In common hair loss, some hair follicles shrink over time, while those at the back and sides of the head usually keep growing. In FUE hair transplantation, follicles are taken one by one from this donor area, using a tiny punch, under local anaesthetic. Each follicle is then placed into a tiny opening in the thinning area, following the natural direction of hair growth. Transplanted hairs usually shed within a few weeks. New growth starts after about three months, with fuller results by around a year. Results vary from person to person. Talk to a qualified hair restoration surgeon about whether you are a good candidate.",
            "onScreenGraphics": "Nuhavi Health \u00b7 How FUE Hair Transplantation Works"
        }
    ]
},
  {
    "id": "script-14",
    "title": "How Dental Implants Work",
    "specialtySlug": "dental-care",
    "specialtyTitle": "Dental Care",
    "duration": "46 seconds",
    "targetDurationSeconds": 46,
    "wordCount": "99 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Dental Implants Work.",
    "targetAudience": "Patients and families exploring Dental Care treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-dental-implants.mp4",
    "posterSrc": "/videos/poster-nuhavi-dental-implants.jpg",
    "captionsSrc": "/videos/nuhavi-dental-implants.vtt",
    "scenes": [
        {
            "time": "0:00-0:46",
            "visual": "3D medical animation detailing How Dental Implants Work",
            "narration": "When a tooth is lost, the jawbone beneath it can slowly shrink, and nearby teeth may shift. A dental implant replaces the root of the missing tooth. A small titanium post is placed into the jawbone, usually under local anaesthetic. Over the next few months, the bone grows tightly around the post, a process called osseointegration. A connector called an abutment is then attached, and a custom-made crown is fitted on top, matched to your natural teeth. With good brushing, flossing and regular check-ups, implants can last for many years. Ask a dentist whether implants are right for you.",
            "timestamp": "0:00-0:46",
            "visualDirection": "3D realistic medical animation illustrating How Dental Implants Work and procedure steps",
            "audioVoiceover": "When a tooth is lost, the jawbone beneath it can slowly shrink, and nearby teeth may shift. A dental implant replaces the root of the missing tooth. A small titanium post is placed into the jawbone, usually under local anaesthetic. Over the next few months, the bone grows tightly around the post, a process called osseointegration. A connector called an abutment is then attached, and a custom-made crown is fitted on top, matched to your natural teeth. With good brushing, flossing and regular check-ups, implants can last for many years. Ask a dentist whether implants are right for you.",
            "onScreenGraphics": "Nuhavi Health \u00b7 How Dental Implants Work"
        }
    ]
},
  {
    "id": "script-15",
    "title": "Cosmetic and Plastic Surgery Overview",
    "specialtySlug": "cosmetic-surgery",
    "specialtyTitle": "Cosmetic & Plastic Surgery",
    "duration": "55 seconds",
    "targetDurationSeconds": 55,
    "wordCount": "112 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: Cosmetic and Plastic Surgery Overview.",
    "targetAudience": "Patients and families exploring Cosmetic & Plastic Surgery treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-cosmetic-plastic-surgery.mp4",
    "posterSrc": "/videos/poster-nuhavi-cosmetic-plastic-surgery.jpg",
    "captionsSrc": "/videos/nuhavi-cosmetic-plastic-surgery.vtt",
    "scenes": [
        {
            "time": "0:00-0:55",
            "visual": "3D medical animation detailing Cosmetic and Plastic Surgery Overview",
            "narration": "Cosmetic surgery changes how you look, while reconstructive plastic surgery restores form and function after injury, illness, or a condition present from birth. Common procedures include nose reshaping, eyelid surgery, facelifts, liposuction and tummy tucks. A good consultation covers your goals, your health and realistic expectations. Your surgeon should be qualified, and the hospital accredited. Most procedures use small, carefully placed incisions. Swelling and bruising are normal, and settle over weeks to months. If you are travelling for surgery, allow enough time to recover before you fly home, and arrange follow-up care. Results vary from person to person. Talk to a qualified plastic surgeon about what is safe and realistic for you.",
            "timestamp": "0:00-0:55",
            "visualDirection": "3D realistic medical animation illustrating Cosmetic and Plastic Surgery Overview and procedure steps",
            "audioVoiceover": "Cosmetic surgery changes how you look, while reconstructive plastic surgery restores form and function after injury, illness, or a condition present from birth. Common procedures include nose reshaping, eyelid surgery, facelifts, liposuction and tummy tucks. A good consultation covers your goals, your health and realistic expectations. Your surgeon should be qualified, and the hospital accredited. Most procedures use small, carefully placed incisions. Swelling and bruising are normal, and settle over weeks to months. If you are travelling for surgery, allow enough time to recover before you fly home, and arrange follow-up care. Results vary from person to person. Talk to a qualified plastic surgeon about what is safe and realistic for you.",
            "onScreenGraphics": "Nuhavi Health \u00b7 Cosmetic and Plastic Surgery Overview"
        }
    ]
},
  {
    "id": "script-16",
    "title": "How Laparoscopic Keyhole Surgery Works",
    "specialtySlug": "general-surgery",
    "specialtyTitle": "General Surgery",
    "duration": "51 seconds",
    "targetDurationSeconds": 51,
    "wordCount": "103 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: How Laparoscopic Keyhole Surgery Works.",
    "targetAudience": "Patients and families exploring General Surgery treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-general-surgery-laparoscopic.mp4",
    "posterSrc": "/videos/poster-nuhavi-general-surgery-laparoscopic.jpg",
    "captionsSrc": "/videos/nuhavi-general-surgery-laparoscopic.vtt",
    "scenes": [
        {
            "time": "0:00-0:51",
            "visual": "3D medical animation detailing How Laparoscopic Keyhole Surgery Works",
            "narration": "Laparoscopic, or keyhole, surgery is used for many common operations, such as gallbladder removal, hernia repair and appendix removal. Instead of one large cut, the surgeon makes a few small incisions, usually around a centimetre or less. The abdomen is gently filled with carbon dioxide gas to create space. A thin camera, called a laparoscope, sends a magnified view to a screen. Long, slim instruments are passed through the other small openings to carry out the operation. Smaller cuts usually mean less pain, smaller scars and a quicker return to normal activities. Your surgeon will advise whether keyhole surgery is suitable for you.",
            "timestamp": "0:00-0:51",
            "visualDirection": "3D realistic medical animation illustrating How Laparoscopic Keyhole Surgery Works and procedure steps",
            "audioVoiceover": "Laparoscopic, or keyhole, surgery is used for many common operations, such as gallbladder removal, hernia repair and appendix removal. Instead of one large cut, the surgeon makes a few small incisions, usually around a centimetre or less. The abdomen is gently filled with carbon dioxide gas to create space. A thin camera, called a laparoscope, sends a magnified view to a screen. Long, slim instruments are passed through the other small openings to carry out the operation. Smaller cuts usually mean less pain, smaller scars and a quicker return to normal activities. Your surgeon will advise whether keyhole surgery is suitable for you.",
            "onScreenGraphics": "Nuhavi Health \u00b7 How Laparoscopic Keyhole Surgery Works"
        }
    ]
},
  {
    "id": "script-17",
    "title": "AYUSH Wellness and Holistic Therapies",
    "specialtySlug": "ayush-wellness",
    "specialtyTitle": "AYUSH Wellness",
    "duration": "51 seconds",
    "targetDurationSeconds": 51,
    "wordCount": "98 narration words",
    "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
    "coreMessage": "Plain-language animated clinical explainer: AYUSH Wellness and Holistic Therapies.",
    "targetAudience": "Patients and families exploring AYUSH Wellness treatment options in India.",
    "isProduced": true,
    "videoSrc": "/videos/nuhavi-ayush-wellness-therapies.mp4",
    "posterSrc": "/videos/poster-nuhavi-ayush-wellness-therapies.jpg",
    "captionsSrc": "/videos/nuhavi-ayush-wellness-therapies.vtt",
    "scenes": [
        {
            "time": "0:00-0:51",
            "visual": "3D medical animation detailing AYUSH Wellness and Holistic Therapies",
            "narration": "AYUSH covers India's traditional systems of health: Ayurveda, Yoga and Naturopathy, Unani, Siddha and Homoeopathy. Wellness programmes often combine yoga and breathing practice, therapeutic massage, steam therapies and a personalised diet. A qualified practitioner first assesses your health and lifestyle, then plans a programme that may last from a few days to a few weeks. Many people use these therapies for relaxation, flexibility, better sleep and stress relief, alongside modern medical care. AYUSH therapies should not replace treatment for serious illness. Always tell your doctor about any therapies or herbal products you use, and choose recognised, accredited centres.",
            "timestamp": "0:00-0:51",
            "visualDirection": "3D realistic medical animation illustrating AYUSH Wellness and Holistic Therapies and procedure steps",
            "audioVoiceover": "AYUSH covers India's traditional systems of health: Ayurveda, Yoga and Naturopathy, Unani, Siddha and Homoeopathy. Wellness programmes often combine yoga and breathing practice, therapeutic massage, steam therapies and a personalised diet. A qualified practitioner first assesses your health and lifestyle, then plans a programme that may last from a few days to a few weeks. Many people use these therapies for relaxation, flexibility, better sleep and stress relief, alongside modern medical care. AYUSH therapies should not replace treatment for serious illness. Always tell your doctor about any therapies or herbal products you use, and choose recognised, accredited centres.",
            "onScreenGraphics": "Nuhavi Health \u00b7 AYUSH Wellness and Holistic Therapies"
        }
    ]
}
];
