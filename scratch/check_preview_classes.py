with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    css = f.read()

terms = ['nh-chips', 'nh-chip-more', 'nh-inline', 'nh-hero-world', 'nh-hero-centre', 'nh-strip', 'nh-pill-wait', 'nh-card-kicker']
for t in terms:
    print(t, 'in css?', t in css)
