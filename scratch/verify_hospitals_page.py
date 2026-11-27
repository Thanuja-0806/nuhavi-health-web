with open('src/pages/en/hospitals/index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

checks = [
    "Accredited hospitals in Hyderabad, checked by our doctors.",
    "We work with a small number of hospitals we know well, so we can tell you honestly which one suits your case and why.",
    'id="how-we-choose"',
    "Every hospital meets the same tests.",
    "A hospital may be excellent for cancer and wrong for joint replacement.",
    "Hospitals cannot pay to be listed here or to be recommended.",
    "Accreditation",
    "Specialist depth",
    "Visited in person",
    "International patient support",
    "Records and follow-up",
    "Hospital profiles are being added as our partnership agreements are completed.",
    "Send your reports and we will recommend hospitals for your case, with written estimates from each.",
    "Get my opinion and estimate",
    "Partner hospital A",
    "Partner hospital B",
    "Partner hospital C",
    "Partner hospital D",
    "filter-specialty",
    "filter-treatment",
    "filter-accreditation",
    "filter-area"
]

all_pass = True
for check in checks:
    if check in c:
        print(f"PASS: {check}")
    else:
        print(f"FAIL: {check}")
        all_pass = False

print("\nOverall Hospitals page check:", "ALL PASSED" if all_pass else "SOME FAILED")
