import type { Guide } from "@/types/guide";

/**
 * Demo content only. Real guides will be added later; this record exists to
 * exercise the guide template (chapters, steps, optional steps, warnings,
 * spoilers, sources, local progress tracking).
 */
export const demoGuide: Guide = {
  slug: "demo-guide-alle-ueberleben",
  gameSlug: "until-dawn",
  gameTheme: "until-dawn",
  title: {
    de: "[Demo] Grundlagen: Alle Charaktere überleben lassen",
    en: "[Demo] Basics: keeping every character alive",
  },
  shortDescription: {
    de: "Ein Beispiel-Guide, der zeigt, wie Kapitel, Schritte und Fortschritt auf dieser Website funktionieren.",
    en: "An example guide showing how chapters, steps and progress tracking work on this site.",
  },
  category: "walkthrough",
  platforms: "all",
  difficulty: "standard",
  estimatedDurationMinutes: 480,
  prerequisites: [
    {
      de: "Ein abgeschlossener erster Spieldurchgang wird empfohlen.",
      en: "Completing one playthrough first is recommended.",
    },
  ],
  tags: ["demo", "walkthrough", "beginner"],
  sources: [{ label: "Demo-Quelle (Platzhalter)", url: "https://example.com/quelle" }],
  downloads: [],
  updatedAt: "2026-08-29",
  isDemo: true,
  chapters: [
    {
      id: "vorbereitung",
      title: { de: "Vorbereitung", en: "Preparation" },
      steps: [
        {
          id: "schritt-1",
          title: { de: "Untertitel und Kamera einstellen", en: "Set up subtitles and camera" },
          body: {
            de: "Aktiviere im Optionsmenü Untertitel und stelle die Kamera-Empfindlichkeit nach deinem Geschmack ein.",
            en: "Enable subtitles in the options menu and adjust camera sensitivity to your liking.",
          },
        },
        {
          id: "schritt-2",
          title: { de: "Totem-Hinweise verstehen", en: "Understand totem hints" },
          body: {
            de: "Totems geben kurze Vorschauen auf mögliche Ereignisse. Sie sind optional zu sammeln, helfen aber bei schwierigen Entscheidungen.",
            en: "Totems give short previews of possible events. Collecting them is optional but helps with difficult choices.",
          },
          optional: true,
        },
      ],
    },
    {
      id: "erste-entscheidungen",
      title: { de: "Erste wichtige Entscheidungen", en: "Early key choices" },
      steps: [
        {
          id: "schritt-3",
          title: { de: "Ruhig bleiben in Schreckmomenten", en: "Stay calm during scares" },
          body: {
            de: "Bewege den Controller bei Schreckmomenten möglichst wenig, damit empfindliche Charaktere nicht negativ reagieren.",
            en: "Keep controller movement minimal during scares so sensitive characters don't react negatively.",
          },
          warning: {
            de: "Falscher Umgang mit dieser Szene kann den weiteren Verlauf spürbar beeinflussen.",
            en: "Mishandling this scene can noticeably affect later story branches.",
          },
        },
        {
          id: "schritt-4",
          title: {
            de: "Beziehung zwischen zwei Charakteren",
            en: "Relationship between two characters",
          },
          body: {
            de: "Platzhalter: Ausführliche Spoiler-Details zu dieser Szene folgen in der finalen Fassung dieses Guides.",
            en: "Placeholder: detailed spoiler information for this scene will follow in the final version of this guide.",
          },
          isSpoiler: true,
        },
      ],
    },
  ],
};

const NIGHTYCHICKEN_VIDEO_URL = "https://www.youtube.com/watch?v=aV2WDRAmNQY";
const NIGHTYCHICKEN_VIDEO_TITLE =
  "NightyChicken: „Ich habe ALLE Achievements in UNTIL DAWN geholt… Es war ein ALBTRAUM!“";

/**
 * NINIPISI's own guide, reproduced in full and in her own words (with her
 * permission) from her German Steam Community guide "100% Komplettlösung
 * (23 Trophäen) - alle Hinweise + bestes Ende [DE]":
 * https://steamcommunity.com/sharedfiles/filedetails/?id=3350371402
 * The English version is a direct translation of the same first-person text.
 */
export const untilDawnBestEndingGuide: Guide = {
  slug: "until-dawn-bestes-ende-josh",
  gameSlug: "until-dawn",
  gameTheme: "until-dawn",
  title: {
    de: "100% Komplettlösung (23 Trophäen) - alle Hinweise + bestes Ende",
    en: "100% Walkthrough (23 Trophies) - All Clues + Best Ending",
  },
  shortDescription: {
    de: "Ich habe meinen Spieldurchlauf mitgeschrieben, um daraus eine Komplettlösung zu basteln. Wer diesem Guide folgt, schaltet mit einem Spieldurchlauf ganze 23 von 29 Trophäen frei.",
    en: "I wrote down my playthrough as I went, to turn it into a full walkthrough. Follow this guide and a single playthrough unlocks 23 of the 29 trophies.",
  },
  category: "trophy-guide",
  platforms: "all",
  difficulty: "standard",
  estimatedDurationMinutes: 540,
  prerequisites: [
    {
      de: "Keine Vorkenntnisse nötig - der Guide führt dich durch den kompletten ersten Durchgang.",
      en: "No prior knowledge needed - the guide walks you through your very first playthrough.",
    },
  ],
  tags: ["walkthrough", "trophy-guide", "best-ending", "josh", "collectibles"],
  sources: [
    {
      label: "NINIPISI - 100% Komplettlösung (Steam Community Guide)",
      url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3350371402",
    },
    {
      label: "NightyChicken - Video zum Guide (YouTube)",
      url: NIGHTYCHICKEN_VIDEO_URL,
    },
  ],
  downloads: [],
  updatedAt: "2026-08-29",
  isDemo: false,
  chapters: [
    {
      id: "vorwort",
      title: { de: "Vorwort", en: "Foreword" },
      steps: [
        {
          id: "vorwort-intro",
          title: { de: "Über diesen Guide", en: "About this guide" },
          body: {
            de: "Ich habe meinen Spieldurchlauf mitgeschrieben, um daraus eine Komplettlösung zu basteln.\n\nWer diesem Guide folgt, schaltet mit einem Spieldurchlauf ganze 23 von 29 Trophäen frei. Außerdem wird das beste (neue) Ende für Josh erreicht.\n\nDie anschließend noch fehlenden Trophäen hängen dann nur noch von klitzekleinen Änderungen in Kapitel 9 + 10 ab, leichter geht es nicht!\n\nBei Fragen oder Anregungen gerne ein Kommentar hinterlassen! :)",
            en: "I wrote down my playthrough as I went, to turn it into a full walkthrough.\n\nIf you follow this guide, a single playthrough will unlock 23 of the 29 trophies. You'll also get the best (new) ending for Josh.\n\nThe trophies still missing after that only depend on tiny variations in Chapters 9 and 10 - it doesn't get any easier than this!\n\nIf you have questions or suggestions, feel free to leave a comment! :)",
          },
        },
        {
          id: "vorwort-disclaimer",
          title: { de: "Wichtiger Hinweis", en: "Important note" },
          body: {
            de: "Nicht alle Entscheidungen, die ich getroffen habe, sind relevant. Ob Sam beispielsweise schnell oder langsam über die Mauer klettert, müsst ihr entscheiden - die schnelleren Wege haben meistens jedoch schwierigere QTE's.\n\nGerade jedoch bei der Verfolgung von Jessica, beim Verhalten gegenüber Josh (er darf in keinster Weise verletzt werden) und bei den Therapiesitzungen würde ich die Entscheidungen gemäß dem Guide treffen, da ansonsten einige Trophäen eventuell verpasst werden könnten.",
            en: "Not every choice I made is actually relevant. Whether Sam climbs over the wall quickly or slowly, for example, is up to you - the faster routes usually come with harder QTEs, though.\n\nFor the Jessica chase, how you treat Josh (he must not be hurt in any way) and the therapy sessions especially, I'd recommend following the guide's choices, since otherwise you might miss some trophies.",
          },
        },
        {
          id: "vorwort-ps",
          title: { de: "P.S. zur Zensur", en: "P.S. about the censorship" },
          body: {
            de: "Offenbar mag Steam das Wort n.i.c.h.t. sehr gerne *hust*, weshalb dieses mit fünf Herzen zensiert wird. Darauf habe ich leider keinen Einfluss, da dieses Wort kein passendes Äquivalent im deutschen Sprachgebrauch hat, das ich stattdessen verwenden kann.\n\nIhr wisst also Bescheid, wann immer eine Zensur auftaucht, welches Wort dort stehen sollte 🤪",
            en: "Apparently Steam really doesn't like the word n·o·t (*cough*), which is why it gets censored with five hearts. Unfortunately I have no control over that, since German doesn't really have a fitting equivalent I could use instead.\n\nSo now you know which word should be there whenever a censored bit shows up 🤪",
          },
        },
        {
          id: "vorwort-video",
          title: { de: "Videoempfehlung", en: "Video recommendation" },
          body: {
            de: "Falls ihr ein kurzes und wirklich sehr lustiges Video zu diesem Guide für Until Dawn anschauen wollt, bei dem ihr sehen könnt, wofür die ganzen Entscheidungen wichtig sein werden, schaut Euch gerne das Video von NightyChicken auf YouTube an.",
            en: "If you'd like to watch a short and genuinely very funny video to go with this Until Dawn guide, showing you exactly why all these choices matter, go check out NightyChicken's video on YouTube.",
          },
          videoUrl: NIGHTYCHICKEN_VIDEO_URL,
          videoLabel: { de: NIGHTYCHICKEN_VIDEO_TITLE, en: NIGHTYCHICKEN_VIDEO_TITLE },
        },
      ],
    },
    {
      id: "prolog",
      title: { de: "Prolog „Letztes Jahr“", en: "Prologue “Last Year”" },
      steps: [
        {
          id: "prolog-1",
          title: {
            de: "Sammelobjekte, Beth und die erste Therapiesitzung",
            en: "Collectibles, Beth, and the first therapy session",
          },
          body: {
            de: "",
            en: "",
          },
          collectibles: [
            {
              de: "Interagierbares Objekt #1 (Kamera)\nAuf dem Esszimmertisch hinter dem Kamin",
              en: "Interactive object #1 (camera)\nOn the dining table behind the fireplace",
            },
            {
              de: "Totem Tod #1\nHinter Chris zur Tür raus, im Flur dann zur Hintertür raus und die Treppen runter, anschließend Richtung Zaun laufen, davor liegt das Totem",
              en: "Death Totem #1\nFollow Chris out the door, then out the back door in the hallway and down the stairs, then head towards the fence - the totem lies in front of it",
            },
            {
              de: "Interagierbares Objekt #2 (Laptop)\nAuf der Küchenzeile (als letztes anwählen, da dies die Cutscene triggert!)",
              en: "Interactive object #2 (laptop)\nOn the kitchen counter (interact with it last, since it triggers the cutscene!)",
            },
          ],
          choices: [
            { character: "Beth", options: [{ de: "Andere suchen", en: "Look for the others" }] },
            {
              character: "Beth",
              options: [
                { de: "Sicher", en: "Sure" },
                { de: "Fußspuren folgen", en: "Follow the footprints" },
                { de: "Loslassen", en: "Let go" },
              ],
            },
            {
              character: "Therapiesitzung 1",
              options: [
                { de: "Ich bin glücklich", en: "I am happy" },
                { de: "Der Sonnenschein", en: "The sunshine" },
                { de: "Ich habe Angst", en: "I am afraid" },
                { de: "Jedermanns Angst", en: "Everyone's fear" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-1",
      title: { de: "Kapitel 1 „Freundschaft“", en: "Chapter 1 “Friendship”" },
      steps: [
        {
          id: "k1-1",
          title: { de: "Zur Lodge", en: "To the lodge" },
          body: {
            de: "Die Notiz am Zaun anschauen, anschließend über die Mauer klettern.\n\nDem Weg folgen und beim Eichhörnchen stillhalten. Dem Weg anschließend weiter folgen bis zur unteren Seilbahn-Station.\n\nIm Kontrollraum der Seilbahn den Computer anschauen und das Blackwood Pines Hotel and Sanatorium Plakat ansehen, um die nächste Szene auszulösen, anschließend in die Seilbahn einsteigen.",
            en: "Look at the note on the fence, then climb over the wall.\n\nFollow the path and hold still at the squirrel. Then keep following the path to the lower cable car station.\n\nIn the cable car control room, look at the computer and the Blackwood Pines Hotel and Sanatorium poster to trigger the next scene, then board the cable car.",
          },
          collectibles: [
            {
              de: "Totem Führung #1\nAm Vorplatz links zu den parkenden Autos hoch, links hinter dem Truck am Zaun liegt das Totem.",
              en: "Guidance Totem #1\nAt the forecourt, go up left towards the parked cars; left behind the truck at the fence lies the totem.",
            },
            {
              de: "Hinweis #1 „Steckbrief“ // „Der Unbekannte“\nHängt auf dem Weg zum Schießstand links an der Außenwand des Ski-Lifts.",
              en: "Clue #1 “Wanted Poster” // “The Stranger”\nHangs on the way to the shooting range, on the left outer wall of the ski lift.",
            },
          ],
          choices: [
            {
              character: "Sam",
              options: [
                { de: "schnell", en: "quickly" },
                { de: "springen", en: "jump" },
              ],
            },
            { character: "Sam", options: [{ de: "Tasche schließen", en: "Close the bag" }] },
            {
              character: "Chris",
              options: [
                {
                  de: "Auf die Säcke, Dosen und Flaschen schießen",
                  en: "Shoot the sacks, cans and bottles",
                },
                {
                  de: "Eichhörnchen leben lassen, stattdessen auf den Sack schießen",
                  en: "Let the squirrel live, shoot the sack instead",
                },
              ],
            },
            { character: "Jessica", options: [{ de: "Beharren", en: "Insist" }] },
            {
              character: "Matt",
              options: [
                { de: "Begrüßen", en: "Greet" },
                { de: "Zustimmen", en: "Agree" },
              ],
            },
            { character: "Ashley", options: [{ de: "Ermutigen", en: "Encourage" }] },
            {
              character: "Jessica",
              options: [
                { de: "Auf Handy schauen", en: "Look at phone" },
                { de: "Schneeball", en: "Snowball" },
                {
                  de: "Jeweils Schneebälle auf Mike werfen und ausweichen",
                  en: "Throw snowballs at Mike each time and dodge",
                },
                {
                  de: "Den Vogel auf keinen Fall abwerfen, einfach die Zeit ablaufen lassen",
                  en: "Don't shake off the bird under any circumstances, just let the timer run out",
                },
                { de: "Schneeball", en: "Snowball" },
              ],
            },
            {
              character: "Therapiesitzung 2",
              options: [
                { de: "Frauen machen mich nervös", en: "Women make me nervous" },
                { de: "Gedränge macht mir Angst", en: "Crowds scare me" },
                { de: "Ich fürchte mich vor Höhen", en: "I'm afraid of heights" },
                { de: "Ratten machen mir Angst", en: "Rats scare me" },
                { de: "Waffen sind beängstigend", en: "Weapons are frightening" },
                { de: "Ratten machen mir Angst", en: "Rats scare me" },
                { de: "Vogelscheuchen machen mir Angst", en: "Scarecrows scare me" },
                { de: "Krähen sind beängstigend", en: "Crows are frightening" },
                { de: "Ratten machen mir Angst", en: "Rats scare me" },
                { de: "Krähen sind beängstigend", en: "Crows are frightening" },
                { de: "Vogelscheuchen machen mir Angst", en: "Scarecrows scare me" },
                { de: "Krähen sind beängstigend", en: "Crows are frightening" },
                { de: "Krähen sind beängstigend", en: "Crows are frightening" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-2",
      title: { de: "Kapitel 2 „Dunkelheit“", en: "Chapter 2 “Darkness”" },
      steps: [
        {
          id: "k2-1",
          title: {
            de: "Die Lodge, das High-Five und die Mine",
            en: "The lodge, the high-five, and the mine",
          },
          body: {
            de: "Generator anschalten und dem Weg hinter dem Tor folgen.\n\nBeim Selfie einen Ausschnitt wählen, auf dem beide nicht ins Bild schauen oder die Gesichter bestmöglich abschneiden (relevant für die Trophäe „One-Hour-Selfie“).\n\nDen Baseball-Schläger neben dem Boiler-Schrank auswählen. Die Taschenlampe stillhalten. Mit dem großen Totem-Pfahl rechts interagieren.",
            en: "Turn on the generator and follow the path behind the gate.\n\nFor the selfie, pick a framing where neither of you look into the camera, or crop the faces as well as you can (relevant for the “One-Hour-Selfie” trophy).\n\nPick up the baseball bat next to the boiler cabinet. Hold still with the flashlight. Interact with the large totem pole on the right.",
          },
          warning: {
            de: "⚠️ WICHTIG ⚠️ Das High-Five mit Josh muss erfolgreich sein, sonst müsst ihr das ganze Spiel erneut durchspielen, weil ihr sonst leider kein gutes Ende für Josh bekommt.\n\n(Credits für diese Anmerkung gehen an NightyChicken, der wegen meinem Versäumnis leider fast ohnmächtig wurde und einen weiteren Run machen musste ^^)",
            en: "⚠️ IMPORTANT ⚠️ The high-five with Josh has to succeed, otherwise you'll have to replay the whole game, because you won't get a good ending for Josh otherwise.\n\n(Credit for this note goes to NightyChicken, who - because I forgot to mention it - nearly passed out and had to do another run ^^)",
          },
          isSpoiler: true,
          choices: [
            {
              character: "Chris",
              options: [
                { de: "Sorgen", en: "Worry" },
                { de: "Zuversichtlich", en: "Confident" },
              ],
            },
            {
              character: "Chris",
              options: [
                { de: "Zustimmen", en: "Agree" },
                { de: "Zustimmen", en: "Agree" },
              ],
            },
            {
              character: "Matt",
              options: [
                { de: "Warnen", en: "Warn" },
                { de: "Zurückhalten", en: "Hold back" },
                { de: "Entschärfen", en: "Defuse" },
                { de: "Entschärfen", en: "Defuse" },
              ],
            },
            { character: "Mike", options: [{ de: "Zustimmen", en: "Agree" }] },
            { character: "Mike", options: [{ de: "Respektvoll", en: "Respectful" }] },
            { character: "Mike", options: [{ de: "Heroisch", en: "Heroic" }] },
            { character: "Mike", options: [{ de: "Witzig", en: "Funny" }] },
            { character: "Sam", options: [{ de: "Schmeichelnd", en: "Flattering" }] },
            { character: "Sam", options: [{ de: "Beruhigend", en: "Reassuring" }] },
            { character: "Sam", options: [{ de: "Humorvoll", en: "Humorous" }] },
            {
              character: "Sam",
              options: [
                { de: "Streich", en: "Prank" },
                { de: "Schadenfreude", en: "Schadenfreude" },
                { de: "Besorgt", en: "Concerned" },
              ],
            },
            { character: "Matt", options: [{ de: "Abtun", en: "Dismiss" }] },
            { character: "Matt", options: [{ de: "Flirten", en: "Flirt" }] },
            { character: "Matt", options: [{ de: "Prahlen", en: "Brag" }] },
            {
              character: "Matt",
              options: [{ de: "Bedrohung untersuchen", en: "Investigate the threat" }],
            },
            {
              character: "Therapiesitzung 3",
              options: [
                { de: "Ja", en: "Yes" },
                { de: "Ich schätze Loyalität", en: "I value loyalty" },
                { de: "Ich schätze Loyalität", en: "I value loyalty" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Hinweis #4 „Axthalterung“ // „Der Unbekannte“\nHängt auf dem Weg zum Garagenfenster links an der Außenwand der Lodge.",
              en: "Clue #4 “Axe Mount” // “The Stranger”\nHangs on the way to the garage window, on the left outer wall of the lodge.",
            },
            {
              de: "Totem Verlust #1\nRechts hinter den Regalen in der Garage",
              en: "Loss Totem #1\nRight behind the shelves in the garage",
            },
            {
              de: "Hinweis #2 „Zeitungsausschnitt“ // „Der Unbekannte“\nIm Regal des kleinen Nebenraums (direkt links vom Fenster durch das man reinkam) in der Garage - umdrehen!",
              en: "Clue #2 “Newspaper Clipping” // “The Stranger”\nOn the shelf of the small side room (directly left of the window you climbed in through) in the garage - flip it over!",
            },
            {
              de: "Hinweis #4 „Familienporträt“ // „Die Zwillinge“\nIm Flur an der linken Wand, wenn man aus der Garage raus geht",
              en: "Clue #4 “Family Portrait” // “The Twins”\nIn the hallway on the left wall as you leave the garage",
            },
            {
              de: "Hinweis #3 „AB-Nachricht“ // „Der Unbekannte“\nIm Esszimmer hinterhalb des Wohnzimmers auf der Kommode rechts",
              en: "Clue #3 “Answering Machine Message” // “The Stranger”\nIn the dining room behind the living room, on the dresser to the right",
            },
            {
              de: "Hinweis #3 „Abschlussballfoto“ // „Die Zwillinge“\nIm Flur an der linken Wand auf der Kommode bei den Treppen",
              en: "Clue #3 “Prom Photo” // “The Twins”\nIn the hallway on the left wall, on the dresser by the stairs",
            },
            {
              de: "Hinweis #2 „Strandfoto“ // „Die Zwillinge“\nAuf der Kommode im Keller schräg rechts gegenüber den Treppen - umdrehen!",
              en: "Clue #2 “Beach Photo” // “The Twins”\nOn the dresser in the basement, diagonally right across from the stairs - flip it over!",
            },
            {
              de: "Hinweis #1 „Filmpreis“ // „Die Zwillinge“\nIm Regal im 1. Stock auf der linken Flurseite ganz vorne (oberhalb des Wohnzimmers) - umdrehen!",
              en: "Clue #1 “Film Award” // “The Twins”\nOn the shelf on the 1st floor, on the left side of the hallway right at the front (above the living room) - flip it over!",
            },
            {
              de: "Totem Führung #2\nIm Flur vor dem Badezimmer sowie vor Hannahs Zimmer vor dem Regal rechts.",
              en: "Guidance Totem #2\nIn the hallway in front of the bathroom and in front of Hannah's room, by the shelf on the right.",
            },
            {
              de: "Totem Gefahr #1\nOben auf dem „Balkon“ der Lodge, nach dem „Rausschmiss“ mit Mike auffindbar.",
              en: "Danger Totem #1\nUp on the lodge's “balcony,” findable after being “thrown out” with Mike.",
            },
            {
              de: "Totem Glück #1\nAuf dem Boden in der Sackgasse in der Mine, wenn man gerade aus hineinläuft",
              en: "Fortune Totem #1\nOn the ground in the dead end of the mine, straight ahead as you enter",
            },
            {
              de: "Hinweis #5 „Zigarrenstummel“ // „Der Unbekannte“\nDem regulären Weg in der Mine folgen, im oberen Teil rechts auf einem Metallfass",
              en: "Clue #5 “Cigar Stub” // “The Stranger”\nFollow the regular path in the mine, in the upper part on the right on a metal barrel",
            },
            {
              de: "Hinweis #6 „Mystisches Symbol“ // „Der Unbekannte“\nAn dem Holztor rechts vom Metallfass mit dem Zigarrenstummel",
              en: "Clue #6 “Mystic Symbol” // “The Stranger”\nOn the wooden gate to the right of the metal barrel with the cigar stub",
            },
            {
              de: "Hinweis #1 „Gefahrenkarte der Mine“ // „1952“\nWeiter dem regulären Weg folgen, auf einem Tisch rechts",
              en: "Clue #1 “Mine Hazard Map” // “1952”\nKeep following the regular path, on a table to the right",
            },
            {
              de: "Totem Verlust #2\nAuf dem Weg nach unten nach dem Tor am Teleskop in einer Kurve rechts in einer Nische",
              en: "Loss Totem #2\nOn the way down after the gate at the telescope, in a bend to the right in a niche",
            },
            {
              de: "Hinweis #5 „Tattoo-Karte“ // „Die Zwillinge“\nAuf dem Tisch rechts in Hannahs Zimmer - umdrehen!",
              en: "Clue #5 “Tattoo Card” // “The Twins”\nOn the table to the right in Hannah's room - flip it over!",
            },
            {
              de: "Hinweis #8 „Postkarte“ // „Der Unbekannte“\nAuf dem Nachttisch links vom Bett in Hannahs Zimmer - umdrehen!",
              en: "Clue #8 “Postcard” // “The Stranger”\nOn the nightstand to the left of the bed in Hannah's room - flip it over!",
            },
            {
              de: "Hinweis #6 „Partner-Test“ // „Die Zwillinge“\nAm Boden im hinteren Teil von Hannahs Zimmer - umdrehen!",
              en: "Clue #6 “Compatibility Test” // “The Twins”\nOn the floor in the back part of Hannah's room - flip it over!",
            },
            {
              de: "Interagierbares Objekt #3 (Baby-Puppe)\nAuf dem Boden hinter der Schaukel, diese ist von der ersten linken Wegabzweigung aus zu sehen",
              en: "Interactive object #3 (baby doll)\nOn the ground behind the swing, visible from the first left fork in the path",
            },
            {
              de: "Totem Tod #2\nLinks vor dem Picknick-Tisch neben einem Baum",
              en: "Death Totem #2\nLeft in front of the picnic table, next to a tree",
            },
            {
              de: "Hinweis #32 „Zigarrenstummel“ // „Der Unbekannte“\nIn der Nähe des Garagenfensters, durch das Chris eingestiegen ist, auf einer Steinanordnung",
              en: "Clue #32 “Cigar Stub” // “The Stranger”\nNear the garage window Chris climbed in through, on a stone arrangement",
            },
            {
              de: "Hinweis #31 „Schweinekopf-Notiz“ // „Der Unbekannte“\nWird von Matt automatisch vom Schweinekopf abgenommen - umdrehen!",
              en: "Clue #31 “Pig Head Note” // “The Stranger”\nAutomatically taken from the pig head by Matt - flip it over!",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-3",
      title: { de: "Kapitel 3 „Isolation“", en: "Chapter 3 “Isolation”" },
      steps: [
        {
          id: "k3-1",
          title: { de: "Traktor, Wald und Hütte", en: "Tractor, forest, and cabin" },
          body: {
            de: "Mit der Traktor-Türe interagieren.\n\nBei der Möglichkeit, etwas Richtung Baum zu werfen, einfach nichts tun und die Zeit ablaufen lassen.\n\nDie kleine Lampe neben dem Kamin einschalten und mit dem Kamin interagieren. Streichhölzer vom Esstisch nehmen und wieder mit dem Kamin interagieren. Fensterladen schließen.",
            en: "Interact with the tractor door.\n\nWhen given the option to throw something towards the tree, simply do nothing and let the timer run out.\n\nTurn on the small lamp next to the fireplace and interact with the fireplace. Take the matches from the dining table and interact with the fireplace again. Close the shutters.",
          },
          isSpoiler: true,
          choices: [
            {
              character: "Ashley",
              options: [
                { de: "Flapsig", en: "Flippant" },
                { de: "Vortasten", en: "Feel your way forward" },
                { de: "Vortasten", en: "Feel your way forward" },
                { de: "Beth", en: "Beth" },
                { de: "Entschuldigen", en: "Apologize" },
                { de: "Klarstellen", en: "Set the record straight" },
              ],
            },
            { character: "Mike", options: [{ de: "Witzig", en: "Funny" }] },
            { character: "Mike", options: [{ de: "Zeigen", en: "Show" }] },
            {
              character: "Mike",
              options: [
                { de: "Hirsch beruhigen", en: "Calm the deer" },
                { de: "Abkürzung riskieren", en: "Risk the shortcut" },
                { de: "Jessica helfen", en: "Help Jessica" },
              ],
            },
            { character: "Mike", options: [{ de: "Beruhigen", en: "Reassure" }] },
            { character: "Mike", options: [{ de: "Beruhigend", en: "Reassuring" }] },
            { character: "Chris", options: [{ de: "Beschützend", en: "Protective" }] },
            {
              character: "Therapiesitzung 4",
              options: [
                { de: "Ich mag Sam am liebsten", en: "I like Sam best" },
                { de: "Ich mag Emily am liebsten", en: "I like Emily best" },
                { de: "Ich mag Chris am liebsten", en: "I like Chris best" },
                { de: "Ich mag Jessica am liebsten", en: "I like Jessica best" },
                { de: "Ich mag Matt am liebsten", en: "I like Matt best" },
                { de: "Ich mag Ashley am liebsten", en: "I like Ashley best" },
                { de: "Ich mag Josh nicht", en: "I don't like Josh" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Totem Hunger #1\nLinks auf dem Weg oberhalb vom Traktor",
              en: "Hunger Totem #1\nLeft on the path above the tractor",
            },
            {
              de: "Totem Führung #3\nAuf dem Waldweg an der ersten kleinen Gabelung links halten und direkt wieder links, dort liegt es am Boden vor einem umgestürzten Baum in der Sackgasse",
              en: "Guidance Totem #3\nOn the forest path, at the first small fork keep left and then left again immediately - it lies on the ground in front of a fallen tree in the dead end",
            },
            {
              de: "Interagierbares Objekt #4 (Joshs Baseball)\nAuf dem Waldweg kurz vor der langen Brücke rechts am Weg",
              en: "Interactive object #4 (Josh's baseball)\nOn the forest path, shortly before the long bridge, to the right of the path",
            },
            {
              de: "Hinweis #2 „Alte Maske“ // „1952“\nIn dem klapprigen Schuppen rechts auf einem Regal",
              en: "Clue #2 “Old Mask” // “1952”\nIn the rickety shed, on a shelf to the right",
            },
            {
              de: "Hinweis #7 „Buch über Ureinwohner“ // „Der Unbekannte“\nAuf dem kleinen Tisch links neben dem Kamin - umblättern!",
              en: "Clue #7 “Book About Natives” // “The Stranger”\nOn the small table to the left of the fireplace - turn the pages!",
            },
            {
              de: "Hinweis #7 „Tennisfoto“ // „Die Zwillinge“\nAuf dem kleinen Tisch hinten im Flur der Hütte",
              en: "Clue #7 “Tennis Photo” // “The Twins”\nOn the small table at the back of the cabin's hallway",
            },
            {
              de: "Hinweis #9 „Hannahs Brillenetui“ // „Die Zwillinge“\nNach Szenenstart mit Ashley direkt um 180° umdrehen, auf dem kleinen Tisch liegt es",
              en: "Clue #9 “Hannah's Glasses Case” // “The Twins”\nRight after the scene starts with Ashley, turn 180° - it's on the small table",
            },
            {
              de: "Totem Führung #4\nRechts unterhalb der Treppen",
              en: "Guidance Totem #4\nRight below the stairs",
            },
            {
              de: "Hinweis #10 „Licht von unten“ // „Der Unbekannte“\nLeicht links vom Eingang der Bibliothek - öffnen!",
              en: "Clue #10 “Light from Below” // “The Stranger”\nSlightly left of the library entrance - open it!",
            },
            {
              de: "Hinweis #8 „Porträtfoto“ // „Die Zwillinge“\nLinks in der geheimen Kammer in der Bibliothek",
              en: "Clue #8 “Portrait Photo” // “The Twins”\nLeft in the secret chamber in the library",
            },
            {
              de: "Hinweis #9 „Drohbrief“ // „Der Unbekannte“\nRückseite des Porträtfotos in der geheimen Kammer in der Bibliothek - umdrehen!",
              en: "Clue #9 “Threatening Letter” // “The Stranger”\nOn the back of the portrait photo in the library's secret chamber - flip it over!",
            },
            {
              de: "Hinweis #11 „Brief über Ureinwohner“ // „Der Unbekannte“\nIm kleinen Nebenraum zum Eingangsbereich der Lodge (am Ende des Flurs, wenn man aus der Bibliothek raus geht) - umdrehen!",
              en: "Clue #11 “Letter About Natives” // “The Stranger”\nIn the small side room to the lodge's entrance area (at the end of the hallway as you leave the library) - flip it over!",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-4",
      title: { de: "Kapitel 4 „Bosheit“", en: "Chapter 4 “Malice”" },
      steps: [
        {
          id: "k4-1",
          title: { de: "Mike, die Mine und Jessica", en: "Mike, the mine, and Jessica" },
          body: {
            de: "Nachdem Jessica den Schacht hinabgestürzt ist und man die Möglichkeit hat zu schießen, diese Möglichkeit nutzen.\n\nSobald Mike oben angekommen ist und dieser die Möglichkeit hat zu schießen, die Zeit ohne zu schießen ablaufen lassen.",
            en: "After Jessica has fallen down the shaft and you get the chance to shoot, take that chance.\n\nOnce Mike has reached the top and gets the option to shoot, let the timer run out without shooting.",
          },
          warning: {
            de: "Jedes Quick-Time-Event mit Mike muss geschafft werden, ansonsten stirbt Jessica!",
            en: "Every single quick-time event with Mike must be completed successfully, otherwise Jessica dies!",
          },
          isSpoiler: true,
          choices: [
            {
              character: "Mike",
              options: [
                { de: "Abkürzung riskieren", en: "Risk the shortcut" },
                { de: "Runterspringen", en: "Jump down" },
                { de: "Springen", en: "Jump" },
                { de: "Runterrutschen riskieren", en: "Risk sliding down" },
              ],
            },
            {
              character: "Mike",
              options: [
                { de: "Schnell", en: "Fast" },
                { de: "Springen", en: "Jump" },
              ],
            },
            {
              character: "Chris",
              options: [
                { de: "Ashley retten", en: "Save Ashley" },
                {
                  de: "Hebel nach links (auf Ashley) stellen",
                  en: "Set the lever to the left (towards Ashley)",
                },
              ],
            },
            {
              character: "Therapiesitzung 5",
              options: [
                { de: "Nein, tut sie nicht", en: "No, she doesn't" },
                { de: "Wer sind Sie?", en: "Who are you?" },
                { de: "Ich habe Angst", en: "I am afraid" },
                { de: "Sie sind nicht real", en: "You aren't real" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Totem Glück #3\nIm rechten Abteil unterhalb der Treppen im Minen-Schuppen",
              en: "Fortune Totem #3\nIn the compartment on the right below the stairs in the mine shed",
            },
            {
              de: "Interagierbares Objekt #5 (Brief an die Bergbaumannschaft)\nDirekt wenn Mike in der Mine angekommen ist, gerade aus auf dem Tisch in dem Unterstand",
              en: "Interactive object #5 (letter to the mining crew)\nRight when Mike arrives in the mine, straight ahead on the table in the shelter",
            },
            {
              de: "Totem Hunger #2\nRechts raus aus dem Unterstand, die kleinen Treppen hoch links in der Sackgasse liegt das Totem",
              en: "Hunger Totem #2\nOut to the right of the shelter, up the small stairs - it lies to the left in the dead end",
            },
            {
              de: "Hinweis #15 „Schweinekopf“ // „Der Unbekannte“\nZum Hinterausgang raus aus der Lodge, dem Weg folgen, am Ende der linken Abzweigung findet sich der Hinweis",
              en: "Clue #15 “Pig Head” // “The Stranger”\nOut the back exit of the lodge, follow the path - the clue is at the end of the left fork",
            },
            {
              de: "Totem Tod #4\nDem Weg weiter folgen, bis rechts eine Sackgasse abzweigt, hier liegt das Totem am Ende des Wegs",
              en: "Death Totem #4\nKeep following the path until a dead end branches off to the right - the totem lies at the end of it",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-5",
      title: { de: "Kapitel 5 „Beute“", en: "Chapter 5 “Prey”" },
      steps: [
        {
          id: "k5-1",
          title: { de: "Das Sanatorium", en: "The sanatorium" },
          body: {
            de: "Mit dem winkenden Arm interagieren. Bärenfalle öffnen, dann Finger amputieren. Den Wolf nicht treten.\n\nDie Jacke an der vordersten Zelle rechts abnehmen und die Waffe vom Regal dahinter einsammeln. Die Truhe hinten in der Mitte der Kapelle öffnen, einen Knochen herausnehmen und dem Wolf am Eingang der Kapelle bringen.\n\nMit der gerahmten Karte von Mount Washington sowie mit dem Steuerpult der Seilbahn interagieren. Mit dem Schild an der Klippe interagieren. Türe verriegeln und durch die Türe direkt gegenüber durchgehen, nicht mit der linken Türe interagieren.",
            en: "Interact with the waving arm. Open the bear trap, then amputate the finger. Don't kick the wolf.\n\nTake the jacket from the frontmost cell on the right and collect the weapon from the shelf behind it. Open the chest at the back in the middle of the chapel, take out a bone, and bring it to the wolf at the chapel entrance.\n\nInteract with the framed map of Mount Washington and with the cable car control panel. Interact with the sign at the cliff. Lock the door and go through the door directly opposite - don't interact with the door on the left.",
          },
          warning: {
            de: "Sam muss dem Psycho entkommen, da sonst einige Sammelobjekte in Kapitel 7 übersprungen werden.",
            en: "Sam has to escape the psycho, otherwise some collectibles in Chapter 7 will be skipped.",
          },
          isSpoiler: true,
          choices: [
            { character: "Matt", options: [{ de: "Tür aufbrechen", en: "Break down the door" }] },
            { character: "Matt", options: [{ de: "Widersprechen", en: "Object" }] },
            {
              character: "Sam",
              options: [
                { de: "Weglaufen", en: "Run away" },
                { de: "Springen", en: "Jump" },
                { de: "Weglaufen", en: "Run away" },
                { de: "Ziehen", en: "Pull" },
              ],
            },
            { character: "Sam", options: [{ de: "Verstecken", en: "Hide" }] },
            {
              character: "Therapiesitzung 6",
              options: [{ de: "Nur Monolog.", en: "Monologue only." }],
            },
          ],
          collectibles: [
            {
              de: "Totem Gefahr #2\nHinter dem großen Brunnen vor dem Sanatorium, rechts in der kleinen Gasse",
              en: "Danger Totem #2\nBehind the large well in front of the sanatorium, in the small alley on the right",
            },
            {
              de: "Hinweis #3 „Verwaltungsnotiz“ // „1952“\nDirekt rechts neben dem Haupteingang im Sanatorium",
              en: "Clue #3 “Administration Note” // “1952”\nDirectly to the right of the sanatorium's main entrance",
            },
            {
              de: "Hinweis #6 „Stechuhrkarten“ // „1952“\nRechts durch Türe „ADMIN“ durch, dann direkt links steht der Tresor, in welchem die Stechuhrkarten liegen - umdrehen!",
              en: "Clue #6 “Time Cards” // “1952”\nThrough the “ADMIN” door on the right, then immediately left is the safe holding the time cards - flip it over!",
            },
            {
              de: "Hinweis #4 „Kaputte Kamera“ // „1952“\nHinten links im „ADMIN“-Bereich auf einem Metallschrank - umdrehen!",
              en: "Clue #4 “Broken Camera” // “1952”\nAt the back left of the “ADMIN” area, on a metal cabinet - flip it over!",
            },
            {
              de: "Interagierbares Objekt #6 (Taschenuhr)\nLinks durch Türe „MORGUE“ durch, dann direkt zur Türe rechts rein, auf dem alten Tisch liegt die Taschenuhr - umdrehen!",
              en: "Interactive object #6 (pocket watch)\nThrough the “MORGUE” door on the left, then straight through the door on the right - the pocket watch lies on the old table - flip it over!",
            },
            {
              de: "Hinweis #8 „Alte Zeitung“ // „1952“\nGerade aus durch ins Nebenzimmer rein, auf dem Schreibtisch liegt die Zeitung - umdrehen!",
              en: "Clue #8 “Old Newspaper” // “1952”\nStraight ahead into the side room - the newspaper lies on the desk - flip it over!",
            },
            {
              de: "Hinweis #5 „Medizinische Notizen“ // „1952“\nDem Flur weiter folgen und in das Zimmer rechts rein, auf dem Schrank liegen die Notizen",
              en: "Clue #5 “Medical Notes” // “1952”\nKeep following the hallway and into the room on the right - the notes lie on the cabinet",
            },
            {
              de: "Hinweis #9 „Fixierstuhl“ // „1952“\nRechts in den Raum mit der weißen Doppeltür, hinter einem grünen Hygiene-Vorhang",
              en: "Clue #9 “Restraint Chair” // “1952”\nRight into the room with the white double door, behind a green hygiene curtain",
            },
            {
              de: "Totem Führung #5\nLinks hinter einem grünen Sichtschutz-Vorhang auf dem Boden weiter hinten im Raum",
              en: "Guidance Totem #5\nLeft behind a green privacy curtain, on the floor further back in the room",
            },
            {
              de: "Hinweis #10 „Bergarbeiter-Telegramm“ // „1952“\nIm rechten Nebenraum zu dem sehr gut ausgeleuchteten Flur auf einem kleinen weißen Holztisch (vom Flur aus durch Fenster erkennbar) - umdrehen!",
              en: "Clue #10 “Miner's Telegram” // “1952”\nIn the right side room off the very well-lit hallway, on a small white wooden table (visible from the hallway through a window) - flip it over!",
            },
            {
              de: "Hinweis #12 „Seltsamer Schädel“ // „1952“\nIm rechten Schrank in der Leichenhalle, neben der verriegelten Ausgangstüre in Richtung Kapelle",
              en: "Clue #12 “Strange Skull” // “1952”\nIn the right-hand cabinet in the morgue, next to the locked exit door towards the chapel",
            },
            {
              de: "Hinweis #13 „Totenschein“ // „1952“\nIn der mittleren Kühlzelle",
              en: "Clue #13 “Death Certificate” // “1952”\nIn the middle refrigeration cell",
            },
            {
              de: "Hinweis #11 „Namensschild“ // „1952“\nIn der rechten Kühlzelle - umdrehen!",
              en: "Clue #11 “Name Tag” // “1952”\nIn the right refrigeration cell - flip it over!",
            },
            {
              de: "Hinweis #12 „Zigarrenkiste“ // „Der Unbekannte“\nAuf dem Tisch in der Mitte der Kapelle",
              en: "Clue #12 “Cigar Box” // “The Stranger”\nOn the table in the middle of the chapel",
            },
            {
              de: "Hinweis #13 „Ausschnitte“ // „Der Unbekannte“\nIn der offenen Zelle der Kapelle (Mitte rechts)",
              en: "Clue #13 “Clippings” // “The Stranger”\nIn the open cell of the chapel (middle right)",
            },
            {
              de: "Hinweis #7 „Minenrettungsfoto“ // „1952“\nDurch die abgesperrte Türe durch (aufschießen), oben hinterhalb der Treppen, die zum „LAUNDRY“-Bereich hinabführen, auf dem Boden vor den großen Fenstern - aufheben!",
              en: "Clue #7 “Mine Rescue Photo” // “1952”\nThrough the locked door (shoot it open), up behind the stairs leading down to the “LAUNDRY” area, on the floor in front of the large windows - pick it up!",
            },
            {
              de: "Totem Gefahr #4\nAn der oberen Seilbahnstation rechts hinter dem Zaun nahe dem Holzstapel",
              en: "Danger Totem #4\nAt the upper cable car station, right behind the fence near the woodpile",
            },
            {
              de: "Hinweis #16 „Axt“ // „Der Unbekannte“\nSteckt in der Tür zur Seilbahnstation",
              en: "Clue #16 “Axe” // “The Stranger”\nStuck in the door to the cable car station",
            },
            {
              de: "Totem Führung #6\nNachdem Matt und Emily um die Seilbahnstation herumgeklettert sind, direkt rechts bei dem Gerümpel",
              en: "Guidance Totem #6\nAfter Matt and Emily climb around the cable car station, immediately right by the junk",
            },
            {
              de: "Hinweis #10 „Beths Handy“ // „Die Zwillinge“\nUnter den Dielen der Hütte, links, sobald man oben an der Klippe angekommen ist",
              en: "Clue #10 “Beth's Phone” // “The Twins”\nUnder the cabin's floorboards, on the left, as soon as you reach the top of the cliff",
            },
            {
              de: "Hinweis #14 „Visitenkarte“ // „Der Unbekannte“\nAuf dem Beistelltisch am Haupteingang zur Lodge, neben dem Wohnzimmer - umdrehen!",
              en: "Clue #14 “Business Card” // “The Stranger”\nOn the side table at the lodge's main entrance, next to the living room - flip it over!",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-6",
      title: { de: "Kapitel 6 „Psychose“", en: "Chapter 6 “Psychosis”" },
      steps: [
        {
          id: "k6-1",
          title: { de: "Feuerwachturm und altes Hotel", en: "Fire tower and old hotel" },
          body: {
            de: "Den Wapiti nicht mit der Axt schlagen.\n\nLeuchtpistole aus dem roten Kasten an der Außenwand des Feuerwachturms nehmen. Mit der Funkstation interagieren. Mit der Leuchtfeuerpistole auf den Wendigo schießen.\n\nDie Schere liegen lassen. Das weiße Türe öffnen und mit der Videokamera interagieren, dann mit der blutbeschmierten Metalltüre interagieren.",
            en: "Don't hit the elk with the axe.\n\nTake the flare gun from the red box on the fire tower's outer wall. Interact with the radio station. Shoot the Wendigo with the flare gun.\n\nLeave the scissors where they are. Open the white door and interact with the video camera, then interact with the blood-smeared metal door.",
          },
          isSpoiler: true,
          choices: [
            { character: "Matt", options: [{ de: "Ruhig", en: "Calm" }] },
            { character: "Emily", options: [{ de: "Geben", en: "Give" }] },
            {
              character: "Emily",
              options: [
                { de: "Beantworten", en: "Answer" },
                { de: "Informieren", en: "Inform" },
              ],
            },
            {
              character: "Matt",
              options: [
                { de: "Aufmunternd", en: "Encouraging" },
                { de: "Besorgt", en: "Concerned" },
                { de: "Emily retten", en: "Save Emily" },
                { de: "Emily retten", en: "Save Emily" },
              ],
            },
            { character: "Ashley", options: [{ de: "Beharren", en: "Insist" }] },
            { character: "Ashley", options: [{ de: "Verständnisvoll", en: "Understanding" }] },
            { character: "Ashley", options: [{ de: "Mutig", en: "Brave" }] },
            { character: "Ashley", options: [{ de: "Bedauernd", en: "Regretful" }] },
            { character: "Ashley", options: [{ de: "Chris folgen", en: "Follow Chris" }] },
            {
              character: "Chris",
              options: [{ de: "Sich selbst erschießen", en: "Shoot himself" }],
            },
            {
              character: "Therapiesitzung 7",
              options: [{ de: "Nur Monolog.", en: "Monologue only." }],
            },
          ],
          collectibles: [
            {
              de: "Totem Führung #6\nAuf dem Weg gegenüber dem Picknicktisch am rechten Wegrand",
              en: "Guidance Totem #6\nOn the path across from the picnic table, on the right edge of the path",
            },
            {
              de: "Interagierbares Objekt #7 (Pfeife)\nGanz am Ende des Wegs vom vorherigen Totem auf dem Zaun",
              en: "Interactive object #7 (pipe)\nRight at the end of the path from the previous totem, on the fence",
            },
            {
              de: "Hinweis #11 „Hannahs Plakat“ // „Die Zwillinge“\nAn der Innenseite des Spinds links vom Tisch im Feuerwachturm",
              en: "Clue #11 “Hannah's Poster” // “The Twins”\nOn the inside of the locker to the left of the table in the fire tower",
            },
            {
              de: "Hinweis #12 „Beths Plakat“ // „Die Zwillinge“\nAusdruck im Drucker im Feuerwachturm (Strom vorher anschalten!) - umdrehen!",
              en: "Clue #12 “Beth's Poster” // “The Twins”\nA printout in the printer in the fire tower (turn the power on first!) - flip it over!",
            },
            {
              de: "Totem Verlust #5\nAuf dem äußeren Teil des Feuerwachturms",
              en: "Loss Totem #5\nOn the outer part of the fire tower",
            },
            {
              de: "Hinweis #17 „Versteckte Kamera“ // „Der Unbekannte“\nAuf dem Tisch rechts direkt am Eingang des abgeschlossenen Kellerbereichs hinter einem Karton",
              en: "Clue #17 “Hidden Camera” // “The Stranger”\nOn the table to the right, right at the entrance to the locked basement area, behind a box",
            },
            {
              de: "Hinweis #19 „Leuchtmittel-Katalog“ // „Der Unbekannte“\nAuf dem mittleren Tisch rechts am Eingang des abgeschlossenen Kellerbereichs - umblättern!",
              en: "Clue #19 “Lightbulb Catalogue” // “The Stranger”\nOn the middle table to the right at the entrance to the locked basement area - turn the pages!",
            },
            {
              de: "Totem Hunger #3\nAuf dem rechten Flur im alten Hotel (rechts von dem Gitter, hinter dem sich Sam vorher versteckt hat)",
              en: "Hunger Totem #3\nIn the right-hand hallway of the old hotel (right of the grate Sam hid behind earlier)",
            },
            {
              de: "Hinweis #18 „Gefälschte Zeitungen“ // „Der Unbekannte“\nDem linken Flur im alten Hotel folgen, dann rechts in das sehr heruntergekommene Zimmer rein, in der Ecke steht der Karton mit den Zeitungen - Label abziehen!",
              en: "Clue #18 “Fake Newspapers” // “The Stranger”\nFollow the left hallway in the old hotel, then right into the very run-down room - the box of newspapers is in the corner - peel off the label!",
            },
            {
              de: "Hinweis #20 „Batterien und Timer“ // „Der Unbekannte“\nAuf dem sehr maroden und dunklen Flur ganz unten im alten Hotel",
              en: "Clue #20 “Batteries and Timer” // “The Stranger”\nIn the very rundown, dark hallway at the very bottom of the old hotel",
            },
            {
              de: "Hinweis #23 „Haken und Ketten“ // „Der Unbekannte“\nIm „Schlachtraum“ des alten Hotels direkt auf der linken Seite",
              en: "Clue #23 “Hooks and Chains” // “The Stranger”\nIn the old hotel's “slaughter room,” directly on the left side",
            },
            {
              de: "Hinweis #21 „Totes Schwein“ // „Der Unbekannte“\nIm „Schlachtraum“ des alten Hotels direkt rechts, aufgehängt von der Decke",
              en: "Clue #21 “Dead Pig” // “The Stranger”\nIn the old hotel's “slaughter room,” directly to the right, hanging from the ceiling",
            },
            {
              de: "Hinweis #22 „Fotos von Freunden“ // „Der Unbekannte“\nIm hinteren Teil des „Schlachtraum“ des alten Hotels an der Wand",
              en: "Clue #22 “Photos of Friends” // “The Stranger”\nIn the back part of the old hotel's “slaughter room,” on the wall",
            },
            {
              de: "Interagierbares Objekt #8 (Skizzenbuch)\nHinterhalb des „Schlachtraums“ rechts in einem Metallregal",
              en: "Interactive object #8 (sketchbook)\nBehind the “slaughter room,” to the right on a metal shelf",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-7",
      title: { de: "Kapitel 7 „Gewalt“", en: "Chapter 7 “Rage”" },
      steps: [
        {
          id: "k7-1",
          title: {
            de: "Der Keller, die Mine und die Höhle",
            en: "The basement, the mine, and the cave",
          },
          body: {
            de: "Die Schneekugel schütteln.\n\nDie kleine Felswand hochklettern.\n\nOben am Aufzug angekommen stillhalten.",
            en: "Shake the snow globe.\n\nClimb up the small rock face.\n\nOnce you reach the elevator up top, hold still.",
          },
          isSpoiler: true,
          choices: [
            { character: "Sam", options: [{ de: "Besorgt", en: "Concerned" }] },
            {
              character: "Emily",
              options: [
                { de: "Springen", en: "Jump" },
                { de: "Zur Leiter springen", en: "Jump to the ladder" },
              ],
            },
            { character: "Emily", options: [{ de: "Verstecken", en: "Hide" }] },
            {
              character: "Chris",
              options: [
                { de: "Beschimpfen", en: "Insult" },
                { de: "Skeptisch", en: "Skeptical" },
                { de: "Defensiv", en: "Defensive" },
                { de: "Entwaffnen", en: "Disarm" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Hinweis #26 „Todesmaschinen-Pläne“ // „Der Unbekannte“\nDirekt zu Beginn links des Kellerabteils - umblättern!",
              en: "Clue #26 “Death Machine Plans” // “The Stranger”\nRight at the start, left of the basement compartment - turn the pages!",
            },
            {
              de: "Hinweis #30 „Psychiatrische Akte“ // „Der Unbekannte“\nRechts in dem Kellerabteil in der Schublade des Tischs - umblättern!",
              en: "Clue #30 “Psychiatric File” // “The Stranger”\nRight in the basement compartment, in the table's drawer - turn the pages!",
            },
            {
              de: "Hinweis #27 „Joshs Handy“ // „Der Unbekannte“\nIm hinteren Steinregal des Kellerabteils - umblättern!",
              en: "Clue #27 “Josh's Phone” // “The Stranger”\nOn the back stone shelf of the basement compartment - turn the pages!",
            },
            {
              de: "Hinweis #28 „Erinnerungstafel“ // „Der Unbekannte“\nAn der Wand links in etwa der Mitte des Kellerabteils",
              en: "Clue #28 “Memorial Plaque” // “The Stranger”\nOn the wall, roughly in the middle of the basement compartment, on the left",
            },
            {
              de: "Interagierbares Objekt #9 (Schneekugel)\nIn der hinteren Hälfte des Kellerabteils auf einem Schrank",
              en: "Interactive object #9 (snow globe)\nIn the back half of the basement compartment, on a cabinet",
            },
            {
              de: "Hinweis #29 „Aufzeichnung“ // „Der Unbekannte“\nIm Durchgang nach dem Kellerabteil auf dem Tisch hinterhalb der Treppen",
              en: "Clue #29 “Recording” // “The Stranger”\nIn the passage after the basement compartment, on the table behind the stairs",
            },
            {
              de: "Hinweis #24 „Videokamera“ // „Der Unbekannte“\nOberhalb der Treppen rechts durch eine grüne Doppeltür durch, dort steht die Videokamera",
              en: "Clue #24 “Video Camera” // “The Stranger”\nAbove the stairs, through a green double door to the right - the video camera stands there",
            },
            {
              de: "Hinweis #25 „Puppe in Sams Kleidern“ // „Der Unbekannte“\nDie Puppe sitzt in einem Stuhl im selben Raum, in dem auch die Videokamera steht",
              en: "Clue #25 “Doll in Sam's Clothes” // “The Stranger”\nThe doll sits in a chair in the same room as the video camera",
            },
            {
              de: "Hinweis #15 „Bergarbeiter-Foto“ // „1952“\nOben in dem Bereich der Mine mit den Loren und dem großen verschlossenen Tor steht eine grüne Truhe",
              en: "Clue #15 “Miner Photo” // “1952”\nUp in the area of the mine with the mine carts and the large locked gate stands a green chest",
            },
            {
              de: "Totem Verlust #3\nGanz oben in dem Bereich der Mine mit den Loren und dem großen verschlossenen Tor liegt das Totem",
              en: "Loss Totem #3\nRight at the top of the mine area with the mine carts and the large locked gate lies the totem",
            },
            {
              de: "Hinweis #14 „Stechuhr“ // „1952“\nIm Minen-Abteil mit dem Aufzug findet man hinten rechts die Stechuhr",
              en: "Clue #14 “Time Clock” // “1952”\nIn the mine compartment with the elevator, you'll find the time clock at the back right",
            },
            {
              de: "Hinweis #16 „Bergarbeiter-Familienfoto“ // „1952“\nIm Bereich, nachdem Emily die Holzlatten durchgebrochen hat, steht eine gelbe metallene Dose rechts in einer Nische - umdrehen!",
              en: "Clue #16 “Miner Family Photo” // “1952”\nIn the area after Emily breaks through the wooden slats, a yellow metal tin stands in a niche on the right - flip it over!",
            },
            {
              de: "Totem Tod #5\nOberhalb der Felswand links in der Sackgasse auf dem Boden",
              en: "Death Totem #5\nAbove the rock face, left in the dead end, on the ground",
            },
            {
              de: "Hinweis #13 „Hannahs Brille“ // „Die Zwillinge“\nLiegt direkt rechts vor Emilys Füßen in dem offenen Bereich der Höhle",
              en: "Clue #13 “Hannah's Glasses” // “The Twins”\nLies directly to the right in front of Emily's feet in the open area of the cave",
            },
            {
              de: "Hinweis #17 „Tattoo-Foto“ // „Die Zwillinge“\nLinks in dem Bereich der Höhle auf einem Metallfass",
              en: "Clue #17 “Tattoo Photo” // “The Twins”\nLeft in the cave area, on a metal barrel",
            },
            {
              de: "Hinweis #15 „Zeichen im Fels“ // „Die Zwillinge“\nWeiter nach links im Bereich der Höhle hinter Wellblech versteckt",
              en: "Clue #15 “Mark in the Rock” // “The Twins”\nFurther left in the cave area, hidden behind corrugated metal",
            },
            {
              de: "Hinweis #16 „Beths Kreuz“ // „Die Zwillinge“\nRechts hinterhalb dem Felsen mit den eingeritzten Zeichen in einer Nische",
              en: "Clue #16 “Beth's Cross” // “The Twins”\nRight, behind the rock with the carved marks, in a niche",
            },
            {
              de: "Hinweis #14 „Hannahs Medaillon“ // „Die Zwillinge“\nAm Ende des hellen Bereichs der Höhle auf einem grünen Metallfass - nach links neigen!",
              en: "Clue #14 “Hannah's Locket” // “The Twins”\nAt the end of the lit area of the cave, on a green metal barrel - tilt it to the left!",
            },
            {
              de: "Hinweis #18 „Beths Kopf“ // „Die Zwillinge“\nIn dem hellen Bereich der Höhle das rostige Zaun-Element zur Seite schieben und in den dahinterliegenden Raum gehen und mit der „Puppe“ interagieren.",
              en: "Clue #18 “Beth's Head” // “The Twins”\nIn the lit area of the cave, push the rusty fence piece aside, go into the room behind it, and interact with the “doll.”",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-8",
      title: { de: "Kapitel 8 „Enthüllung“", en: "Chapter 8 “Rejection”" },
      steps: [
        {
          id: "k8-1",
          title: { de: "Aufzug, Wendigo und Tagebuch", en: "Elevator, Wendigo, and diary" },
          body: {
            de: "Im Aufzug stillhalten.\n\nNach Möglichkeit immer auf den Wendigo schießen und alle Quick-Time-Events bestehen.\n\nBeim Tagebuch erst zurückblättern, da ansonsten eine Cutscene getriggert wird, sobald Ashley mit dem Buch durch ist.",
            en: "Hold still in the elevator.\n\nWhenever possible, always shoot the Wendigo and pass every quick-time event.\n\nWith the diary, page backwards first, since otherwise a cutscene triggers as soon as Ashley is done with the book.",
          },
          warning: {
            de: "Emily darf hier unter keinen Umständen erschossen werden.",
            en: "Emily must not be shot here under any circumstances.",
          },
          isSpoiler: true,
          choices: [
            { character: "Emily", options: [{ de: "Nach links", en: "To the left" }] },
            { character: "Emily", options: [{ de: "Abspringen", en: "Jump off" }] },
            {
              character: "Chris",
              options: [
                { de: "Verwirrt", en: "Confused" },
                { de: "Besorgt", en: "Concerned" },
                { de: "Vorschlagen", en: "Suggest" },
              ],
            },
            { character: "Ashley", options: [{ de: "Beruhigen", en: "Reassure" }] },
            {
              character: "Therapiesitzung 8",
              options: [
                { de: "Sie haben mich verletzt", en: "You've hurt me" },
                { de: "Es tut mir so leid", en: "I'm so sorry" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Hinweis #17 „Romantische Postkarte“ // „1952“\nGeradeaus in der sehr kleinen Holzhütte - umdrehen!",
              en: "Clue #17 “Romantic Postcard” // “1952”\nStraight ahead in the very small wooden hut - flip it over!",
            },
            {
              de: "Totem Glück #4\nDirekt nachdem Emily den kleinen Absatz heruntergesprungen ist, einmal komplett umdrehen und an das Ende des Wegs laufen, dort liegt das Totem",
              en: "Fortune Totem #4\nRight after Emily jumps down the small ledge, turn around completely once and run to the end of the path - the totem lies there",
            },
            {
              de: "Totem Gefahr #6\nDem Weg mit den Loren folgen, links neben einer sehr engen Felsspalte liegt das Totem",
              en: "Danger Totem #6\nFollow the path with the mine carts - the totem lies to the left, next to a very narrow rock crevice",
            },
            {
              de: "Hinweis #19 „Tagebuch: Kannibalismus“ // „1952“\nIm Schutzraum im Keller, Buch wird von Ashley automatisch geöffnet - zweite Seite!",
              en: "Clue #19 “Diary: Cannibalism” // “1952”\nIn the basement shelter, Ashley opens the book automatically - second page!",
            },
            {
              de: "Hinweis #18 „Tagebuch: Einleitung“ // „1952“\nIm Schutzraum im Keller, Buch wird von Ashley automatisch geöffnet - zurückblättern!",
              en: "Clue #18 “Diary: Introduction” // “1952”\nIn the basement shelter, Ashley opens the book automatically - page backwards!",
            },
            {
              de: "Hinweis #20 „Tagebuch: Geschichte“ // „1952“\nIm Schutzraum im Keller, Buch wird von Ashley automatisch geöffnet - dritte Seite!",
              en: "Clue #20 “Diary: History” // “1952”\nIn the basement shelter, Ashley opens the book automatically - third page!",
            },
            {
              de: "Hinweis #21 „Tagebuch: Kampf“ // „1952“\nIm Schutzraum im Keller, Buch wird von Ashley automatisch geöffnet - vierte Seite!",
              en: "Clue #21 “Diary: The Fight” // “1952”\nIn the basement shelter, Ashley opens the book automatically - fourth page!",
            },
            {
              de: "Hinweis #22 „Tagebuch: Biss“ // „1952“\nIm Schutzraum im Keller, Buch wird von Ashley automatisch geöffnet - fünfte Seite!",
              en: "Clue #22 “Diary: The Bite” // “1952”\nIn the basement shelter, Ashley opens the book automatically - fifth page!",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-9",
      title: { de: "Kapitel 9 „Verzweiflung“", en: "Chapter 9 “Despair”" },
      steps: [
        {
          id: "k9-1",
          title: { de: "Kapelle, Zellenbereich und Höhle", en: "Chapel, cell block, and cave" },
          body: {
            de: "In der Kapelle die Treppen auf der anderen Seite nach oben gehen und durch ein Loch im Boden in die abgesperrte Zelle springen. Hier das Gewehr und die Fackel aufnehmen.\n\nNicht auf die Ratte, aber auf den Wendigo schießen.\n\nStillhalten und Quick-Time-Event schaffen.\n\nIm umzäunten Durchgang auf den Wendigo schießen und anschließend auf das Ölfass schießen.\n\nAuf den Wendigo schießen, danach ziemlich mittig auf die Ölfässer schießen.\n\nDen Wendigo mit der Schaufel von Mike herunterschlagen.",
            en: "In the chapel, go up the stairs on the other side and jump through a hole in the floor into the locked cell. Pick up the rifle and the torch here.\n\nDon't shoot the rat, but do shoot the Wendigo.\n\nHold still and clear the quick-time event.\n\nIn the fenced-in passage, shoot the Wendigo and then shoot the oil barrel.\n\nShoot the Wendigo, then shoot the oil barrels roughly in the middle.\n\nKnock the Wendigo down with Mike's shovel.",
          },
          warning: {
            de: "Mit der verschlossenen Luke nicht interagieren, sonst stirbt Ashley - einfach den Weg zurückgehen.",
            en: "Don't interact with the sealed hatch, otherwise Ashley dies - just walk back the way you came.",
          },
          isSpoiler: true,
          choices: [
            { character: "Mike", options: [{ de: "Nach links", en: "To the left" }] },
            { character: "Mike", options: [{ de: "Verbarrikadieren", en: "Barricade" }] },
            {
              character: "Ashley",
              options: [{ de: "Stimme untersuchen", en: "Investigate the voice" }],
            },
            {
              character: "Sam",
              options: [
                { de: "Springen", en: "Jump" },
                { de: "Springen", en: "Jump" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Totem Verlust #4\nDem Weg bis in die Kapelle folgen, anschließend in den kleinen Raum hinten rechts hineingehen, dort liegt das Totem",
              en: "Loss Totem #4\nFollow the path into the chapel, then go into the small room at the back right - the totem lies there",
            },
            {
              de: "Hinweis #23 „Provisorischer Friedhof“ // „1952“\nRechts durch die hinterste Gittertüre durchgehen und nach draußen laufen, am Wegrand rechts sind die Kreuze",
              en: "Clue #23 “Makeshift Graveyard” // “1952”\nGo through the rearmost gate door on the right and walk outside - the crosses are along the right side of the path",
            },
            {
              de: "Totem Hunger #2\nDem Weg weiter folgen, auf der rechten Seite auf einem Grab liegt das Totem",
              en: "Hunger Totem #2\nKeep following the path - the totem lies on a grave on the right side",
            },
            {
              de: "Hinweis #24 „Arztbericht“ // „1952“\nIm Zellenbereich die Treppen runtergehen, in dem Raum links auf dem Tisch liegt der Bericht",
              en: "Clue #24 “Doctor's Report” // “1952”\nIn the cell block, go down the stairs - the report lies on the table in the room on the left",
            },
            {
              de: "Hinweis #25 „Alte Filmrolle“ // „1952“\nDem Weg weiter folgen bis zu einer weißen, maroden Tür auf der linken Seite, in dem Raum steht die Filmrolle",
              en: "Clue #25 “Old Film Reel” // “1952”\nKeep following the path to a white, rundown door on the left - the film reel stands in that room",
            },
            {
              de: "Hinweis #27 „Fallstudien-Akte“ // „Der Unbekannte“\nLinks aus dem Raum mit der Filmrolle raus und bei der nächsten Möglichkeit rechts in einen Raum rein, in der Schublade eines alten Tisches liegt die Akte - ganz durchblättern!",
              en: "Clue #27 “Case Study File” // “The Stranger”\nLeft out of the room with the film reel, then right into a room at the next opportunity - the file lies in the drawer of an old table - flip all the way through!",
            },
            {
              de: "Hinweis #26 „Abschiedsbrief“ // „1952“\nIm selben Raum mit der Schrankwand interagieren, die Zelle aufschießen und den Brief von der Leiche nehmen - umdrehen!",
              en: "Clue #26 “Farewell Letter” // “1952”\nIn the same room, interact with the cabinet wall, shoot the cell open and take the letter from the corpse - flip it over!",
            },
            {
              de: "Totem Tod #3\nLinks durch die weiße große Doppeltür, die Treppen nach oben gehen und dem Weg folgen, bis man direkt auf einen Sichtschutz-Vorhang zuläuft, hinter diesem liegt das Totem",
              en: "Death Totem #3\nLeft through the large white double door, up the stairs and follow the path until you run straight into a privacy curtain - the totem lies behind it",
            },
            {
              de: "Interagierbares Objekt #10 (Seltsame Figur)\nDem Weg weiter folgen bis zu einem großen Loch in der Mauer, auf der rechten Flurseite ist eine Zelle offen, in dieser steht links ein Tisch, auf welchem die Figur liegt",
              en: "Interactive object #10 (strange figure)\nKeep following the path to a large hole in the wall - on the right side of the hallway a cell is open, and inside, on a table to the left, lies the figure",
            },
            {
              de: "Totem Verlust #6\nDem Weg folgen bis zur verschlossenen Tür, danach um 180° drehen, dort liegt das Totem",
              en: "Loss Totem #6\nFollow the path to the locked door, then turn 180° - the totem lies there",
            },
            {
              de: "Totem Glück #2\nDem Weg folgen bis es links oder rechts (Richtung Luke) geht, hier links halten, dort liegt das Totem in einem kleinen Durchgang",
              en: "Fortune Totem #2\nFollow the path until it splits left or right (towards the hatch) - keep left here, the totem lies in a small passage",
            },
            {
              de: "Totem Tod #6\nOberhalb der Wand, die Sam hochgeklettert ist, links am Ende des Wegs",
              en: "Death Totem #6\nAbove the wall Sam climbed up, left at the end of the path",
            },
            {
              de: "Totem Hunger #5\nDem Weg entlang der Stalagmiten folgen und links halten, hier gibt es am Ende des Wegs eine Bucht, in der das Totem liegt",
              en: "Hunger Totem #5\nFollow the path along the stalagmites and keep left - at the end of the path there's an alcove where the totem lies",
            },
          ],
        },
      ],
    },
    {
      id: "kapitel-10",
      title: { de: "Kapitel 10 „Reue“", en: "Chapter 10 “Remorse”" },
      steps: [
        {
          id: "k10-1",
          title: {
            de: "Das Wasser, der Fahrstuhl und die Flucht",
            en: "The water, the elevator, and the escape",
          },
          body: {
            de: "",
            en: "",
          },
          warning: {
            de: "Matt und Jessica müssen jedes Quick-Time-Event sowie das Stillhalten schaffen, da andernfalls deren Leben auf dem Spiel steht.\n\nSam muss jedes Stillhalten schaffen, damit die anderen genug Zeit haben, um die Lodge zu verlassen. Andernfalls stirbt sonst doch noch jemand.",
            en: "Matt and Jessica must succeed at every quick-time event and every hold-still moment, otherwise their lives are at stake.\n\nSam must succeed at every hold-still moment so the others have enough time to leave the lodge. Otherwise, someone still dies at the end.",
          },
          isSpoiler: true,
          choices: [
            { character: "Matt", options: [{ de: "Informieren", en: "Inform" }] },
            {
              character: "Matt",
              options: [
                { de: "Verstecken", en: "Hide" },
                { de: "Zusammen verstecken", en: "Hide together" },
              ],
            },
            {
              character: "Sam",
              options: [
                { de: "Springen", en: "Jump" },
                { de: "Vorsprung greifen", en: "Grab the ledge" },
              ],
            },
            {
              character: "Sam",
              options: [
                { de: "Verschließen", en: "Lock it" },
                { de: "Mike retten", en: "Save Mike" },
                { de: "Verstecken", en: "Hide" },
                { de: "Verstecken", en: "Hide" },
              ],
            },
          ],
          collectibles: [
            {
              de: "Hinweis #19 „Beths Uhr“ // „Die Zwillinge“\nAm Wassereinstieg links vorbei gehen und bis nach hinten durchlaufen, die Uhr liegt am Boden in einem ausgehobenen Grab - nach rechts neigen!",
              en: "Clue #19 “Beth's Watch” // “The Twins”\nAt the water entry point, walk past on the left and all the way to the back - the watch lies on the ground in a dug-up grave - tilt it to the right!",
            },
            {
              de: "Hinweis #20 „Gekritzeltes Tagebuch“ // „Die Zwillinge“\nIns Wasser gehen, darin links halten und am linken Ausstieg wieder rausklettern, direkt links liegt das Tagebuch - ganz durchblättern!",
              en: "Clue #20 “Scrawled Diary” // “The Twins”\nGo into the water, keep left, and climb back out at the exit on the left - the diary lies directly to the left - flip all the way through!",
            },
            {
              de: "Totem Gefahr #5\nAm Ende des Wassers rausklettern und über den hölzernen Steg rechts gehen, am Ende dieses Wegs liegt das Totem",
              en: "Danger Totem #5\nClimb out at the end of the water and cross the wooden footbridge on the right - the totem lies at the end of that path",
            },
            {
              de: "Totem Glück #5\nDirekt mit Josh um 180° umdrehen, links in dem Schuppen am Boden liegt das Totem",
              en: "Fortune Totem #5\nRight with Josh, turn 180° - the totem lies on the floor of the shed on the left",
            },
            {
              de: "Totem Glück #6\nDem Weg links neben dem Fahrstuhl folgen, an der Gabelung links Richtung Sackgasse abbiegen, dort liegt das Totem",
              en: "Fortune Totem #6\nFollow the path left of the elevator, at the fork turn left towards the dead end - the totem lies there",
            },
            {
              de: "Totem Hunger #6\nNach dem Herausklettern aus dem Wasser direkt links in einer kleinen Nische auf dem Weg",
              en: "Hunger Totem #6\nAfter climbing out of the water, directly left in a small niche on the path",
            },
          ],
        },
      ],
    },
    {
      id: "trophaeen",
      title: { de: "Trophäen", en: "Trophies" },
      steps: [
        {
          id: "trophaeen-1",
          title: {
            de: "Diese 23 Trophäen werden freigeschaltet",
            en: "These 23 trophies will unlock",
          },
          body: {
            de: "Folgende Trophäen werden durch die Handlungen und Entscheidungen in diesem Durchlauf freigeschaltet:\n\nIch weiß, was du letztes Jahr getan hast\nLodge-Fieber\nOne-Hour-Selfie\nDas war abzusehen\nEinfach atmen\nWenn ein Psycho ruft\nDer Psycho-Kampf\nKarneval der Einsamkeit\nDu hast ihre Augen geöffnet\nUnser Gastgeber\nSprich mit eM\nDer schicksalhafte Abstieg\nEs glänzt\nPatient Sematary\nDer geschickte Wolfsmann\nEin amerikanischer Überlebender in Kanada\nZieh mich durch die Hölle\nEine Geschichte von zwei Schwestern\nEin Omen?\nDie Hütte in den Blackwoods\nBlackwood-Land\nSie werden alle leben\nWir müssen über Josh reden",
            en: "The following trophies unlock through the actions and choices in this playthrough (translated from the original German trophy names):\n\nI Know What You Did Last Year\nLodge Fever\nOne-Hour-Selfie\nThat Was Predictable\nJust Breathe\nWhen a Psycho Calls\nThe Psycho Fight\nCarnival of Loneliness\nYou Opened Her Eyes\nOur Host\nTalk to eM\nThe Fateful Descent\nIt Shines\nPatient Sematary\nThe Skilled Wolf Man\nAn American Survivor in Canada\nDrag Me Through Hell\nA Tale of Two Sisters\nAn Omen?\nThe Cabin in the Blackwoods\nBlackwood Land\nThey Will All Live\nWe Need to Talk About Josh",
          },
        },
      ],
    },
  ],
};

/**
 * Man of Medan achievement guide for the PC/Steam version, adapted from a
 * single walkthrough source (no separate sources list was supplied with this
 * update - see project notes if attribution links should be added later).
 */
export const manOfMedanTrophyGuide: Guide = {
  slug: "man-of-medan-trophaeen-guide",
  gameSlug: "man-of-medan",
  gameTheme: "man-of-medan",
  title: {
    de: "Erfolge-Guide: 30 Erfolge auf PC",
    en: "Achievement Guide: 30 Achievements on PC",
  },
  shortDescription: {
    de: "Schritt für Schritt zu allen 30 Steam-Erfolgen: Solostory, Filmabend, Gemeinsame Story, fehlende Sammelobjekte und alle vier Enden.",
    en: "Step by step to all 30 Steam achievements: Solo Story, Movie Night, Shared Story, missing collectibles, and all four endings.",
  },
  category: "trophy-guide",
  platforms: ["PC"],
  difficulty: "casual",
  estimatedDurationMinutes: 1650,
  prerequisites: [
    {
      de: "Spoilerwarnung: Die Anleitung verrät Todesfälle, Wendungen und alle Enden.",
      en: "Spoiler warning: this guide reveals deaths, twists, and every ending.",
    },
    {
      de: "Dieser Guide bezieht sich auf die PC-Fassung (Steam) und ihre 30 Erfolge - einen Platin-Erfolg gibt es hier nicht.",
      en: "This guide covers the PC (Steam) version and its 30 achievements - there's no platinum achievement here.",
    },
    {
      de: "Für „Zusammenarbeit lernen“ (Gemeinsame Story) wird eine zweite Person über die Steam-Freundesliste benötigt; automatisches Matchmaking gibt es nicht.",
      en: "“Learning to work together” (Shared Story) needs a second person via your Steam friends list; there's no automatic matchmaking.",
    },
  ],
  tags: ["trophy-guide", "man-of-medan", "walkthrough", "endings", "collectibles", "pc", "steam"],
  sources: [],
  downloads: [],
  updatedAt: "2026-08-30",
  isDemo: false,
  chapters: [
    {
      id: "vorwort",
      title: { de: "Vorwort", en: "Foreword" },
      steps: [
        {
          id: "uebersicht",
          title: { de: "Übersicht", en: "Overview" },
          body: {
            de: "Schwierigkeit: ca. 3 von 10.\n\nZeitaufwand: ca. 25-30 Stunden.\n\nKomplette Durchläufe: 3, plus Kapitelwahl.\n\nPlattform: PC (Steam).\n\nErfolge: 30 - ein Platin-Erfolg existiert auf dieser Plattform nicht.\n\nOnline erforderlich: Ja, für „Zusammenarbeit lernen“ wird eine zweite Person benötigt.\n\nSammelobjekte: 50 Geheimnisse und 13 Bilder.",
            en: "Difficulty: roughly 3 out of 10.\n\nTime needed: roughly 25-30 hours.\n\nFull playthroughs: 3, plus chapter select.\n\nPlatform: PC (Steam).\n\nAchievements: 30 - there's no platinum achievement on this platform.\n\nOnline required: Yes, “Learning to work together” needs a second person.\n\nCollectibles: 50 secrets and 13 pictures.",
          },
        },
        {
          id: "benutzung",
          title: { de: "So benutzt du diesen Guide", en: "How to use this guide" },
          body: {
            de: "Beginne jeden Durchlauf auf einem neuen Speicherplatz.\n\nÜberschreibe keinen abgeschlossenen Spielstand.\n\nFür einen Speicherzweig: Kapitelwahl → Kapitel → neuer Speicherplatz.\n\nFür Beziehungen und Enden musst du ab dem gewählten Kapitel ohne Sprung weiterspielen.\n\nDie Anleitung verwendet deutsche Steam-Erfolgs- und Kapitelnamen neben den englischen.\n\nWo der genaue Dialogtext je nach Version abweicht, wird die Handlung eindeutig beschrieben.\n\nBei QTEs drückst du die auf dem Bildschirm angezeigte Taste - die Anzeige richtet sich nach deiner Tastatur-, Maus- oder Controllerbelegung.",
            en: "Start every playthrough on a new save slot.\n\nDon't overwrite a completed save.\n\nFor a save branch: Chapter Select → chapter → new save slot.\n\nFor relationships and endings, keep playing from the chosen chapter without skipping ahead.\n\nThis guide uses the German Steam achievement and chapter names alongside the English ones.\n\nWhere the exact dialogue text differs by version, the action itself is described unambiguously.\n\nFor QTEs, press whatever button is shown on screen - the prompt matches your keyboard, mouse, or controller bindings.",
          },
        },
      ],
    },
    {
      id: "schritt-1-solostory",
      title: {
        de: "Schritt 1: Solostory - alle retten und Sammelobjekte holen",
        en: "Step 1: Solo Story - save everyone and grab the collectibles",
      },
      steps: [
        {
          id: "ziele",
          title: { de: "Vorbereitung und Ziele", en: "Setup and goals" },
          body: {
            de: "Wähle Alleine spielen → Neue Story → Kinofassung → Neue Speicherdaten.\n\nZiele: 🏆 Ich mach das allein, 🏆 Ich schätze, das ist doch was, 🏆 Turteltauben, 🏆 Deine Meinung?, sowie fast alle Sammel- und Kapitel-Erfolge.",
            en: "Choose Play alone → New story → Theatrical cut → New save data.\n\nGoals: 🏆 Going it alone, 🏆 That's something, I suppose, 🏆 Lovebirds, 🏆 You got a better way?, plus almost all the collectible and chapter achievements.",
          },
        },
        {
          id: "chinesischer-markt",
          title: { de: "Chinesischer Markt", en: "Chinese Market" },
          body: {
            de: "Nimm beim Wahrsager einen der beiden Steine - die Wahl ist egal. Gehe zum Trainingsdummy, triff jedes Ziel und drücke die jeweils eingeblendete Taste rechtzeitig.\n\nMit Tastatur und Maus bewegst du den Zeiger auf das Ziel und bestätigst mit der angezeigten Eingabe, mit Controller gelten die eingeblendeten Controller-Symbole. Lade bei einem Fehler das Kapitel sofort neu.\n\nErfolge: 🏆 Karatemeister, sowie Fortschritt für 🏆 Aber beeilt euch!.",
            en: "Take either stone from the fortune teller - it doesn't matter which. Go to the training dummy, hit every target, and press the prompted button in time.\n\nWith keyboard and mouse, move the pointer onto the target and confirm with the shown input; with a controller, the shown controller icons apply. If you make a mistake, reload the chapter immediately.\n\nAchievements: 🏆 Karate Master, plus progress towards 🏆 As long as you're quick.",
          },
        },
        {
          id: "die-duke",
          title: { de: "Die Duke", en: "The Duke" },
          body: {
            de: "Spiele als Brad. Wenn Alex von einer wichtigen Entscheidung erzählt, wähle SENTIMENTAL – „Hör auf deinen Bauch.“ Beantworte die übrigen Gespräche freundlich - damit kann Alex später den Heiratsantrag machen.\n\nKurzer Zweig für 🏆 Sache unter Brüdern: Starte „Die Duke“ später auf einem separaten Speicherplatz neu und wähle NACHTRAGEND – „Ich musste arbeiten.“, danach VORWURFSVOLL – „Ich wurde eingeladen.“",
            en: "Play as Brad. When Alex talks about an important decision, choose SENTIMENTAL - “Trust your gut.” Answer the rest of the conversations warmly - this lets Alex make the proposal later on.\n\nShort branch for 🏆 Brother thing, you know: later restart “The Duke” on a separate save slot and choose RESENTFUL - “I had to work.”, then ACCUSATORY - “I was invited.”",
          },
          choices: [
            {
              character: "Brad",
              options: [
                {
                  de: "SENTIMENTAL – „Hör auf deinen Bauch.“",
                  en: "SENTIMENTAL - “Trust your gut.”",
                },
              ],
            },
          ],
        },
        {
          id: "schiffswrack",
          title: { de: "Schiffswrack", en: "Wreck" },
          body: {
            de: "Sprich als Alex vor dem Tauchgang mit Brad. Reagiere beeindruckt auf seine Vorbereitung, versprich ihm etwas Interessantes mitzubringen und betone, dass ihr die Sache gemeinsam durchsteht.\n\nGehe unter Deck und untersuche das weiß gerahmte Bild an der Wand.",
            en: "As Alex, talk to Brad before the dive. React impressed by his preparation, promise to bring him back something interesting, and stress that you're in this together.\n\nGo below deck and examine the white-framed picture on the wall.",
          },
          warning: {
            de: "Nimm später unbedingt die Kamera mit.",
            en: "Make sure to pick up the camera later on.",
          },
          collectibles: [{ de: "📸 Weißes Bild\nKamera", en: "📸 White photo\nCamera" }],
        },
        {
          id: "ungebetene-gaeste",
          title: { de: "Ungebetene Gäste", en: "Uninvited Guests" },
          body: {
            de: "Im Flugzeug: Untersuche das schwarz gerahmte Bild nahe dem ersten Durchgang, schwimme durch die Öffnung oberhalb der Tür und untersuche Flugplan, Geschoss sowie die Halterung des fehlenden Rettungsboots. Bestehe das QTE, damit Julia sich nicht verletzt.\n\nHeiratsantrag: Tauche nach der Explosion nicht sofort auf und halte die Dekompressionszeit ein. Beim Antrag wählst du ERSTAUNT – „Wir sind fast gestorben!“, danach LIEBEVOLL – „Ja!“ Belohnung: 🏆 Klar will ich dich heiraten!\n\nConrad und Fliss: Spiele Fliss freundlich und gelassen, reagiere selbstsicher auf Conrads Sprüche und zeige dich von ihm beeindruckt. Sprich zuerst mit Brad, dann mit Conrad. Flirte verspielt und romantisch, reagiere besorgt auf das Fischerboot, und wenn Conrad Geld ins Wasser wirft, reagiere amüsiert.",
            en: "On the plane: examine the black-framed picture near the first passage, swim through the opening above the door, and examine the flight plan, the shell, and the mount of the missing lifeboat. Pass the QTE so Julia doesn't get hurt.\n\nProposal: don't surface right after the explosion and respect the decompression time. At the proposal, choose ASTOUNDED - “We almost died!”, then LOVING - “Yes!” Reward: 🏆 Yes! Yes, I'll marry you!\n\nConrad and Fliss: play Fliss friendly and relaxed, react confidently to Conrad's remarks, and show you're impressed by him. Talk to Brad first, then Conrad. Flirt playfully and romantically, react worried to the fishing boat, and when Conrad throws money into the water, react amused.",
          },
          choices: [
            {
              character: "Julia (proposal)",
              options: [
                {
                  de: "ERSTAUNT – „Wir sind fast gestorben!“",
                  en: "ASTOUNDED - “We almost died!”",
                },
              ],
            },
            {
              character: "Julia (proposal)",
              options: [{ de: "LIEBEVOLL – „Ja!“", en: "LOVING - “Yes!”" }],
            },
          ],
          warning: {
            de: "Damit bereitest du 🏆 Ein kühles Gebräu und 🏆 Deine Meinung? vor.",
            en: "This sets up 🏆 A pint of frosty amber liquid and 🏆 You got a better way?",
          },
          collectibles: [
            {
              de: "📸 Zwei schwarze Bilder\n🔎 Flugplan, Geschoss, Halterung des fehlenden Rettungsboots",
              en: "📸 Two black photos\n🔎 Flight plan, shell, mount of the missing lifeboat",
            },
          ],
        },
        {
          id: "verlassenes-schiff",
          title: { de: "Verlassenes Schiff", en: "Abandoned Ship" },
          body: {
            de: "Dieses kurze Kapitel benötigt keine besonderen Entscheidungen - sammle einfach die Wachnotiz ein.",
            en: "This short chapter doesn't need any special choices - just pick up the guard's note.",
          },
          collectibles: [{ de: "🔎 Wachnotiz", en: "🔎 Guard's note" }],
        },
        {
          id: "eindringlinge",
          title: { de: "Eindringlinge", en: "Intrusion" },
          body: {
            de: "Hauptspielstand: Bleibe als Conrad ruhig, beginne keinen Kampf und verrate Brads Versteck nicht. Lass Conrad nicht mit dem Schnellboot fliehen. Folge als Fliss den Anweisungen der Piraten und hilf den anderen an Deck, damit Brad unentdeckt bleibt.\n\nZweig: Fenster und Schnellboot - starte „Eindringlinge“ auf einem separaten neuen Speicherplatz. Entscheide, dass Conrad durch das Fenster flieht, warte auf den Blitz und drücke die Taste, wenn Conrad bis sechs gezählt hat. Belohnung: 🏆 Fenster knacken bei Donner.\n\nBestehe danach das Herzschlagereignis, wähle FLIEHEN und bestehe alle QTEs, besonders den kurzen letzten QTE beim Schuss. Belohnung: 🏆 Wir kriegen ihn nie mit dem alten Kahn! Kehre anschließend zum Hauptspielstand zurück.",
            en: "Main save: stay calm as Conrad, don't start a fight, and don't give away Brad's hiding spot. Don't let Conrad flee on the speedboat. As Fliss, follow the pirates' instructions and help the others on deck, so Brad stays undiscovered.\n\nBranch: window and speedboat - start “Intrusion” on a separate new save slot. Decide that Conrad flees through the window, wait for the lightning, and press the button once Conrad has counted to six. Reward: 🏆 Break 'em during the thunder.\n\nThen pass the heartbeat event, choose ESCAPE, and pass all QTEs, especially the short final shooting QTE. Reward: 🏆 Can't catch him with this old junker. Afterwards, return to the main save.",
          },
          choices: [
            {
              character: "Conrad",
              options: [{ de: "Bleiben (nicht fliehen)", en: "Stay (don't flee)" }],
            },
          ],
        },
        {
          id: "geistergeschichte",
          title: { de: "Geistergeschichte", en: "Ghost Story" },
          body: {
            de: "Spiele Julia liebevoll: Erzähle die Tauchgeschichte fröhlich, reagiere sentimental auf Alex, beruhige ihn und zeige offen deine Zuneigung.",
            en: "Play Julia lovingly: tell the diving story cheerfully, react sentimentally to Alex, reassure him, and openly show your affection.",
          },
          choices: [
            { character: "Julia", options: [{ de: "Fröhlich", en: "Cheerful" }] },
            { character: "Julia", options: [{ de: "Sentimental", en: "Sentimental" }] },
            { character: "Julia", options: [{ de: "Beruhigend", en: "Reassuring" }] },
            { character: "Julia", options: [{ de: "Liebevoll", en: "Adoring" }] },
          ],
        },
        {
          id: "gefangen",
          title: { de: "Gefangen", en: "Trapped" },
          body: {
            de: "Reagiere als Conrad verwundert auf das verlassene Schiff, stimme Fliss zu und frage interessiert nach ihrer Meinung. Entscheide, die Piraten abzulenken, und stelle den Schrank wieder vor die Lüftung.\n\nFür Conrads Eigenschaft ist ZUVERSICHTLICH – „Ein verlassenes Schiff.“ entscheidend.\n\nMögliche Belohnungen: 🏆 Ein kühles Gebräu und 🏆 Wenn es dir recht ist, Käpt'n?",
            en: "React puzzled as Conrad about the abandoned ship, agree with Fliss, and ask about her opinion with interest. Choose to distract the pirates, and put the cabinet back in front of the vent.\n\nFor Conrad's trait, CONFIDENT - “An abandoned ship.” is what matters.\n\nPossible rewards: 🏆 A pint of frosty amber liquid and 🏆 If you're selling, I'm buying.",
          },
          choices: [
            {
              character: "Conrad",
              options: [
                {
                  de: "ZUVERSICHTLICH – „Ein verlassenes Schiff.“",
                  en: "CONFIDENT - “An abandoned ship.”",
                },
              ],
            },
          ],
          collectibles: [
            { de: "🔎 Zeitung von 1947, Millers Brief", en: "🔎 1947 newspaper, Miller's letter" },
          ],
        },
        {
          id: "entkommen",
          title: { de: "Entkommen", en: "An Escape" },
          body: {
            de: "Antworte als Conrad selbstsicher und warne Fliss. Durchsuche alle Räume, bevor du der Gruppe folgst.\n\nBei ausreichend positiver Beziehung: 🏆 Deine Meinung?",
            en: "Answer confidently as Conrad and warn Fliss. Search every room before following the group.\n\nWith a strong enough relationship: 🏆 You got a better way?",
          },
          choices: [
            { character: "Conrad", options: [{ de: "Selbstsicher", en: "Self-assured" }] },
            { character: "Conrad", options: [{ de: "Fliss warnen", en: "Warn Fliss" }] },
          ],
          collectibles: [
            {
              de: "🔎 Wachplan, Reeds Brief, Ingenieurslogbuch, Tagebuch\n📸 Schwarzes Bild",
              en: "🔎 Guard schedule, Reed's letter, engineer's logbook, diary\n📸 Black photo",
            },
          ],
        },
        {
          id: "saerge",
          title: { de: "Särge", en: "Caskets" },
          body: {
            de: "Sammeln: Lies Küchenplan und Tagebuch vollständig, untersuche das schwarz gerahmte Bild sowie alle vier Särge, gehe im Krankenbereich durch die linke Tür und untersuche Leiche und EKG-Bericht.\n\nAlex' Eigenschaft: Nimm das Messer rechts von der Menütafel und wähle ZUVERSICHTLICH – „Könnte nützlich sein.“ Belohnung: 🏆 Starker Mann, zeig's uns!\n\nAlex und Julia: Öffne den Schrank, aus dem der Topf fällt, sage Julia die Wahrheit, reagiere besorgt und unterstütze sie. Untersuche den unteren linken Sarg und reagiere erschrocken. Bei ausreichend positiver Beziehung: 🏆 Turteltauben.",
            en: "Collecting: read the kitchen plan and diary in full, examine the black-framed picture and all four caskets, go through the left door in the medical area, and examine the corpse and ECG report.\n\nAlex's trait: pick up the knife to the right of the menu board and choose CONFIDENT - “Could be useful.” Reward: 🏆 Big man on campus.\n\nAlex and Julia: open the cabinet the pot falls out of, tell Julia the truth, react worried, and support her. Examine the lower-left casket and react shocked. With a strong enough relationship: 🏆 Lovebirds.",
          },
          choices: [
            {
              character: "Alex",
              options: [
                {
                  de: "ZUVERSICHTLICH – „Könnte nützlich sein.“",
                  en: "CONFIDENT - “Could be useful.”",
                },
              ],
            },
          ],
          collectibles: [
            {
              de: "🔎 Küchenplan, Tagebuch, vier Särge, Leiche, EKG-Bericht\n📸 Schwarzes Bild",
              en: "🔎 Kitchen plan, diary, four caskets, corpse, ECG report\n📸 Black photo",
            },
          ],
        },
        {
          id: "danny",
          title: { de: "Danny", en: "Danny" },
          body: {
            de: "Folge Danny, bis er eine Mütze wegtritt. Gehe zurück, hebe sie auf und drehe sie um - damit kennst du den Namen Ourang Medan. Nimm nach Dannys Flucht seine Taschenlampe, gehe zurück und untersuche das weiß gerahmte Bild sowie anschließend die Hundemarke.",
            en: "Follow Danny until he kicks off a cap. Go back, pick it up, and turn it over - this reveals the name Ourang Medan. After Danny flees, take his flashlight, go back, and examine the white-framed picture and then the dog tag.",
          },
          collectibles: [
            {
              de: "🔎 Medan-Mütze, schreiende Leiche, Hundemarke\n📸 Weißes Bild",
              en: "🔎 Medan cap, screaming corpse, dog tag\n📸 White photo",
            },
          ],
        },
        {
          id: "freunde-finden",
          title: { de: "Freunde finden", en: "Finding Friends" },
          body: {
            de: "Durchsuche mit Brad jeden Raum. Öffne im Umkleideraum den Spind mit der Schreckfigur, gehe einige Schritte weg, kehre zurück und öffne den Spind erneut. Nimm die Gasmaske mit und lass den Schraubenschlüssel liegen.",
            en: "Search every room with Brad. Open the changing-room locker with the scarecrow figure, step away a few paces, come back, and open the locker again. Take the gas mask and leave the wrench where it is.",
          },
          collectibles: [
            {
              de: "🔎 Nachricht, Infanterieabzeichen, Schlossnotiz, Funkermemo\n📸 Weißes Bild\nGasmaske",
              en: "🔎 Note, infantry badge, lock note, radioman's memo\n📸 White photo\nGas mask",
            },
          ],
        },
        {
          id: "ritual",
          title: { de: "Ritual", en: "Ritual" },
          body: {
            de: "Hier läuft ein Zeitlimit. Gehe im roten Ballsaal sofort zur Bühne und betritt den kleinen Raum rechts davon. Untersuche zuerst das weiß gerahmte Bild, ziehe den Hebel und gehe durch den geöffneten Vorhang. Gehe rechts am Sarg vorbei nach draußen und kehre nach einigen Sekunden zurück. Untersuche Kiste, beschädigte Kabel und Handbuch. Greife Brad nicht an.",
            en: "There's a time limit here. In the red ballroom, head straight to the stage and enter the small room to its right. Examine the white-framed picture first, pull the lever, and go through the opened curtain. Go outside past the casket on the right and come back after a few seconds. Examine the crate, damaged cables, and manual. Don't attack Brad.",
          },
          warning: {
            de: "Brad und Fliss erkennen einander, weil Brad die Gasmaske trägt und Fliss Frischluft geatmet hat.",
            en: "Brad and Fliss recognise each other because Brad is wearing the gas mask and Fliss has breathed fresh air.",
          },
          collectibles: [
            {
              de: "🔎 Chemikalienleck, beschädigte Leitungen, Handbuch\n📸 Weißes Bild",
              en: "🔎 Chemical leak, damaged pipes, manual\n📸 White photo",
            },
          ],
        },
        {
          id: "unter-druck",
          title: { de: "Unter Druck", en: "Pressure" },
          body: {
            de: "Nimm die Schaufel, wenn Brad oder Fliss eingeschlossen wird. Schlage nicht auf das Schloss, sondern zerstöre die beschädigten Scharniere, und befreie die eingeschlossene Person. Wähle im Gespräch nacheinander die besorgte, die verängstigte und die erwartungsvolle Antwort.",
            en: "Grab the shovel when Brad or Fliss gets trapped. Don't hit the lock - destroy the damaged hinges instead - and free the trapped person. In the conversation, choose the worried, then the frightened, then the expectant response, in that order.",
          },
          warning: { de: "Belohnung: 🏆 Aye, aye, Käpt'n", en: "Reward: 🏆 Aye, aye captain" },
          choices: [
            { character: "Fliss/Brad", options: [{ de: "Besorgt", en: "Worried" }] },
            { character: "Fliss/Brad", options: [{ de: "Verängstigt", en: "Frightened" }] },
            { character: "Fliss/Brad", options: [{ de: "Erwartungsvoll", en: "Expectant" }] },
          ],
          collectibles: [
            { de: "🔎 Bericht über Geistergerüchte", en: "🔎 Report about ghost rumours" },
          ],
        },
        {
          id: "glamourgirl",
          title: { de: "Glamourgirl", en: "Glamour Girl" },
          body: {
            de: "Durchsuche zu Beginn die offenen Räume nach Karte, Bild und Befehl. Bestehe alle QTEs und wähle VERSTECKEN. Bestehe das Herzschlagereignis und die nächste QTE-Folge. Wähle am Ende STELLEN, nicht „Springen“.",
            en: "At the start, search the open rooms for the map, picture, and order. Pass all QTEs and choose HIDE. Pass the heartbeat event and the following QTE sequence. At the end, choose STAND YOUR GROUND, not “Jump”.",
          },
          warning: {
            de: "Belohnung: 🏆 Aber beeilt euch!",
            en: "Reward: 🏆 As long as you're quick",
          },
          collectibles: [
            {
              de: "🔎 Wasseraufbereitungsplan, Mann-über-Bord-Befehl\n📸 Weißes Bild",
              en: "🔎 Water treatment plan, man-overboard order\n📸 White photo",
            },
          ],
        },
        {
          id: "notsignal",
          title: { de: "Notsignal", en: "Distress Signal" },
          body: {
            de: "Sammle auf dem Außendeck die Flakhülse, lies die Gasmaskenanleitung vollständig und betritt die Brücke. Lies dort das Schiffslogbuch vollständig, untersuche das schwarz gerahmte Bild und lies Seekarte und Navigator-Notizbuch.\n\nBetritt vorsichtig den Funkraum, gehe zuerst nach rechts und lies die letzte Funknachricht, bevor du dich dem Funkgerät näherst. Übermittle die Koordinaten und melde den Namen Ourang Medan. Belohnung: 🏆 Der Name des Kahns.\n\nWenn Alex entscheidet, wer hinuntergeht, ermutige Brad dazu.",
            en: "Collect the flak shell casing on the outer deck, read the gas mask instructions in full, and enter the bridge. Read the ship's logbook there in full, examine the black-framed picture, and read the nautical chart and navigator's notebook.\n\nCarefully enter the radio room, go right first and read the last radio message before approaching the radio. Transmit the coordinates and report the name Ourang Medan. Reward: 🏆 The name of this vessel.\n\nWhen Alex decides who goes down below, encourage Brad to do it.",
          },
          warning: {
            de: "Bei ausreichend guter Beziehung: 🏆 Medium-Bro",
            en: "With a strong enough relationship: 🏆 Medium bro",
          },
          choices: [
            {
              character: "Alex",
              options: [
                { de: "Ermutigend (Brad hinunterschicken)", en: "Encouraging (send Brad down)" },
              ],
            },
          ],
          collectibles: [
            {
              de: "🔎 Flakhülse, Gasmaskenanleitung, Schiffslogbuch, Seekarte, Navigator-Notizbuch, Funknachricht\n📸 Schwarzes Bild",
              en: "🔎 Flak shell casing, gas mask instructions, ship's logbook, nautical chart, navigator's notebook, radio message\n📸 Black photo",
            },
          ],
        },
        {
          id: "in-der-tiefe",
          title: { de: "In der Tiefe", en: "Depths" },
          body: {
            de: "Untersuche den Safe im ersten Seitenraum, lies die Patientenakte und im Maschinenraum das Logbuch. Untersuche das weiß gerahmte Bild und schalte den Strom ein. Nimm das Atemschutzgerät mit und bestehe das Herzschlagereignis bei Olson.\n\nWähle bei der Flucht die beunruhigte Antwort, damit nur ein normales QTE folgt.",
            en: "Examine the safe in the first side room, read the patient file, and the log in the engine room. Examine the white-framed picture and turn the power on. Take the rebreather and pass the heartbeat event at Olson.\n\nDuring the escape, choose the disturbed response so only a normal QTE follows.",
          },
          warning: {
            de: "Lies die Militärbefehle neben Danny sofort - hier läuft ein Zeitlimit.",
            en: "Read the military orders next to Danny immediately - there's a time limit here.",
          },
          choices: [{ character: "Alex/Julia", options: [{ de: "Beunruhigt", en: "Disturbed" }] }],
          collectibles: [
            {
              de: "🔎 Sitzungsprotokoll, Patientenakte, Maschinenraum-Log, Militärbefehle\n📸 Weißes Bild",
              en: "🔎 Session transcript, patient file, engine-room log, military orders\n📸 White photo",
            },
          ],
        },
        {
          id: "junior",
          title: { de: "Junior", en: "Junior" },
          body: {
            de: "Wähle exakt: NEUGIERIG – „Was bewirkt der Dunst?“, dann BESORGT – „Da war etwas im letzten Raum.“, dann VERZWEIFELT – „Wir haben die Luft angehalten.“, dann WAFFE GREIFEN.",
            en: "Choose exactly: CURIOUS - “What's causing the mist?”, then WORRIED - “There was something in the last room.”, then DESPERATE - “We held our breath.”, then GRAB WEAPON.",
          },
          warning: {
            de: "Belohnung: 🏆 Es verwandelt sich wieder!",
            en: "Reward: 🏆 It's all gone changing on me",
          },
          choices: [
            {
              character: "Alex/Julia",
              options: [
                {
                  de: "NEUGIERIG – „Was bewirkt der Dunst?“",
                  en: "CURIOUS - “What's causing the mist?”",
                },
              ],
            },
            {
              character: "Alex/Julia",
              options: [
                {
                  de: "BESORGT – „Da war etwas im letzten Raum.“",
                  en: "WORRIED - “There was something in the last room.”",
                },
              ],
            },
            {
              character: "Alex/Julia",
              options: [
                {
                  de: "VERZWEIFELT – „Wir haben die Luft angehalten.“",
                  en: "DESPERATE - “We held our breath.”",
                },
              ],
            },
            { character: "Alex/Julia", options: [{ de: "WAFFE GREIFEN", en: "GRAB WEAPON" }] },
          ],
        },
        {
          id: "herzensangelegenheiten-oder-olson",
          title: { de: "Herzensangelegenheiten oder Olson", en: "Matters of the Heart or Olson" },
          isSpoiler: true,
          body: {
            de: "Greife keine vermeintliche Kreatur an. Alex darf weder auf die Gestalt noch auf sich selbst einstechen. Bestehe alle QTEs, hilf der bedrohten Person, rette die Verteilerkappe und lass alle fünf Figuren mit der Duke of Milan entkommen.",
            en: "Don't attack the supposed creature. Alex must not stab the figure or himself. Pass all QTEs, help the person under threat, save the distributor cap, and get all five characters to escape aboard the Duke of Milan.",
          },
          warning: {
            de: "Belohnungen: 🏆 Ich schätze, das ist doch was und 🏆 Ich mach das allein",
            en: "Rewards: 🏆 That's something, I suppose and 🏆 Going it alone",
          },
          collectibles: [{ de: "🔎 streng geheime Nachricht", en: "🔎 Top-secret message" }],
        },
      ],
    },
    {
      id: "schritt-2-filmabend",
      title: {
        de: "Schritt 2: Filmabend - nur Herzentscheidungen",
        en: "Step 2: Movie Night - heart choices only",
      },
      steps: [
        {
          id: "filmabend",
          title: { de: "Filmabend spielen", en: "Playing Movie Night" },
          body: {
            de: "Wähle Spiel nicht allein → Filmabend. Weise deinem Profil alle Figuren zu - den lokalen Modus kannst du allein mit Tastatur, Maus oder Controller abschließen. Nutze einen neuen Speicherplatz und wähle nur Antworten mit dem Herzsymbol. Gibt es keine Herzantwort, wähle NICHTS SAGEN oder lass die Zeit ablaufen. Spiele bis zum Abspann.",
            en: "Choose Not playing alone → Movie Night. Assign yourself all the characters - you can complete this local mode alone with keyboard, mouse, or controller. Use a new save slot and only pick answers with the heart symbol. If there's no heart answer, choose SAY NOTHING or let the timer run out. Play through to the credits.",
          },
          warning: {
            de: "Belohnungen: 🏆 Wie in dem Film mit dem Schiff und 🏆 Das Herz entscheidet",
            en: "Rewards: 🏆 Like that movie with the ship and 🏆 Go with your gut",
          },
        },
      ],
    },
    {
      id: "schritt-3-gemeinsame-story",
      title: {
        de: "Schritt 3: Gemeinsame Story - nur Verstandesentscheidungen",
        en: "Step 3: Shared Story - head choices only",
      },
      steps: [
        {
          id: "gemeinsame-story",
          title: { de: "Gemeinsame Story spielen", en: "Playing Shared Story" },
          body: {
            de: "Wählt Spiel nicht allein → Gemeinsame Story. Lade eine zweite Person über deine Steam-Freundesliste ein - automatisches Matchmaking gibt es nicht, und beide müssen online sein und das Spiel besitzen. Nutzt neue Speicherdaten und wählt beide nur Antworten mit dem Gehirnsymbol. Fehlt eine passende Antwort, wählt NICHTS SAGEN oder lasst die Zeit ablaufen. Sprecht euch bei Sammelobjekten ab und spielt bis zum Abspann.",
            en: "Choose Not playing alone → Shared Story. Invite a second person via your Steam friends list - there's no automatic matchmaking, and both of you need to be online and own the game. Use new save data and both pick only answers with the brain symbol. If there's no matching answer, choose SAY NOTHING or let the timer run out. Coordinate on collectibles and play through to the credits.",
          },
          warning: {
            de: "Belohnungen: 🏆 Zusammenarbeit lernen und 🏆 Alle Konsequenzen bedenken. Wird Letzteres online nicht ausgelöst, wiederhole den Verstandesdurchlauf allein oder im Filmabend.",
            en: "Rewards: 🏆 Learning to work together and 🏆 Consider all the permutations. If the latter doesn't trigger online, repeat the head-only path alone or in Movie Night.",
          },
        },
      ],
    },
    {
      id: "schritt-4-sammelobjekte",
      title: { de: "Schritt 4: Fehlende Sammelobjekte", en: "Step 4: Missing collectibles" },
      steps: [
        {
          id: "sammelobjekte-tabelle",
          title: { de: "Sammelobjekte nach Kapitel", en: "Collectibles by chapter" },
          body: {
            de: "Schiffswrack: weißes Bild, Kamera\n\nUngebetene Gäste: zwei schwarze Bilder, Flugplan, Flakgeschoss, fehlendes Rettungsboot\n\nVerlassenes Schiff: Wachnotiz\n\nGefangen: Zeitung von 1947, Millers Brief\n\nEntkommen: Wachplan, Reeds Brief, Ingenieurslogbuch, Tagebuch, schwarzes Bild\n\nSärge: Küchenplan, Tagebuch, vier Särge, Leiche, EKG-Bericht, schwarzes Bild\n\nDanny: Medan-Mütze, schreiende Leiche, Hundemarke, weißes Bild\n\nFreunde finden: Nachricht, Infanterieabzeichen, Schlossnotiz, Funkermemo, weißes Bild\n\nRitual: Chemikalienleck, beschädigte Leitungen, Handbuch, weißes Bild\n\nUnter Druck: Bericht über Geistergerüchte\n\nGlamourgirl: Wasseraufbereitungsplan, Mann-über-Bord-Befehl, weißes Bild\n\nNotsignal: Flakhülse, Gasmaskenanleitung, Schiffslogbuch, Seekarte, Navigator-Notizbuch, Funknachricht, schwarzes Bild\n\nIn der Tiefe: Sitzungsprotokoll, Patientenakte, Maschinenraum-Log, Militärbefehle, weißes Bild\n\nHerzensangelegenheiten: streng geheime Nachricht\n\nOlson: Sargmangel-Notiz, goldenes Bild\n\nKuratorenfassung/zweite Perspektive: Co-Pilot-Abzeichen, Frachtbrief, Vorfallbericht, Testergebnisse, drei Dokumente, schwarzes Bild",
            en: "Wreck: white photo, camera\n\nUninvited Guests: two black photos, flight plan, shell, missing lifeboat\n\nAbandoned Ship: guard's note\n\nTrapped: 1947 newspaper, Miller's letter\n\nAn Escape: guard schedule, Reed's letter, engineer's logbook, diary, black photo\n\nCaskets: kitchen plan, diary, four caskets, corpse, ECG report, black photo\n\nDanny: Medan cap, screaming corpse, dog tag, white photo\n\nFinding Friends: note, infantry badge, lock note, radioman's memo, white photo\n\nRitual: chemical leak, damaged pipes, manual, white photo\n\nPressure: report about ghost rumours\n\nGlamour Girl: water treatment plan, man-overboard order, white photo\n\nDistress Signal: flak shell casing, gas mask instructions, ship's logbook, nautical chart, navigator's notebook, radio message, black photo\n\nDepths: session transcript, patient file, engine-room log, military orders, white photo\n\nMatters of the Heart: top-secret message\n\nOlson: missing-casket note, golden photo\n\nCurator's Cut / second perspective: co-pilot badge, cargo manifest, incident report, test results, three documents, black photo",
          },
        },
        {
          id: "olson-goldenes-bild",
          title: { de: "Olson für das goldene Bild", en: "Olson for the golden photo" },
          body: {
            de: "Starte bei Notsignal auf einem neuen Speicherplatz. Schicke Alex und Julia hinunter, widersprich Junior wiederholt und bestreite den Dunst - Junior erschießt daraufhin Alex. Spiele mit Conrad bis Olson weiter, untersuche im Schlafraum das goldene Bild und lies dort die Sargmangel-Notiz.",
            en: "Start a new save slot at Distress Signal. Send Alex and Julia down below, repeatedly contradict Junior and deny the mist - Junior then shoots Alex. Keep playing as Conrad through to Olson, examine the golden photo in the sleeping quarters, and read the missing-casket note there.",
          },
          choices: [
            {
              character: "Alex/Julia (mit Junior)",
              options: [
                { de: "Widersprechen / Dunst bestreiten", en: "Contradict / deny the mist" },
              ],
            },
          ],
        },
        {
          id: "kuratorenfassung-zweite-perspektive",
          title: {
            de: "Kuratorenfassung oder zweite Online-Perspektive",
            en: "Curator's Cut or second online perspective",
          },
          body: {
            de: "Die Kuratorenfassung ist in der aktuellen PC-Fassung enthalten - starte sie über Alleine spielen → Neue Story → Kuratorenfassung. Fehlt sie im Menü, schließe zuerst eine Story vollständig ab und prüfe danach die installierten Steam-Inhalte.\n\nÖffne die Fotos der Kamera vollständig, um das Co-Pilot-Abzeichen zu finden. Durchsuche in Glamourgirl mit Fliss alle Räume, hole den Schlüssel aus der Schublade hinter Brad und öffne den Safe. Sammle Frachtbrief, Vorfallbericht, Testergebnisse und das schwarze Bild. Sammle in Herzensangelegenheiten die drei Dokumente im Raum mit dem Safe.",
            en: "The Curator's Cut is included in the current PC version - start it via Play alone → New story → Curator's Cut. If it's missing from the menu, first fully complete a story, then check your installed Steam content.\n\nOpen the camera's photos fully to find the co-pilot badge. In Glamour Girl, search every room as Fliss, get the key from the drawer behind Brad, and open the safe. Collect the cargo manifest, incident report, test results, and the black photo. In Matters of the Heart, collect the three documents in the room with the safe.",
          },
          warning: {
            de: "Erfolge: 🏆 Geheimnisse für 'nen Dollar, 🏆 Geheimnisse! Lügen! Verschwörungen!, 🏆 Zukunftsversionen, 🏆 Eine Menge Tote damals, 🏆 Geisterschiffe sind doch nur ein Mythos",
            en: "Achievements: 🏆 For a dollar he told me his secrets, 🏆 Secrets! Lies! Conspiracies, Man!, 🏆 Possible futures, 🏆 Quite a lot of deaths that night, 🏆 Ghost ships are just a myth, right?",
          },
        },
      ],
    },
    {
      id: "schritt-5-enden",
      title: { de: "Schritt 5: Enden über Kapitelwahl", en: "Step 5: Endings via chapter select" },
      steps: [
        {
          id: "nur-die-frauen",
          title: { de: "Nur die Frauen", en: "Only the women" },
          isSpoiler: true,
          body: {
            de: "1. Lade Glamourgirl aus dem Alle-überleben-Spielstand auf einen neuen Speicherplatz.\n2. Verfehle Conrads QTEs, bis er stirbt.\n3. Spiele bis Notsignal.\n4. Schicke Brad und Julia hinunter.\n5. Wähle bei Junior zweimal NICHTS SAGEN.\n6. Wähle danach die empörte Antwort, damit Brad erschossen wird.\n7. Spiele bis Herzensangelegenheiten.\n8. Ziele als Alex auf dich selbst und benutze das Messer.\n9. Bringe Julia und Fliss sicher zum Ende.",
            en: "1. Load Glamour Girl from your everyone-survives save onto a new save slot.\n2. Fail Conrad's QTEs until he dies.\n3. Play through to Distress Signal.\n4. Send Brad and Julia down below.\n5. At Junior, choose SAY NOTHING twice.\n6. Then choose the indignant response, so Brad gets shot.\n7. Play through to Matters of the Heart.\n8. As Alex, aim at yourself and use the knife.\n9. Get Julia and Fliss safely to the end.",
          },
          warning: { de: "Belohnung: 🏆 Mädelsabend", en: "Reward: 🏆 Girl's night out" },
        },
        {
          id: "nur-die-maenner",
          title: { de: "Nur die Männer", en: "Only the men" },
          isSpoiler: true,
          body: {
            de: "1. Lade Junior aus einem Stand, auf dem alle fünf leben.\n2. Wähle zuerst die neugierige Antwort.\n3. Wähle GERINGSCHÄTZIG – „Da ist kein Dunst!“\n4. Junior erschießt Julia.\n5. Spiele bis Herzensangelegenheiten.\n6. Greife als Alex die vermeintliche Olson-Gestalt bei jeder Möglichkeit an.\n7. Alex tötet dadurch Fliss.\n8. Bringe Alex, Brad und Conrad sicher zum Ende.",
            en: "1. Load Junior from a save where all five are alive.\n2. Choose the curious response first.\n3. Choose DISMISSIVE - “There's no mist!”\n4. Junior shoots Julia.\n5. Play through to Matters of the Heart.\n6. As Alex, attack the supposed Olson figure at every opportunity.\n7. This causes Alex to kill Fliss.\n8. Get Alex, Brad, and Conrad safely to the end.",
          },
          warning: {
            de: "Belohnung: 🏆 Ganz meine Meinung, Jungs",
            en: "Reward: 🏆 Right there with ya, boys",
          },
        },
        {
          id: "niemand-ueberlebt",
          title: { de: "Niemand überlebt", en: "No one survives" },
          isSpoiler: true,
          body: {
            de: "1. Lade Notsignal aus dem Alle-überleben-Spielstand.\n2. Melde Koordinaten und den Namen Ourang Medan.\n3. Spiele bis Herzensangelegenheiten.\n4. Verfehle die QTEs bei den Ratten absichtlich.\n5. Die Verteilerkappe wird zerstört.\n6. Sieh die Szene nach dem Abspann vollständig an.",
            en: "1. Load Distress Signal from your everyone-survives save.\n2. Report the coordinates and the name Ourang Medan.\n3. Play through to Matters of the Heart.\n4. Deliberately fail the QTEs during the rat encounter.\n5. The distributor cap gets destroyed.\n6. Watch the post-credits scene in full.",
          },
          warning: { de: "Belohnung: 🏆 Keine Überlebenden", en: "Reward: 🏆 Not a sole survivor" },
        },
      ],
    },
    {
      id: "schritt-6-eigenschaften",
      title: {
        de: "Schritt 6: Eigenschaften und Beziehungen",
        en: "Step 6: Traits and relationships",
      },
      steps: [
        {
          id: "eigenschaften-tabelle",
          title: { de: "Erfolge und ihr Vorgehen", en: "Achievements and how to get them" },
          body: {
            de: "🏆 Sache unter Brüdern - Die Duke: NACHTRAGEND → VORWURFSVOLL\n\n🏆 Starker Mann, zeig's uns! - Särge: Messer nehmen → ZUVERSICHTLICH – „Könnte nützlich sein.“\n\n🏆 Wenn es dir recht ist, Käpt'n? - Conrad bleibt; Gefangen: ZUVERSICHTLICH – „Ein verlassenes Schiff.“\n\n🏆 Denk dran, wer hier bezahlt - Antrag nicht annehmen; alle werden gefangen; bei der Abdeckung als Julia nachtragend reagieren\n\n🏆 Aye, aye, Käpt'n - Brad versteckt + Gasmaske; Fliss atmet Frischluft; Unter Druck: besorgt → verängstigt → erwartungsvoll\n\n🏆 Turteltauben - Alex und Julia durchgehend liebevoll; Antrag annehmen\n\n🏆 Deine Meinung? - Conrad nicht fliehen lassen; Conrad und Fliss freundlich und flirtend spielen\n\n🏆 Medium-Bro - Alex und Brad positiv behandeln; Brad bei Notsignal hinunterschicken",
            en: "🏆 Brother thing, you know - The Duke: RESENTFUL → ACCUSATORY\n\n🏆 Big man on campus - Caskets: pick up the knife → CONFIDENT - “Could be useful.”\n\n🏆 If you're selling, I'm buying - Conrad stays; Trapped: CONFIDENT - “An abandoned ship.”\n\n🏆 Remember who's signing the checks - turn down the proposal; everyone gets caught; react resentfully as Julia at the vent\n\n🏆 Aye, aye captain - Brad hidden + gas mask; Fliss breathes fresh air; Pressure: worried → frightened → expectant\n\n🏆 Lovebirds - Alex and Julia loving throughout; accept the proposal\n\n🏆 You got a better way? - don't let Conrad flee; play Conrad and Fliss friendly and flirtatious\n\n🏆 Medium bro - treat Alex and Brad positively; send Brad down below at Distress Signal",
          },
          warning: {
            de: "Beziehungen sind kumulativ - beginne am frühesten genannten Kapitel und spiele ohne Sprung weiter.",
            en: "Relationships are cumulative - start at the earliest chapter mentioned and keep playing without skipping ahead.",
          },
        },
      ],
    },
    {
      id: "abschlusskontrolle",
      title: { de: "Abschlusskontrolle", en: "Final checklist" },
      steps: [
        {
          id: "checkliste",
          title: { de: "Checkliste vor dem Abschluss", en: "Checklist before you finish" },
          body: {
            de: "Solostory, Filmabend und Gemeinsame Story abgeschlossen\nreiner Herz- und Verstandesdurchlauf abgeschlossen\nalle vier Überlebensenden erreicht\nalle 50 Geheimnisse und 13 Bilder gefunden\nalle Beziehungen und Eigenschaften freigeschaltet\nzehn QTEs in Folge geschafft\n\nNach dem letzten Haken hast du alle 30 Steam-Erfolge freigeschaltet.",
            en: "Solo Story, Movie Night, and Shared Story completed\npure heart-only and head-only playthroughs completed\nall four survival endings reached\nall 50 secrets and 13 pictures found\nall relationships and traits unlocked\nten QTEs in a row achieved\n\nOnce you've checked the last box, you'll have unlocked all 30 Steam achievements.",
          },
        },
      ],
    },
  ],
};

export const guides: Guide[] = [demoGuide, untilDawnBestEndingGuide, manOfMedanTrophyGuide];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getGuidesForGame(gameSlug: string): Guide[] {
  return guides.filter((guide) => guide.gameSlug === gameSlug);
}
