with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

hero_end = c.find('</header>') + 9
print(c[:hero_end])
