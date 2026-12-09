// Savior plan – English version. Same structure and order as data.js (Spanish).
// Item type: t = task, h = hideout, c = timer/craft to leave running
window.DATA = window.DATA || {};
window.DATA.en = {};
window.DATA.en.PLAN = [
  {
    fase: "Tour",
    min: "Mechanic unlocked (Factory open). Accidental Witness started.",
    items: [
      ["t", "Ground Zero: extract via Klimov Street"],
      ["t", "Therapist: hand over 250,000 ₽ → unlocks Streets"],
      ["t", "Interchange (survive once or visit 3 times) → Ragman → Skier + Customs"],
      ["t", "Customs (survive or 3 visits) + 5 FIR building materials → Skier"],
      ["t", "Customs: scribbled white car in the dorms courtyard → starts Accidental Witness"],
      ["h", "Generator 1, Security 1, Vents 1, Workbench 1"]
    ],
    nota: "Keep FIR: Toolsets, PCBs and rechargeable batteries (Prapor asks for them on day 4). 1st vehicle extract per map as PMC = +0.2 Fence karma."
  },
  {
    fase: "Tour + Falling Skies",
    min: "Peacekeeper and Shoreline unlocked. Falling Skies active and plane located.",
    items: [
      ["t", "Factory (survive or 3 visits) + 2 FIR weapons → Mechanic → Prapor + Woods"],
      ["t", "Woods: 3 kills + survive (or 3 visits) → Skier → Peacekeeper + Shoreline"],
      ["t", "Ask Mechanic about the plane → Falling Skies starts"],
      ["t", "Locate the plane (east side of Woods)"],
      ["t", "Shoreline: locate the Terminal entrance and use the intercom"],
      ["h", "Gather Intelligence Center 1 items (power cord, intelligence folder, topographic survey maps, factory plan map, working LCD)"]
    ],
    nota: "Start Prapor's tasks: you need 0.70 rep for LL2."
  },
  {
    fase: "Tour",
    min: "Reserve and Lighthouse unlocked. Level 6+.",
    items: [
      ["t", "Shoreline (survive or 3 visits) + 5 PMC dogtags to Prapor → Reserve"],
      ["t", "8,000 USD to Mechanic → Lighthouse"],
      ["t", "Prapor tasks until LL2 (level 6 + 0.70 rep)"],
      ["t", "Start the BTR chain: A Helping Hand / Shipping Delay – Part 1"],
      ["h", "Intelligence Center 1 (instant)"]
    ],
    nota: "NEVER do «Choose Your Friends Wisely» (Skier): it breaks the Savior route."
  },
  {
    fase: "Falling Skies",
    min: "Prapor LL2. Items handed to Prapor and 3–5 h timer running.",
    items: [
      ["t", "Ask Prapor, Therapist, Skier, Mechanic and Jaeger about the plane"],
      ["t", "(Opt.) 2,000 USD to Therapist to learn which G-Wagon it is"],
      ["t", "G-Wagon flash drive (next to Tunnel, Shoreline) → Prapor"],
      ["c", "⏱ 30 min → back to Prapor"],
      ["t", "Plane's flight recorder (Woods) → stash it in the island house (Shoreline)"],
      ["t", "Prapor: 3 FIR rechargeable batteries, 5 FIR PCBs, 2 FIR Toolsets"],
      ["c", "⏱ 3–5 h (Prapor)"]
    ],
    nota: "If you don't have Jaeger yet, unlock him now (also needed for The Labyrinth)."
  },
  {
    fase: "Falling Skies → The Ticket",
    min: "Armored case KEPT. Kerman contacted through the IC.",
    items: [
      ["t", "Chairman's house (Shoreline): transcript + Elektronik's flash drive → Prapor"],
      ["c", "⏱ 1–3 h → say YES, you read the transcript"],
      ["t", "Armored case (behind the cockpit) + note from Kerman (pilot seat)"],
      ["t", "DECISION: KEEP THE CASE (Just Business)"],
      ["t", "IC1 → talk to Kerman"],
      ["c", "⏱ 2–6 h → Prapor → Kerman"]
    ],
    nota: "Keep the transcript: it's minor evidence (optional)."
  },
  {
    fase: "Tour (Labs) + The Ticket",
    min: "Labs unlocked. Jammer obtained and case craft (25 h) STARTED.",
    items: [
      ["t", "Ask Mechanic for help opening the case"],
      ["t", "Labs access keycard → transit from Streets (Klimova 16A) or Factory"],
      ["t", "Labs: management office (O21), server room, drainage exit (Tour)"],
      ["t", "FIR Experimental signal jammer (left glass lab, R21 «Cat» or R16)"],
      ["c", "⏱ Armored case craft on Workbench 1: 25 h (needs power)"]
    ],
    nota: "Keep fuel in the generator. Aim for level 15 (flea market) asap."
  },
  {
    fase: "Accidental Witness",
    min: "Accidental Witness done: «Audio tape with incriminating evidence» (evidence 1).",
    items: [
      ["t", "Customs: note on Kozlov's door (dorm 110) + ask about Anastasia"],
      ["t", "Streets: accomplice's apartment (Zmeisky 3 key), read documents and survive"],
      ["t", "Skier → Ragman → Anastasia's apartment, Chekannaya 13 mailbox, ambush"],
      ["t", "Customs: Reshala's bunkhouse (key)"],
      ["t", "Shoreline: Kozlov's hideout → tape in the flower bed"]
    ],
    nota: "Keep pushing the BTR chain between raids."
  },
  {
    fase: "The Ticket",
    min: "Kerman ACCEPTED. Master keycard in hand and ≥30 min total spent in Labs.",
    items: [
      ["t", "Unpack the case (Kruglov RFID, colored keycard, 2 Labs access, euros)"],
      ["t", "Read the RFID card manual (Handbook)"],
      ["t", "Kerman: ACCEPT his offer (point of no return)"],
      ["t", "Buy a Labs keycard (Black) with ≥2 uses"],
      ["t", "Labs: Kruglov's safe (R22) → master keycard + Blank RFID"],
      ["t", "Survive 30 min total in Labs (the objective fails on purpose)"],
      ["c", "⏱ Mechanic: 6–12 h"]
    ],
    nota: "The Black keycard loses no use on Ms. A.'s safe."
  },
  {
    fase: "The Ticket + Ms. A.",
    min: "Activated Kruglov's RFID craft STARTED. Ms. A. transcript obtained (evidence 2).",
    items: [
      ["t", "Mechanic: hand over 40 Physical Bitcoins → Elektronik's key"],
      ["t", "Streets: Elektronik's apartment (Klimova 14A), encryption device under the table"],
      ["c", "⏱ Activated Kruglov's RFID craft in IC1: 23 h 30"],
      ["t", "Streets: Cardinal key + Black keycard → safe → Transcript of conversation with Ms. A."]
    ],
    nota: "Buy the Bitcoins on the flea market: the farm is far too slow."
  },
  {
    fase: "They Are Already Here",
    min: "TAAH up to Arshavin's (damaged) key. IC2 built.",
    items: [
      ["t", "Start: note in Dorm 314 (Customs), Reserve marked rooms, Woods circle or Shoreline island"],
      ["t", "Streets: victim's apartment (tape 1 and book)"],
      ["t", "Mechanic → kill a Cultist priest"],
      ["t", "Lighthouse: chalet + Arshavin's damaged key"],
      ["t", "Woods: cultists' house · Shoreline: repair the Sordi tower (Toolset)"],
      ["h", "IC2 (1 h)"]
    ],
    nota: "IC2 lets you craft Labs access, Blue Folders and the UHF RFID Reader."
  },
  {
    fase: "The Ticket + TAAH",
    min: "Card swiped at the intercom and «yes» to Kerman. ARRS system specifications received (evidence 3).",
    items: [
      ["t", "Swipe the Activated Kruglov's RFID at the Terminal intercom (Shoreline)"],
      ["t", "Kerman: AGREE to dig up dirt on TerraGroup (2nd point of no return)"],
      ["c", "⏱ Restored Arshavin pass craft in IC1: 3 h 30"],
      ["t", "Interchange, ARRS station: power, cooling, flash drive, extract"],
      ["t", "2nd raid: backup settings, collect flash drive, extract → Mechanic"],
      ["h", "Security 3 and Vents 3"]
    ],
    nota: ""
  },
  {
    fase: "Blue Fire + BTR",
    min: "Item #1156 specification (evidence 4). The Price of Independence done (BTR 0.4).",
    items: [
      ["t", "Start: EMERCOM leaflet (Woods/Interchange) → Mechanic"],
      ["t", "Streets: device fragment (LexOs closed section or Chekannaya 13 marked room) → Mechanic"],
      ["t", "Labs: plant the hacking device in the server room"],
      ["t", "Item 1156 note → Rus Post office (Streets) → car key → specification"],
      ["t", "Finish the BTR chain up to The Price of Independence"],
      ["h", "Generator 3 (16 h) and Workbench 3"]
    ],
    nota: "Fence karma ≥ 2.5 (suggested target)."
  },
  {
    fase: "The Labyrinth + Hideout",
    min: "IC3 and Solar Power UNDER CONSTRUCTION. Jaeger timer running. The Unheard started.",
    items: [
      ["t", "Shoreline: transit to The Labyrinth (resort west wing basement, Knossos LLC key)"],
      ["t", "Ask the traders about the facility"],
      ["c", "⏱ Jaeger: 12–24 h (2 Labrys keycards by mail)"],
      ["t", "The Unheard: note on Streets (security post or TerraGroup office)"],
      ["h", "Start IC3 (24 h)"],
      ["h", "Start Solar Power 1 (72 h)"]
    ],
    nota: "If Solar Power is late, the WHOLE ending is late."
  },
  {
    fase: "The Labyrinth + Unheard",
    min: "Labyrinth facility research report (evidence 5). Hard drive printout craft started.",
    items: [
      ["t", "Labyrinth: BEAR traces, locked office (Observation room key), listen to the tape → Jaeger"],
      ["t", "Shoreline: report on the shore next to the pier (pillar base)"],
      ["t", "Unheard: Labs (fax, containment zone document, A.P. tapes 1 and 2 in R16)"],
      ["t", "Unheard: Factory (transport log) + Rzhevsky's car → hard drive"],
      ["c", "⏱ Hard drive printout craft: 5 h 30"]
    ],
    nota: ""
  },
  {
    fase: "The Unheard",
    min: "Fuel catalyst test report (evidence 6). A.P. flash drive + 5,000,000 ₽ handed to Mechanic.",
    items: [
      ["t", "Factory: TerraGroup storage keycard room → Fuel catalyst test report"],
      ["t", "Health resort: A.P.'s room → corporate apartment key + Sliderkey"],
      ["c", "⏱ Decrypt Sliderkey in IC1: 5 h 30"],
      ["t", "Mechanic: 5,000,000 ₽ + flash drive"],
      ["c", "⏱ Elektronik: 1 h 30"],
      ["c", "⏱ A.P. GREEN keycard craft: 2 h 45"],
      ["t", "IC3 ready → start handing major evidence to Kerman"]
    ],
    nota: "A.P.'s blue and red keycards are false leads."
  },
  {
    fase: "The Unheard + Boreas",
    min: "Document mentioning the Warden (evidence 7). Transport to the icebreaker arranged.",
    items: [
      ["t", "Streets: A.P.'s apartment (Cardinal) → hidden room → Warden document"],
      ["t", "Boreas: distress signal (IC3 radio) → Mechanic"],
      ["t", "Woods: repair the tower equipment (Toolset) → Paradigm directive (Lighthouse, north warehouse)"],
      ["t", "Prapor: 3 FIR military power filters + AMG-10 fluid"],
      ["t", "BTR: return to hideout → back to the BTR → Mechanic"]
    ],
    nota: "Hovercraft: Sudak-Tudak marine repair kit, green flare and 2,400 €."
  },
  {
    fase: "Boreas",
    min: "On the icebreaker: compartment C-1 open and hard drives collected.",
    items: [
      ["t", "Hovercraft (Shoreline or Lighthouse) → Icebreaker"],
      ["t", "Engine room (keycard in level 1 medbay) → SZ-1 → superstructure"],
      ["t", "Level 6 code door (scientist + Mechanic)"],
      ["t", "BBQ-S43 torch (level 3 kitchen) → bridge hatch → C-1 (keycard on level 9)"],
      ["h", "Solar Power finished"]
    ],
    nota: "Better as a duo: Black Division + The Wedge."
  },
  {
    fase: "Boreas + Kerman",
    min: "8 major evidence DELIVERED and confirmed → Alpha-1. Fence karma ≥ 4.0.",
    items: [
      ["t", "Mechanic: drives + 3 FIR Ultralink + 4 FIR Memento RAM + 2 FIR Gigachad → archive data (evidence 8)"],
      ["t", "Hand Kerman the missing evidence (8 total)"],
      ["t", "Confirm with Kerman → Secure container Alpha-1"],
      ["c", "⏱ Fence contacts you: 12–24 h"]
    ],
    nota: "After confirming, minor evidence (optional) can no longer be handed in."
  },
  {
    fase: "Fence's assignments",
    min: "Flash drive with Kerman's hash codes received. Final card craft STARTED.",
    items: [
      ["t", "Keep Fence karma above 4.0 the whole time"],
      ["t", "Woods: extract via Friendship Bridge (co-op) WITHOUT killing Scavs or Goons"],
      ["t", "Reserve: extract via Scav Lands (co-op) with the same rules"],
      ["t", "BTR 0.4 → Fence → flash drive by mail"],
      ["c", "⏱ Reprogrammed RFID (Kerman) craft in IC1: 5 h 30"]
    ],
    nota: "Bring smoke grenades to lure Scavs into the co-op extract."
  },
  {
    fase: "Buffer + prep",
    min: "Kerman card + Alpha-1 in the quest inventory. ≥5 spare Blank RFIDs.",
    items: [
      ["t", "Collect the card"],
      ["t", "Finish any late objectives"],
      ["t", "Farm Blank RFIDs (marked rooms, Scavs, bosses, Kruglov's office)"],
      ["t", "Prepare the Terminal kit (Toolset, meds, ammo)"]
    ],
    nota: "Each failed attempt = 1 Blank RFID + 5 h 30 craft."
  }
];

window.DATA.en.TERMINAL = {
  fase: "Terminal",
  items: [
    "Shoreline intercom between 21:00 and 06:00 (in-game time), no weapon in hand",
    "Alpha-1 in the quest inventory",
    "Armory (key on dead soldiers or on the table) → gear + Alpha-1",
    "Black Division keycard: weapon box on the tipped-over ATM (MS building)",
    "Admin building (D3) → door with the keycard",
    "Fuel depot gate: SZ-1 or Elite Strength",
    "Solo: panel 9 or 10 (with Toolset) → drain the pumping station → pier key",
    "Pier door → 3 min to reach the Zubr boat"
  ],
  nota: "If it fails: new card (5 h 30 + 1 Blank RFID). If you die with the Alpha-1, a new one is mailed to you."
};

window.DATA.en.EVIDENCIAS = [
  ["Audio tape with incriminating evidence", "Accidental Witness"],
  ["Transcript of conversation with Ms. A.", "—"],
  ["ARRS system specifications", "They Are Already Here"],
  ["Item #1156 specification", "Blue Fire"],
  ["Labyrinth facility research report", "The Labyrinth"],
  ["Fuel catalyst test report", "The Unheard"],
  ["Document mentioning the Warden", "The Unheard"],
  ["Icebreaker archive data", "Boreas"]
];

window.DATA.en.TIMERS = [
  ["G-Wagon → Prapor", "30 min"],
  ["Items → Prapor", "3–5 h"],
  ["Transcript → Prapor", "1–3 h"],
  ["Kerman contacts you", "2–6 h"],
  ["Open armored case (WB1)", "25 h"],
  ["Mechanic (encryption device)", "6–12 h"],
  ["Activated Kruglov's RFID (IC1)", "23 h 30"],
  ["Fence after confirming evidence", "12–24 h"],
  ["Final Kerman card (IC1)", "5 h 30"],
  ["IC1 / IC2 / IC3", "0 / 1 h / 24 h"],
  ["Generator 3", "16 h"],
  ["Solar Power 1", "72 h"],
  ["Jaeger (Labrys keycards)", "12–24 h"],
  ["Hard drive printout (IC1)", "5 h 30"],
  ["Decrypt Sliderkey (IC1)", "5 h 30"],
  ["Elektronik (Unheard)", "1 h 30"],
  ["A.P. green keycard (IC1)", "2 h 45"],
  ["Restored Arshavin pass (IC1)", "3 h 30"],
  ["Terminal: time window", "21:00–06:00"],
  ["Pier → Zubr boat", "3 min"]
];
