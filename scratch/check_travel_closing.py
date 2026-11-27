with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    html = f.read()

footer_pos = html.find('<footer')
print('travel-visa html length:', len(html))
print('footer_pos:', footer_pos)
print('Text before footer:')
print(html[footer_pos - 400:footer_pos])
