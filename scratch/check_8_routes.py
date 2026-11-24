import os

routes = [
    ('Cookies', 'src/pages/en/cookies/index.astro', 'src/pages/en/cookies.astro'),
    ('Contact', 'src/pages/en/contact/index.astro', 'src/pages/en/contact.astro'),
    ('Disclaimer', 'src/pages/en/disclaimer/index.astro', 'src/pages/en/disclaimer.astro'),
    ('Partnerships', 'src/pages/en/partnerships/index.astro', 'src/pages/en/partnerships.astro'),
    ('Observerships', 'src/pages/en/observerships/index.astro', 'src/pages/en/observerships.astro'),
    ('Standards', 'src/pages/en/standards/index.astro', 'src/pages/en/standards.astro'),
    ('Terms', 'src/pages/en/terms/index.astro', 'src/pages/en/terms.astro'),
    ('Travel & Visa', 'src/pages/en/travel-visa/index.astro', 'src/pages/en/travel-visa.astro')
]

for name, r1, r2 in routes:
    exists1 = os.path.exists(r1)
    exists2 = os.path.exists(r2)
    print(f"{name:15} | r1 ({r1}): {exists1} | r2 ({r2}): {exists2}")
