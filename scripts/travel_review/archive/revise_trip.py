"""Historical migration from the November 2026 travel review; see ../README.md."""
import sys
import tempfile

if '--apply' not in sys.argv:
    raise SystemExit('Historical migration: read scripts/travel_review/README.md before using --apply.')

from pathlib import Path
import re, html

root = Path(__file__).resolve().parents[3]
p = root / 'index.html'
s = p.read_text()

def link(url, label):
    return f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{label} ↗</a>'

sources = {
 'munich': ('https://www.christkindlmarkt-muenchen.de/', 'Munich market'),
 'music': ('https://www.christkindlmarkt-muenchen.de/programm/adventsmusik', 'Rathaus music programme'),
 'residenz': ('https://www.dasweihnachtsdorf.de/', 'Residenz operator'),
 'sendlinger': ('https://www.sendlingertor.com/historie/', 'Sendlinger Tor operator'),
 'tollwood': ('https://www.tollwood.de/rund-um-ihren-besuch/', 'Tollwood visitor information'),
 'nuremberg': ('https://www.christkindlesmarkt.de/', 'Nuremberg market'),
 'crafts': ('https://www.nuernberg.de/internet/handwerkerhof/oeffnungszeitenkontakte.html', 'Handwerkerhof shop hours'),
 'prague': ('https://trhypraha.cz/', 'Prague market operator'),
 'miru': ('https://prague.eu/en/objevujte/namesti-miru-peace-square/', 'Prague City Tourism: Peace Square'),
 'castle': ('https://www.hrad.cz/en/culture-at-the-castle/program/christmas-stroll-at-prague-castle-1-13898', 'Prague Castle Christmas Stroll'),
 'vienna': ('https://www.wien.info/de/aktuell/weihnachten/weihnachtsmaerkte-365008', 'Vienna Tourism market calendar'),
 'maria': ('https://www.wien.gv.at/veranstaltungen/weihnachtsdorf-maria-theresien-platz', 'City of Vienna: Maria-Theresien-Platz'),
 'schoenbrunn': ('https://www.schoenbrunn.at/en/visitor-information/opening-times', 'Schönbrunn park and terrace hours'),
 'mvv': ('https://ticketshop.mvv-muenchen.de/product/578/show', 'MVV group day ticket'),
 'wl': ('https://www.wienerlinien.at/web/wl-en/tickets', 'Wiener Linien tickets'),
 'pid': ('https://pid.cz/en/tickets-and-fare/', 'Prague public transport fares'),
 'db': ('https://int.bahn.de/en', 'DB journey planner'),
 'cd': ('https://www.cd.cz/en/', 'České dráhy journey planner'),
 'oebb': ('https://www.oebb.at/en/', 'ÖBB journey planner'),
 'edinburgh': ('https://edinburgh.org/festivals/edinburghs-christmas/', 'Edinburgh Christmas dates'),
 'hogmanay': ('https://edwinterfest.com/hogmanay', 'Official Hogmanay programme'),
}
def src(key): return link(*sources[key])

alerts = f'''<section id="alerts-section" class="section">
      <div class="section-header"><span class="section-eyebrow">Checked November 15, 2026</span>
        <h2 class="section-title">Three timing decisions that matter</h2>
        <p class="section-subtitle">Published event hours are separate from suggested visit times. All times below are local: Central Europe uses CET; Scotland uses GMT, one hour behind.</p>
      </div>
      <div class="alerts-grid">
        <div class="alert-card warning"><span class="alert-badge">Munich • Tuesday Dec 22</span><h3>Residenz closes at 8 PM on its final day</h3>
          <p>Visit the palace courtyard in the early afternoon. Its usual 9 PM close does <strong>not</strong> apply on Dec 22. Sendlinger Tor also ends Dec 22, with published daily hours until 9 PM.</p>
          <p>{src('residenz')} · {src('sendlinger')}</p>
          <p>Munich balcony music begins at <strong>5:15 PM</strong> Sunday–Thursday. Be in Marienplatz by 5 PM. {src('music')}</p></div>
        <div class="alert-card warning"><span class="alert-badge">Prague • Arrival-day decision</span><h3>The lamplighter needs an early arrival</h3>
          <p>Dec 23 is the customary last Advent walk, around dusk, <strong>not a guaranteed 4:05 PM appointment</strong>. Confirm the 2026 arrangements with Prague City Tourism. Aim to finish hotel bag drop by 2:30 PM and reach the Old Town Bridge Tower by 3:45 PM; skip the walk if delayed.</p>
          <p>Náměstí Míru is listed through Dec 24; visit Dec 23 to avoid relying on Christmas Eve hours. {src('miru')}</p></div>
        <div class="alert-card urgent"><span class="alert-badge">Vienna • Saturday Dec 26</span><h3>Visit Maria-Theresien-Platz first</h3>
          <p>Official listings disagree: the city event page says <strong>4 PM</strong> on Dec 26; Vienna Tourism says 7 PM. Plan for the earlier close and reconfirm before travel. Then visit Stephansplatz (7 PM close) and Rathausplatz (10 PM close), all on their final market day.</p>
          <p>{src('maria')} · {src('vienna')}</p>
          <p>If arrival is late, prioritize Rathausplatz; Belvedere, Schönbrunn and Prater offer alternatives on Dec 27.</p></div>
      </div>
      <div class="planning-note">
        <strong>Booking status:</strong> hotel names and stay dates follow this file. The private Fora reservations, flights, train numbers, arrival times and Scotland accommodation have not been verified. Times marked “target” are planning windows, not booked departures. Confirm transport first; then adjust sightseeing. Recheck event and holiday hours one week before travel and again the day before.
      </div>
    </section>'''
s = re.sub(r'<section id="alerts-section".*?</section>', lambda _: alerts, s, flags=re.S)

days = [
 ('dec20', 'DAY 1 • SUNDAY, DECEMBER 20, 2026', '🇩🇪 Munich arrival &amp; an easy first evening', 'Ruby Rosi • Bayerstraße 21', '', [
  ('Arrival-dependent', 'Airport, bags and a warm meal', 'If arriving at Munich Airport, allow roughly 2–3 hours from landing to hotel bag drop for entry formalities, luggage, the S-Bahn and station access. This is an estimate, not a flight connection guarantee. Zone M alone does not cover the airport. Allow 10–15 minutes inside München Hbf; construction can change exits.'),
  ('3:00–4:30 PM target', 'Old Town walk; optional tower', 'Allow 20–25 minutes from Ruby Rosi through Karlsplatz, Neuhauser Straße and Kaufingerstraße to Marienplatz, plus browsing time. Visit the Kripperlmarkt near St. Peter’s and Rindermarkt. Alter Peter is optional: check admission and weather, allow for stairs and queues, and skip it after a late arrival.'),
  ('5:00–7:30 PM', 'Marienplatz music, dinner and early rest', f'Arrive by 5 PM for the published <strong>5:15 PM</strong> balcony music. Sunday stalls close at 8 PM. Try Rahmfleck and roasted almonds, then return to the hotel. If the flight is delayed, move Old Town sightseeing to Dec 22. {src("music")}'),
 ]),
 ('dec21', 'DAY 2 • MONDAY, DECEMBER 21, 2026', '🥨 Nuremberg day trip with an optional Munich nightcap', 'Stay at Ruby Rosi • reserve ICE seats for four', 'nuremberg-day', [
  ('8:30–10:30 AM target', 'Munich → Nuremberg by ICE', f'Choose an actual DB departure arriving by about 10:30 AM; allow roughly 1h 05m–1h 20m on faster direct services, plus 20–30 minutes at the departure station. Buy tickets for four adults and add seat reservations. Discount fares may bind you to a train. The Bayern-Ticket is for regional services, not ICE; its Monday validity normally starts at 9 AM and regional travel takes longer. {src("db")}'),
  ('10:30–11:50 AM', 'Königstraße, St. Lorenz and Museumsbrücke', 'Walk north from Nürnberg Hbf toward Hauptmarkt, allowing 20–25 minutes without stops. Photograph Heilig-Geist-Spital from Museumsbrücke. Handwerkerhof shops open at 11 AM, so save shopping there for the return walk rather than waiting for closed shops.'),
  ('Noon–2:00 PM', 'Frauenkirche clock and Christkindlesmarkt', f'Be facing the Frauenkirche clock before noon for the Männleinlaufen. Browse Hauptmarkt and try Drei im Weggla, Elisenlebkuchen and blueberry Glühwein. Elisenlebkuchen is nut-rich but is not automatically gluten-free: ask about flour and wafers. {src("nuremberg")}'),
  ('2:00–4:30 PM', 'Sister Cities, indoor break and Kinderweihnacht', 'Visit Rathausplatz and Schöner Brunnen, then take a seated warm-up break before Hans-Sachs-Platz. Enjoy the carousel lights; the horse-drawn post coach has a separate route and schedule, so do not assume it departs from Kinderweihnacht. Skip smaller stops if crowds are heavy.'),
  ('4:30–6:00 PM', 'Fleischbrücke → Handwerkerhof → station', f'Optional Feuerzangenbowle near Fleischbrücke, then allow 20–25 minutes back via Handwerkerhof. Its shops normally open Monday–Saturday 11 AM–6 PM; visit around 5 PM. Reach your train platform 20 minutes before departure. {src("crafts")}'),
  ('6:00–9:30 PM target', 'Return train; Tollwood only if everyone has energy', f'Book a return around 6–7 PM, subject to the timetable. After returning and eating, Tollwood is optional: allow 20–30 minutes to its festival entrance, or U4/U5 one stop to Theresienwiese plus walking. Monday market and food stalls close at 10:30 PM. {src("tollwood")}'),
 ]),
 ('dec22', 'DAY 3 • TUESDAY, DECEMBER 22, 2026', '🇩🇪 Munich courtyards, food market &amp; final-day visits', 'Residenz final close: 8 PM • Sendlinger Tor: 9 PM', '', [
  ('10:00 AM–noon', 'Viktualienmarkt breakfast and Old Town', 'The regular food stalls generally close Sundays, so use Tuesday for cheeses, pastries and food shopping. Individual stalls and winter events set their own hours. Take a seated lunch and warm-up break before the afternoon markets.'),
  ('1:00–2:30 PM', 'Residenz courtyard first', f'Allow 10–15 minutes from Marienplatz to the Kaiserhof entrance. Visit well before its special final-day <strong>8 PM</strong> close. Ask each vendor about mug deposits and souvenirs; no universal final-night mug giveaway or sale is promised. {src("residenz")}'),
  ('2:45–4:30 PM', 'Wittelsbacherplatz medieval market', 'Walk about 5–10 minutes from the courtyard entrance. Try Drachenblut or a non-alcoholic punch and warm food. Leave time for a café stop and a 10–15-minute return to Marienplatz if you want balcony music.'),
  ('5:00–7:30 PM', 'Optional 5:15 PM music; choose one last market', f'After music, choose Sendlinger Tor (allow 15–20 minutes) or Isartor (15–20 minutes). Avoid squeezing in both. Sendlinger Tor ends tonight at 9 PM. Return early enough to pack for Prague and check tomorrow’s departure terminal. {src("sendlinger")}'),
 ]),
 ('dec23', 'DAY 4 • WEDNESDAY, DECEMBER 23, 2026', '🇨🇿 Munich → Prague; lamplighter if arrival permits', 'Almanac X Alcron • Štěpánská 40', 'prague-day', [
  ('Early morning target', 'Book the transfer around the arrival deadline', f'Plan roughly 5½–6 hours by direct rail or 5–6 hours by coach, depending on the selected service; check the actual Dec 23 timetable and allow delay margin. Aim to arrive in Prague by 1:30 PM to finish bag drop by 2:30 PM. If no suitable early service is available, drop the lamplighter from the plan. Verify whether a coach leaves from Munich ZOB or another stop. {src("db")} · {src("cd")}'),
  ('Arrival–2:30 PM target', 'Terminal-specific hotel transfer and lunch', 'From Florenc: Metro C toward Háje, three stops to Muzeum (via Hlavní nádraží and I. P. Pavlova is NOT the route: exit at Muzeum before I. P. Pavlova), then walk 10–15 minutes. From Praha hlavní nádraží: Metro C one stop toward Háje to Muzeum, or a 15–25-minute walk with bags. A taxi can be simpler for four. Allow 45–60 minutes for terminal access, transit and bag drop.'),
  ('3:10–4:45 PM target', 'Charles Bridge and the optional Advent lamplighter', 'Allow 25–35 minutes from the hotel to the Old Town Bridge Tower at Křižovnické náměstí; be there by 3:45 PM. The customary Dec 23 dusk walk is an experience to confirm with Prague City Tourism, not a guaranteed timed booking. If missed, enjoy the illuminated bridge and Old Town instead.'),
  ('5:30–7:00 PM', 'Náměstí Míru before the holiday', f'From the bridge allow 35–45 minutes: walk to Staroměstská and take Metro A toward Depo Hostivař to Náměstí Míru, three stops via Můstek and Muzeum. The city lists the market 10 AM–8 PM through Dec 24; compare crafts and prices rather than assuming a fixed discount. From the hotel alone allow 15–20 minutes on foot. {src("miru")}'),
  ('7:30 PM onward', 'Dinner near the hotel; tomorrow’s supplies', f'Wenceslas Square is a short walk from the hotel. Have dinner, buy breakfast/snacks before the holiday closures, and confirm Dec 24 and Dec 25 restaurant reservations. The operator publishes standard 10 AM–10 PM hours; exact holiday exceptions and performance times need reconfirmation. {src("prague")}'),
 ]),
 ('dec24', 'DAY 5 • THURSDAY, DECEMBER 24, 2026', '🇨🇿 Christmas Eve: central markets, river walk &amp; reserved dinner', 'Holiday hours must be checked • book dinner for four', 'prague-day', [
  ('10:00 AM–noon', 'Central markets early', f'Visit Wenceslas Square and Old Town Square while stalls are more likely to be operating. Allow 15–20 minutes between the hotel and Old Town Square. Do not depend on all-day Christmas Eve opening or midnight food stalls: check holiday exceptions with the operator. {src("prague")}'),
  ('Noon–2:00 PM', 'Lunch, supplies and a short riverside walk', 'Buy essentials by late morning on Dec 23 if possible; large Czech shops must close at noon on Dec 24, with holiday closures Dec 25–26 and exceptions for certain outlets. Have a confirmed lunch option, then a short Charles Bridge/Kampa stroll if weather permits. Treat any Kampa stalls as a bonus, not a confirmed market.'),
  ('Afternoon', 'Hotel rest or a short Old Town outing', f'Take a warm break. The official Prague Castle Christmas Stroll/labyrinth is <strong>closed Dec 24</strong>; no Castle Christmas market is confirmed in this guide. Save the optional Castle visit for Dec 25. Check PID Lítačka for holiday service; do not assume normal tram frequencies. {src("castle")}'),
  ('6:00–8:00 PM target', 'Prebooked Christmas Eve dinner', 'Reserve for four now, confirm the menu, price, last seating and cancellation terms, and keep the hotel restaurant as a backup only if it confirms service. A tree light show or Czech Christmas Mass can be added if the 2026 programme confirms it; neither a 4:30 PM show nor a 9 PM concert is a firm appointment here.'),
 ]),
 ('dec25', 'DAY 6 • FRIDAY, DECEMBER 25, 2026', '🇨🇿 Optional Castle visit, Lesser Town &amp; relaxed Christmas Day', 'Choose the Castle route OR a gentler Old Town day', 'prague-day', [
  ('10:00 AM–12:30 PM', 'Optional Prague Castle Christmas Stroll', f'If holiday opening is confirmed, allow 40–50 minutes from the hotel: Metro A from Muzeum to Malostranská, then tram 22 uphill to Pražský hrad. The Christmas Stroll/labyrinth lists daily 10 AM–6 PM around this date, with Dec 24 closed; individual Castle interiors have separate hours and admission. Confirm before setting out. {src("castle")}'),
  ('12:30–3:00 PM', 'Reserved lunch and a downhill route', 'Allow 30–45 minutes from the Castle through Malá Strana toward Charles Bridge, longer with stops. Use transit or a taxi if paths are icy. Reserve Christmas Day lunch; cafés and Havel’s stalls are optional only when open. On a low-energy day, skip the Castle and enjoy Old Town instead.'),
  ('3:00–6:00 PM', 'Old Town or Wenceslas Square, then an early dinner', 'Check that day’s market hours, take photos and try bramboráky or svařák. For ham sold by weight, ask for the price per 100 g, specify the portion and confirm the total. Pack afterward for Vienna; confirm tomorrow’s train and food provision. Allow a café or hotel warm-up every 60–90 minutes outdoors.'),
 ]),
 ('dec26', 'DAY 7 • SATURDAY, DECEMBER 26, 2026', '🇦🇹 Prague → Vienna; earliest-closing market first', 'Novotel Wien Hauptbahnhof • Canettistraße 6', 'vienna-day', [
  ('Morning → 1:00 PM target', 'Direct train and a realistic bag-drop buffer', f'Select a direct Praha hlavní nádraží → Wien Hbf train arriving ideally by 1 PM; allow roughly 4–4½ hours on the train and reserve four seats. Bring breakfast/snacks and reach Prague’s platform 30 minutes early. Allow 45–60 minutes at Vienna for leaving the platform, finding the hotel, bag drop and returning to the U1. Hotel rooms may not yet be ready. {src("cd")} · {src("oebb")}'),
  ('2:00–3:00 PM target', 'Maria-Theresien-Platz FIRST', f'Take U1 from Südtiroler Platz–Hauptbahnhof toward Leopoldau to Karlsplatz (two stops), then U2 toward Seestadt to MuseumsQuartier (one stop), followed by a short walk. Allow 30–40 minutes from the hotel. Visit by 3 PM and leave before the conservative <strong>4 PM</strong> cutoff because official listings conflict (4 PM versus 7 PM). {src("maria")}'),
  ('3:00–5:30 PM', 'Hofburg, Graben and Stephansplatz', 'Walk 25–35 minutes through the Hofburg and Graben to St. Stephen’s Cathedral, allowing extra photo time. Browse Stephansplatz well before its published 7 PM close and take a seated meal or café break. If it is already after 5:30 PM on reaching the center, choose either a short cathedral visit or Rathausplatz rather than rushing both.'),
  ('6:00–8:30 PM target', 'Rathausplatz final market evening', f'Allow 25–35 minutes on foot from Stephansplatz, or take U3 to Volkstheater and U2 to Rathaus plus access time. Enjoy the Tree of Hearts, Käsekrainer and chestnuts; stalls close at 10 PM. If the train is late, skip Maria-Theresien-Platz and prioritize this market. Belvedere is a fallback if you prefer a shorter evening. {src("vienna")}'),
 ]),
 ('dec27', 'DAY 8 • SUNDAY, DECEMBER 27, 2026', '🇦🇹 Belvedere &amp; Schönbrunn; Prater is optional', 'Two core stops • choose only one museum interior', 'vienna-day', [
  ('10:00 AM–noon', 'Belvedere market and optional timed gallery', f'Allow 15–20 minutes from Novotel to the market entrance at Upper Belvedere. Vienna Tourism lists Sunday market hours <strong>10 AM–9 PM</strong>, not a 5 PM close. If seeing Klimt’s The Kiss, reserve a timed Upper Belvedere ticket and allow 60–90 minutes; this may push the next stop later. {src("vienna")}'),
  ('Noon–1:30 PM', 'Lunch and transfer to Schönbrunn', 'Allow 45–60 minutes door to door: walk or tram D toward the center, connect to U4 at Karlsplatz toward Hütteldorf, exit Schönbrunn and walk to the forecourt. Check live directions for a quicker connection. Have a seated lunch; choose either the Upper Belvedere interior or a Schönbrunn palace tour today.'),
  ('1:30–5:30 PM target', 'Schönbrunn market; optional daylight hill walk', f'The market is published open until 7 PM after Christmas. If footing is safe, use the early afternoon for a hill viewpoint and return before dark. The <strong>Gloriette rooftop terrace is seasonally closed</strong>; do not plan rooftop access. Park gates close at 5:30 PM in November–December, separately from the market. On ice or in heavy rain, skip the hill. {src("schoenbrunn")}'),
  ('6:15–8:30 PM optional', 'Prater or an early hotel evening', 'Leave Schönbrunn around 5:30 PM and allow 45–60 minutes to Riesenradplatz: U4 to Karlsplatz, U1 toward Leopoldau to Praterstern, then walk. Prater’s market is published open until 10 PM; check the day’s music programme and the Ferris wheel’s separate operating hours and tickets. Skip Prater if tired and pack for tomorrow’s flight.'),
 ]),
 ('dec28', 'DAYS 9–12 • MONDAY DEC 28 – THURSDAY DEC 31, 2026', '🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland extension: provisional until flights and hotels are confirmed', 'GMT is one hour behind CET • Edinburgh night Dec 31 essential for midnight plans', '', [
  ('Mon Dec 28', 'Vienna airport → booked Scottish airport → hotel', 'Confirm flight date, airport (Glasgow GLA, Prestwick PIK and Edinburgh EDI are different), baggage and hotel before adding activities. Allow 45–60 minutes from Novotel to Vienna Airport plus the airline’s required check-in buffer (plan 2–3 hours at the airport); city transit tickets do not cover the airport. Arrival sightseeing is optional.'),
  ('Tue Dec 29', 'Choose Glasgow OR Edinburgh as the day’s base', 'If staying in Glasgow, allow roughly 50–90 minutes station to station for the chosen Edinburgh train plus hotel and station access. For the Torchlight Procession, book through the official organiser, check assembly point and gates, and plan a 5:30 PM arrival target only after the actual ticket timing is known. Do not treat the procession as a free walk-in event.'),
  ('Wed Dec 30', 'Edinburgh Christmas market and one indoor attraction', f'Allow daylight for East Princes Street Gardens and an Old Town stroll, with a warm lunch. Edinburgh’s Christmas season is listed through <strong>Jan 3, 2027</strong>; individual attractions and ice skating have separate hours/tickets. Night Afore is optional and separately ticketed. {src("edinburgh")}'),
  ('Thu Dec 31', 'Reserved dinner, tickets and a local overnight', f'For midnight Hogmanay, confirm an Edinburgh hotel for the night of Dec 31 into Jan 1 and an onward departure after the celebration. If your return flight is Dec 31, skip midnight events. Street Party and Concert in the Gardens have different tickets and entry rules. Confirm last admission, bag limits and your walking route back; do not rely on a late train to Glasgow. Weather may change or cancel outdoor events. {src("hogmanay")}'),
 ]),
]

cards=[]
for day, date, title, hotel, cls, steps in days:
    rows='\n'.join(f'<div class="step-row"><div class="step-time">{time}</div><div class="step-content"><h4>{name}</h4><p>{body}</p></div></div>' for time,name,body in steps)
    cards.append(f'<article class="day-card" data-day="{day}"><div class="day-card-header {cls}"><div class="day-title-group"><span>{date}</span><h3>{title}</h3></div><div class="day-hotel-pill">{hotel}</div></div><div class="day-card-body"><div class="schedule-steps">{rows}</div></div></article>')
start=s.index('      <div class="itinerary-timeline">')
end=s.index('\n    </section>',start)
s=s[:start]+'      <div class="itinerary-timeline">\n'+'\n'.join(cards)+'\n      </div>'+s[end:]
# Correct Florenc route: Florenc -> Hlavní nádraží -> Muzeum is TWO stops.
s=s.replace('three stops to Muzeum (via Hlavní nádraží and I. P. Pavlova is NOT the route: exit at Muzeum before I. P. Pavlova)', 'two stops to Muzeum via Hlavní nádraží')

def market(poi,title,hours,desc,key,origin,destination,mode='walking'):
    from urllib.parse import urlencode
    url='https://www.google.com/maps/dir/?'+urlencode(dict(api=1,origin=origin,destination=destination,travelmode=mode))
    return f'''<div class="market-card"><div class="market-card-top"><h4>{title}</h4><div class="market-hours">{hours}</div><p class="market-desc">{desc}</p><p>{src(key)}</p></div><div class="market-card-footer"><button type="button" class="btn btn-map" onclick="focusPoi('{poi}')">🎯 Show on Map</button><a href="{html.escape(url,quote=True)}" target="_blank" rel="noopener" class="btn btn-directions">Directions ↗</a></div></div>'''

cities=[
 ('munich','🇩🇪 Munich • Dec 20–23','Ruby Rosi, Bayerstraße 21. Allow 20–25 minutes to Marienplatz. For four adults, the MVV Zone M group day ticket is €19.70 in the current 2026 tariff and covers up to five adults travelling together; it excludes Munich Airport. Validate paper tickets where required. '+src('mvv'),[
  ('muc-marienplatz','Marienplatz, Kripperlmarkt &amp; Rindermarkt','Mon–Sat 10 AM–9 PM; Sun 10 AM–8 PM; Dec 24 closes 2 PM','Balcony music begins at 5:15 PM Sunday–Thursday. Nativity stalls are near St. Peter’s; tower admission is separate and weather dependent.','music','Ruby Rosi Hotel Munich','Marienplatz Munich'),
  ('muc-residenz','Weihnachtsdorf im Kaiserhof der Residenz','Nov 16–Dec 22; usually 11 AM–9 PM; FINAL Dec 22: 11 AM–8 PM','Visit Tuesday early afternoon. Mug deposit and souvenir policies vary by vendor; ask before keeping a mug.','residenz','Marienplatz Munich','Weihnachtsdorf Kaiserhof Residenz Munich'),
  ('muc-medieval','Wittelsbacherplatz medieval market','Published season through Dec 23; check operator hours before visiting','Allow 5–10 minutes from the Residenz courtyard entrance. Browse crafts and try mead or a non-alcoholic punch.','munich','Residenz Munich','Wittelsbacherplatz Munich'),
  ('muc-tollwood','Tollwood Winterfestival','Nov 24–Dec 23; Monday market/food 2 PM–10:30 PM','Optional after Nuremberg. Allow 20–30 minutes from the hotel to the entrance, or U4/U5 to Theresienwiese plus walking; book separately ticketed shows.','tollwood','Ruby Rosi Hotel Munich','Tollwood Winterfestival Theresienwiese Munich'),
  ('muc-sendlinger','Sendlinger Tor &amp; optional Isartor','Sendlinger Tor through Dec 22: 10:30 AM–9 PM','Choose one final evening stop. Isartor’s Feuerzangenbowle is a separate venue; confirm its current hours rather than borrowing Tollwood’s schedule.','sendlinger','Marienplatz Munich','Sendlinger Tor Munich'),
 ]),
 ('nuremberg','🥨 Nuremberg • Monday Dec 21','Use a booked ICE service with four seat reservations. Fast direct journeys take around 1h 05m–1h 20m; the exact departure controls the day. Allow 20–25 minutes from Hbf to Hauptmarkt without browsing. '+src('db'),[
  ('nue-hauptmarkt','Christkindlesmarkt, Hauptmarkt','Nov 27–Dec 24; normally 10 AM–9 PM; Dec 24 closes 2 PM','Aim for the noon Frauenkirche clock, then a sausage roll, nut-rich gingerbread and a warm drink. Check ingredients for allergies.','nuremberg','Nürnberg Hauptbahnhof','Hauptmarkt Nürnberg'),
  ('nue-handwerkerhof','Handwerkerhof artisan shops','Monday–Saturday shops 11 AM–6 PM; courtyard and restaurants have different hours','Shop around 5 PM on the return route. The 10 AM–3:30 PM hours belong to tourist information, not craft shops.','crafts','Hauptmarkt Nürnberg','Handwerkerhof Nürnberg'),
  ('nue-sister','Sister Cities &amp; Kinderweihnacht','Separate programmes: verify current opening and coach departure details','Visit Rathausplatz north of Hauptmarkt, then Hans-Sachs-Platz to the east. Add Fleischbrücke on the southbound return; allow time for an indoor break and the station.','nuremberg','Rathausplatz Nürnberg','Hans-Sachs-Platz Nürnberg'),
 ]),
 ('prague','🇨🇿 Prague • Dec 23–26','Almanac X Alcron, Štěpánská 40. Allow 15–20 minutes to Old Town Square, 25–35 minutes to Charles Bridge, and 15–20 minutes to Náměstí Míru. Use CZK for card payments and keep small local cash. '+src('pid'),[
  ('prg-oldtown','Old Town Square &amp; Wenceslas Square','Nov 28–Jan 6; operator standard hours 10 AM–10 PM; holiday exceptions need confirmation','Visit early on Christmas Eve and reserve meals. Tree show times, midnight food service and a Christmas Eve mass are not confirmed appointments.','prague','Almanac X Alcron Prague','Old Town Square Prague'),
  ('prg-miru','Náměstí Míru local market','Listed Nov 20–Dec 24, 10 AM–8 PM; confirm Christmas Eve exceptions','Visit Dec 23 evening. From the bridge use Metro A from Staroměstská toward Depo Hostivař to Náměstí Míru. Prices vary; no fixed saving is promised.','miru','Almanac X Alcron Prague','Náměstí Míru Prague'),
  ('prg-castle','Prague Castle • Christmas Stroll, not a confirmed market','Christmas Stroll/labyrinth CLOSED Dec 24; optional Dec 25 visit subject to confirmation','The Castle’s official Christmas programme describes decorations and a labyrinth; do not expect a St. George’s Square market. Interiors, grounds and seasonal events have different schedules.','castle','Almanac X Alcron Prague','Pražský hrad Prague','transit'),
  ('prg-bridge','Charles Bridge &amp; Kampa stroll','Outdoor walk; lamplighter’s 2026 timing still to reconfirm','Arrive by 3:45 PM on Dec 23 only if the transfer allows. The customary dusk walk may change; Kampa stalls are optional, not a promised market.','prague','Almanac X Alcron Prague','Old Town Bridge Tower Prague'),
 ]),
 ('vienna','🇦🇹 Vienna • Dec 26–28','Novotel Wien Hauptbahnhof, Canettistraße 6. U1 from Südtiroler Platz–Hauptbahnhof reaches Stephansplatz in four stops via Taubstummengasse, Karlsplatz and Stephansplatz? Check the live route below. Allow 25–35 minutes hotel to cathedral including station access. Use current 24-hour or 7-day products; the former 48-/72-hour passes were discontinued in 2026. Airport travel needs additional coverage. '+src('wl'),[
  ('vie-mariatheresien','Maria-Theresien-Platz • FIRST on Dec 26','Final Dec 26: official pages conflict, closing 4 PM versus 7 PM','Plan a 2–3 PM visit and use 4 PM as the safe cutoff. If arrival prevents this, skip it. The city event page below gives the earlier time; Vienna Tourism gives 7 PM.','maria','Novotel Wien Hauptbahnhof','Maria-Theresien-Platz Vienna','transit'),
  ('vie-stephansplatz','Stephansplatz • second on Dec 26','Final Dec 26: 11 AM–7 PM','Allow 25–35 minutes from Maria-Theresien-Platz through the Hofburg and Graben. Take a seated warm-up before the evening market.','vienna','Maria-Theresien-Platz Vienna','Stephansplatz Vienna'),
  ('vie-rathaus','Rathausplatz • final market evening Dec 26','Final market Dec 26: 10 AM–10 PM; skating has a separate season','Allow 25–35 minutes from Stephansplatz. This is the priority if the train arrives late; a final-night stop need not last until closing.','vienna','Stephansplatz Vienna','Rathausplatz Vienna'),
  ('vie-belvedere','Upper Belvedere market • Dec 27 morning','Published Sunday market hours 10 AM–9 PM','Allow 15–20 minutes from the hotel. A timed Upper Belvedere museum ticket is separate; allow 60–90 minutes if visiting The Kiss.','vienna','Novotel Wien Hauptbahnhof','Upper Belvedere Vienna'),
  ('vie-schoenbrunn','Schönbrunn • Dec 27 afternoon','Post-Christmas market 10 AM–7 PM; park closes 5:30 PM; rooftop terrace closed in winter','Allow 45–60 minutes from Belvedere using transit. Choose a palace interior OR the hill walk according to energy and weather; do the hill in daylight.','schoenbrunn','Upper Belvedere Vienna','Schönbrunn Palace Vienna','transit'),
  ('vie-prater','Prater Riesenradplatz • optional Dec 27 evening','Published weekend market 11 AM–10 PM; check concert and wheel schedules separately','Allow 45–60 minutes from Schönbrunn. Ferris wheel admission and operating times are separate; skip this stop if tired before the flight.','vienna','Schönbrunn Palace Vienna','Riesenradplatz Vienna','transit'),
 ]),
]
# Correct U1 geography: four stops: Keplerplatz is SOUTH, not on this journey.
cities[-1] = (cities[-1][0],cities[-1][1],cities[-1][2].replace('in four stops via Taubstummengasse, Karlsplatz and Stephansplatz? Check the live route below.', 'in three stops via Taubstummengasse and Karlsplatz.'),cities[-1][3])
blocks=[]
for city,title,intro,markets in cities:
    blocks.append(f'<div class="city-section-block" id="city-{city}"><div class="city-banner"><div class="city-banner-info"><h3>{title}</h3><p>{intro}</p></div><button type="button" class="btn btn-primary" onclick="selectCityOnMap(\'{city}\')">🗺️ View City Map</button></div><div class="markets-grid">'+''.join(market(*m) for m in markets)+'</div></div>')
citysection='<section id="cities-section" class="section"><div class="section-header"><span class="section-eyebrow">Locations, hours and route choices</span><h2 class="section-title">City guides with official sources</h2><p class="section-subtitle">Walking and transfer durations are conservative planning estimates, not live routing. Use the directions for current entrances and service changes.</p></div>'+''.join(blocks)+'</section>'
s=re.sub(r'<section id="cities-section".*?</section>',lambda _:citysection,s,flags=re.S)

# Remove unsourced payment percentages and guarantees from the retained cash UI.
replacements={
 '🚨 <strong>3 Critical 2026 Market Cutoffs:</strong> Munich Residenz Village closes <strong>Tue Dec 22</strong> • Prague Gas Lamplighter ends <strong>Wed Dec 23 (4:05 PM)</strong> • 3 Downtown Vienna Markets close <strong>Sat Dec 26</strong>!':'🎄 <strong>Timing check:</strong> Residenz final close <strong>Dec 22, 8 PM</strong> • Prague dusk walk <strong>reconfirm</strong> • Vienna <strong>Dec 26: earliest-closing market first</strong>',
 '1h 05m nonstop from München Hbf':'Fast ICE about 1h 05m–1h 20m; check booked service',
 'Right at Wien Hbf &amp; U1 Metro (6 mins to center)':'Near Wien Hbf; allow 25–35 minutes hotel to center',
 'Filter by day below to see your exact step-by-step schedule, transit connections, market closing deadlines, and meal recommendations.':'Filter by day for suggested visit windows, transfer buffers, meal plans and fallbacks. Transport departures remain subject to your confirmed bookings.',
 'Sat Dec 26 • Vienna Urgent Rush':'Sat Dec 26 • Vienna Arrival',
 'Physical cash remains essential at German and Austrian Christmas markets (especially for €3–€5 ceramic mug deposits), whereas Prague is 85–90% contactless and uses the Czech Koruna (CZK).':'Carry a mix of cards and small local notes. The amounts below are optional cash allocations for four adults, not total trip costs. Card acceptance, mug deposits and prices vary by stall; the calculator uses estimates.',
 '~45% of stalls are cash-only. Almost all drink huts require cash for the <strong>€3–€5 mug deposit (<em>Pfand</em>)</strong>.':'Ask whether cards are accepted before ordering. Allow an estimated <strong>€3–€5 per mug</strong> for refundable deposits; actual amounts vary.',
 '<strong>85–90% contactless!</strong> Drinks come in paper cups (no mug deposit). <strong>NEVER pay with Euro cash</strong> (15–20% worse rate). Keep 20 CZK coins for public restrooms.':'Use CZK on card terminals and decline currency conversion. Carry CZK for cash-only stalls and toilets. Reusable cup or mug deposits may apply; ask the vendor.',
 '~60% take cards, but <em>Maroni</em> chestnut carts and <strong>€4–€5 ceramic mug deposits (<em>Häferlpfand</em>)</strong> are much faster with cash.':'Keep small euro notes for food and estimated <strong>€3–€5 mug deposits</strong>; check each stall’s price and return policy.',
 'Nearly 100% contactless tap-to-pay across Glasgow &amp; Edinburgh.':'Cards are widely accepted; keep backup cash and a second payment method.',
 '(~€60–€100 / $90–$150 CAD)':'(local cash allocation; exchange rates vary)',
 '<strong>TOTAL TRIP CASH</strong>':'<strong>OPTIONAL CASH ALLOCATION</strong>',
 '<strong>🏧 ATM Pro Tip (Avoid Euronet!):</strong> Never use standalone blue-and-yellow <em>Euronet</em> ATMs (they charge 13–15% dynamic currency conversion markups + high fees). Only use ATMs attached to real bank branches:':'<strong>🏧 ATM tip:</strong> Compare the displayed operator fee and your bank’s charges before withdrawing. A bank-branch ATM can be convenient, but fees still vary. Examples include:',
 'In Munich, Nuremberg, and Vienna, every mug of Glühwein (~€5.50) carries a <strong>€3.00–€5.00 refundable cash deposit (<em>Pfand</em>)</strong>. For 4 adults ordering a single round of drinks, you hand over ~€40 upfront and receive €16–€20 cash back when returning the mugs and plastic tokens (<em>Pfandmarken</em>)!':'Estimate only: €5.50 per drink, €6.50 per snack and €4.50 per mug deposit. One round for four needs €40 upfront, of which €18 is refundable if all mugs are returned. Keep tokens if issued and use the designated return point. Keeping a mug needs the vendor’s agreement. If you pay all food and drinks in cash, use this daily estimate instead of treating the smaller city allocations as sufficient.',
 'Daily Cash Needed in Pocket:':'Estimated Daily Cash (all purchases in cash):',
 '€145 EUR in pocket (Net spent: €127)':'€140 EUR in pocket (Net spent: €127)',
 'Always keep the small plastic deposit token (<em>Pfandmarke</em>) handed to you with your mug—you need BOTH the mug and token to get your €3–€5 back! If you want to keep a year-dated mug as a souvenir, your deposit covers the purchase, and you can trade your sticky used mug for a clean boxed one:':'Keep any deposit token (<em>Pfandmarke</em>) you receive and ask where mugs can be returned. Rules and deposits vary. Ask permission before keeping a souvenir mug and whether a clean replacement is available; a boxed swap is not guaranteed.',
 'Almost 100% Contactless':'Cards + backup cash',
 'Expertly sequenced for late-December travel across Bavaria, Czechia, and Austria—catching Munich &amp; Nuremberg before Christmas, spending Christmas Eve &amp; Day in fairy-tale Prague, and hitting Vienna\'s grand Imperial markets.':'A practical late-December route through Bavaria, Czechia and Austria, with Christmas in Prague and an optional Scotland extension. Published market hours, suggested timing and unverified bookings are called out separately.',
 'Footwear Soles Beat Coat Thickness':'Warm boots, layers and regular indoor breaks',
}
for old,new in replacements.items():
    if old not in s: print('Replacement missing:',old[:80])
    s=s.replace(old,new)

# Practical trip preparation, without assuming citizenship or confirmed travel documents.
extra=f'''<div class="tip-card"><h4>📋 5. Book meals, transport and essential tickets</h4><p>Reserve four seats on intercity trains, Christmas Eve and Christmas Day meals, any museum interiors and ticketed Hogmanay events. Verify passports and entry requirements for each traveller’s nationality, including the UK’s visa/ETA rules where applicable, using official guidance. Keep booking references offline. {link('https://www.gov.uk/check-uk-visa','UK entry checker')}</p></div>
        <div class="tip-card"><h4>🧭 6. Make winter days comfortable</h4><p>Plan a seated warm-up every 60–90 minutes, choose a meeting point if the group splits, carry a power bank and save hotel addresses offline. Cobblestones, steep paths and tower stairs may be difficult in snow or with limited mobility: choose level routes, lifts or taxis, and skip optional hill climbs. Check toilets and accessible entrances before a long outing.</p></div>
        <div class="tip-card"><h4>🎫 7. Activate transit tickets before boarding</h4><p>Use the official MVV, PID Lítačka and WienMobil apps. Validate paper tickets where required and check activation delays for mobile tickets. A Munich group ticket requires the group to travel together; Vienna tickets are per person. Airport journeys may need extra zones or separate tickets. {src('mvv')} · {src('pid')} · {src('wl')}</p></div>
        <div class="tip-card"><h4>💶 8. Tips and food ordering</h4><p>Check for service charges. If service was good, rounding up a café bill or leaving a modest restaurant tip is a choice, not a required percentage at market stalls. Confirm portion weights and total prices before ordering. Ask about nuts, gluten and dairy; holiday foods and mulled drinks vary by recipe. Non-alcoholic Kinderpunsch is an easy alternative between tasting stops.</p></div>'''
pos=s.index('\n      </div>\n    </section>',s.index('id="tips-section"'))
s=s[:pos]+extra+s[pos:]
source_section='<section id="sources-section" class="section"><div class="section-header"><span class="section-eyebrow">Verification and booking checklist</span><h2 class="section-title">Recheck before departure</h2><p class="section-subtitle">Sources checked November 15, 2026. Standard dates do not guarantee individual stall service or holiday programmes. The private booking portal has not been independently verified.</p></div><div class="planning-note"><p><strong>Still to confirm:</strong> Munich arrival flight; Dec 21 ICE times; Dec 23 transfer and lamplighter; Dec 24–25 meal reservations and special market hours; Dec 26 train arriving by about 1 PM; the conflicting Maria-Theresien-Platz closing hour; Dec 28 Scottish airport and hotel; Dec 29–31 event tickets; Dec 31 overnight and Jan 1 onward plans if staying for midnight.</p><p><strong>Official planning links:</strong> '+ ' · '.join(src(k) for k in ['munich','db','cd','oebb','prague','castle','vienna','maria','schoenbrunn','edinburgh','hogmanay'])+'</p><p><strong>Maps:</strong> dashed lines show the order of places, not a surveyed walking path. For transit use each individual leg; multi-stop transit directions may not work on every device.</p></div></section>'
s=s.replace('\n  </main>', '\n'+source_section+'\n  </main>')
p.write_text(s)
print('Updated index.html')
