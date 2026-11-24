import re

with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    css = f.read()

classes_treatments = ['nh-actions', 'nh-band', 'nh-btn', 'nh-btn-primary', 'nh-card', 'nh-close', 'nh-close-grid', 'nh-crumb', 'nh-eyebrow', 'nh-g4', 'nh-grid', 'nh-h1', 'nh-h2', 'nh-h3', 'nh-hero', 'nh-hero-copy', 'nh-lede', 'nh-link', 'nh-more', 'nh-muted', 'nh-note', 'nh-pg', 'nh-section', 'nh-small', 'nh-stack', 'nh-wrap']

classes_how = ['nh-actions', 'nh-band', 'nh-btn', 'nh-btn-ghost', 'nh-btn-primary', 'nh-close', 'nh-close-grid', 'nh-cols2', 'nh-crumb', 'nh-eyebrow', 'nh-h1', 'nh-h2', 'nh-head', 'nh-hero', 'nh-hero-copy', 'nh-lede', 'nh-link', 'nh-muted', 'nh-note', 'nh-pg', 'nh-section', 'nh-split', 'nh-stack', 'nh-steps', 'nh-ticks', 'nh-tight', 'nh-video', 'nh-video-dur', 'nh-video-frame', 'nh-video-kicker', 'nh-video-meta', 'nh-video-play', 'nh-video-soon', 'nh-video-time', 'nh-video-title', 'nh-white', 'nh-wrap']

all_classes = set(classes_treatments + classes_how)

for c in sorted(all_classes):
    found = f'.{c}' in css or f'.nh-pg .{c}' in css
    if not found:
        print(f"MISSING: .{c}")
    else:
        print(f"✓ Found: .{c}")
