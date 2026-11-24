import os

print('--- CHECK 1: public/videos/cabg-explainer.mp4 ---')
pub_mp4 = 'public/videos/cabg-explainer.mp4'
print('Exists in public/videos:', os.path.exists(pub_mp4))

print('\n--- CHECK 2: dist/videos/cabg-explainer.mp4 ---')
dist_mp4 = 'dist/videos/cabg-explainer.mp4'
print('Exists in dist/videos:', os.path.exists(dist_mp4))

print('\n--- CHECK 3: Associated assets in public/videos ---')
assets = [
    'public/videos/poster-cabg-explainer.jpg',
    'public/videos/cabg-explainer.vtt',
    'public/videos/cabg-explainer.txt'
]
for a in assets:
    exists = os.path.exists(a)
    sz = os.path.getsize(a) if exists else 0
    print(f'{a}: exists={exists}, size={sz} bytes')

print('\n--- CHECK 4: Dist HTML check ---')
dist_articles = [
    'dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html',
    'dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html',
    'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html'
]
for da in dist_articles:
    if os.path.exists(da):
        with open(da, 'r', encoding='utf-8') as f:
            html = f.read()
        has_video_tag = 'id="cabg-explainer-player"' in html
        has_src = '/videos/cabg-explainer.mp4' in html
        has_poster = '/videos/poster-cabg-explainer.jpg' in html
        has_captions = '/videos/cabg-explainer.vtt' in html
        print(f'{da}:')
        print(f'  has_video_tag: {has_video_tag}')
        print(f'  has_src: {has_src}')
        print(f'  has_poster: {has_poster}')
        print(f'  has_captions: {has_captions}')
