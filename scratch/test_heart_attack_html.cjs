const fs = require('fs');
const html = fs.readFileSync('dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html', 'utf8');

const match = html.match(/<section class="clinical-flowchart-card"[\s\S]*?<\/section>/);
if (match) {
  const steps = [...match[0].matchAll(/<h3 class="step-card-title"[^>]*>([\s\S]*?)<\/h3>/g)].map(m => m[1].trim());
  const descs = [...match[0].matchAll(/<p class="step-card-desc"[^>]*>([\s\S]*?)<\/p>/g)].map(m => m[1].trim());
  const statuses = [...match[0].matchAll(/<span class="status-text"[^>]*>([\s\S]*?)<\/span>/g)].map(m => m[1].trim());
  const hasArmchair = match[0].includes('ZERO EXERTION');
  const hasEmergencyPhone = match[0].includes('108');
  const hasAmbulance = match[0].includes('No Personal Driving');
  const hasCathLab = match[0].includes('GOLDEN HOUR PCI');
  console.log('Steps:', steps);
  console.log('Descriptions:', descs);
  console.log('Statuses:', statuses);
  console.log('Has Step 1 (Stop & rest figure / zero exertion):', hasArmchair);
  console.log('Has Step 2 (Emergency phone 108 dispatch):', hasEmergencyPhone);
  console.log('Has Step 3 (Ambulance / No driving sign):', hasAmbulance);
  console.log('Has Step 4 (Cath Lab C-Arm / Golden Hour PCI):', hasCathLab);
} else {
  console.log('No flowchart match found!');
}
