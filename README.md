# 2026 Mah Family Christmas Markets & Scotland Companion

Munich → Nuremberg day trip → Prague → Vienna → Glasgow & Edinburgh. Four adults, December 19/20–31, 2026.

Open `index.html` in a browser, or serve this directory locally with `python3 -m http.server 8000` (live GitHub Pages URL: `https://jasmah.github.io/christmas_market_2026/`). Built for both **mobile phones** (compact top header, fixed thumb-friendly bottom navigation bar, mobile map/list toggle, card-stacked tables) and **desktop** (sticky multi-pin Leaflet/Google map alongside POI cards and scroll-spy top navigation).

## Confirmed Fora Travel Schedule Integrated (Privacy-Safe)

Operational schedules, flight numbers, train/coach platforms, car & seat assignments, hotel check-in/out times, and advisor dining recommendations from the family's Fora Travel itinerary portal are integrated directly into the daily plan, interactive map pins, and quick-reference table. *(Because this repository is public, airline PNRs, hotel/restaurant confirmation codes, loyalty numbers, and private ticket PDF links are intentionally omitted and remain exclusively inside the linked Fora Travel portal.)*

- **Sun Dec 20 — Munich Arrivals & Ruby Rosi Hotel (`Bayerstraße 21`, 3 nights, 2 Cosy Rooms):**
  - *Calgary Trio:* Sat Dec 19 **AC 142** (`YYC` 12:35 PM → `YYZ` 5:30 PM) + **AC 836** (`YYZ` 7:50 PM → **`MUC` 10:00 AM CET**).
  - *Glasgow Traveler:* Sun Dec 20 **BA 1499** (`GLA` 6:35 AM → `LHR` 8:10 AM) + **BA 948** (`LHR` 10:50 AM → **`MUC` 1:50 PM CET**).
  - Reunite at Ruby Rosi (check-in 3:00 PM / check-out Dec 23 11:00 AM) in time for the **5:15 PM Marienplatz Rathaus balcony music**.
- **Mon Dec 21 — Nuremberg Day Trip by Booked ICE:**
  - *Outbound:* **ICE 722** München Hbf **9:54 AM → 10:57 AM** Nürnberg Hbf (**Car 35, Seats 41, 42, 45, 46**).
  - *Return:* **ICE 683** Nürnberg Hbf **9:29 PM → 10:41 PM** München Hbf (**Car 7, Seats 103, 104, 107, 108**).
- **Wed Dec 23 — Munich → Prague Coach & Almanac X Alcron (`Štěpánská 623/40`, 3 nights):**
  - **RegioJet** (Relax class) departs **Munich ZOB (Hackerbrücke) Platform 3 at 11:00 AM** → arrives **Prague ÚAN Florenc at 3:45 PM** *(physical valid passports required at boarding)*.
  - **Almanac X Alcron Prague:** 59 m² Family Connecting Room (check-in 3:00 PM / check-out 12:00 Noon) including daily breakfast, \$100 F&B credit, welcome drink, and gym/sauna access.
- **Thu Dec 24 — Confirmed Christmas Eve Dinner & Live Mass:**
  - Craft stalls open **10:00 AM–2:00 PM** (`trhypraha.cz`; Mayor's fish soup 11:00 AM–1:00 PM), **confirmed dinner 6:30 PM–9:00 PM at Brasserie 1932** (4 guests, inside hotel), followed by Old Town Square's **9:00 PM–10:00 PM live Czech Christmas Mass**.
- **Sat Dec 26 — Prague → Vienna Railjet & Novotel Wien Hauptbahnhof (`Canettistraße 6`, 2 nights):**
  - **ÖBB Railjet RJ 251 (1st Class, Car 263, Seats 53, 54, 55, 56 — Quiet Zone table)** departs **Praha-Holešovice** *(NOT Main Station!)* at **10:35 AM** → arrives **Wien Hbf at 3:08 PM** *(check Fora ÖBB PDF for revised earlier arrival; white A4 portrait printout + passports required)*.
  - Drop bags 300m away at Novotel, then hit **Maria-Theresien-Platz FIRST**, **Stephansplatz (closes 7 PM)**, and **Rathausplatz (closes 10 PM)** on their closing night.
- **Mon Dec 28 – Thu Dec 31 — Glasgow Base & Edinburgh Finale:**
  - Bonus Monday morning in Vienna (including the 9:00 AM **Leporello €1 Postcard Machine** at *Singerstraße 7*), ~2:15 PM direct 15-min ÖBB Railjet from Wien Hbf to VIE Airport, and **KLM KL 1906** (`VIE` 5:05 PM → `AMS` 6:55 PM) + **KL 945** (`AMS` 9:40 PM → **`GLA` 10:10 PM GMT**). *(Canadian citizens require an approved **£20 UK ETA**.)*
  - Stay 3 nights at **Holiday Inn Glasgow City Centre Theatreland by IHG** (`161 West Nile St, G1 2RL`), with 50-min ScotRail day trips from Glasgow Queen Street to Edinburgh Waverley on Tue Dec 29 / Wed Dec 30.
  - **Thu Dec 31 Return:** ~5:30 AM Citylink AIR 900 express coach from Buchanan Bus Station (3m walk) to Edinburgh Airport for **BA 1441** (`EDI` **9:25 AM GMT** → `LHR` 11:00 AM) + **AC 851** (`LHR` 1:25 PM → **`YYC` 4:55 PM CST**).

## Validation & Publishing

Run `python3 scripts/travel_review/validate.py` to verify HTML nesting, unique IDs, internal anchor links, 9 itinerary day filters, map POI references, Google Maps route URLs, checklist counts (`checklist.json` ↔ `app.js` ↔ `index.html`), and calculator logic.

Published via GitHub Pages from the `main` branch root at `https://jasmah.github.io/christmas_market_2026/`.
