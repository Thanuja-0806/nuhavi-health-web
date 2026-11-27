with open(r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if '34e118f7-9356-420b-8744-eb7b08264140' in line and 'PRIORITY_HIGH' in line:
            print("=== AGENT 1 ===")
            print(line[:2000])
        if '29ddf466-6aaf-4050-bfef-7de59ef23f9f' in line and 'PRIORITY_HIGH' in line:
            print("=== AGENT 2 ===")
            print(line[:2000])
