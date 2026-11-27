import os, re
from html.parser import HTMLParser

class FooterParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_footer = False
        self.in_h4 = False
        self.in_a = False
        self.current_a_href = None
        self.current_text = []
        self.headings = []
        self.links = [] # list of (text, href)

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'footer':
            self.in_footer = True
        if self.in_footer:
            if tag == 'h4':
                self.in_h4 = True
                self.current_text = []
            elif tag == 'a':
                self.in_a = True
                self.current_a_href = attrs_dict.get('href')
                self.current_text = []

    def handle_endtag(self, tag):
        if tag == 'footer':
            self.in_footer = False
        if self.in_footer:
            if tag == 'h4' and self.in_h4:
                self.in_h4 = False
                self.headings.append(''.join(self.current_text).strip())
            elif tag == 'a' and self.in_a:
                self.in_a = False
                self.links.append((''.join(self.current_text).strip(), self.current_a_href))

    def handle_data(self, data):
        if self.in_h4 or self.in_a:
            self.current_text.append(data)

def verify():
    with open('dist/en/index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    parser = FooterParser()
    parser.feed(html)

    print("=== FOOTER HEADINGS ===")
    for h in parser.headings:
        print(f"Heading: {h}")

    expected_headings = ['PATIENTS', 'DOCTORS AND INSTITUTIONS', 'NUHAVI', 'LEGAL']
    for eh in expected_headings:
        found = any(eh == h.upper() for h in parser.headings)
        if not found:
            print(f"ERROR: Missing heading {eh}")
            return False
        else:
            print(f"✓ Heading matched: {eh}")

    print("\n=== FOOTER LINKS ===")
    link_map = dict(parser.links)
    
    expected_links = [
        ('Treatments', '/en/treatments/'),
        ('How it works', '/en/how-it-works/'),
        ('Partner hospitals', '/en/hospitals/'),
        ('Costs', '/en/cost/'),
        ('Travel, visa and stay', '/en/travel-visa/'),
        ('For referring doctors', '/en/doctors/'),
        ('Partnerships', '/en/partnerships/'),
        ('Medical camps', '/en/medical-camps/'),
        ('Observerships', '/en/observerships/'),
        ('About', '/en/about/'),
        ('Our standards', '/en/standards/'),
        ('Knowledge Centre', '/en/knowledge-centre/'),
        ('Contact', '/en/contact/'),
        ('Privacy notice', '/en/privacy/'),
        ('Cookie policy', '/en/cookies/'),
        ('Terms of use', '/en/terms/'),
        ('Medical disclaimer', '/en/disclaimer/'),
        ('Grievance redressal', '/en/grievance/')
    ]

    missing = 0
    for label, target in expected_links:
        if label not in link_map:
            print(f"✗ MISSING LINK: {label}")
            missing += 1
        else:
            actual = link_map[label]
            clean = target.strip('/')
            dist_file = os.path.join('dist', clean, 'index.html')
            exists = os.path.exists(dist_file)
            print(f"✓ {label:25} -> {actual:22} | Dist File: {exists}")
            if not exists or actual != target:
                missing += 1

    print("\n=== ABOUT US PAGE CHECK ===")
    with open('dist/en/about/index.html', 'r', encoding='utf-8') as f:
        about = f.read()

    pos_m = about.find('Nuhavi Health exists to make')
    pos_v = about.find('To be a')
    print(f"Mission statement text found at pos: {pos_m}")
    print(f"Vision statement text found at pos: {pos_v}")
    
    # Check style on statement
    p_statements = re.findall(r'<p[^>]*class="[^"]*nh-mv-statement[^"]*"[^>]*>', about)
    for ps in p_statements:
        print("Statement tag:", ps)

    if missing == 0 and pos_m != -1 and pos_v != -1:
        print("\nALL VERIFICATIONS PASSED WITH 0 ERRORS!")
        return True
    return False

if __name__ == '__main__':
    verify()
