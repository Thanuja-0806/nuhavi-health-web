import os

routes = set()
for root, dirs, files in os.walk('src/pages'):
    for f in files:
        if f.endswith('.astro'):
            rel = os.path.relpath(os.path.join(root, f), 'src/pages').replace('\\', '/')
            if rel.endswith('/index.astro'):
                route = '/' + rel[:-11] + '/'
            elif rel == 'index.astro':
                route = '/'
            else:
                route = '/' + rel[:-6] + '/'
            routes.add(route)

print('Sample existing routes:')
for r in sorted(routes):
    if r.startswith('/ar/') or r.startswith('/bn/'):
        print(' ', r)
