#!/usr/bin/env python3
"""Builds a reel's EffectCraft project from nothing, without opening the editor: its media, then for each language a
composition with the logo, phone.js and the reel's build.js. The project is replaced only when every step worked.

Usage: make_project.py <reel folder> <composition name> <media>...
"{lang}" in a media path stands for each language: every text/<lang>.json, English first. A reel without texts has one
composition. Media paths start from the reel's folder; the sound effects and the phone's model are always added.
Makes <reel folder>/<reel folder>.ecproj. It is not in git: change the scripts, not the project."""
import json, os, subprocess, sys, tempfile
from pathlib import Path

root = Path(__file__).resolve().parent
reel, name, media = root / sys.argv[1], sys.argv[2], sys.argv[3:]
langs = sorted((p.stem for p in (reel / 'text').glob('*.json')), key=lambda l: (l != 'en', l)) or [None]

paths = [reel / m.replace('{lang}', l or '') for m in media for l in (langs if '{lang}' in m else [None])]
paths += [root / 'assets/phone-effectcraft.glb', *sorted((root / 'assets/sfx').glob('*.wav'))]
paths = [str(p.resolve(strict=True)) for p in paths]  # a missing file stops here, by name

steps = [('file.import', {'paths': paths})]
logo = (root.parent / 'public/logo.svg').read_text()
for lang in langs:
    comp, code = name if lang in (None, 'en') else f'{name} ({lang})', ''
    if lang:
        text = json.loads((reel / f'text/{lang}.json').read_text())
        # The end card has the full tour's words, unless the reel's own file changes one
        full = json.loads((root / f'full/text/{lang}.json').read_text())
        text['endCard'] = {**full['endCard'], **text.get('endCard', {})}
        code = f'var TEXT={json.dumps(text)}, LANG={json.dumps(lang)}, COMP={json.dumps(comp)};\n'
    steps += [
        ('comp.new', {'name': comp, 'width': 1080, 'height': 1920, 'frameRate': 30, 'duration': 60, 'background': '#FFF9FA'}),
        ('comp.open', {'comp': comp}),
        ('edit.pasteSvg', {'svg': logo, 'name': 'Logo', 'comp': comp}),
        ('script.run', {'code': code + (root / 'phone.js').read_text() + (reel / 'build.js').read_text()}),
    ]

out = reel / f'{reel.name}.ecproj'
with tempfile.TemporaryDirectory(dir=reel) as tmp:
    new = Path(tmp) / out.name
    run = subprocess.run(['effectcraft-cli', '--empty', '--save-as', str(new), '--json', 'run', '--commands', '-'],
                         input=json.dumps([{'command': c, 'params': p} for c, p in steps]), capture_output=True, text=True)
    if run.returncode or '"ok":false' in run.stdout.replace(' ', '') or not new.exists():
        sys.exit(f'{out.name} was not built:\n{(run.stdout + run.stderr)[-3000:]}')
    os.replace(new, out)
print(f'{out.relative_to(root)}: {name}, {", ".join(l or "one version" for l in langs)}')
