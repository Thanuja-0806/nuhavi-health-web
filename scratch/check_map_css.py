with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    css = f.read()

terms = ['nh-map', 'nh-m-land', 'nh-m-arc', 'nh-m-flow', 'nh-m-node', 'nh-m-hub', 'nh-map-labels']
for t in terms:
    print(t, 'in css?', t in css)
