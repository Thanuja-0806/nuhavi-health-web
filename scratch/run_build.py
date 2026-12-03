import subprocess
import os

env = os.environ.copy()
env['ASTRO_TELEMETRY_DISABLED'] = '1'

result = subprocess.run(
    ['npm.cmd', 'run', 'build'],
    env=env,
    capture_output=True,
    text=True
)

print("Return code:", result.returncode)
print("STDOUT:\n", result.stdout[-2000:])
if result.stderr:
    print("STDERR:\n", result.stderr[-2000:])
