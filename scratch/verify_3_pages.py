import os, re

def verify_page(dist_path, preview_path, page_name, expected_phrases):
    print("=" * 60)
    print(f"VERIFYING: {page_name}")
    print(f"Dist path: {dist_path}")
    print("=" * 60)

    if not os.path.exists(dist_path):
        print(f"ERROR: {dist_path} does not exist!")
        return False

    with open(dist_path, 'r', encoding='utf-8') as f:
        dist_html = f.read()

    with open(preview_path, 'r', encoding='utf-8') as f:
        prev_html = f.read()

    missing_phrases = []
    for p in expected_phrases:
        if p not in dist_html:
            missing_phrases.append(p)
            print(f"✗ MISSING: {p}")
        else:
            print(f"✓ Found: {p}")

    # Check internal links in main
    main_start = dist_html.find('<div class="nh-pg"')
    main_end = dist_html.find('<footer')
    if main_start != -1 and main_end != -1:
        main_body = dist_html[main_start:main_end]
    else:
        main_body = dist_html

    links = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', main_body)
    broken_links = []
    print(f"\nVerifying {len(links)} links in {page_name}:")
    for h in set(links):
        if h == '#' or h.startswith('mailto:') or h.startswith('tel:') or h.startswith('http'):
            print(f"  External/Action: {h}")
            continue
        # Strip hash
        h_clean = h.split('#')[0].strip('/')
        if not h_clean:
            h_clean = 'en'
        dist_target = os.path.join('dist', h_clean, 'index.html')
        exists = os.path.exists(dist_target)
        print(f"  {h:35} -> File exists: {exists}")
        if not exists:
            broken_links.append(h)

    if not missing_phrases and not broken_links:
        print(f"\n✓ {page_name} PASSED ALL CHECKS (0 missing phrases, 0 broken links)\n")
        return True
    else:
        print(f"\n✗ {page_name} FAILED! Missing: {len(missing_phrases)}, Broken: {len(broken_links)}\n")
        return False

# 1. Index
index_phrases = [
    "The right specialist care in India, <span class=\"nh-brass\">with doctors guiding every step.</span>",
    "Send us your medical reports. Our doctors review your case",
    "nh-map",
    "nh-map-stage",
    "nh-m-land",
    "nh-m-arc",
    "Patients and families",
    "Referring doctors",
    "Hospitals and institutions",
    "A word from our founder.",
    "home-founder",
    "Why we started Nuhavi",
    "Specialist care in every field.",
    "Cancer care",
    "Heart care",
    "Brain and nerves",
    "Spine surgery",
    "Orthopaedics and joint replacement",
    "Kidney care and transplant",
    "Liver care and transplant",
    "Bone marrow transplant",
    "Fertility and IVF",
    "General and laparoscopic surgery",
    "Weight-loss surgery",
    "Urology",
    "All specialities",
    "Four steps. One coordinator throughout.",
    "Share your reports",
    "Doctor review",
    "Compare and decide",
    "Treatment and home",
    "Know the cost, and the hospital, before you travel.",
    "Written, itemised estimates",
    "Hospitals our doctors have visited",
    "Beyond the patient journey.",
    "Medical camps",
    "Observerships",
    "Doctor-to-doctor collaboration",
    "Start with your reports."
]

# 2. Doctors
doctors_phrases = [
    "Refer a patient. Stay in the clinical loop.",
    "From your summary to your patient's return.",
    "Send a case summary",
    "Specialist opinions",
    "You and your patient decide",
    "Treatment, with updates",
    "Back to your care",
    "Your patient stays your patient.",
    "Clinician to clinician",
    "Complete records",
    "Honest advice",
    "Follow-up returns to you",
    "Why collaboration matters to us.",
    "doctors-collaboration",
    "Working together across borders",
    "Discuss a case with an Indian specialist.",
    "Second opinions and case discussion",
    "Case conferences and joint learning",
    "Observerships",
    "Refer your first patient."
]

# 3. Medical Camps
medical_camps_phrases = [
    "Specialist care, closer to home.",
    "We plan medical camps with local partners",
    "Designed with local partners.",
    "Understand local need",
    "Visiting specialists",
    "Care closer to home first",
    "Follow-up and report",
    "Where we are planning to go.",
    "Nairobi",
    "Kampala",
    "Dar es Salaam",
    "Specialities (indicative):",
    "Host a camp with us.",
    "Talk to us about a camp"
]

r1 = verify_page('dist/en/index.html', 'scratch/preview_zip_latest/index.html', 'HOMEPAGE (index.html)', index_phrases)
r2 = verify_page('dist/en/doctors/index.html', 'scratch/preview_zip_latest/doctors.html', 'DOCTORS (doctors.html)', doctors_phrases)
r3 = verify_page('dist/en/medical-camps/index.html', 'scratch/preview_zip_latest/medical-camps.html', 'MEDICAL CAMPS (medical-camps.html)', medical_camps_phrases)

if r1 and r2 and r3:
    print("ALL 3 PAGES VERIFIED SUCCESSFULLY WITH 100% PASS RATE!")
else:
    print("VERIFICATION FAILED ON ONE OR MORE PAGES!")
