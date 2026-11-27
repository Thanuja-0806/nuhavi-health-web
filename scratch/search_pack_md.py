import os, glob

files_to_check = [
    r"C:\Users\91818\Downloads\nuhavi-knowledge-centre-content-pack.md",
]

for fp in files_to_check:
    if os.path.exists(fp):
        with open(fp, "r", encoding="utf-8", errors="ignore") as f:
            txt = f.read()
            print(f"{fp}: {len(txt)} chars")
            for term in ["Families in India", "For Families", "Families"]:
                m = [i.start() for i in re.finditer(term, txt, re.I)]
                print(f"  term '{term}': {len(m)} matches")
                for pos in m[:5]:
                    print(f"    -> {txt[max(0, pos-100):min(len(txt), pos+300)]}")
