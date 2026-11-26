import os, glob

# Check if pypdf or PyPDF2 or pdfminer or similar is installed
# If not, we can read raw strings or streams
for pdf in [
    r"C:\Users\91818\Downloads\Nuhavi Knowledge Centre website - Claude.pdf",
    r"C:\Users\91818\Downloads\Nuhavi Health — Website Look & Feel.pdf",
    r"C:\Users\91818\Downloads\Nuhavi-Knowledge-Centre-All-Articles.pdf"
]:
    if os.path.exists(pdf):
        print("Checking:", pdf)
        with open(pdf, "rb") as f:
            raw = f.read()
        for term in [b"Families in India", b"For Families", b"Referring Doctors", b"For Doctors"]:
            count = raw.count(term)
            print(f"  term {term}: {count}")
