from pathlib import Path
import json
import re

root = Path(__file__).resolve().parents[1]
theme_dir = root / 'assets' / 'css' / 'themes'
items = []
for css in sorted(theme_dir.glob('*.css'), key=lambda p: p.name.lower()):
    theme_id = re.sub(r'[^a-z0-9_-]+', '-', css.stem.lower()).strip('-')
    if not theme_id:
        continue
    display = re.sub(r'[_-]+', ' ', css.stem).strip().title()
    items.append({
        'id': theme_id,
        'name': display,
        'file': f'assets/css/themes/{css.name}'
    })

manifest = {'themes': items}
out = root / 'assets' / 'css' / 'themes.json'
out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'Wygenerowano {out.relative_to(root)}: {len(items)} motywów')
