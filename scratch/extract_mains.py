import os

with open('scratch/preview_latest/treatments.html', 'r', encoding='utf-8') as f:
    t_html = f.read()

m_start = t_html.find('<main')
m_end = t_html.find('</main>') + 7

print("Treatments <main> content length:", m_end - m_start)
with open('scratch/treatments_main.html', 'w', encoding='utf-8') as out:
    out.write(t_html[m_start:m_end])

with open('scratch/preview_latest/how-it-works.html', 'r', encoding='utf-8') as f:
    h_html = f.read()

m_start_h = h_html.find('<main')
m_end_h = h_html.find('</main>') + 7

print("How it works <main> content length:", m_end_h - m_start_h)
with open('scratch/how_it_works_main.html', 'w', encoding='utf-8') as out:
    out.write(h_html[m_start_h:m_end_h])

print("Both main bodies extracted.")
