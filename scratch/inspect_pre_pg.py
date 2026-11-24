import re

with open('scratch/preview_source/cookies.html', 'r', encoding='utf-8') as f:
    html = f.read()

m_main = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
main_html = m_main.group(1).strip()
pg_pos = main_html.find('<div class="nh-pg"')
print('Before nh-pg length:', pg_pos)
print('Before nh-pg text:')
print(main_html[:pg_pos])
