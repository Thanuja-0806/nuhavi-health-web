with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    html = f.read()

script_pos = html.find('<script')
print('Script pos:', script_pos)
print('Before script:')
print(html[script_pos - 200:script_pos])
