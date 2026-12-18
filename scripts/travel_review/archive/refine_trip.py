"""Historical migration from the November 2026 travel review; see ../README.md."""
import sys
import tempfile

if '--apply' not in sys.argv:
    raise SystemExit('Historical migration: read scripts/travel_review/README.md before using --apply.')

from pathlib import Path
import json,subprocess,re
root=Path(__file__).resolve().parents[3]
p=root/'app.js'; app=p.read_text()
scratch=tempfile.TemporaryDirectory(prefix='travel-review-')
probe=Path(scratch.name)/'trip_data.js';probe.write_text(app.split('let map;')[0]+'\nprint(JSON.stringify({CITY_CONFIG,POIS,CHECKLIST_ITEMS}));')
d=json.loads(subprocess.check_output(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',str(probe)],text=True))
d['CITY_CONFIG']['prague']['routeCoords']=[[50.0803,14.4263],[50.0865,14.4138],[50.0755,14.4370],[50.0803,14.4263]]
for poi in d['POIS']:
    if poi['id'] in ['muc-marienplatz','muc-kripperl','nue-hauptmarkt']:
        poi['hours']+=' | Dec 24 closes 2 PM'
    if poi['id']=='nue-kinder':poi['hours']='Usually 10 AM–9 PM; Dec 24 shortened hours—check operator'
    if poi['id']=='muc-isartor':poi.update(dates='Nov 23, 2026–Jan 6, 2027',hours='Mon–Sat noon–10 PM; Sun noon–9 PM; Dec 24: 11 AM–2 PM',alert='Tal 50, Innenhof Isartor. Optional Dec 22 evening; choose this OR Sendlinger Tor.',sourceUrl='https://www.muenchner-feuerzangenbowle.de/')
    if poi['id']=='nue-feuer':poi.update(hours='Mon Dec 21: 11 AM–9 PM; other days/holidays differ',alert='Zwischen den Fleischbänken, near Fleischbrücke. Optional on the return to Handwerkerhof and Hbf.',sourceUrl='https://www.nuernberger-feuerzangenbowle.de/')
    if poi['id']=='muc-medieval':poi['sourceUrl']='https://www.mittelaltermarkt-muenchen.de/'
new='// Christmas Markets 2026: published hours and conservative planning estimates.\n// Sources and booking caveats are in index.html; checked November 15, 2026.\n\n'
for name in ['CITY_CONFIG','POIS','CHECKLIST_ITEMS']:new+=f'const {name} = '+json.dumps(d[name],ensure_ascii=False,indent=2)+';\n\n'
new+='let map;'+app.split('let map;',1)[1]
new=new.replace('<div style="display:flex;gap:6px;flex-wrap:wrap;">','${poi.sourceUrl ? `<p><a href="${poi.sourceUrl}" target="_blank" rel="noopener">Official venue hours ↗</a></p>` : ""}\n        <div style="display:flex;gap:6px;flex-wrap:wrap;">')
new=new.replace('<div class="poi-actions">','${poi.sourceUrl ? `<div class="poi-meta"><a href="${poi.sourceUrl}" target="_blank" rel="noopener">Official venue hours ↗</a></div>` : ""}\n          <div class="poi-actions">')
p.write_text(new)
p=root/'index.html';s=p.read_text()
s=s.replace('Isartor’s Feuerzangenbowle is a separate venue; confirm its current hours rather than borrowing Tollwood’s schedule.','Isartor’s Feuerzangenbowle is at Tal 50, Innenhof Isartor: Mon–Sat noon–10 PM, Sun noon–9 PM; Dec 24 11 AM–2 PM. Season Nov 23–Jan 6. <a href="https://www.muenchner-feuerzangenbowle.de/" target="_blank" rel="noopener">Isartor operator ↗</a>.')
s=s.replace('Add Fleischbrücke on the southbound return; allow time for an indoor break and the station.','Add Feuerzangenbowle at Zwischen den Fleischbänken near Fleischbrücke on the southbound return (Mon Dec 21: 11 AM–9 PM; season Nov 27–Dec 31). Allow time for an indoor break and the station. <a href="https://www.nuernberger-feuerzangenbowle.de/" target="_blank" rel="noopener">Nuremberg Feuerzangenbowle operator ↗</a>.')
s=s.replace('Published season through Dec 23; check operator hours before visiting','Nov 20–Dec 23; daily 11 AM–9 PM (closed Nov 22)')
s=s.replace('Allow 5–10 minutes from the Residenz courtyard entrance. Browse crafts and try mead or a non-alcoholic punch.','Allow 5–10 minutes from the Residenz courtyard entrance. Browse crafts and try mead or a non-alcoholic punch. <a href="https://www.mittelaltermarkt-muenchen.de/" target="_blank" rel="noopener">Medieval market operator ↗</a>.')
s=s.replace('dashed lines show the order of places, not a surveyed walking path.','dashed lines are schematic suggested stop sequences, not a surveyed walking path; Prague shows the Dec 23 hotel–bridge–Míru arrival loop. The Castle has separate Dec 25 directions.')
s=s.replace('<p><a href="https://trhypraha.cz/" target="_blank" rel="noopener">Prague market operator ↗</a></p></div><div class="market-card-footer"><button type="button" class="btn btn-map" onclick="focusPoi(\'prg-bridge\')">','<p><a href="https://prague.eu/en/christmas-in-prague/" target="_blank" rel="noopener">Prague City Tourism: seasonal planning ↗</a></p></div><div class="market-card-footer"><button type="button" class="btn btn-map" onclick="focusPoi(\'prg-bridge\')">')
# Format adjacent generated tags for reviewable source; preserve all text and attributes.
s=re.sub(r'>\s*<','>\n<',s)
void={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
from html.parser import HTMLParser
class Indent(HTMLParser):
    def __init__(self):super().__init__();self.depth=0
    def handle_starttag(self,t,a):
        if t not in void:self.depth+=1
    def handle_startendtag(self,t,a):pass
    def handle_endtag(self,t):self.depth-=1
parser=Indent();lines=[]
for line in s.splitlines():
    line=line.strip()
    if not line:continue
    depth=parser.depth-(1 if line.startswith('</') else 0)
    lines.append('  '*max(0,depth)+line)
    parser.feed(line+'\n')
p.write_text('\n'.join(lines)+'\n')
print('Round 2 findings corrected; HTML formatted for review.')
