import re

# Read current medicalIllustrations.ts
with open('src/data/medicalIllustrations.ts', 'r', encoding='utf-8') as f:
    code = f.read()

from test_heart_attack_renderer import get_heart_attack_action_code

heart_attack_code = get_heart_attack_action_code()

# Insert renderHeartAttackAction before getMedicalSvg
router_idx = code.find('export function getMedicalSvg')
if router_idx != -1:
    code = code[:router_idx] + heart_attack_code + '\n\n' + code[router_idx:]
    print('Inserted renderHeartAttackAction!')

# Now update getMedicalSvg to route heart-attack keys:
# if (k.includes('heart-attack') || t.includes('heart attack') || t.includes('suspected heart attack') || k.includes('rest') || t.includes('call for help')) {
#   content = renderHeartAttackAction(p, stepNumber);
# }

route_target = "  // 1. CARDIOLOGY SUITES\n"
route_replacement = """  // 1. CARDIOLOGY SUITES
  if (k.includes('heart-attack') || t.includes('suspected heart attack') || t.includes('stop and rest') || t.includes('call for help') || t.includes('do not drive') || t.includes('cath-lab hospital')) {
    content = renderHeartAttackAction(p, stepNumber);
  }
  else """

if route_target in code:
    code = code.replace(route_target, route_replacement, 1)
    print('Added heart-attack routing to getMedicalSvg!')
else:
    print('Could not find cardiology suites route target!')

with open('src/data/medicalIllustrations.ts', 'w', encoding='utf-8') as f:
    f.write(code)

print('Updated src/data/medicalIllustrations.ts successfully!')
