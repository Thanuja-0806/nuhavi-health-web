with open('src/pages/en/cost/index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

checks = [
    "Know the full cost before you travel.",
    "Written, itemised and compared side by side.",
    "What is in an estimate",
    "Usually included",
    "Usually not included",
    "What changes the cost",
    "Stage and severity",
    "Technique",
    "Implants and medicines",
    "Room category",
    "Length of stay",
    "Complications",
    "Our charges",
    "No surprises from us.",
    "Cancellations and refunds.",
    '<span class="nh-fill">[Refund and cancellation terms for any Nuhavi charge, once confirmed]</span>',
    "Cancer treatment cost",
    "/en/cost/oncology/",
    "Joint replacement cost",
    "/en/knowledge-centre/orthopedics/",
    "Get an estimate for your case.",
    "Get my estimate",
    "/en/terms/"
]

all_pass = True
for check in checks:
    if check in c:
        print(f"PASS: {check}")
    else:
        print(f"FAIL: {check}")
        all_pass = False

print("\nOverall Costs page check:", "ALL PASSED" if all_pass else "SOME FAILED")
