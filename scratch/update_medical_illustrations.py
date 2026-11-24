import os
import re

# Read current medicalIllustrations.ts
with open('src/data/medicalIllustrations.ts', 'r', encoding='utf-8') as f:
    code = f.read()

# Replace renderCadAtherosclerosis with the Reference Image 1 version
with open('scratch/test_cad_svg.py', 'r', encoding='utf-8') as f:
    cad_py = f.read()

# Build the new renderCadAtherosclerosis function in TypeScript
from test_cad_svg import generate_cad_atherosclerosis

ts_cad = '''function renderCadAtherosclerosis(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `''' + generate_cad_atherosclerosis('${p}', '1') + '''`;
  } else if (stepNumber === '2') {
    return `''' + generate_cad_atherosclerosis('${p}', '2') + '''`;
  } else if (stepNumber === '3') {
    return `''' + generate_cad_atherosclerosis('${p}', '3') + '''`;
  } else if (stepNumber === '4') {
    return `''' + generate_cad_atherosclerosis('${p}', '4') + '''`;
  }
  return '';
}'''

# Replace the existing renderCadAtherosclerosis in code
# Find the start of function renderCadAtherosclerosis and end of function
pattern = r'function renderCadAtherosclerosis\(p: string, stepNumber: string\): string \{[\s\S]*?\n\}'
match = re.search(pattern, code)
if match:
    code = code[:match.start()] + ts_cad + code[match.end():]
    print('Successfully replaced renderCadAtherosclerosis!')
else:
    print('Could not find renderCadAtherosclerosis!')

# Remove all cramped internal dark bottom bars across all other renderers:
# <rect x="8" y="132" width="224" height="22" rx="4" fill="#0F2340" fill-opacity="0.9"/>
# <text x="120" y="146" text-anchor="middle" font-size="8.5" font-weight="600" fill="#FFFFFF">...</text>
# We replace them with empty string or clean spacing
bar_pattern = r'<rect x="8" y="132" width="224" height="22" rx="4" fill="#0F2340" fill-opacity="0\.9"/>\s*<text x="120" y="146"[^>]*>[^<]*</text>'
code, count = re.subn(bar_pattern, '', code)
print(f'Removed {count} cramped internal bottom bars from SVGs!')

# Also remove the background rect and grid from SVGs if present to keep the art pristine and clean
# <rect width="240" height="160" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
# <rect width="240" height="160" rx="8" fill="url\(#[^)]+-grid\)"/>
grid_pattern = r'<rect width="240" height="160" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>\s*<rect width="240" height="160" rx="8" fill="url\(#[^)]+-grid\)"/>'
code, grid_count = re.subn(grid_pattern, '', code)
print(f'Removed {grid_count} background grids for pure crisp artwork!')

with open('src/data/medicalIllustrations.ts', 'w', encoding='utf-8') as f:
    f.write(code)

print('Updated src/data/medicalIllustrations.ts successfully!')
