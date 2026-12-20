#!/usr/bin/env python3
"""Sestaví index.html: src/app.html + obrázky src/img.json + všechny testy src/tests/*.js"""
import json, pathlib
d = pathlib.Path(__file__).parent
app = (d/'app.html').read_text()
img = json.loads((d/'img.json').read_text())
tests = '\n'.join(p.read_text() for p in sorted((d/'tests').glob('*.js')))
import datetime
app = app.replace('/*BUILD*/', datetime.datetime.now(__import__('zoneinfo').ZoneInfo('Europe/Prague')).strftime('%d.%m. %H:%M')).replace('/*FB*/', (d/'fb.js').read_text()).replace('/*IMG*/{}', json.dumps(img)).replace('/*TESTS*/', tests)
(d.parent/'index.html').write_text(app)
print('index.html', len(app), 'B')
