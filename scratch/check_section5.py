with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('Cost and hospitals')
print(c[pos-100:pos+1500])
