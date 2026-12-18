"""Historical migration from the November 2026 travel review; see ../README.md."""
import sys
import tempfile

if '--apply' not in sys.argv:
    raise SystemExit('Historical migration: read scripts/travel_review/README.md before using --apply.')

from pathlib import Path
import subprocess, json, re
from urllib.parse import urlencode

root=Path(__file__).resolve().parents[3]
path=root/'app.js'
old=path.read_text()
scratch=tempfile.TemporaryDirectory(prefix='travel-review-')
probe=Path(scratch.name)/'trip_data.js'
probe.write_text(old.split('let map;')[0]+'\nprint(JSON.stringify({CITY_CONFIG, POIS, CHECKLIST_ITEMS}));')
data=json.loads(subprocess.check_output(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',str(probe)],text=True))
c=data['CITY_CONFIG']; pois=data['POIS']; checks=data['CHECKLIST_ITEMS']

def route(title,origin,dest,waypoints=None,mode='walking'):
    args=dict(api=1,origin=origin,destination=dest,travelmode=mode)
    if waypoints: args['waypoints']='|'.join(waypoints)
    return dict(title=title,url='https://www.google.com/maps/dir/?'+urlencode(args))

c['munich']['walkingLoops']=[
 route('Dec 20: Ruby Rosi → Kripperlmarkt → Marienplatz (music 5:15 PM)','Ruby Rosi Hotel Munich','Marienplatz Munich',['St Peter Munich']),
 route('Dec 22 afternoon: Viktualienmarkt → Residenz (final close 8 PM) → Medieval Market','Viktualienmarkt Munich','Wittelsbacherplatz Munich',['Marienplatz Munich','Weihnachtsdorf Kaiserhof Residenz Munich']),
 route('Optional Monday Tollwood: allow 20–30 minutes to entrance','Ruby Rosi Hotel Munich','Tollwood Winterfestival Theresienwiese Munich')]
c['nuremberg']['walkingLoops']=[
 route('Dec 21 morning: Hbf → St Lorenz → Museumsbrücke → Hauptmarkt (noon clock)','Nürnberg Hauptbahnhof','Hauptmarkt Nürnberg',['Lorenzkirche Nürnberg','Museumsbrücke Nürnberg']),
 route('Dec 21 afternoon: Hauptmarkt → Sister Cities → Kinderweihnacht → Fleischbrücke','Hauptmarkt Nürnberg','Fleischbrücke Nürnberg',['Rathausplatz Nürnberg','Hans-Sachs-Platz Nürnberg']),
 route('Dec 21 return: Fleischbrücke → Handwerkerhof (shops until 6 PM) → Hbf','Fleischbrücke Nürnberg','Nürnberg Hauptbahnhof',['Handwerkerhof Nürnberg']),
 route('Munich → Nuremberg: check actual ICE booking in DB','München Hauptbahnhof','Nürnberg Hauptbahnhof',mode='transit')]
c['nuremberg']['routeCoords']=[ [49.4456,11.0829], [49.4510,11.0788], [49.4527,11.0778], [49.4539,11.0773], [49.4552,11.0777], [49.4536,11.0795], [49.4528,11.0764], [49.4472,11.0812], [49.4456,11.0829] ]
c['prague']['walkingLoops']=[
 route('Dec 23: hotel → Old Town Bridge Tower (target 3:45 PM; lamplighter unconfirmed)','Almanac X Alcron Prague','Old Town Bridge Tower Prague'),
 route('Dec 23 bridge → Náměstí Míru: allow 35–45 minutes including Metro A','Old Town Bridge Tower Prague','Náměstí Míru Prague',mode='transit'),
 route('Hotel → Náměstí Míru: allow 15–20 minutes walking','Almanac X Alcron Prague','Náměstí Míru Prague'),
 route('Optional Dec 25: Castle → Malá Strana → Charles Bridge → Old Town','Prague Castle','Old Town Square Prague',['Malostranské náměstí Prague','Charles Bridge Prague'])]
c['vienna']['walkingLoops']=[
 route('Dec 26 FIRST: hotel → Maria-Theresien-Platz (plan before 4 PM; official hours conflict)','Novotel Wien Hauptbahnhof','Maria-Theresien-Platz Vienna',mode='transit'),
 route('Dec 26: Maria-Theresien-Platz → Hofburg → Stephansplatz (7 PM close)','Maria-Theresien-Platz Vienna','Stephansplatz Vienna',['Hofburg Vienna','Graben Vienna']),
 route('Dec 26 evening: Stephansplatz → Rathausplatz (10 PM final close)','Stephansplatz Vienna','Rathausplatz Vienna'),
 route('Dec 27 leg 1: hotel → Upper Belvedere (allow 15–20 minutes)','Novotel Wien Hauptbahnhof','Upper Belvedere Vienna'),
 route('Dec 27 leg 2: Belvedere → Schönbrunn (allow 45–60 minutes)','Upper Belvedere Vienna','Schönbrunn Palace Vienna',mode='transit'),
 route('Optional Dec 27 leg 3: Schönbrunn → Prater (allow 45–60 minutes)','Schönbrunn Palace Vienna','Riesenradplatz Vienna',mode='transit')]
c['vienna']['routeCoords']=[[48.2045,16.3607],[48.2064,16.3650],[48.2088,16.3694],[48.2085,16.3732],[48.2108,16.3573]]

updates={
 'muc-hotel':dict(alert='Allow 10–15 minutes inside München Hbf; confirm platform access during construction.'),
 'muc-marienplatz':dict(alert='Published balcony music Sunday–Thursday from 5:15 PM; arrive by 5 PM.'),
 'muc-residenz':dict(hours='Usually 11 AM–9 PM; FINAL Dec 22: 11 AM–8 PM',alert='Visit early afternoon Dec 22. Final-day close is 8 PM; vendor mug policies vary.'),
 'muc-medieval':dict(alert='Allow 5–10 minutes from the Residenz courtyard entrance; confirm current operator hours.'),
 'muc-tollwood':dict(hours='Mon–Fri from 2 PM; Sat–Sun from 11 AM. Monday market/food closes 10:30 PM.',alert='Optional after Nuremberg. Allow 20–30 minutes on foot to festival entrance.'),
 'muc-isartor':dict(dates='Seasonal event: check current operator calendar',hours='Confirm current event hours before visiting',alert='Separate Isartor venue; choose this OR Sendlinger Tor for the final Munich evening.'),
 'muc-sendlinger':dict(hours='Daily 10:30 AM–9 PM through Dec 22',alert='Final night Dec 22; allow 15–20 minutes from Marienplatz.'),
 'nue-hbf':dict(hours='Faster direct ICE about 1h 05m–1h 20m; check actual booking',alert='Allow 20–30 minutes before departure; reserve seats for four.'),
 'nue-handwerkerhof':dict(typeLabel='Shop on return around 5 PM',dates='Year-round courtyard; shops have holiday exceptions',hours='Shops Mon–Sat 11 AM–6 PM; courtyard and taverns differ',alert='The 10 AM–3:30 PM hours apply to tourist information, not artisan shops.'),
 'nue-kinder':dict(typeLabel='Carousel',alert='Hans-Sachs-Platz east of Hauptmarkt. Post coach has its own route and schedule.'),
 'nue-feuer':dict(hours='Check the operator’s current daily hours',alert='Optional on return route. Allow 20–25 minutes toward Hbf via Handwerkerhof.'),
 'prg-hotel':dict(alert='Allow 15–20 minutes to Old Town Square and 25–35 minutes to Old Town Bridge Tower.'),
 'prg-oldtown':dict(hours='Operator standard 10 AM–10 PM; holiday exceptions to reconfirm',alert='Tree show and Christmas Eve stage programme not confirmed. Reserve holiday meals.'),
 'prg-wenceslas':dict(hours='Operator standard 10 AM–10 PM; holiday exceptions to reconfirm',alert='Short walk from hotel. Check Christmas Eve service and buy essentials Dec 23.'),
 'prg-miru':dict(alert='Visit Dec 23 evening; prices vary. Confirm Dec 24 holiday exceptions.'),
 'prg-castle':dict(name='Prague Castle — optional Christmas Stroll',type='landmark',typeLabel='Not a confirmed market',dates='Optional Dec 25; official Christmas Stroll closed Dec 24',hours='Stroll lists 10 AM–6 PM around Dec 25; confirm interiors separately',alert='Use Metro A to Malostranská and tram 22 uphill; no Castle market is promised.'),
 'prg-bridge':dict(name='Charles Bridge & Kampa outdoor stroll',typeLabel='Dusk walk: reconfirm',coords=[50.0865,14.4138],dates='Dec 23 customary final Advent lamplighter walk; 2026 arrangements to confirm',hours='Arrive Old Town Bridge Tower by 3:45 PM only if arrival permits',alert='Allow 25–35 minutes from hotel. Lamplighter time and Kampa stalls are not guaranteed.'),
 'vie-hotel':dict(alert='Allow 45–60 minutes for station exit, bag drop and U1 access. Rooms may not be ready.'),
 'vie-stephansplatz':dict(alert='SECOND on Dec 26, after Maria-Theresien-Platz. Published final close 7 PM.',dirFromHotel=route('', 'Maria-Theresien-Platz Vienna','Stephansplatz Vienna')['url']),
 'vie-mariatheresien':dict(typeLabel='FIRST Dec 26: plan before 4 PM',hours='Official Dec 26 listings conflict: 11 AM–4 PM versus 11 AM–7 PM',alert='Visit FIRST around 2–3 PM; use 4 PM as conservative close and reconfirm.',dirFromHotel=route('', 'Novotel Wien Hauptbahnhof','Maria-Theresien-Platz Vienna',mode='transit')['url']),
 'vie-rathaus':dict(alert='Final market evening Dec 26; prioritize if train is late. Allow 25–35 minutes from cathedral.',dirFromHotel=route('', 'Stephansplatz Vienna','Rathausplatz Vienna')['url']),
 'vie-belvedere':dict(hours='Published Sunday Dec 27 market: 10 AM–9 PM',alert='Dec 27 morning; allow 15–20 minutes from hotel. Gallery needs a separate timed ticket.'),
 'vie-schoenbrunn':dict(alert='Dec 27 afternoon. Park closes 5:30 PM; Gloriette rooftop terrace is closed in winter.'),
 'vie-prater':dict(hours='Published Sunday market 11 AM–10 PM; check music and Ferris wheel hours separately',alert='Optional Dec 27 evening. Allow 45–60 minutes from Schönbrunn; skip if tired.')
}
for poi in pois:
    poi.update(updates.get(poi['id'],{}))

check_updates={
 'chk-2':dict(title='5:15 PM Rathaus Balcony Music',desc='Arrive in Marienplatz by 5 PM on Sun Dec 20 or Tue Dec 22; check the programme.'),
 'chk-3':dict(desc='Visit Tuesday early afternoon; final Dec 22 close is 8 PM.'),
 'chk-6':dict(desc='Nut-rich gingerbread; check flour, wafer and allergen ingredients before ordering.'),
 'chk-10':dict(title='Charles Bridge at Dusk',desc='Dec 23 lamplighter is an optional bonus: reconfirm timing and skip if arrival is delayed.'),
 'chk-13':dict(title='Old Town Square Christmas Tree',desc='Enjoy the decorations; add a light show only if the 2026 programme confirms it.'),
 'chk-14':dict(title='Dec 26 Vienna Market Evening',desc='Maria-Theresien-Platz before conservative 4 PM cutoff, then cathedral and Rathaus if time allows.')
}
for item in checks: item.update(check_updates.get(item['id'],{}))
new='// Christmas Markets 2026: published hours and conservative planning estimates.\n// Sources and booking caveats are in index.html; checked November 15, 2026.\n\n'
for name,value in [('CITY_CONFIG',c),('POIS',pois),('CHECKLIST_ITEMS',checks)]:
    new+=f'const {name} = '+json.dumps(value,ensure_ascii=False,indent=2)+';\n\n'
new+='let map;'+old.split('let map;',1)[1]
# Deposit cash is reusable. Kept mugs reduce the final refund rather than adding a second deposit.
new=new.replace('const upfrontPocketCash = Math.round(totalDaily + pfandFloat);', 'const finalRefund = Math.max(0, pfandFloat - keptMugCost);\n    const upfrontPocketCash = Math.ceil(drinkCost + foodCost + pfandFloat);')
new=new.replace('`€${pfandFloat.toFixed(0)} EUR (refundable float)`', '`€${pfandFloat.toFixed(0)} EUR upfront (final refund €${finalRefund.toFixed(2)})`')
path.write_text(new)
print('Updated app.js map data, routes, checklist and deposit calculation')
