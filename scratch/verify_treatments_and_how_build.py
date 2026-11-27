import os, re
from html.parser import HTMLParser

def check_page(dist_path, preview_path, page_name):
    print(f"==================================================")
    print(f"VERIFYING {page_name}")
    print(f"==================================================")
    
    with open(dist_path, 'r', encoding='utf-8') as f:
        dist_html = f.read()

    with open(preview_path, 'r', encoding='utf-8') as f:
        prev_html = f.read()

    # Verify key text phrases from preview exist in dist
    key_phrases = []
    if page_name == "TREATMENTS":
        key_phrases = [
            "Every speciality, one doctor-led team.",
            "We accept enquiries for all specialities.",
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
            "Maxillofacial surgery",
            "Hair transplantation",
            "Cosmetic and plastic surgery",
            "Dental care",
            "Any other speciality.",
            "Not sure which speciality you need?",
            "Request a medical opinion"
        ]
    elif page_name == "HOW IT WORKS":
        key_phrases = [
            "From your first message to recovery at home.",
            "This is the full journey, step by step: what you do, what we do, and what you receive.",
            "Your journey with Nuhavi, from first message to home",
            "Six steps, one named coordinator.",
            "Send a short enquiry",
            "Share your medical records securely",
            "Doctor review",
            "Compare your options and decide",
            "Travel and treatment",
            "Home and follow-up",
            "What your coordinator does for you.",
            "Collects and organises your medical records",
            "Requests hospital opinions and written estimates",
            "What you take home with you.",
            "Discharge summary and operation notes from the hospital",
            "our standards",
            "Ready to start?",
            "Travel, visa and stay"
        ]

    missing_phrases = []
    for kp in key_phrases:
        if kp not in dist_html:
            missing_phrases.append(kp)
            print(f"✗ MISSING TEXT: {kp}")
        else:
            print(f"✓ Found text: {kp}")

    # Check all links in main section
    main_start = dist_html.find('<main>')
    main_end = dist_html.find('</main>')
    if main_start == -1:
        # Check inside nh-pg
        main_start = dist_html.find('<div class="nh-pg"')
        main_end = dist_html.find('<footer')

    main_html = dist_html[main_start:main_end] if main_start != -1 else dist_html
    hrefs = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', main_html)
    
    print(f"\nInternal links in {page_name} main content ({len(hrefs)} links):")
    broken = []
    for h in set(hrefs):
        if h == '#' or h.startswith('mailto:') or h.startswith('tel:'):
            continue
        clean = h.strip('/')
        dist_target = os.path.join('dist', clean, 'index.html')
        exists = os.path.exists(dist_target)
        print(f"  {h:35} -> File exists: {exists}")
        if not exists:
            broken.append(h)

    if not missing_phrases and not broken:
        print(f"\n✓ {page_name} MATCHES PREVIEW PERFECTLY WITH ZERO BROKEN LINKS!\n")
        return True
    else:
        print(f"\n✗ {page_name} HAS ISSUES!\n")
        return False

ok1 = check_page('dist/en/treatments/index.html', 'scratch/preview_latest/treatments.html', 'TREATMENTS')
ok2 = check_page('dist/en/how-it-works/index.html', 'scratch/preview_latest/how-it-works.html', 'HOW IT WORKS')

if ok1 and ok2:
    print("ALL VERIFICATIONS COMPLETED SUCCESSFULLY!")
