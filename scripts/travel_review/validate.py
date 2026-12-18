"""Read-only checks for the Christmas markets companion page."""
from pathlib import Path
from html.parser import HTMLParser
from collections import Counter
import re, json, subprocess, argparse, shutil, tempfile

parser = argparse.ArgumentParser(description='Check the Christmas markets page, routes and calculator.')
parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
parser.add_argument('--js-runtime', help='Path to Node.js or JavaScriptCore jsc')
args = parser.parse_args()
root = args.root.resolve()
runtime = args.js_runtime or shutil.which('node') or shutil.which('jsc')
mac_jsc = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc')
if not runtime and mac_jsc.is_file():
    runtime = str(mac_jsc)
if not runtime:
    parser.error('Install Node.js or specify --js-runtime /path/to/jsc')
html=(root/'index.html').read_text()
class Check(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack=[]; self.ids=[]; self.hrefs=[]; self.errors=[]; self.days=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if 'href' in a:self.hrefs.append(a['href'])
        if tag=='article':self.days.append(a.get('data-day'))
        if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}:self.stack.append(tag)
    def handle_startendtag(self,tag,attrs):self.handle_starttag(tag,attrs)
    def handle_endtag(self,tag):
        if not self.stack or self.stack[-1]!=tag:self.errors.append((tag,self.stack[-3:]))
        else:self.stack.pop()
c=Check(); c.feed(html)
assert not c.errors and not c.stack,(c.errors,c.stack)
assert len(c.ids)==len(set(c.ids)),Counter(c.ids)
assert all(h[1:] in c.ids for h in c.hrefs if h.startswith('#') and h!='#')
assert len(c.days)==9 and len(set(c.days))==9
page_count_match = re.search(r'id="checklist-progress"[^>]*>\s*0\s*/\s*(\d+)\s+Completed', html)
assert page_count_match, 'Checklist progress must declare its initial total'
page_checklist_count = int(page_count_match.group(1))
heading_count_match = re.search(r'(\d+) Must-Eat Foods, Drinks &amp; Traditions Checklist', html)
assert heading_count_match and int(heading_count_match.group(1)) == page_checklist_count, 'Checklist heading/progress totals disagree'

app=(root/'app.js').read_text()
test='''
var elements={};
function element(value) { return { value: value, textContent: '', events: {}, addEventListener: function(n,f){this.events[n]=f;} }; }
var document={addEventListener:function(){},getElementById:function(id){return elements[id];}};
var window={};
function assert(ok,message){if(!ok)throw new Error(message);}
'''+app+'''
for(var id of ['calc-rounds','calc-snacks','calc-keep','val-rounds','val-snacks','val-keep','res-drinks','res-pfand','res-food','res-total']) elements[id]=element('0');
elements['calc-rounds'].value='2'; elements['calc-snacks'].value='3'; elements['calc-keep'].value='1';
initPfandCalculator();
assert(elements['res-total'].textContent==='€140 EUR in pocket (Net spent: €126.50)','Default calculation: '+elements['res-total'].textContent);
assert(elements['res-pfand'].textContent.includes('13.50'),'Kept mug reduces refund');
elements['calc-keep'].value='0';elements['calc-keep'].events.input();
assert(elements['res-total'].textContent==='€140 EUR in pocket (Net spent: €122.00)','Returned mugs should not change upfront cash');
elements['calc-keep'].value='4';elements['calc-keep'].events.input();
assert(elements['res-total'].textContent==='€140 EUR in pocket (Net spent: €140.00)','All mugs kept, no refund');
var ids=POIS.map(p=>p.id);assert(new Set(ids).size===ids.length,'Unique POI IDs');
assert(CHECKLIST_ITEMS.length===EXPECTED_CHECKLIST_COUNT,'Checklist data disagrees with page total');
assert(new Set(CHECKLIST_ITEMS.map(item=>item.id)).size===CHECKLIST_ITEMS.length,'Unique checklist IDs');
assert(POIS.find(p=>p.id==='muc-residenz').hours.includes('8 PM'),'Residenz map exception');
assert(POIS.find(p=>p.id==='vie-mariatheresien').alert.includes('FIRST'),'Vienna route order');
assert(CITY_CONFIG.vienna.routeCoords[0][0]===POIS.find(p=>p.id==='vie-mariatheresien').coords[0],'Vienna polyline starts Maria');
print(JSON.stringify({pois:POIS.length,checklistCount:CHECKLIST_ITEMS.length,loops:Object.values(CITY_CONFIG).flatMap(c=>c.walkingLoops||[]),ids:ids}));
'''
test = test.replace('EXPECTED_CHECKLIST_COUNT', str(page_checklist_count))
with tempfile.TemporaryDirectory(prefix='travel-review-check-') as scratch:
    p = Path(scratch)/'runtime_check.js'
    p.write_text("if (typeof print === 'undefined') var print = console.log;\n" + test)
    try:
        result = json.loads(subprocess.check_output([runtime, str(p)], text=True, stderr=subprocess.STDOUT))
    except subprocess.CalledProcessError as exc:
        raise SystemExit('JavaScript checks failed:\n' + exc.output) from None
from urllib.parse import urlparse,parse_qs
for route in result['loops']:
    q=parse_qs(urlparse(route['url']).query)
    assert all(k in q for k in ['api','origin','destination','travelmode'])
    assert len(q.get('waypoints',[''])[0].split('|'))<=3
    if q['travelmode']==['transit']:assert 'waypoints' not in q
for poi in re.findall(r"focusPoi\('([^']+)'\)",html):assert poi in result['ids'],poi
print('PASS: HTML nesting, unique IDs, internal anchors, 9 itinerary filters, map references and '+str(len(result['loops']))+' route URLs.')
print(f"PASS: JavaScript parses and executes; deposit scenarios (none, one, four kept mugs), {result['checklistCount']} checklist entries match the page, and route order verified.")
