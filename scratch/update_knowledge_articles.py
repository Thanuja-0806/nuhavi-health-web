with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

# 1. Add interface VideoExplainerData
old_interface = """export interface KnowledgeArticle {
  id: string;"""

new_interface = """export interface VideoExplainerData {
  title: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  captionsSrc?: string;
  description?: string;
}

export interface KnowledgeArticle {
  id: string;"""

assert old_interface in c, "Could not find KnowledgeArticle interface"
c = c.replace(old_interface, new_interface)

# Add videoExplainer field to KnowledgeArticle interface
old_diag_field = """  overview: string;
  diagram?: ArticleDiagram | null;"""

new_diag_field = """  overview: string;
  videoExplainer?: VideoExplainerData | null;
  diagram?: ArticleDiagram | null;"""

assert old_diag_field in c, "Could not find overview/diagram in KnowledgeArticle"
c = c.replace(old_diag_field, new_diag_field)

# 2. Add videoExplainer to the 3 target articles
target_slugs = [
    'what-is-coronary-artery-disease',
    'heart-attack-early-warning-signs-you-should-never-ignore',
    'heart-bypass-surgery-cabg-how-does-it-work'
]

video_obj_str = """    "videoExplainer": {
      "title": "How Heart Bypass Surgery (CABG) Works",
      "duration": "90 seconds",
      "videoSrc": "/videos/cabg-explainer.mp4",
      "posterSrc": "/videos/poster-cabg-explainer.jpg",
      "captionsSrc": "/videos/cabg-explainer.vtt",
      "description": "A step-by-step 2D animated medical guide explaining coronary artery disease, bypass grafting, and long-term recovery."
    },"""

for slug in target_slugs:
    search_str = f'"slug": "{slug}",'
    assert search_str in c, f"Could not find slug: {slug}"
    # Insert videoExplainer right after overview
    # Let's find "overview": "...", after this slug
    idx = c.find(search_str)
    ov_idx = c.find('"overview":', idx)
    # Find the closing quote and comma of overview
    # Note overview can be multiline or have escaped quotes
    # It ends with '",\n' or similar
    end_ov = c.find('",', ov_idx)
    # Let's verify next line after end_ov
    target_pos = end_ov + 2
    # Insert right after
    c = c[:target_pos] + "\n" + video_obj_str + c[target_pos:]
    print(f"Successfully added videoExplainer to {slug}")

with open('src/data/knowledgeData.ts', 'w', encoding='utf-8') as f:
    f.write(c)

print("Updated knowledgeData.ts successfully!")
