import os, glob

appdata = os.environ.get("LOCALAPPDATA", "")
matches = glob.glob(os.path.join(appdata, "Google", "Chrome", "**", "DevToolsActivePort"), recursive=True)
print("DevToolsActivePort matches:", matches)
