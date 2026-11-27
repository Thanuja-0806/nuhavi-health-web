import re, zlib, os

pdf_path = r"C:\Users\91818\Downloads\Nuhavi Knowledge Centre website - Claude.pdf"
with open(pdf_path, "rb") as f:
    data = f.read()

streams = re.findall(rb'stream\r?\n(.*?)endstream', data, re.DOTALL)
print(f"Found {len(streams)} streams in {pdf_path}")
full_decompressed = []
for s in streams:
    try:
        decomp = zlib.decompress(s)
        full_decompressed.append(decomp)
    except:
        pass

combined = b"\n".join(full_decompressed)
print("Decompressed size:", len(combined))

for term in [b"Families in India", b"For Families", b"Referring Doctors", b"For Doctors", b"Doctors"]:
    c = combined.count(term)
    print(f"Term {term}: {c}")
    if c > 0:
        matches = [m.start() for m in re.finditer(term, combined)]
        for m in matches[:3]:
            print("  Context:", combined[max(0, m-50):min(len(combined), m+150)])
