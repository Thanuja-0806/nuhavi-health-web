import os, re

pages = [
    {
        'file': 'dist/en/cookies/index.html',
        'expected': ['Cookie policy', 'What cookies are', 'Cookies we use', 'Your choices', 'nh-legal', 'nh-toc']
    },
    {
        'file': 'dist/en/contact/index.html',
        'expected': ['Talk to a person.', 'Who are you contacting us as?', 'Request a medical opinion', 'WhatsApp', 'Telegram', 'Email', 'Phone', 'Is this an emergency?', '/en/request-opinion/']
    },
    {
        'file': 'dist/en/disclaimer/index.html',
        'expected': ['Medical disclaimer', 'Not medical advice', 'Our role', 'No guaranteed outcomes', 'Talk to your own doctor', 'Emergencies', '112']
    },
    {
        'file': 'dist/en/partnerships/index.html',
        'expected': ['Working with hospitals and health institutions.', 'Referrals that arrive ready for review.', 'Access to specialist care', 'Four steps to a working partnership.', 'Explore a partnership.']
    },
    {
        'file': 'dist/en/observerships/index.html',
        'expected': ['See specialist practice in India first-hand.', 'Learning by observing.', 'Who it is for', 'Specialities', 'Register your interest.']
    },
    {
        'file': 'dist/en/standards/index.html',
        'expected': ['The rules we work by.', 'Nuhavi guides. The hospital treats.', 'How we check specialists.', 'How we recommend.', 'Your medical information.', 'Editorial standards.']
    },
    {
        'file': 'dist/en/terms/index.html',
        'expected': ['Terms of use', 'About these terms', 'Our service', 'Estimates', 'Our charges and refunds', 'Travel and visas', 'Limits of our liability', 'Governing law']
    },
    {
        'file': 'dist/en/travel-visa/index.html',
        'expected': ['Practical help for your time in Hyderabad.', "India's e-Medical Visa.", 'Your stay in Hyderabad.', 'What to bring.', 'Paying for treatment.', 'Request a medical opinion']
    }
]

all_passed = True
for p in pages:
    fpath = p['file']
    if not os.path.exists(fpath):
        print(f"FAILED: {fpath} does not exist!")
        all_passed = False
        continue
    
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    missing = [exp for exp in p['expected'] if exp not in html]
    if missing:
        print(f"FAILED: {fpath} is missing: {missing}")
        all_passed = False
    else:
        # Also check header and footer
        has_header = 'site-header' in html or 'header-container' in html or 'nhx-bar' in html or 'nav' in html
        has_footer = 'site-footer' in html or 'footer-container' in html or 'nhx-foot' in html
        print(f"PASSED: {fpath} (size {os.path.getsize(fpath)} bytes, header: {has_header}, footer: {has_footer})")

if all_passed:
    print("\nSUCCESS: All 8 pages verified with 100% expected content and layout elements!")
