# Travel critic review — Christmas markets 2026

Reviewed November 15, 2026 for four adults travelling December 20–31. An independent travel critic reviewed the itinerary, geographic sequence, transfers, opening hours, practical tips and supporting sources. The same critic reassessed each revision. Stop rule: a genuine 10/10 or four review rounds, whichever comes first.

| Round | Score | Finding and response |
| --- | --- | --- |
| 1 | 4/10 | Several incorrect opening times, obsolete transit products, an unsupported Castle market, rushed transfers and unsupported payment claims. Corrected the guide, map details, routes, checklist and README. |
| 2 | 9.4/10 | Three remaining issues: map holiday exceptions, Prague's schematic route, and two unnecessarily unspecified venue schedules. Corrected all three using published operator details. |
| 3 | 10/10 | The critic rechecked the HTML and map data, confirmed all three remaining findings were resolved, and identified no further material corrections. Stopped after three rounds. |

Scores assess the quality of this planning guide. They do not certify private bookings or guarantee future weather, event operation or transport punctuality.

Initial cycle final rubric: factual accuracy 3/3; transfers and timing 2/2; pacing 2/2; practical guidance 2/2; evidence and transparency 1/1. This score applies to that reviewed version, not automatically to later additions.

## Fresh review of the expanded version — November 15, 2026

A different critic reviewed the current files without inheriting the previous score. The newer version included additional Munich attractions, Prague neighbourhood markets, Vienna souvenirs and 20 checklist items.

| Follow-up round | Score | Findings and response |
| --- | --- | --- |
| 1 | 8.6/10 | Core itinerary remains sound, but added Pink Christmas date, combined Prague market details and mug availability claims needed correction. Airport, meal and indoor-backup information needed more practical detail. Validator still expected 16 entries. Corrected and expanded these areas. |
| 2 | 10/10 | Fresh critic reread the revised page/map data, verified operational additions against official sources, and found no further material corrections. The critic also ran the validator and whitespace checks successfully. Stopped after two follow-up reviews. |

Fresh initial rubric: accuracy 2.4/3; transfers 1.8/2; pacing 1.9/2; practical guidance 1.7/2; evidence 0.8/1.

Fresh final rubric: accuracy 3/3; transfers 2/2; pacing 2/2; practical guidance 2/2; evidence 1/1. The remaining useful additions require real flight/train bookings, holiday restaurant availability and Scotland accommodation, rather than more speculative attractions.

### Changes from the fresh review

- **Pink Christmas:** corrected the December 22 recommendation. The operator gives November 20–December 20, 2026; it is now an optional arrival-day alternative. [Operator dates](https://www.pink-christmas.de/en.html).
- **ChristkindlTram:** added the Brunnenschleife boarding stop, approximately 30-minute ride, separate tickets, published adult price and booking link. It replaces another arrival-day activity rather than adding pressure to the day. [MVG visitor and booking information](https://www.mvg.de/news/christkindltram.html).
- **Prague neighbourhood markets:** separated Míru and Tylovo dates and hours. Tylovo starts November 26; Republiky starts November 25. The operator's generic hours and venue listings differ, so the guide labels a conservative visit target and retains holiday checks. [Operator calendar](https://www.vanocnitrhy.cz/prodejni-rad/).
- **Vienna mugs:** corrected the 2026 red boot material to glass and limited the claim to selected participating huts. Belvedere has its own K&K mug; current souvenir designs and stock must be checked at the stall. [MAGMAG announcement](https://www.weihnachtsmarkt.at/en/), [Belvedere operator rules](https://kkweihnachtsmarkt.at/aussteller.html).
- **Airport transfers:** added concrete Munich S1/S8 and Vienna Hbf–airport guidance, including the 2026–27 Vienna inner-city railway closure and the distinction between train time and hotel-to-terminal time. [Munich Airport](https://www.munich-airport.com/public-transport-260822), [ÖBB airport connections](https://www.oebb.at/en/regionale-angebote/ueberregionale-angebote/anreise-zum-flughafen), [Vienna construction notice](https://www.wien.info/de/reiseinfos/anreise/flughafen-zentrum/wichtige-infos-fuer-flughafenreisende-2026-2027-1108794).
- **Holiday meal option:** added Brasserie 1932's advertised December 24 Christmas menu and direct restaurant contact, with a concrete enquiry brief. No availability or reservation is implied. [Restaurant events](https://www.alcronprague.com/events/), [contact details](https://www.alcronprague.com/contact/).
- **Prague ticket choice:** added official 2026 app/paper fares, per-person versus four-person examples and the importance of pass expiry and activation. [PID 2026 tariff](https://pid.cz/en/new-pid-tariff-from-1-january-2026-dont-pay-more-than-you-have-to/).
- **Weather alternatives:** named Residenz Museum, Prague National Museum, existing Vienna interiors, National Museum of Scotland and Kelvingrove, with relevant holiday checks. These replace outdoor time rather than add attractions. [Residenz hours](https://www.residenz-muenchen.de/englisch/tourist/opening.htm), [Prague museum](https://prague.eu/en/objevujte/national-museum-museum-complex-of-the-national-museum), [Edinburgh museum](https://www.nms.ac.uk/national-museum-of-scotland), [Glasgow festive hours](https://www.glasgowlife.org.uk/festive-opening-hours/museums-festive-opening-hours).
- **Scotland:** added EDI tram, GLA bus 500, distinct Prestwick airport handling, Queen Street–Waverley route selection and the December timetable change. [EDI airport tram](https://www.edinburghairport.com/transport-links/trams), [GLA Airport Express](https://www.glasgowairport.com/to-and-from/glasgow-airport-express-service-500/), [ScotRail timetables](https://www.scotrail.co.uk/plan-your-journey/timetables).

The new operational information lives in five expandable panels under “Transfers, holiday meals & indoor alternatives,” linked from navigation. Existing itinerary and map functionality is retained.

The reusable validator now compares the checklist heading and displayed total against actual JavaScript data rather than assuming 16 items. The current 20-item page passes. It also exposes the JavaScript assertion output on failure instead of just a subprocess traceback.

Fresh verification passed HTML structure, links, map references, 17 direction URLs, 20 checklist entries and the deposit scenarios. An isolated negative check deliberately changed the page count to 19 and confirmed that validation rejects the mismatch and displays the assertion. `git diff --check` passed. Browser rendering and live map/network behaviour remain untested; changes are local.

## Corrections that affect the trip

- **Munich:** balcony music starts at **5:15 PM**, Sunday–Thursday. Residenz's final December 22 close is **8 PM**, and Sendlinger Tor's daily close is **9 PM**. The revised day visits the courtyard early and leaves time for one final evening venue. Sources: [music programme](https://www.christkindlmarkt-muenchen.de/programm/adventsmusik), [Residenz operator](https://www.dasweihnachtsdorf.de/), [Sendlinger Tor operator](https://www.sendlingertor.com/historie/).
- **Nuremberg:** Handwerkerhof shops open **11 AM–6 PM Monday–Saturday**; the previous 10 AM–3:30 PM claim was tourist-information hours. Shop on the return walk, leaving enough time for the booked train. Source: [city shop-hours page](https://www.nuernberg.de/internet/handwerkerhof/oeffnungszeitenkontakte.html).
- **Prague:** the bridge walk depends on an early enough transfer; the guide now gives an arrival deadline and a fallback. A Castle Christmas market is not substantiated. The documented Christmas Stroll/labyrinth is closed December 24, so it is an optional December 25 visit. Exact holiday market and performance hours need confirmation. Sources: [Castle programme](https://www.hrad.cz/en/culture-at-the-castle/program/christmas-stroll-at-prague-castle-1-13898), [central-market operator](https://trhypraha.cz/).
- **Vienna December 26:** Maria-Theresien-Platz comes first because official listings disagree on a **4 PM versus 7 PM** close. The guide uses the earlier cutoff, then Stephansplatz and Rathausplatz, with a late-arrival alternative. Sources: [city event page](https://www.wien.gv.at/veranstaltungen/weihnachtsdorf-maria-theresien-platz), [tourism calendar](https://www.wien.info/de/aktuell/weihnachten/weihnachtsmaerkte-365008).
- **Vienna December 27:** Belvedere's published Sunday market hours are **10 AM–9 PM**. The plan allows transfer and lunch time, limits museum interiors, treats Prater as optional, and distinguishes Schönbrunn park hours from market hours and the seasonally closed Gloriette rooftop terrace. Sources: [tourism calendar](https://www.wien.info/de/aktuell/weihnachten/weihnachtsmaerkte-365008), [palace and park opening times](https://www.schoenbrunn.at/en/visitor-information/opening-times).
- **Transit:** the Munich Zone M group day ticket is **€19.70** in the current tariff; it excludes the airport. Vienna's ordinary 48-/72-hour products were discontinued in 2026. Plan with current products, activate tickets correctly and allow time inside large stations. Sources: [MVV ticket shop](https://ticketshop.mvv-muenchen.de/product/578/show), [Wiener Linien ticket information](https://www.wienerlinien.at/web/wl-en/tickets).
- **Scotland:** separate suggested December 28–31 activities replace the vague extension paragraph. Edinburgh's Christmas season ends **January 3, 2027**. Midnight Hogmanay requires a compatible return date, an Edinburgh overnight, the correct event tickets and a local return route. Sources: [Edinburgh Christmas](https://edinburgh.org/festivals/edinburghs-christmas/), [Hogmanay organiser](https://edwinterfest.com/hogmanay).

## Tips and practical improvements

Removed unsupported percentages for card acceptance, fixed neighbourhood discounts, guaranteed souvenir-mug swaps, fixed ATM markups and exaggerated ham-price claims. Card acceptance, deposits and souvenir policies are vendor dependent. The guide now explains local-currency payments, price-per-weight checks, small cash allocations, holiday meal reservations, offline addresses, warm-up breaks and alternatives for icy paths or tired travellers.

The cash calculator now treats mug deposits as reusable cash: keeping a mug reduces the final refund rather than charging its deposit twice. Cash allocations are clearly separate from total trip costs.

## Items still requiring real booking details

These are explicit dependencies with suggested deadlines and alternatives in the page:

- Arrival flight and airport transfer; actual December 21 ICE tickets and seat reservations.
- December 23 Munich–Prague service, arrival terminal and lamplighter arrangements.
- December 24–25 restaurant reservations and holiday-specific opening hours.
- December 26 Prague–Vienna train; conflicting Maria-Theresien-Platz hours.
- December 28 flight/Scottish airport, accommodation and onward transport.
- Hogmanay tickets, December 31 overnight and onward travel if staying for midnight.

Private Fora reservations have not been independently verified. Suggested train windows are not booked departures. No tickets, accommodation or restaurants were purchased or reserved during this review.

## Corrections to the critic's initial comments

The critic independently withdrew three initial suggestions after checking current sources: Florenc–Muzeum is **two** stops via Hlavní nádraží; Südtiroler Platz–Stephansplatz is **three** U1 stops via Taubstummengasse and Karlsplatz; the current 2026 Kripperlmarkt is near Alter Peter. These correct details were retained. Sources: [Florenc terminal](https://www.florenc.cz/connected-transport), [Wiener Linien station list](https://museum.wienerlinien.at/web/guest/barrierefreiheit/stationen-mit-mittelbahnsteig), [Munich's 2026 Kripperlmarkt page](https://www.muenchen.de/veranstaltungen/freizeit/weihnachtsmarkt-christkindlmarkt/kripperlmarkt-muenchner-christkindlmarkt-2026).

## Initial cycle technical verification

Passed HTML nesting, unique IDs, internal anchors, all nine day-filter targets, map-button references and all 17 direction URLs. Executed the JavaScript with JavaScriptCore and checked deposit calculations for zero, one and four kept mugs, 16 checklist entries and Vienna's first-stop order. `git diff --check` passed. Browser rendering and live map/network behaviour were not tested. Changes are local; nothing was deployed.
