// Christmas Markets 2026: confirmed Fora Travel schedule + published market hours.
// Privacy note: confirmation codes, PNRs, loyalty numbers and ticket PDFs remain private in the Fora portal.

const CITY_CONFIG = {
  "all": {
    "name": "All 5 Regions Overview",
    "center": [
      50.35,
      8.6
    ],
    "zoom": 5,
    "gmapQuery": "Munich+Nuremberg+Prague+Vienna+Edinburgh+Christmas+Markets"
  },
  "munich": {
    "name": "Munich (Sun Dec 20 – Wed Dec 23)",
    "center": [
      48.1385,
      11.568
    ],
    "zoom": 14,
    "gmapQuery": "Marienplatz+Christkindlmarkt+Munich",
    "walkingLoops": [
      {
        "title": "Sun Dec 20 (~3:45 PM): Ruby Rosi → Stachus → Kripperlmarkt → Marienplatz (5:15 PM music)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Marienplatz+Munich&travelmode=walking&waypoints=Karlsplatz+Stachus+Munich%7CSt+Peter+Munich"
      },
      {
        "title": "Tue Dec 22 afternoon: Viktualienmarkt → Residenz (final close 8 PM) → Medieval Market",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Viktualienmarkt+Munich&destination=Wittelsbacherplatz+Munich&travelmode=walking&waypoints=Marienplatz+Munich%7CWeihnachtsdorf+Kaiserhof+Residenz+Munich"
      },
      {
        "title": "Wed Dec 23 (by 10:20 AM): Ruby Rosi → Munich ZOB Hackerbrücke Platform 3 (11:00 AM RegioJet)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=ZOB+Hackerbr%C3%BCcke+Munich&travelmode=walking"
      },
      {
        "title": "Optional Tollwood Winterfestival: Ruby Rosi → Theresienwiese (20–30m walk)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Tollwood+Winterfestival+Theresienwiese+Munich&travelmode=walking"
      }
    ],
    "routeCoords": [
      [
        48.1398,
        11.5588
      ],
      [
        48.1391,
        11.5658
      ],
      [
        48.1365,
        11.5755
      ],
      [
        48.1374,
        11.5755
      ],
      [
        48.1353,
        11.5763
      ],
      [
        48.1412,
        11.5782
      ],
      [
        48.1433,
        11.5762
      ]
    ]
  },
  "nuremberg": {
    "name": "Nuremberg Day Trip (Mon, Dec 21 • ICE 722 & ICE 683)",
    "center": [
      49.4515,
      11.0775
    ],
    "zoom": 15,
    "gmapQuery": "Nuernberger+Christkindlesmarkt+Hauptmarkt+Nuremberg",
    "walkingLoops": [
      {
        "title": "Dec 21 (10:57 AM arrival): Hbf → St. Lorenz → Museumsbrücke → Hauptmarkt (noon clock)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=N%C3%BCrnberg+Hauptbahnhof&destination=Hauptmarkt+N%C3%BCrnberg&travelmode=walking&waypoints=Lorenzkirche+N%C3%BCrnberg%7CMuseumsbr%C3%BCcke+N%C3%BCrnberg"
      },
      {
        "title": "Dec 21 afternoon: Hauptmarkt → Sister Cities → Kinderweihnacht → Fleischbrücke",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Hauptmarkt+N%C3%BCrnberg&destination=Fleischbr%C3%BCcke+N%C3%BCrnberg&travelmode=walking&waypoints=Rathausplatz+N%C3%BCrnberg%7CHans-Sachs-Platz+N%C3%BCrnberg"
      },
      {
        "title": "Dec 21 return (for 9:29 PM ICE 683): Fleischbrücke → Handwerkerhof (shops to 6 PM) → Hbf",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Fleischbr%C3%BCcke+N%C3%BCrnberg&destination=N%C3%BCrnberg+Hauptbahnhof&travelmode=walking&waypoints=Handwerkerhof+N%C3%BCrnberg"
      },
      {
        "title": "Booked ICE Rail: München Hbf 9:54 AM (ICE 722) ↔ Nürnberg Hbf 9:29 PM (ICE 683)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=M%C3%BCnchen+Hauptbahnhof&destination=N%C3%BCrnberg+Hauptbahnhof&travelmode=transit"
      }
    ],
    "routeCoords": [
      [
        49.4456,
        11.0829
      ],
      [
        49.451,
        11.0788
      ],
      [
        49.4527,
        11.0778
      ],
      [
        49.4539,
        11.0773
      ],
      [
        49.4552,
        11.0777
      ],
      [
        49.4536,
        11.0795
      ],
      [
        49.4528,
        11.0764
      ],
      [
        49.4472,
        11.0812
      ],
      [
        49.4456,
        11.0829
      ]
    ]
  },
  "prague": {
    "name": "Prague (Wed, Dec 23 – Sat, Dec 26)",
    "center": [
      50.0865,
      14.424
    ],
    "zoom": 13,
    "gmapQuery": "Old+Town+Square+Christmas+Market+Prague",
    "walkingLoops": [
      {
        "title": "Wed Dec 23 (3:45 PM): ÚAN Florenc Bus Terminal → Almanac X Alcron (Metro B to Můstek)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=%C3%9AAN+Florenc+Prague&destination=Almanac+X+Alcron+Prague&travelmode=transit"
      },
      {
        "title": "Wed Dec 23 eve: Almanac X Alcron → Náměstí Míru (15–20m walk; closes Dec 24)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=N%C3%A1m%C4%9Bst%C3%AD+M%C3%ADru+Prague&travelmode=walking"
      },
      {
        "title": "Thu Dec 24 / Fri Dec 25: Hotel → Wenceslas Sq → Old Town Sq → Charles Bridge",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Charles+Bridge+Prague&travelmode=walking&waypoints=Wenceslas+Square+Prague%7COld+Town+Square+Prague"
      },
      {
        "title": "Fri Dec 25 morning: Castle → Malá Strana → Charles Bridge → Old Town (opens Noon)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Prague+Castle&destination=Old+Town+Square+Prague&travelmode=walking&waypoints=Malostransk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+Prague%7CCharles+Bridge+Prague"
      },
      {
        "title": "🚨 Sat Dec 26 (leave 9:30 AM): Hotel → Praha-Holešovice Station (10:35 AM RJ 251!)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Praha-Hole%C5%A1ovice+n%C3%A1dra%C5%BE%C3%AD&travelmode=transit"
      }
    ],
    "routeCoords": [
      [
        50.0803,
        14.4263
      ],
      [
        50.0875,
        14.4213
      ],
      [
        50.0865,
        14.4138
      ],
      [
        50.0755,
        14.437
      ],
      [
        50.0803,
        14.4263
      ]
    ]
  },
  "vienna": {
    "name": "Vienna (Sat, Dec 26 – Mon, Dec 28)",
    "center": [
      48.202,
      16.365
    ],
    "zoom": 13,
    "gmapQuery": "Rathausplatz+Christkindlmarkt+Vienna",
    "walkingLoops": [
      {
        "title": "Dec 26 FIRST (~3:30 PM after 3:08 PM RJ 251): Novotel → Maria-Theresien-Platz",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Maria-Theresien-Platz+Vienna&travelmode=transit"
      },
      {
        "title": "Dec 26 afternoon: Maria-Theresien-Platz → Hofburg → Graben → Stephansplatz (7 PM close)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Maria-Theresien-Platz+Vienna&destination=Stephansplatz+Vienna&travelmode=walking&waypoints=Hofburg+Vienna%7CGraben+Vienna"
      },
      {
        "title": "Dec 26 evening: Stephansplatz → Rathausplatz Christkindlmarkt (10 PM final close)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Stephansplatz+Vienna&destination=Rathausplatz+Vienna&travelmode=walking"
      },
      {
        "title": "Sun Dec 27 morning: Novotel → Upper Belvedere Market (15m walk)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Upper+Belvedere+Vienna&travelmode=walking"
      },
      {
        "title": "Sun Dec 27 afternoon: Belvedere → Schönbrunn Palace Market (closes 7 PM)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Upper+Belvedere+Vienna&destination=Sch%C3%B6nbrunn+Palace+Vienna&travelmode=transit"
      },
      {
        "title": "Mon Dec 28 (~2:00 PM): Wien Hbf → Vienna Airport VIE (15m non-stop Railjet for 5:05 PM KL 1906)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Flughafen+Wien&travelmode=transit"
      }
    ],
    "routeCoords": [
      [
        48.2045,
        16.3607
      ],
      [
        48.2064,
        16.365
      ],
      [
        48.2088,
        16.3694
      ],
      [
        48.2085,
        16.3732
      ],
      [
        48.2108,
        16.3573
      ]
    ]
  },
  "scotland": {
    "name": "Glasgow & Edinburgh (Mon, Dec 28 – Thu, Dec 31)",
    "center": [
      55.908,
      -3.72
    ],
    "zoom": 9,
    "gmapQuery": "East+Princes+Street+Gardens+Christmas+Market+Edinburgh",
    "walkingLoops": [
      {
        "title": "Glasgow Base: Holiday Inn Theatreland → Queen St Rail & Buchanan Bus Stn (5m walk)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Holiday+Inn+Glasgow+City+Centre+Theatreland&destination=Glasgow+Queen+Street+Station&travelmode=walking"
      },
      {
        "title": "Dec 29 / 30 Day Trip: Glasgow Queen Street → Edinburgh Waverley (~50m ScotRail)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Glasgow+Queen+Street+Station&destination=Edinburgh+Waverley+Station&travelmode=transit"
      },
      {
        "title": "Edinburgh Loop: Waverley → Princes St Christmas Market → Royal Mile → Castle",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Edinburgh+Waverley+Station&destination=Edinburgh+Castle&travelmode=walking&waypoints=East+Princes+Street+Gardens+Edinburgh%7CRoyal+Mile+Edinburgh"
      },
      {
        "title": "Thu Dec 31 (~5:30 AM): Buchanan Bus Stn → Edinburgh Airport EDI (Citylink AIR 900 for 9:25 AM BA 1441)",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Buchanan+Bus+Station+Glasgow&destination=Edinburgh+Airport&travelmode=transit"
      }
    ],
    "routeCoords": [
      [
        55.8647,
        -4.2546
      ],
      [
        55.8626,
        -4.2512
      ],
      [
        55.9524,
        -3.1932
      ],
      [
        55.9486,
        -3.1999
      ]
    ]
  }
};

const POIS = [
  {
    "id": "muc-hotel",
    "city": "munich",
    "name": "Ruby Rosi Hotel Munich by IHG",
    "type": "hotel",
    "typeLabel": "Booked Hotel (3 Nights)",
    "coords": [
      48.1398,
      11.5588
    ],
    "dates": "Sun Dec 20 (3:00 PM) – Wed Dec 23 (11:00 AM)",
    "hours": "Bayerstraße 21, 80335 München • 2 Cosy Rooms • Check-in 3:00 PM / Check-out 11:00 AM",
    "alert": "Sun Dec 20 arrivals: 10:00 AM MUC (AC 836 from Calgary/Toronto, 3 adults) & 1:50 PM MUC (BA 948 from Glasgow/Heathrow, 1 adult). Take S8 (41m) or S1 (45m) to München Hbf!",
    "gmapSearch": "Ruby+Rosi+Hotel+Munich+Bayerstrasse+21",
    "dirFromHotel": "https://www.google.com/maps/search/?api=1&query=Ruby+Rosi+Hotel+Munich+Bayerstrasse+21"
  },
  {
    "id": "muc-zob",
    "city": "munich",
    "name": "Munich ZOB Bus Terminal (Hackerbrücke — Platform 3)",
    "type": "transit",
    "typeLabel": "🚌 Wed Dec 23 • 11:00 AM",
    "coords": [
      48.1422,
      11.5495
    ],
    "dates": "Wed, Dec 23 Departure to Prague",
    "hours": "Booked RegioJet (Relax Bus): Departs Platform 3 at 11:00 AM → Prague Florenc 3:45 PM",
    "alert": "Arrive by 10:20 AM (30–40m early). Physical valid passport required to board! Flat 15m walk west along Arnulfstraße or 1 S-Bahn stop from Hbf to Hackerbrücke.",
    "gmapSearch": "ZOB+Hackerbruecke+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=ZOB+Hackerbr%C3%BCcke+Munich&travelmode=walking"
  },
  {
    "id": "muc-marienplatz",
    "city": "munich",
    "name": "Münchner Christkindlmarkt (Marienplatz)",
    "type": "market",
    "typeLabel": "Flagship Market",
    "coords": [
      48.1374,
      11.5755
    ],
    "dates": "Nov 20 – Dec 24, 2026",
    "hours": "Mon–Sat 10:00 AM – 9:00 PM | Sun 10:00 AM – 8:00 PM | Dec 24 closes 2 PM",
    "alert": "Published balcony music Sunday–Thursday from 5:15 PM; all 4 family members reunite in time for 5:00 PM Sun Dec 20!",
    "gmapSearch": "Christkindlmarkt+Marienplatz+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Marienplatz+Munich&travelmode=walking"
  },
  {
    "id": "muc-residenz",
    "city": "munich",
    "name": "Weihnachtsdorf im Kaiserhof der Residenz",
    "type": "market",
    "typeLabel": "🚨 Closes Dec 22",
    "coords": [
      48.1412,
      11.5782
    ],
    "dates": "Nov 16 – Dec 22, 2026 (FINAL DAY TUE DEC 22!)",
    "hours": "Usually 11 AM–9 PM; FINAL Dec 22: 11 AM–8 PM",
    "alert": "Visit early afternoon Dec 22. Final-day close is 8 PM; vendor mug policies vary.",
    "gmapSearch": "Weihnachtsdorf+im+Kaiserhof+der+Residenz+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Weihnachtsdorf+im+Kaiserhof+der+Residenz+Munich&travelmode=transit"
  },
  {
    "id": "muc-medieval",
    "city": "munich",
    "name": "Mittelaltermarkt (Wittelsbacherplatz)",
    "type": "market",
    "typeLabel": "Medieval Market",
    "coords": [
      48.1433,
      11.5762
    ],
    "dates": "Nov 20 – Dec 23, 2026",
    "hours": "Daily 11:00 AM – 9:00 PM",
    "alert": "Allow 5–10 minutes from the Residenz courtyard entrance; confirm current operator hours.",
    "gmapSearch": "Mittelaltermarkt+Wittelsbacherplatz+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Wittelsbacherplatz+Munich&travelmode=transit",
    "sourceUrl": "https://www.mittelaltermarkt-muenchen.de/"
  },
  {
    "id": "muc-tollwood",
    "city": "munich",
    "name": "Tollwood Winterfestival (Theresienwiese)",
    "type": "market",
    "typeLabel": "Heated Tents",
    "coords": [
      48.1342,
      11.5497
    ],
    "dates": "Nov 24 – Dec 23, 2026",
    "hours": "Mon–Fri from 2 PM; Sat–Sun from 11 AM. Market/food closes 10:30 PM.",
    "alert": "Note: Mon Dec 21 ICE 683 returns at 10:41 PM (after 10:30 PM stall close), so visit Tollwood on Tue Dec 22 if desired!",
    "gmapSearch": "Tollwood+Winterfestival+Theresienwiese+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Theresienwiese+Munich&travelmode=walking"
  },
  {
    "id": "muc-kripperl",
    "city": "munich",
    "name": "Kripperlmarkt & Rindermarkt Sternenplatzl",
    "type": "market",
    "typeLabel": "Nativity & Chalets",
    "coords": [
      48.1362,
      11.5746
    ],
    "dates": "Nov 20 – Dec 24, 2026",
    "hours": "Mon–Sat 10:00 AM – 9:00 PM | Sun 10:00 AM – 8:00 PM | Dec 24 closes 2 PM",
    "alert": "Right next to St. Peter's Church (Flammlachs stalls at Rindermarkt + Alter Peter tower view!)",
    "gmapSearch": "Rindermarkt+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Rindermarkt+Munich&travelmode=walking"
  },
  {
    "id": "muc-isartor",
    "city": "munich",
    "name": "Münchner Feuerzangenbowle at Isartor",
    "type": "market",
    "typeLabel": "Giant Cauldron",
    "coords": [
      48.1352,
      11.582
    ],
    "dates": "Nov 23, 2026–Jan 6, 2027",
    "hours": "Mon–Sat noon–10 PM; Sun noon–9 PM; Dec 24: 11 AM–2 PM",
    "alert": "Tal 50, Innenhof Isartor. Optional Dec 22 evening; choose this OR Sendlinger Tor.",
    "gmapSearch": "Muenchner+Feuerzangenbowle+Isartor",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Marienplatz+Munich&destination=Isartor+Munich&travelmode=walking",
    "sourceUrl": "https://www.muenchner-feuerzangenbowle.de/"
  },
  {
    "id": "muc-sendlinger",
    "city": "munich",
    "name": "Sendlinger Tor Market & ChristkindlTram",
    "type": "market",
    "typeLabel": "🚨 Tram Ends Dec 20 / Market Dec 22",
    "coords": [
      48.134,
      11.5676
    ],
    "dates": "Market: Nov 20 – Dec 22 | ChristkindlTram: Final Day Sun Dec 20!",
    "hours": "Market: 10:30 AM–9 PM through Dec 22; ChristkindlTram has separate Dec 20 booking slots",
    "alert": "Tram boards Brunnenschleife special stop; 30-minute ride, separate tickets. Pink Christmas closes Dec 20, so skip it Dec 22.",
    "sourceUrl": "https://www.mvg.de/news/christkindltram.html",
    "gmapSearch": "Sendlinger+Tor+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Sendlinger+Tor+Munich&travelmode=walking"
  },
  {
    "id": "muc-stachus",
    "city": "munich",
    "name": "Karlsplatz (Stachus) Münchner Eiszauber",
    "type": "market",
    "typeLabel": "Ice Rink & Chalet",
    "coords": [
      48.1391,
      11.5658
    ],
    "dates": "Nov 13, 2026 – Jan 10, 2027",
    "hours": "Daily 10:30 AM – 10:00 PM",
    "alert": "Right on your 10-min walk from Ruby Rosi Hotel toward Marienplatz! Open-air ice rink & 2-story Eiszauber-Alm lodge.",
    "gmapSearch": "Karlsplatz+Stachus+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Ruby+Rosi+Hotel+Munich&destination=Karlsplatz+Stachus+Munich&travelmode=walking"
  },
  {
    "id": "muc-alterhof",
    "city": "munich",
    "name": "Alter Hof — Winterhof (Saved Reels Pick)",
    "type": "market",
    "typeLabel": "📱 Reels: Open to 10 PM",
    "coords": [
      48.1382,
      11.5779
    ],
    "dates": "From Nov 16, 2026",
    "hours": "Daily 1:00 PM – 10:00 PM",
    "alert": "From @lmauthentictravel & @munchner.gesindel reels: Hidden imperial courtyard between Marienplatz & Residenz with winemaker Glühwein & curling!",
    "gmapSearch": "Alter+Hof+3+Muenchen",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Marienplatz+Munich&destination=Alter+Hof+3+Munich&travelmode=walking"
  },
  {
    "id": "muc-dining",
    "city": "munich",
    "name": "Munich Dining: Augustiner, Ratskeller & Weisses Bräuhaus",
    "type": "landmark",
    "typeLabel": "🍺 Fora & Reels Dining",
    "coords": [
      48.1387,
      11.5732
    ],
    "dates": "Fora & Saved Reels Bavarian Picks",
    "hours": "Augustiner Klosterwirt, Ratskeller München, Augustiner am Platzl, Zum Alten Markt & Weisses Bräuhaus im Tal",
    "alert": "Both your Fora advisor & @minywander recommend Augustiner Klosterwirt! Near Viktualienmarkt: Münchner Suppenküche & Zum Alten Markt.",
    "gmapSearch": "Augustiner+Klosterwirt+Munich",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Marienplatz+Munich&destination=Augustiner+Klosterwirt+Munich&travelmode=walking"
  },
  {
    "id": "nue-hbf",
    "city": "nuremberg",
    "name": "Nürnberg Hauptbahnhof (Booked ICE 722 & ICE 683)",
    "type": "transit",
    "typeLabel": "🚆 10:57 AM / 9:29 PM",
    "coords": [
      49.4456,
      11.0829
    ],
    "dates": "Mon, Dec 21 Booked ICE Day Trip",
    "hours": "Outbound ICE 722: 9:54 AM → 10:57 AM (Car 35, Seats 41, 42, 45, 46) | Return ICE 683: 9:29 PM → 10:41 PM (Car 7, Seats 103, 104, 107, 108)",
    "alert": "Leave Ruby Rosi on foot by 9:15 AM! Arriving 10:57 AM lines up with walking Königstraße straight to the 12:00 Noon Frauenkirche clock.",
    "gmapSearch": "Nuernberg+Hauptbahnhof",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Muenchen+Hauptbahnhof&destination=Nuernberg+Hauptbahnhof&travelmode=transit"
  },
  {
    "id": "nue-handwerkerhof",
    "city": "nuremberg",
    "name": "Handwerkerhof Nürnberg (Artisans' Yard)",
    "type": "market",
    "typeLabel": "Shops Open 11 AM–6 PM",
    "coords": [
      49.4472,
      11.0812
    ],
    "dates": "Right inside Königstor Gate across from Hbf",
    "hours": "Artisan shops Mon–Sat 11 AM–6 PM; taverns open later",
    "alert": "Since ICE 722 lands at 10:57 AM, shops are opening right as you walk in — or browse around 5:00 PM before their 6:00 PM close!",
    "gmapSearch": "Handwerkerhof+Nuernberg",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Nuernberg+Hauptbahnhof&destination=Handwerkerhof+Nuernberg&travelmode=walking"
  },
  {
    "id": "nue-hauptmarkt",
    "city": "nuremberg",
    "name": "Nürnberger Christkindlesmarkt (Hauptmarkt)",
    "type": "market",
    "typeLabel": "World Famous",
    "coords": [
      49.4539,
      11.0773
    ],
    "dates": "Nov 27 – Dec 24, 2026",
    "hours": "Daily 10:00 AM – 9:00 PM | Dec 24 closes 2 PM",
    "alert": "Watch Frauenkirche Männleinlaufen clock at 12:00 Noon sharp & spin Schöner Brunnen brass ring! Stalls close 9 PM (perfect for 9:29 PM ICE 683).",
    "gmapSearch": "Nuernberger+Christkindlesmarkt+Hauptmarkt",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Nuernberg+Hauptbahnhof&destination=Hauptmarkt+Nuernberg&travelmode=walking"
  },
  {
    "id": "nue-sister",
    "city": "nuremberg",
    "name": "Markt der Partnerstädte (Sister Cities Market)",
    "type": "market",
    "typeLabel": "International Stalls",
    "coords": [
      49.4552,
      11.0777
    ],
    "dates": "Nov 27 – Dec 23, 2026",
    "hours": "Daily 10:00 AM – 9:00 PM",
    "alert": "Located on Rathausplatz right behind Schöner Brunnen (includes Glasgow Scottish booth!). Optional uphill walk to Kaiserburg Castle.",
    "gmapSearch": "Rathausplatz+Nuernberg",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Hauptmarkt+Nuernberg&destination=Rathausplatz+Nuernberg&travelmode=walking"
  },
  {
    "id": "nue-kinder",
    "city": "nuremberg",
    "name": "Kinderweihnacht (Hans-Sachs-Platz)",
    "type": "market",
    "typeLabel": "Carousel",
    "coords": [
      49.4536,
      11.0795
    ],
    "dates": "Nov 27 – Dec 30, 2026 (closed Dec 25)",
    "hours": "Daily 10 AM–9 PM through Dec 23",
    "alert": "Nostalgic two-tier carousel & steam train east of Hauptmarkt. (Note: free Christkind carousel ride runs Tue–Fri only, not Mon Dec 21.)",
    "gmapSearch": "Hans-Sachs-Platz+Nuernberg",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Hauptmarkt+Nuernberg&destination=Hans-Sachs-Platz+Nuernberg&travelmode=walking"
  },
  {
    "id": "nue-feuer",
    "city": "nuremberg",
    "name": "World's Largest Feuerzangenbowle (Fleischbrücke)",
    "type": "market",
    "typeLabel": "3.4m Giant Cauldron",
    "coords": [
      49.4528,
      11.0764
    ],
    "dates": "Nov 27 – Dec 31, 2026",
    "hours": "Mon Dec 21: 11 AM–9 PM; other days/holidays differ",
    "alert": "Zwischen den Fleischbänken, near Fleischbrücke. Great evening stop before walking back to Nürnberg Hbf by 9:05 PM!",
    "gmapSearch": "Fleischbruecke+Nuernberg",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Hauptmarkt+Nuernberg&destination=Fleischbruecke+Nuernberg&travelmode=walking",
    "sourceUrl": "https://www.nuernberger-feuerzangenbowle.de/"
  },
  {
    "id": "nue-dining",
    "city": "nuremberg",
    "name": "Bratwursthäusle & Heilig-Geist-Spital (Fora Picks)",
    "type": "landmark",
    "typeLabel": "🍴 Franconian Dining",
    "coords": [
      49.4547,
      11.0772
    ],
    "dates": "Mon, Dec 21 Sit-Down Lunch or Dinner",
    "hours": "Steps from Hauptmarkt — reserve ahead for Dec 21 evening!",
    "alert": "Fora advisor picks: Bratwursthäusle (beechwood-grilled sausages by Sebalduskirche), Zum Gulden Stern, Heilig-Geist-Spital (Schäufele over river) & Hausbrauerei Altstadthof (Rotbier below Kaiserburg).",
    "gmapSearch": "Bratwursthaeusle+Nuernberg",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Hauptmarkt+Nuernberg&destination=Bratwursthaeusle+Nuernberg&travelmode=walking"
  },
  {
    "id": "prg-hotel",
    "city": "prague",
    "name": "Almanac X Alcron Prague (+ Brasserie 1932)",
    "type": "hotel",
    "typeLabel": "Booked 5★ Base (3 Nights)",
    "coords": [
      50.0803,
      14.4263
    ],
    "dates": "Wed Dec 23 (3:00 PM) – Sat Dec 26 (12:00 Noon)",
    "hours": "Štěpánská 623/40 • 59 m² Family Connecting Room • Breakfast + $100 F&B Credit + Sauna/Gym included!",
    "alert": "CONFIRMED DINNER: Brasserie 1932 (inside hotel) reserved Thu Dec 24, 6:30 PM–9:00 PM for 4 guests — walk to Old Town Sq right after for 9:00 PM Ryba Christmas Mass!",
    "gmapSearch": "Almanac+X+Alcron+Prague",
    "dirFromHotel": "https://www.google.com/maps/search/?api=1&query=Almanac+X+Alcron+Prague"
  },
  {
    "id": "prg-florenc",
    "city": "prague",
    "name": "Prague ÚAN Florenc Bus Station (Dec 23 Arrival)",
    "type": "transit",
    "typeLabel": "🚌 Arrives 3:45 PM",
    "coords": [
      50.0894,
      14.4408
    ],
    "dates": "Wed, Dec 23 RegioJet Arrival from Munich",
    "hours": "Arrives 3:45 PM from Munich ZOB Platform 3",
    "alert": "Take Yellow Metro Line B (toward Zličín) 2 stops to Můstek + 10m walk (36 CZK app / 39 CZK paper stamped ONCE), or 10m Bolt/Uber XL (~200–300 CZK) to hotel.",
    "gmapSearch": "UAN+Florenc+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=%C3%9AAN+Florenc+Prague&destination=Almanac+X+Alcron+Prague&travelmode=transit"
  },
  {
    "id": "prg-holesovice",
    "city": "prague",
    "name": "Praha-Holešovice Station (Sat Dec 26 RJ 251 to Vienna!)",
    "type": "transit",
    "typeLabel": "🚨 NOT Main Station!",
    "coords": [
      50.1086,
      14.4403
    ],
    "dates": "Sat, Dec 26 • Departs 10:35 AM",
    "hours": "ÖBB Railjet RJ 251 (1st Class, Car 263, Seats 53, 54, 55, 56 — Quiet Zone table) → Wien Hbf 3:08 PM",
    "alert": "CRITICAL: Departs Praha-Holešovice (Red Metro C 4 stops from Muzeum, leave hotel 9:30 AM), NOT Praha hl.n.! Must print ÖBB PDF on white A4 portrait paper + bring passports!",
    "gmapSearch": "Praha-Holesovice+nadrazi",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Praha-Hole%C5%A1ovice+n%C3%A1dra%C5%BE%C3%AD&travelmode=transit"
  },
  {
    "id": "prg-oldtown",
    "city": "prague",
    "name": "Old Town Square Market (Staroměstské náměstí)",
    "type": "market",
    "typeLabel": "Open All Holidays",
    "coords": [
      50.0875,
      14.4213
    ],
    "dates": "Nov 28, 2026 – Jan 6, 2027",
    "hours": "Dec 23: 10 AM–10 PM | Dec 24: craft stalls 10 AM–2 PM (select food to 10 PM) | Dec 25: Noon–10 PM",
    "alert": "Confirmed: Tree light show half-hourly 4:30–9:30 PM + Dec 24 Mayor's fish soup (11 AM–1 PM) & live Czech Christmas Mass (9–10 PM right after Brasserie 1932 dinner)!",
    "gmapSearch": "Old+Town+Square+Christmas+Market+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Old+Town+Square+Prague&travelmode=walking"
  },
  {
    "id": "prg-wenceslas",
    "city": "prague",
    "name": "Wenceslas Square Market (Václavské náměstí)",
    "type": "market",
    "typeLabel": "Steps from Hotel",
    "coords": [
      50.0819,
      14.4266
    ],
    "dates": "Nov 28, 2026 – Jan 6, 2027",
    "hours": "Dec 23: 10 AM–10 PM | Dec 24: craft stalls 10 AM–2 PM (select food to 10 PM) | Dec 25: Noon–10 PM",
    "alert": "Right outside Almanac X Alcron! Buy water/snacks Dec 23 evening before large Czech shops close at noon on Dec 24.",
    "gmapSearch": "Wenceslas+Square+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Wenceslas+Square+Prague&travelmode=walking"
  },
  {
    "id": "prg-miru",
    "city": "prague",
    "name": "Náměstí Míru (Vinohrady Local Market)",
    "type": "market",
    "typeLabel": "🚨 Closes Dec 24",
    "coords": [
      50.0755,
      14.437
    ],
    "dates": "Nov 20 – Dec 24, 2026 (Closes Thu Dec 24!)",
    "hours": "Tourism lists 10 AM–8 PM; operator generic hours differ. Confirm holiday exceptions.",
    "alert": "Wed Dec 23 evening priority after 3:45 PM Florenc arrival & hotel check-in! 15–20m walk from hotel.",
    "sourceUrl": "https://www.vanocnitrhy.cz/prodejni-rad/",
    "gmapSearch": "Namesti+Miru+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Namesti+Miru+Prague&travelmode=walking"
  },
  {
    "id": "prg-republiky",
    "city": "prague",
    "name": "Náměstí Republiky (Republic Square Market)",
    "type": "market",
    "typeLabel": "🚨 Closes Dec 24",
    "coords": [
      50.088,
      14.4281
    ],
    "dates": "Nov 25 – Dec 24, 2026",
    "hours": "Operator publishes generic 10 AM–9 PM; confirm venue-specific and Dec 24 hours",
    "alert": "Optional Dec 24 morning stop near Palladium & Municipal House before 2 PM Christmas Eve craft closures.",
    "sourceUrl": "https://www.vanocnitrhy.cz/prodejni-rad/",
    "gmapSearch": "Namesti+Republiky+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Namesti+Republiky+Prague&travelmode=walking"
  },
  {
    "id": "prg-castle",
    "city": "prague",
    "name": "Prague Castle — Courtyards & Christmas Stroll",
    "type": "landmark",
    "typeLabel": "Visit Dec 25 (Interiors Closed Dec 24)",
    "coords": [
      50.0911,
      14.4016
    ],
    "dates": "Courtyards 6 AM–10 PM | Dec 24 interiors & Stroll CLOSED | Dec 25 interiors 9 AM–5 PM",
    "hours": "Dec 25 Stroll 10 AM–6 PM; St. Vitus Cathedral Dec 24 (8 AM–noon), Dec 25 (1:00–3:30 PM)",
    "alert": "Great Dec 25 morning visit before Old Town stalls open at noon! Take Metro A to Malostranská + Tram 22.",
    "gmapSearch": "St.+George's+Square+Prague+Castle",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=St.+George's+Square+Prague+Castle&travelmode=transit"
  },
  {
    "id": "prg-bridge",
    "city": "prague",
    "name": "Charles Bridge & Kampa outdoor stroll",
    "type": "landmark",
    "typeLabel": "Lamplighter Moved to Jan 2027",
    "coords": [
      50.0865,
      14.4138
    ],
    "dates": "2026 Update: Costumed gas-lamplighter postponed to Jan 9–31, 2027",
    "hours": "Open 24/7 scenic walk (no 3:45 PM Dec 23 arrival rush needed!)",
    "alert": "Prague moved the costumed lamplighter out of Dec due to bridge overcrowding—stroll at leisure any day!",
    "gmapSearch": "Charles+Bridge+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Charles+Bridge+Prague&travelmode=walking"
  },
  {
    "id": "prg-porks",
    "city": "prague",
    "name": "Pork's Vodičkova & Kantýna (Reels + Fora Picks)",
    "type": "landmark",
    "typeLabel": "📱 Czech Dining",
    "coords": [
      50.0809,
      14.4227
    ],
    "dates": "Confirm Dec 24–25 holiday hours & table booking",
    "hours": "Pork's (Vodičkova 12, 4m walk) & Fora picks Kantýna, Restaurace Mincovna & Mlejnice",
    "alert": "Pork's crispy knuckle is 350m from hotel! Fora also recommends Kantýna (butcher-counter steakhouse near Wenceslas Sq) & Restaurace Mincovna (Old Town Sq).",
    "gmapSearch": "Pork's+Vodickova+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Pork's+Vodickova+Prague&travelmode=walking"
  },
  {
    "id": "prg-cafes",
    "city": "prague",
    "name": "Café Louvre & U Fleků Brewery (Saved Reels Picks)",
    "type": "landmark",
    "typeLabel": "📱 Reels Café & Brewery",
    "coords": [
      50.0819,
      14.4187
    ],
    "dates": "Confirm Dec 24–25 holiday hours",
    "hours": "Café Louvre (Národní 22, 10m walk) & U Fleků (Křemencova 11, 11m walk)",
    "alert": "From @chasing.chyna, @cyrin.trad & @t8s.travels: 1902 Café Louvre (hot chocolate & pancakes) and 1499 U Fleků (dark lager & live musicians)!",
    "gmapSearch": "Cafe+Louvre+Prague",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Almanac+X+Alcron+Prague&destination=Cafe+Louvre+Prague&travelmode=walking"
  },
  {
    "id": "vie-hotel",
    "city": "vienna",
    "name": "Novotel Wien Hauptbahnhof",
    "type": "hotel",
    "typeLabel": "Booked Hotel (2 Nights)",
    "coords": [
      48.1846,
      16.3782
    ],
    "dates": "Sat Dec 26 – Mon Dec 28, 2026 (2 Rooms)",
    "hours": "Canettistraße 6, 1100 Wien (300m / 2–5 min walk from Wien Hbf Canettistraße exit)",
    "alert": "RJ 251 lands 3:08 PM Sat Dec 26 (check updated ÖBB PDF for earlier arrival!). Mon Dec 28: direct 15m ÖBB Railjet from Wien Hbf to VIE Airport (~2:15 PM) for 5:05 PM KL 1906!",
    "gmapSearch": "Novotel+Wien+Hauptbahnhof",
    "dirFromHotel": "https://www.google.com/maps/search/?api=1&query=Novotel+Wien+Hauptbahnhof"
  },
  {
    "id": "vie-mariatheresien",
    "city": "vienna",
    "name": "Weihnachtsdorf Maria-Theresien-Platz",
    "type": "market",
    "typeLabel": "FIRST Dec 26 (~3:45 PM)",
    "coords": [
      48.2045,
      16.3607
    ],
    "dates": "Nov 20 – Dec 26, 2026 (FINAL DAY SAT DEC 26!)",
    "hours": "Official Dec 26 listings conflict: 11 AM–4 PM versus 11 AM–7 PM",
    "alert": "Visit FIRST right after 3:08 PM train bag drop (~3:40–4:00 PM); if conservative 4 PM cutoff applies, walk straight through Hofburg to Stephansplatz (7 PM)!",
    "gmapSearch": "Maria-Theresien-Platz+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Maria-Theresien-Platz+Vienna&travelmode=transit"
  },
  {
    "id": "vie-stephansplatz",
    "city": "vienna",
    "name": "Stephansplatz Christmas Market (St. Stephen's Cathedral)",
    "type": "market",
    "typeLabel": "🚨 Closes Sat Dec 26 (7 PM)",
    "coords": [
      48.2085,
      16.3732
    ],
    "dates": "Nov 6 – Dec 26, 2026 (FINAL DAY SAT DEC 26!)",
    "hours": "Sat Dec 26 Final Day: 11:00 AM – 7:00 PM (CLOSED Sun Dec 27!)",
    "alert": "SECOND on Dec 26 (~4:45–6:00 PM), walking via Hofburg & Graben chandeliers. Mon Dec 28 morning (from 9 AM): nearby Leporello €1 Postcard Machine at Singerstraße 7!",
    "gmapSearch": "Stephansplatz+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Maria-Theresien-Platz+Vienna&destination=Stephansplatz+Vienna&travelmode=walking"
  },
  {
    "id": "vie-rathaus",
    "city": "vienna",
    "name": "Wiener Christkindlmarkt (Rathausplatz)",
    "type": "market",
    "typeLabel": "🚨 Closes Sat Dec 26 (10 PM)",
    "coords": [
      48.2108,
      16.3573
    ],
    "dates": "Nov 13 – Dec 26, 2026 (FINAL DAY SAT DEC 26!)",
    "hours": "Sat Dec 26 Final Day: 10:00 AM – 10:00 PM (Stalls CLOSED Dec 27; Ice Dream stays open)",
    "alert": "Final market evening Dec 26 (~6:30–9:30 PM)! Tree of Hearts, illuminated City Hall & Käsekrainer.",
    "gmapSearch": "Wiener+Christkindlmarkt+Rathausplatz+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Stephansplatz+Vienna&destination=Rathausplatz+Vienna&travelmode=walking"
  },
  {
    "id": "vie-belvedere",
    "city": "vienna",
    "name": "Belvedere Palace K&K Market",
    "type": "market",
    "typeLabel": "✅ Open Sun Dec 27",
    "coords": [
      48.1915,
      16.3809
    ],
    "dates": "Nov 20 – Dec 31, 2026",
    "hours": "Published Sunday Dec 27 market: 10 AM–9 PM",
    "alert": "Dec 27 morning (or Mon Dec 28 morning garden stroll before 5:05 PM flight!); 10–15m walk from Novotel. Gallery needs timed ticket.",
    "gmapSearch": "Upper+Belvedere+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Upper+Belvedere+Vienna&travelmode=walking"
  },
  {
    "id": "vie-schoenbrunn",
    "city": "vienna",
    "name": "Schönbrunn Palace Christmas & New Year Market",
    "type": "market",
    "typeLabel": "✅ Open Sun Dec 27",
    "coords": [
      48.1858,
      16.3128
    ],
    "dates": "Nov 6, 2026 – Jan 6, 2027",
    "hours": "Dec 25 – Jan 6: Daily 10:00 AM – 7:00 PM",
    "alert": "Dec 27 afternoon (U1 to Karlsplatz + U4 to Schönbrunn, ~25–30m). Park closes 5:30 PM; Gloriette rooftop terrace closed in winter.",
    "gmapSearch": "Schoenbrunn+Palace+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Upper+Belvedere+Vienna&destination=Schoenbrunn+Palace+Vienna&travelmode=transit"
  },
  {
    "id": "vie-prater",
    "city": "vienna",
    "name": "Wintermarkt am Riesenradplatz (Prater)",
    "type": "market",
    "typeLabel": "✅ Open Sun Dec 27 (10 PM)",
    "coords": [
      48.2167,
      16.3959
    ],
    "dates": "Nov 20, 2026 – Jan 6, 2027",
    "hours": "Published Sunday market 11 AM–10 PM; check music and Ferris wheel hours separately",
    "alert": "Optional Dec 27 evening. Allow 45–60 minutes from Schönbrunn; skip if tired.",
    "gmapSearch": "Riesenradplatz+Prater+Vienna",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Schoenbrunn+Palace+Vienna&destination=Riesenradplatz+Vienna&travelmode=transit"
  },
  {
    "id": "vie-wienmuseum",
    "city": "vienna",
    "name": "Wien Museum Free Terrace (Saved Reels Pick)",
    "type": "landmark",
    "typeLabel": "📱 Reels Free Viewpoint",
    "coords": [
      48.1989,
      16.3719
    ],
    "dates": "Open Sat Dec 26 (Stefanitag) & Sun Dec 27!",
    "hours": "Sat Dec 26 & Sun Dec 27: 10:00 AM – 6:00 PM (Permanent collection & terrace FREE)",
    "alert": "From @tobi.eulerrolle & @traveledit.official reels: Karlsplatz market closed Dec 23, but Wien Museum's free permanent gallery & Karlskirche terrace view ARE open Dec 26–27!",
    "gmapSearch": "Wien+Museum+Karlsplatz",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Novotel+Wien+Hauptbahnhof&destination=Wien+Museum+Karlsplatz+Vienna&travelmode=transit"
  },
  {
    "id": "sco-hotel",
    "city": "scotland",
    "name": "Holiday Inn Glasgow City Centre Theatreland by IHG",
    "type": "hotel",
    "typeLabel": "Booked Scotland Base",
    "coords": [
      55.8647,
      -4.2546
    ],
    "dates": "Mon Dec 28 (3:00 PM) – Thu Dec 31 (11:00 AM) • 3 Nights",
    "hours": "161 West Nile Street, Glasgow, G1 2RL • Mon Dec 28 KL 945 lands GLA 10:10 PM GMT",
    "alert": "3-min walk from Buchanan Bus Station (GLA Express 500 arrival & 24/7 EDI Airport Citylink AIR 900) and 5-min walk to Glasgow Queen Street Rail!",
    "gmapSearch": "Holiday+Inn+Glasgow+City+Centre+Theatreland+161+West+Nile+Street",
    "dirFromHotel": "https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Glasgow+City+Centre+Theatreland+161+West+Nile+Street"
  },
  {
    "id": "sco-queenst",
    "city": "scotland",
    "name": "Glasgow Queen Street Rail & Buchanan Bus Station",
    "type": "transit",
    "typeLabel": "🚆 Edinburgh & EDI Hub",
    "coords": [
      55.8626,
      -4.2512
    ],
    "dates": "Dec 28–31 Rail & Airport Express",
    "hours": "ScotRail to Edinburgh Waverley ~50m | Citylink AIR 900 to Edinburgh Airport 24/7 (~55m)",
    "alert": "Thu Dec 31 9:25 AM BA 1441 flight from Edinburgh (EDI): catch ~5:30–5:45 AM Citylink AIR 900 from Buchanan Bus Stn straight to EDI terminal!",
    "gmapSearch": "Glasgow+Queen+Street+Station",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Holiday+Inn+Glasgow+City+Centre+Theatreland&destination=Glasgow+Queen+Street+Station&travelmode=walking"
  },
  {
    "id": "sco-edimarket",
    "city": "scotland",
    "name": "Edinburgh Christmas Market (East Princes Street Gardens)",
    "type": "market",
    "typeLabel": "✅ Open to Jan 3, 2027",
    "coords": [
      55.9524,
      -3.1932
    ],
    "dates": "Open through Jan 3, 2027 (Visit Tue Dec 29 or Wed Dec 30)",
    "hours": "Steps from Edinburgh Waverley Station",
    "alert": "Festive stalls, Big Wheel & Castle views! Because you fly home Thu Dec 31 at 9:25 AM from EDI, focus on Dec 29–30 (skip midnight Dec 31 Hogmanay).",
    "sourceUrl": "https://edinburgh.org/festivals/edinburghs-christmas/",
    "gmapSearch": "East+Princes+Street+Gardens+Edinburgh",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Edinburgh+Waverley+Station&destination=East+Princes+Street+Gardens+Edinburgh&travelmode=walking"
  },
  {
    "id": "sco-edicastle",
    "city": "scotland",
    "name": "Edinburgh Castle, Royal Mile & National Museum",
    "type": "landmark",
    "typeLabel": "🏰 Old Town Sights",
    "coords": [
      55.9486,
      -3.1999
    ],
    "dates": "Tue Dec 29 – Wed Dec 30 Leisure Days",
    "hours": "National Museum of Scotland (Chambers St) free entry 10:00 AM – 5:00 PM",
    "alert": "Stroll Royal Mile & Victoria Street; use National Museum of Scotland (Edinburgh) or Kelvingrove Museum (Glasgow, open Dec 28–30) as warm indoor breaks!",
    "sourceUrl": "https://www.nms.ac.uk/national-museum-of-scotland",
    "gmapSearch": "Edinburgh+Castle",
    "dirFromHotel": "https://www.google.com/maps/dir/?api=1&origin=Edinburgh+Waverley+Station&destination=Edinburgh+Castle&travelmode=walking"
  }
];

const CHECKLIST_ITEMS = [
  {
    "id": "chk-1",
    "city": "Munich",
    "title": "Rahmfleck at Marienplatz",
    "desc": "Bavarian wood-fired flatbread topped with sour cream, bacon & chives."
  },
  {
    "id": "chk-2",
    "city": "Munich",
    "title": "5:15 PM Rathaus Balcony Music",
    "desc": "Arrive in Marienplatz by 5 PM on Sun Dec 20 or Tue Dec 22; check the programme."
  },
  {
    "id": "chk-3",
    "city": "Munich",
    "title": "Residenz Village Before Dec 22 Close",
    "desc": "Visit Tuesday early afternoon; final Dec 22 close is 8 PM."
  },
  {
    "id": "chk-4",
    "city": "Munich",
    "title": "Drachenblut at Medieval Market",
    "desc": "Hot spiced cherry-and-honey mead in a clay goblet at Wittelsbacherplatz."
  },
  {
    "id": "chk-5",
    "city": "Nuremberg",
    "title": "Drei im Weggla",
    "desc": "Three marjoram-seasoned Nürnberger sausages in a crusty roll with mustard."
  },
  {
    "id": "chk-6",
    "city": "Nuremberg",
    "title": "Original Elisenlebkuchen",
    "desc": "Nut-rich gingerbread; check flour, wafer and allergen ingredients before ordering."
  },
  {
    "id": "chk-7",
    "city": "Nuremberg",
    "title": "Heidelbeer-Glühwein",
    "desc": "Nuremberg's signature blueberry mulled wine at Hauptmarkt."
  },
  {
    "id": "chk-8",
    "city": "Nuremberg",
    "title": "Spin the Schöner Brunnen Brass Ring",
    "desc": "Spin the seamless brass ring 3 times for luck + watch 12:00 PM Männleinlaufen clock."
  },
  {
    "id": "chk-9",
    "city": "Nuremberg",
    "title": "Zwetschgenmännla Souvenir",
    "desc": "Traditional handmade chimney-sweep or figure crafted from dried prunes & walnuts."
  },
  {
    "id": "chk-10",
    "city": "Prague",
    "title": "Charles Bridge Dusk Gas-Lamp Stroll",
    "desc": "Enjoy the glowing bridge lanterns at leisure (note: Prague moved the costumed lamplighter to Jan 9–31, 2027)."
  },
  {
    "id": "chk-11",
    "city": "Prague",
    "title": "Svařák & Hot Medovina",
    "desc": "Czech citrus-spiced mulled wine and hot honey mead on Old Town Square."
  },
  {
    "id": "chk-12",
    "city": "Prague",
    "title": "Bramboráky & Charcoal-Spit Trdelník",
    "desc": "Crispy garlic-marjoram potato pancakes & piping-hot cinnamon walnut chimney cake."
  },
  {
    "id": "chk-13",
    "city": "Prague",
    "title": "Old Town Tree Show (:30) & Dec 24 Mass",
    "desc": "Half-hourly Cinderella tree light show (4:30–9:30 PM) + Dec 24 9:00 PM live Czech Christmas Mass."
  },
  {
    "id": "chk-14",
    "city": "Vienna",
    "title": "Dec 26 Vienna Market Evening",
    "desc": "Maria-Theresien-Platz before conservative 4 PM cutoff, then cathedral and Rathaus if time allows."
  },
  {
    "id": "chk-15",
    "city": "Vienna",
    "title": "Käsekrainer & Maroni",
    "desc": "Cheese-stuffed smoked sausage & hot roasted chestnuts in a two-pocket paper cone."
  },
  {
    "id": "chk-16",
    "city": "Vienna",
    "title": "Kaiserschmarren at Belvedere / Schönbrunn",
    "desc": "Fluffy shredded caramelized emperor's pancake with warm plum compote on Sun Dec 27."
  },
  {
    "id": "chk-17",
    "city": "Munich",
    "title": "Optional ChristkindlTram or Stachus Eiszauber",
    "desc": "Reserve the Dec 20 tram only if arrival permits, instead of another stop; otherwise enjoy the rink lights on your Old Town walk."
  },
  {
    "id": "chk-18",
    "city": "Prague",
    "title": "Vánočka Bread & Czech Cauldron Soup",
    "desc": "Try braided raisin-almond Vánočka & hot garlic (česnečka) or sauerkraut (zelňačka) soup."
  },
  {
    "id": "chk-19",
    "city": "Vienna",
    "title": "Choose a Vienna Souvenir Mug",
    "desc": "Ask about current designs and deposits. MAGMAG advertises a glass red boot at selected huts; Belvedere uses its own K&K mug."
  },
  {
    "id": "chk-20",
    "city": "Vienna",
    "title": "Selchfleischknödel, Bosna, Schaumrollen & Vanillekipferl",
    "desc": "Smoked-meat potato dumplings, spicy Bosna sausage roll, meringue pastry horns & vanilla crescents."
  },
  {
    "id": "chk-21",
    "city": "Munich",
    "title": "📱 Reels Pick: Alter Hof Winterhof or Bavarian Tavern",
    "desc": "Sip winemaker Glühwein at Alter Hof (open to 10 PM) or dine at Augustiner Klosterwirt / Weisses Bräuhaus im Tal."
  },
  {
    "id": "chk-22",
    "city": "Prague",
    "title": "📱 Reels Pick: Pork's Vodičkova, Café Louvre or U Kroka",
    "desc": "Crispy pork knuckle 4 mins from hotel, 1902 Café Louvre hot chocolate, or U Kroka svíčková (+ Wien Museum free terrace in Vienna!)."
  }
];

let map;
let markersLayer;
let routeLayer;
let currentCity = "all";
let currentMapMode = "leaflet";

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initMap();
  renderCitySidebar("all");
  initMobileMapPanelToggle();
  initDayFilters();
  initPfandCalculator();
  initChecklist();
  initMobileNavAndScrollSpy();
});

// 1. Countdown Timer to Dec 20, 2026
function initCountdown() {
  const target = new Date("2026-12-20T00:00:00+01:00").getTime();
  const update = () => {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMins = document.getElementById("cd-mins");
    if (elDays) elDays.textContent = days;
    if (elHours) elHours.textContent = hours;
    if (elMins) elMins.textContent = mins;
  };
  update();
  setInterval(update, 30000);
}

// 2. Interactive Leaflet + Google Map Hub
function initMap() {
  const mapEl = document.getElementById("leaflet-map");
  if (!mapEl || typeof L === "undefined") return;

  map = L.map("leaflet-map").setView(CITY_CONFIG.all.center, CITY_CONFIG.all.zoom);

  const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  });

  const esriStreetLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    }
  );

  const esriSatLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    }
  );

  osmLayer.addTo(map);
  L.control.layers(
    {
      "🗺️ Street Map (OpenStreetMap)": osmLayer,
      "🏙️ Detailed Atlas (Esri)": esriStreetLayer,
      "🛰️ Satellite View": esriSatLayer
    },
    null,
    { position: "topright" }
  ).addTo(map);

  markersLayer = L.layerGroup().addTo(map);
  routeLayer = L.layerGroup().addTo(map);

  updateMapMarkers("all");

  // City filter tabs
  document.querySelectorAll(".city-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".city-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      const city = btn.getAttribute("data-city");
      currentCity = city;
      renderCitySidebar(city);
      updateMapMarkers(city);
      if (CITY_CONFIG[city]) {
        updateGoogleMapEmbed(CITY_CONFIG[city].gmapQuery);
      }
    });
  });

  // Map mode toggle (Leaflet vs Embedded Google Map)
  document.querySelectorAll(".map-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-toggle-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-mode");
      switchMapMode(mode);
    });
  });
}

function initMobileMapPanelToggle() {
  const buttons = document.querySelectorAll(".mobile-map-view-btn");
  const hub = document.getElementById("map-hub-layout");
  if (!buttons.length || !hub) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-map-view");
      setMobileMapView(view);
    });
  });
}

function setMobileMapView(view) {
  const hub = document.getElementById("map-hub-layout");
  if (!hub) return;
  hub.setAttribute("data-mobile-view", view);
  document.querySelectorAll(".mobile-map-view-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-map-view") === view);
  });
  if (view === "canvas" && map) {
    setTimeout(() => map.invalidateSize(), 120);
  }
}

function switchMapMode(mode) {
  currentMapMode = mode;
  const leafletEl = document.getElementById("leaflet-map");
  const gmapEl = document.getElementById("gmap-frame-container");
  if (mode === "gmap") {
    leafletEl.style.display = "none";
    gmapEl.style.display = "block";
  } else {
    leafletEl.style.display = "block";
    gmapEl.style.display = "none";
    if (map) {
      setTimeout(() => map.invalidateSize(), 100);
    }
  }
}

function updateGoogleMapEmbed(query) {
  const iframe = document.getElementById("gmap-iframe");
  if (iframe) {
    iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(query.replace(/\+/g, " "))}&output=embed`;
  }
}

function getMarkerColor(type) {
  switch (type) {
    case "hotel": return "#1d4ed8";
    case "transit": return "#d97706";
    case "landmark": return "#15803d";
    default: return "#9b2226";
  }
}

function updateMapMarkers(city) {
  if (!map || !markersLayer || !routeLayer) return;
  markersLayer.clearLayers();
  routeLayer.clearLayers();

  const filtered = city === "all" ? POIS : POIS.filter((p) => p.city === city);
  const bounds = [];

  filtered.forEach((poi) => {
    const color = getMarkerColor(poi.type);
    const iconHtml = `<div style="
      background:${color};
      color:#fff;
      width:28px;
      height:28px;
      border-radius:50%;
      border:3px solid #fff;
      box-shadow:0 2px 8px rgba(0,0,0,0.35);
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:13px;
      font-weight:bold;
    ">${poi.type === "hotel" ? "🏨" : poi.type === "transit" ? "🚆" : "🎄"}</div>`;

    const customIcon = L.divIcon({
      html: iconHtml,
      className: "custom-map-pin",
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });

    const marker = L.marker(poi.coords, { icon: customIcon });
    marker.bindPopup(`
      <div style="min-width:210px;max-width:260px;font-family:'Inter',sans-serif;">
        <div style="font-size:11px;font-weight:700;color:${color};text-transform:uppercase;margin-bottom:2px;">${poi.typeLabel}</div>
        <div style="font-size:14px;font-weight:700;margin-bottom:4px;color:#102820;">${poi.name}</div>
        <div style="font-size:12px;color:#57534e;margin-bottom:4px;"><strong>Details:</strong> ${poi.hours}</div>
        <div style="font-size:12px;color:#9b2226;font-weight:600;margin-bottom:8px;">${poi.alert}</div>
        ${poi.sourceUrl ? `<p><a href="${poi.sourceUrl}" target="_blank" rel="noopener">Official venue hours ↗</a></p>` : ""}
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <a href="${poi.dirFromHotel}" target="_blank" rel="noopener" style="background:#9b2226;color:#fff;padding:5px 9px;border-radius:5px;text-decoration:none;font-size:11px;font-weight:600;">🚶 Directions</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${poi.gmapSearch}" target="_blank" rel="noopener" style="background:#1b4332;color:#fff;padding:5px 9px;border-radius:5px;text-decoration:none;font-size:11px;font-weight:600;">📍 Google Maps</a>
        </div>
      </div>
    `);
    markersLayer.addLayer(marker);
    bounds.push(poi.coords);
  });

  // Draw walking loop polyline if single city is selected
  if (city !== "all" && CITY_CONFIG[city] && CITY_CONFIG[city].routeCoords) {
    const polyline = L.polyline(CITY_CONFIG[city].routeCoords, {
      color: "#9b2226",
      weight: 4,
      opacity: 0.8,
      dashArray: "8, 8"
    });
    routeLayer.addLayer(polyline);
  }

  if (city === "all") {
    map.setView(CITY_CONFIG.all.center, CITY_CONFIG.all.zoom);
  } else if (bounds.length > 0) {
    map.fitBounds(bounds, { padding: [35, 35], maxZoom: 15 });
  }
}

function renderCitySidebar(city) {
  const listEl = document.getElementById("poi-list");
  const routesEl = document.getElementById("walking-routes-list");
  if (!listEl || !routesEl) return;

  const filtered = city === "all" ? POIS : POIS.filter((p) => p.city === city);
  const countEl = document.getElementById("mobile-poi-count");
  if (countEl) countEl.textContent = filtered.length;

  listEl.innerHTML = filtered
    .map((poi) => {
      const tagClass =
        poi.type === "hotel"
          ? "tag-hotel"
          : poi.type === "transit"
          ? "tag-transit"
          : poi.type === "landmark"
          ? "tag-landmark"
          : "tag-market";
      return `
        <div class="poi-item" data-id="${poi.id}">
          <div class="poi-item-header">
            <h4>${poi.name}</h4>
            <span class="poi-type-tag ${tagClass}">${poi.typeLabel}</span>
          </div>
          <div class="poi-meta">${poi.hours}</div>
          <div class="poi-meta" style="color:#9b2226;font-weight:600;">${poi.alert}</div>
          ${poi.sourceUrl ? `<div class="poi-meta"><a href="${poi.sourceUrl}" target="_blank" rel="noopener">Official venue hours ↗</a></div>` : ""}
          <div class="poi-actions">
            <button type="button" class="btn-map" onclick="focusPoi('${poi.id}')">🎯 Focus on Map</button>
            <a href="${poi.dirFromHotel}" target="_blank" rel="noopener" class="btn-directions">🚶 Google Maps Directions</a>
          </div>
        </div>
      `;
    })
    .join("");

  // Walking routes box
  const loops =
    city === "all"
      ? [
          ...CITY_CONFIG.munich.walkingLoops.slice(0, 1),
          ...CITY_CONFIG.nuremberg.walkingLoops.slice(0, 1),
          ...CITY_CONFIG.prague.walkingLoops.slice(0, 1),
          ...CITY_CONFIG.vienna.walkingLoops.slice(0, 1),
          ...CITY_CONFIG.scotland.walkingLoops.slice(0, 1)
        ]
      : CITY_CONFIG[city].walkingLoops;

  routesEl.innerHTML = loops
    .map(
      (loop) => `
      <a href="${loop.url}" target="_blank" rel="noopener" class="route-link-card">
        <span>🗺️ ${loop.title}</span>
        <span>↗</span>
      </a>
    `
    )
    .join("");
}

window.focusPoi = function (poiId) {
  const poi = POIS.find((p) => p.id === poiId);
  if (!poi) return;

  // Ensure the target POI's city markers are rendered on the map
  if (currentCity !== "all" && currentCity !== poi.city) {
    const cityBtn = document.querySelector(`.city-tab-btn[data-city="${poi.city}"]`);
    if (cityBtn) cityBtn.click();
  }

  // On mobile, ensure the map canvas tab is visible rather than hidden behind the pin list
  setMobileMapView("canvas");
  updateGoogleMapEmbed(poi.gmapSearch);

  document.querySelectorAll(".poi-item").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-id") === poiId);
  });

  if (currentMapMode === "leaflet" && map) {
    setTimeout(() => {
      map.invalidateSize();
      map.setView(poi.coords, 16);
      markersLayer.eachLayer((layer) => {
        const latLng = layer.getLatLng();
        if (
          Math.abs(latLng.lat - poi.coords[0]) < 0.0001 &&
          Math.abs(latLng.lng - poi.coords[1]) < 0.0001
        ) {
          layer.openPopup();
        }
      });
    }, 80);
  }

  const targetEl =
    window.innerWidth && window.innerWidth <= 980
      ? document.getElementById("map-canvas-anchor") || document.getElementById("maps-section")
      : document.getElementById("maps-section");
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

window.selectCityOnMap = function (cityKey) {
  setMobileMapView("canvas");
  const btn = document.querySelector(`.city-tab-btn[data-city="${cityKey}"]`);
  if (btn) btn.click();
  const targetEl =
    window.innerWidth && window.innerWidth <= 980
      ? document.getElementById("map-canvas-anchor") || document.getElementById("maps-section")
      : document.getElementById("maps-section");
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// 3. Day-by-Day Itinerary Filter + Today Helper + Mobile Day Card Collapse
function initDayFilters() {
  const buttons = document.querySelectorAll(".day-btn");
  const cards = document.querySelectorAll(".day-card");

  const applyFilter = (filter, shouldScrollBtn = true) => {
    buttons.forEach((b) => {
      const active = b.getAttribute("data-day") === filter;
      b.classList.toggle("active", active);
      if (active && shouldScrollBtn && b.scrollIntoView) {
        b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
    cards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-day") === filter) {
        card.style.display = "block";
        if (filter !== "all") {
          card.classList.remove("is-collapsed");
        }
      } else {
        card.style.display = "none";
      }
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-day"), true);
    });
  });

  // Allow collapsing/expanding individual day cards when browsing "All Days"
  cards.forEach((card) => {
    const header = card.querySelector(".day-card-header");
    if (!header) return;
    header.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      card.classList.toggle("is-collapsed");
    });
  });

  // Smart "Today / Next Trip Day" detector (Dec 20–31, 2026)
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  let targetDayKey = "dec20";
  let isLiveTripDay = false;

  if (year === 2026 && month === 12 && day >= 20 && day <= 31) {
    isLiveTripDay = true;
    targetDayKey = day >= 28 ? "dec28" : `dec${day}`;
    const todayBtn = document.querySelector(`.day-btn[data-day="${targetDayKey}"]`);
    if (todayBtn && !todayBtn.textContent.includes("Today")) {
      todayBtn.innerHTML += ' <span class="today-pill">Today</span>';
    }
  }

  const jumpBtn = document.getElementById("jump-today-btn");
  if (jumpBtn) {
    jumpBtn.textContent = isLiveTripDay ? "📍 Show Today's Plan" : "📍 Jump to Day 1 (Dec 20)";
    jumpBtn.addEventListener("click", () => {
      applyFilter(targetDayKey, true);
      const section = document.getElementById("itinerary-section");
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const expandAllBtn = document.getElementById("toggle-all-days-btn");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      applyFilter("all", false);
      const anyOpen = Array.from(cards).some((c) => !c.classList.contains("is-collapsed"));
      cards.forEach((c) => c.classList.toggle("is-collapsed", anyOpen));
      expandAllBtn.textContent = anyOpen ? "➕ Expand All Days" : "➖ Compact Day Headers";
    });
  }
}

// 4. Interactive Pfand (Mug Deposit) & Cash Calculator for 4 Adults
function initPfandCalculator() {
  const roundsInput = document.getElementById("calc-rounds");
  const snacksInput = document.getElementById("calc-snacks");
  const keepMugsInput = document.getElementById("calc-keep");
  if (!roundsInput || !snacksInput || !keepMugsInput) return;

  const updateCalc = () => {
    const rounds = parseInt(roundsInput.value, 10);
    const snacks = parseInt(snacksInput.value, 10);
    const keepMugs = parseInt(keepMugsInput.value, 10);

    document.getElementById("val-rounds").textContent = `${rounds} round${rounds > 1 ? "s" : ""} (4 mugs/round)`;
    document.getElementById("val-snacks").textContent = `${snacks} snack/food stop${snacks > 1 ? "s" : ""}`;
    document.getElementById("val-keep").textContent = `${keepMugs} souvenir mug${keepMugs === 1 ? "" : "s"}`;

    const drinkCost = rounds * 4 * 5.5; // ~€5.50 per Glühwein
    const pfandFloat = 4 * 4.5; // €4.50 deposit per mug needed in pocket for a round
    const keptMugCost = keepMugs * 4.5;
    const foodCost = snacks * 4 * 6.5; // ~€6.50 per person per snack stop
    const totalDaily = drinkCost + foodCost + keptMugCost;
    const finalRefund = Math.max(0, pfandFloat - keptMugCost);
    const upfrontPocketCash = Math.ceil(drinkCost + foodCost + pfandFloat);

    document.getElementById("res-drinks").textContent = `€${drinkCost.toFixed(0)} EUR`;
    document.getElementById("res-pfand").textContent = `€${pfandFloat.toFixed(0)} EUR upfront (final refund €${finalRefund.toFixed(2)})`;
    document.getElementById("res-food").textContent = `€${foodCost.toFixed(0)} EUR`;
    document.getElementById("res-total").textContent = `€${upfrontPocketCash} EUR in pocket (Net spent: €${totalDaily.toFixed(2)})`;
  };

  roundsInput.addEventListener("input", updateCalc);
  snacksInput.addEventListener("input", updateCalc);
  keepMugsInput.addEventListener("input", updateCalc);
  updateCalc();
}

// 5. Interactive Must-Eat & Souvenir Checklist (Backed by checklist.json + localStorage + GitHub API Sync)
const GITHUB_REPO = "jasmah/christmas_market_2026";
const GITHUB_BRANCH = "main";
const CHECKLIST_FILE_PATH = "checklist.json";

function initChecklist() {
  const container = document.getElementById("checklist-container");
  if (!container) return;

  let itemsList = [...CHECKLIST_ITEMS];
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("xmas2026_checklist") || "{}");
  } catch (e) {
    saved = {};
  }

  // Pre-fill GitHub token input if saved in browser localStorage
  const tokenInput = document.getElementById("gh-token-input");
  if (tokenInput) {
    const existingToken = localStorage.getItem("xmas2026_gh_token") || "";
    if (existingToken) tokenInput.value = existingToken;
  }

  const setStatus = (msg, isError = false) => {
    const statusEl = document.getElementById("checklist-sync-status");
    if (statusEl) {
      statusEl.innerHTML = msg;
      statusEl.style.color = isError ? "#991b1b" : "var(--forest-dark)";
    }
  };

  // Check if URL has ?done=chk-1,chk-2 share parameter
  const urlParams = new URLSearchParams(window.location.search);
  const doneParam = urlParams.get("done");
  if (doneParam !== null) {
    const ids = doneParam.split(",").map((s) => s.trim()).filter(Boolean);
    saved = {};
    ids.forEach((id) => {
      saved[id] = true;
    });
    try {
      localStorage.setItem("xmas2026_checklist", JSON.stringify(saved));
    } catch (e) {}
    setStatus("🔗 Synced checklist from shared family URL link!");
  }

  const render = () => {
    container.innerHTML = itemsList
      .map((item) => {
        const isChecked = !!saved[item.id];
        return `
        <label class="check-card ${isChecked ? "checked" : ""}" for="${item.id}">
          <input type="checkbox" id="${item.id}" ${isChecked ? "checked" : ""} onchange="toggleCheck('${item.id}')" />
          <div class="check-card-text">
            <span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;color:#9b2226;">${item.city}</span>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </label>
      `;
      })
      .join("");

    const count = itemsList.filter((i) => !!saved[i.id]).length;
    const counterEl = document.getElementById("checklist-progress");
    if (counterEl) {
      counterEl.textContent = `${count} / ${itemsList.length} Completed`;
    }
  };

  const buildChecklistPayload = () => {
    return {
      updatedAt: new Date().toISOString(),
      repo: GITHUB_REPO,
      branch: GITHUB_BRANCH,
      items: itemsList.map((item) => ({
        id: item.id,
        city: item.city,
        title: item.title,
        desc: item.desc,
        checked: !!saved[item.id]
      }))
    };
  };

  // Fetch checklist.json from repository (supports both local/GitHub Pages & live GitHub API)
  const loadFromRepoJson = async (forceOverwriteLocal = false) => {
    try {
      setStatus("⏳ Reading <code>checklist.json</code> from repository…");
      const res = await fetch(`./${CHECKLIST_FILE_PATH}?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data && Array.isArray(data.items)) {
        itemsList = data.items.map((item) => ({
          id: item.id,
          city: item.city,
          title: item.title,
          desc: item.desc,
          checked: !!item.checked
        }));

        const hasLocalChanges = localStorage.getItem("xmas2026_checklist_dirty") === "true";
        if (forceOverwriteLocal || (!hasLocalChanges && doneParam === null)) {
          saved = {};
          itemsList.forEach((item) => {
            if (item.checked) saved[item.id] = true;
          });
          localStorage.setItem("xmas2026_checklist", JSON.stringify(saved));
          localStorage.setItem("xmas2026_checklist_dirty", "false");
        }
        const stamp = data.updatedAt ? new Date(data.updatedAt).toLocaleString() : "latest";
        setStatus(
          `✅ Loaded <code>checklist.json</code> (Repo updated: ${stamp})${
            hasLocalChanges && !forceOverwriteLocal ? " • Unsaved local edits on this device" : ""
          }`
        );
        render();
      }
    } catch (err) {
      setStatus("📱 Using local browser checklist (<code>checklist.json</code> offline fallback).");
      render();
    }
  };

  window.toggleCheck = function (id) {
    saved[id] = !saved[id];
    try {
      localStorage.setItem("xmas2026_checklist", JSON.stringify(saved));
      localStorage.setItem("xmas2026_checklist_dirty", "true");
    } catch (e) {}
    setStatus("✏️ Saved on this device • Click <strong>☁️ Save to GitHub (checklist.json)</strong> to update repo for everyone.");
    render();
  };

  window.reloadChecklistFromRepo = function () {
    loadFromRepoJson(true);
  };

  window.downloadChecklistJson = function () {
    const payload = buildChecklistPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "checklist.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus("📥 Downloaded updated <code>checklist.json</code>! Commit this file to your repo to update the default state.");
  };

  window.copyChecklistShareLink = function () {
    const checkedIds = itemsList.filter((i) => !!saved[i.id]).map((i) => i.id).join(",");
    const shareUrl = `${window.location.origin}${window.location.pathname}?done=${encodeURIComponent(checkedIds)}#checklist-section`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setStatus("🔗 Copied family sync link to clipboard! Paste it into your family chat.");
      });
    } else {
      window.prompt("Copy this family checklist sync link:", shareUrl);
    }
  };

  window.toggleGithubTokenBox = function () {
    const box = document.getElementById("github-token-box");
    if (box) {
      box.style.display = box.style.display === "none" ? "block" : "none";
    }
  };

  window.saveGithubToken = function () {
    const input = document.getElementById("gh-token-input");
    if (!input || !input.value.trim()) {
      setStatus("⚠️ Please paste a valid GitHub Personal Access Token first.", true);
      return;
    }
    localStorage.setItem("xmas2026_gh_token", input.value.trim());
    setStatus("🔑 GitHub token saved privately in this browser! You can now click <strong>☁️ Save to GitHub (checklist.json)</strong>.");
  };

  window.clearGithubToken = function () {
    localStorage.removeItem("xmas2026_gh_token");
    const input = document.getElementById("gh-token-input");
    if (input) input.value = "";
    setStatus("🗑️ Cleared GitHub token from this browser.");
  };

  window.saveChecklistToGitHub = async function () {
    const token = localStorage.getItem("xmas2026_gh_token");
    if (!token) {
      const box = document.getElementById("github-token-box");
      if (box) box.style.display = "block";
      setStatus("🔑 To save directly to <code>checklist.json</code> on GitHub, paste your GitHub token in the setup box below (or use <strong>📥 Download checklist.json</strong>).", true);
      return;
    }

    try {
      setStatus("☁️ Committing updated <code>checklist.json</code> to GitHub repo…");
      const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${CHECKLIST_FILE_PATH}`;
      const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`
      };

      // 1. Get current file SHA from GitHub
      let sha = undefined;
      const getRes = await fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, { headers, cache: "no-store" });
      if (getRes.ok) {
        const fileMeta = await getRes.json();
        sha = fileMeta.sha;
      }

      // 2. Encode UTF-8 JSON to Base64
      const payloadJson = JSON.stringify(buildChecklistPayload(), null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(payloadJson)));

      const count = itemsList.filter((i) => !!saved[i.id]).length;
      const putBody = {
        message: `Update checklist.json (${count}/${itemsList.length} completed)`,
        content: base64Content,
        branch: GITHUB_BRANCH
      };
      if (sha) putBody.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          ...headers,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(putBody)
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `GitHub API returned ${putRes.status}`);
      }

      localStorage.setItem("xmas2026_checklist_dirty", "false");
      setStatus(`✅ Saved directly to <code>checklist.json</code> in <code>${GITHUB_REPO}</code> (${count}/${itemsList.length} checked)!`);
    } catch (err) {
      setStatus(`❌ GitHub save failed: ${err.message}. Check your token permissions (Contents: Read & write).`, true);
    }
  };

  render();
  loadFromRepoJson(false);
}

// 6. Responsive Mobile Navigation Drawer, Bottom Tab Scroll-Spy & Back-to-Top
function initMobileNavAndScrollSpy() {
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("primary-nav-links");

  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", () => {
      const willOpen = !navLinks.classList.contains("is-open");
      navLinks.classList.toggle("is-open", willOpen);
      menuBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Active section scroll-spy across desktop top navbar & mobile bottom tab bar
  const sectionIds = [
    "alerts-section",
    "maps-section",
    "itinerary-section",
    "cities-section",
    "cash-section",
    "checklist-section",
    "tips-section",
    "trip-logistics"
  ];
  const allNavAnchors = document.querySelectorAll('.nav-links a[href^="#"], .mobile-bottom-nav a[href^="#"]');

  if (typeof IntersectionObserver !== "undefined" && allNavAnchors.length) {
    const setActiveHash = (id) => {
      const targetHref = `#${id}`;
      allNavAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === targetHref);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(entry.target.id);
          }
        });
      },
      { rootMargin: "-22% 0px -65% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // Floating Back-to-Top button
  const topBtn = document.getElementById("back-to-top");
  if (topBtn && typeof window.addEventListener === "function") {
    window.addEventListener(
      "scroll",
      () => {
        topBtn.classList.toggle("visible", window.scrollY > 550);
      },
      { passive: true }
    );
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
