with open(r'scratch\preview_zip_latest\index.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
pos = c.find('whatsapp')
if pos == -1: pos = c.find('WhatsApp')
while pos != -1:
    print(c[pos-100:pos+200])
    print("-" * 50)
    pos = c.find('WhatsApp', pos+1)
