const fs = require('fs');

// Let's create an HTML file showcasing the 4 steps of "How a Coronary Artery Narrows" and "How a Bypass Graft Works"
// to verify visual parity with Reference Image 1.

const sampleHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Medical Diagram Verification</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; background: #f8fafc; padding: 40px; color: #0f2340; }
    .card-wrap { max-width: 1080px; margin: 0 auto 50px auto; background: #fff; border: 1px solid #dce3ec; border-radius: 20px; padding: 32px; box-shadow: 0 4px 20px rgba(15,35,64,0.06); }
    .header-pill { background: #0f2340; color: #fff; border-radius: 9999px; padding: 10px 32px; font-size: 1.5rem; font-family: 'Cormorant Garamond', serif; font-weight: 700; display: inline-block; margin: 0 auto 28px auto; }
    .header-wrap { text-align: center; }
    .steps-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; position: relative; margin-bottom: 28px; }
    .step-card { background: #f0f4f8; border: 1px solid #dce3ec; border-radius: 14px; padding: 18px 14px; display: flex; flex-direction: column; position: relative; }
    .step-num-pill { width: 32px; height: 32px; background: #0f2340; color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem; margin: 0 auto 8px auto; }
    .step-title { font-size: 1.05rem; font-weight: 700; text-align: center; margin: 0 0 4px 0; color: #0f2340; }
    .step-desc { font-size: 0.8rem; text-align: center; color: #475569; margin: 0 0 14px 0; line-height: 1.35; min-height: 34px; }
    .svg-box { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; height: 160px; overflow: hidden; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
    .status-badge { border-radius: 9999px; padding: 6px 12px; font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 6px; text-align: center; }
    .status-success { background: #eaf7ed; color: #15803d; border: 1px solid #bbf7d0; }
    .status-warning { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
    .status-alert { background: #ffedd5; color: #c2410c; border: 1px solid #fed7aa; }
    .status-danger { background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; }
    .takeaway-bar { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 20px; }
    .takeaway-line { flex: 1; height: 1px; background: #cbd5e1; }
    .takeaway-pill { background: #0f2340; color: #fff; border-radius: 9999px; padding: 10px 24px; font-size: 0.85rem; font-weight: 500; max-width: 750px; text-align: center; }
  </style>
</head>
<body>
  <div class="card-wrap">
    <div class="header-wrap">
      <div class="header-pill">How a Coronary Artery Narrows</div>
    </div>
    <div class="steps-row">
      <!-- Step 1 -->
      <div class="step-card">
        <div class="step-num-pill">1</div>
        <div class="step-title">Healthy Artery</div>
        <div class="step-desc">Smooth inner wall, free blood flow</div>
        <div class="svg-box">
          <svg viewBox="0 0 200 140" width="100%" height="100%">
            <defs>
              <linearGradient id="wall1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ef4444"/>
                <stop offset="50%" stop-color="#b91c1c"/>
                <stop offset="100%" stop-color="#7f1d1d"/>
              </linearGradient>
              <linearGradient id="lumen1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#881337"/>
                <stop offset="100%" stop-color="#4c0519"/>
              </linearGradient>
              <radialGradient id="rbc" cx="40%" cy="40%" r="50%">
                <stop offset="0%" stop-color="#f87171"/>
                <stop offset="70%" stop-color="#dc2626"/>
                <stop offset="100%" stop-color="#991b1b"/>
              </radialGradient>
            </defs>
            <!-- Tubular Artery Cross-section (Perspective) -->
            <path d="M 40,30 C 90,10 150,15 170,45 C 190,75 170,115 140,125 C 90,135 30,120 20,85 C 10,55 25,35 40,30 Z" fill="url(#wall1)"/>
            <path d="M 48,38 C 92,22 142,26 158,52 C 174,78 158,108 132,116 C 88,124 38,110 30,82 C 22,58 35,42 48,38 Z" fill="#fca5a5" opacity="0.3"/>
            <!-- Open Lumen -->
            <ellipse cx="95" cy="75" rx="55" ry="38" fill="url(#lumen1)"/>
            <!-- Free flowing red blood cells -->
            <ellipse cx="70" cy="65" rx="9" ry="6" fill="url(#rbc)" transform="rotate(-15 70 65)"/>
            <ellipse cx="95" cy="60" rx="9" ry="6" fill="url(#rbc)" transform="rotate(10 95 60)"/>
            <ellipse cx="120" cy="70" rx="9" ry="6" fill="url(#rbc)" transform="rotate(-25 120 70)"/>
            <ellipse cx="80" cy="85" rx="9" ry="6" fill="url(#rbc)" transform="rotate(20 80 85)"/>
            <ellipse cx="110" cy="85" rx="9" ry="6" fill="url(#rbc)" transform="rotate(-5 110 85)"/>
          </svg>
        </div>
        <div class="status-badge status-success">✓ Blood flows freely</div>
      </div>

      <!-- Step 2 -->
      <div class="step-card">
        <div class="step-num-pill">2</div>
        <div class="step-title">Plaque Builds Up</div>
        <div class="step-desc">Cholesterol and fat collect in the wall</div>
        <div class="svg-box">
          <svg viewBox="0 0 200 140" width="100%" height="100%">
            <defs>
              <linearGradient id="plaqueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="40%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#ca8a04"/>
              </linearGradient>
            </defs>
            <path d="M 40,30 C 90,10 150,15 170,45 C 190,75 170,115 140,125 C 90,135 30,120 20,85 C 10,55 25,35 40,30 Z" fill="url(#wall1)"/>
            <ellipse cx="95" cy="75" rx="55" ry="38" fill="url(#lumen1)"/>
            <!-- Plaque crescent deposit -->
            <path d="M 60,45 C 80,48 120,52 145,65 C 150,75 140,85 130,85 C 105,75 75,70 55,60 Z" fill="url(#plaqueGrad)"/>
            <circle cx="85" cy="58" r="2.5" fill="#fef08a"/>
            <circle cx="110" cy="65" r="3" fill="#fef08a"/>
            <!-- RBCs flowing around plaque -->
            <ellipse cx="75" cy="80" rx="8" ry="5.5" fill="url(#rbc)" transform="rotate(10 75 80)"/>
            <ellipse cx="105" cy="85" rx="8" ry="5.5" fill="url(#rbc)" transform="rotate(-10 105 85)"/>
          </svg>
        </div>
        <div class="status-badge status-warning">⚠ Narrower channel</div>
      </div>

      <!-- Step 3 -->
      <div class="step-card">
        <div class="step-num-pill">3</div>
        <div class="step-title">Artery Narrows</div>
        <div class="step-desc">Less blood reaches the heart muscle</div>
        <div class="svg-box">
          <svg viewBox="0 0 200 140" width="100%" height="100%">
            <path d="M 40,30 C 90,10 150,15 170,45 C 190,75 170,115 140,125 C 90,135 30,120 20,85 C 10,55 25,35 40,30 Z" fill="url(#wall1)"/>
            <ellipse cx="95" cy="75" rx="55" ry="38" fill="url(#lumen1)"/>
            <!-- Severe thick plaque occlusion -->
            <path d="M 50,42 C 95,45 135,55 148,75 C 130,95 90,95 65,85 C 45,75 42,55 50,42 Z" fill="url(#plaqueGrad)"/>
            <ellipse cx="100" cy="62" rx="40" ry="14" fill="#eab308" opacity="0.6"/>
            <!-- Narrow residual slit with 1 squeezed RBC -->
            <ellipse cx="105" cy="98" rx="7" ry="4" fill="url(#rbc)" transform="rotate(-5 105 98)"/>
          </svg>
        </div>
        <div class="status-badge status-alert">♥ Reduced blood flow</div>
      </div>

      <!-- Step 4 -->
      <div class="step-card">
        <div class="step-num-pill">4</div>
        <div class="step-title">Plaque Ruptures</div>
        <div class="step-desc">A clot can block the artery completely</div>
        <div class="svg-box">
          <svg viewBox="0 0 200 140" width="100%" height="100%">
            <defs>
              <radialGradient id="clotGrad" cx="40%" cy="40%" r="60%">
                <stop offset="0%" stop-color="#991b1b"/>
                <stop offset="50%" stop-color="#581c87"/>
                <stop offset="100%" stop-color="#312e81"/>
              </radialGradient>
            </defs>
            <path d="M 40,30 C 90,10 150,15 170,45 C 190,75 170,115 140,125 C 90,135 30,120 20,85 C 10,55 25,35 40,30 Z" fill="url(#wall1)"/>
            <ellipse cx="95" cy="75" rx="55" ry="38" fill="url(#lumen1)"/>
            <path d="M 50,42 C 95,45 135,55 148,75 C 130,95 90,95 65,85 C 45,75 42,55 50,42 Z" fill="url(#plaqueGrad)"/>
            <!-- Large occlusive red thrombus clot -->
            <path d="M 85,75 C 95,68 115,70 120,80 C 125,90 115,105 100,105 C 85,105 78,92 85,75 Z" fill="url(#clotGrad)"/>
            <circle cx="95" cy="84" r="5" fill="#7f1d1d"/>
            <circle cx="108" cy="88" r="6" fill="#7f1d1d"/>
            <circle cx="100" cy="95" r="5.5" fill="#991b1b"/>
            <circle cx="90" cy="92" r="4" fill="#b91c1c"/>
          </svg>
        </div>
        <div class="status-badge status-danger">⛔ Complete blockage</div>
      </div>
    </div>
    <div class="takeaway-bar">
      <div class="takeaway-line"></div>
      <div class="takeaway-pill">This can reduce blood flow to the heart and cause chest pain, heart attack or other complications.</div>
      <div class="takeaway-line"></div>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('scratch/test_diagram.html', sampleHtml, 'utf8');
console.log('Saved scratch/test_diagram.html');
