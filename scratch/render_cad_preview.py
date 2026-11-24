import sys
from test_cad_svg import generate_cad_atherosclerosis

defs = '''
<defs>
  <linearGradient id="p-artery-wall" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#F43F5E"/>
    <stop offset="40%" stop-color="#E11D48"/>
    <stop offset="80%" stop-color="#BE123C"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="p-lumen" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#701A75"/>
    <stop offset="50%" stop-color="#4C0519"/>
    <stop offset="100%" stop-color="#2E020D"/>
  </linearGradient>
  <linearGradient id="p-plaque" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FEF08A"/>
    <stop offset="35%" stop-color="#FACC15"/>
    <stop offset="70%" stop-color="#EAB308"/>
    <stop offset="100%" stop-color="#A16207"/>
  </linearGradient>
  <radialGradient id="p-clot" cx="40%" cy="40%" r="60%">
    <stop offset="0%" stop-color="#DC2626"/>
    <stop offset="45%" stop-color="#991B1B"/>
    <stop offset="80%" stop-color="#450A0A"/>
    <stop offset="100%" stop-color="#2E020D"/>
  </radialGradient>
  <radialGradient id="p-rbc" cx="35%" cy="35%" r="55%">
    <stop offset="0%" stop-color="#F87171"/>
    <stop offset="70%" stop-color="#DC2626"/>
    <stop offset="100%" stop-color="#991B1B"/>
  </radialGradient>
</defs>
'''

html = '''<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>Reference Image 1 Style - CAD Test</title>
  <style>
    body { font-family: sans-serif; background: #F1F5F9; padding: 40px; display: flex; justify-content: center; }
    .card { background: white; border-radius: 20px; padding: 32px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); max-width: 1080px; width: 100%; }
    .header { text-align: center; margin-bottom: 24px; }
    .pill { display: inline-block; background: #072844; color: white; border-radius: 9999px; padding: 10px 36px; font-weight: bold; font-size: 1.4rem; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
    .col { background: white; border: 1px solid #E2E8F0; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; }
    .col-header { background: #EDF5FD; padding: 16px 12px; text-align: center; border-bottom: 1px solid #D6E8FA; }
    .num { width: 32px; height: 32px; background: #072844; color: white; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; margin-bottom: 6px; }
    .title { font-weight: bold; color: #072844; font-size: 1.05rem; margin-bottom: 4px; }
    .desc { font-size: 0.8rem; color: #475569; }
    .svg-box { height: 170px; display: flex; align-items: center; justify-content: center; padding: 6px; }
    .status { margin: 8px 12px 12px; padding: 8px; border-radius: 10px; font-size: 0.75rem; font-weight: 600; text-align: center; }
    .s-green { background: #E8F5E9; color: #1E4620; border: 1.5px solid #C8E6C9; }
    .s-yellow { background: #FFF8E1; color: #7A4F01; border: 1.5px solid #FFE082; }
    .s-peach { background: #FFEBE6; color: #9A2400; border: 1.5px solid #FFCC80; }
    .s-red { background: #FFEBEE; color: #B71C1C; border: 1.5px solid #FFCDD2; }
    .takeaway-row { display: flex; align-items: center; gap: 16px; }
    .line { flex: 1; height: 1.5px; background: #CBD5E1; }
    .takeaway { background: #072844; color: white; border-radius: 9999px; padding: 12px 32px; font-size: 0.88rem; font-weight: 500; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="pill">How a Coronary Artery Narrows</div>
    </div>
    <div class="grid">
'''

stages = [
    ('1', 'Healthy Artery', 'Smooth inner wall, free blood flow', '✔ Blood flows freely to heart muscle', 's-green'),
    ('2', 'Plaque Builds Up', 'Cholesterol and fat collect in the wall', '⚠ Narrower channel for blood', 's-yellow'),
    ('3', 'Artery Narrows', 'Less blood reaches the heart muscle', '❤↓ Reduced blood flow', 's-peach'),
    ('4', 'Plaque Ruptures', 'A clot can block the artery completely', '⛔ Complete blockage', 's-red'),
]

for num, title, desc, stat, cls in stages:
    art = generate_cad_atherosclerosis('p', num)
    svg = f'<svg viewBox="0 0 240 160" width="100%" height="100%">{defs}{art}</svg>'
    html += f'''
      <div class="col">
        <div class="col-header">
          <div class="num">{num}</div>
          <div class="title">{title}</div>
          <div class="desc">{desc}</div>
        </div>
        <div class="svg-box">{svg}</div>
        <div class="status {cls}">{stat}</div>
      </div>
    '''

html += '''
    </div>
    <div class="takeaway-row">
      <div class="line"></div>
      <div class="takeaway">This can reduce blood flow to the heart and cause chest pain, heart attack or other complications.</div>
      <div class="line"></div>
    </div>
  </div>
</body>
</html>
'''

with open('scratch/test_cad_reference_preview.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Successfully wrote scratch/test_cad_reference_preview.html')
