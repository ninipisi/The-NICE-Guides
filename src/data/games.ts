import type { Game } from "@/types/game";

/**
 * Structured game data for all six supported titles. Facts (release dates,
 * platforms, ratings, playtime, trophies, trailers) were researched from
 * public sources (Wikipedia, ESRB/PEGI/USK, HowLongToBeat-citing outlets,
 * PSNProfiles/TrueAchievements/SteamDB, YouTube oEmbed for trailer channel
 * verification) on 2026-08-29. A few secondary details (exact HowLongToBeat
 * decimals, some PEGI/USK entries, some trophy counts) could not be
 * cross-checked against their primary source directly during research and
 * should be spot-checked before this data is treated as final - see the
 * project notes. Release date reflects each game's original launch.
 */
export const games: Game[] = [
  {
    slug: "until-dawn",
    title: "Until Dawn",
    franchise: "standalone",
    theme: "until-dawn",
    tagline: {
      de: "Eine Nacht, acht Freunde, unzählige Wege in den Abgrund.",
      en: "One night, eight friends, countless ways to seal their fate.",
    },
    synopsis: {
      de: "Ein Gruppe junger Erwachsener verbringt eine Nacht in einer abgelegenen Berghütte - und jede Entscheidung entscheidet darüber, wer den Morgen erlebt.",
      en: "A group of young adults spends a night in a remote mountain lodge - and every choice decides who lives to see the morning.",
    },
    releaseDate: "2015-08-25",
    platforms: ["PlayStation 4", "PlayStation 5", "PC"],
    developer: "Supermassive Games",
    publisher: "Sony Interactive Entertainment",
    playtime: { minHours: 8, maxHours: 10 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "18" },
    trailerId: "3NcF7EOnjow",
    coverImageUrl: "/images/games/until-dawn.png",
    characters: [
      {
        id: "sam",
        name: "Sam",
        role: { de: "Enge Freundin", en: "Close friend" },
        summary: {
          de: "Eine enge Freundin von Hannah und Beth, die innerhalb der Gruppe als besonnen und fürsorglich gilt.",
          en: "A close friend of Hannah and Beth, generally seen within the group as level-headed and caring.",
        },
      },
      {
        id: "mike",
        name: "Mike",
        role: { de: "Selbstbewusster Draufgänger", en: "Confident charmer" },
        summary: {
          de: "Selbstbewusst und charismatisch, mit einer verwickelten romantischen Vorgeschichte innerhalb der Gruppe.",
          en: "Confident and charismatic, with a tangled romantic history among the friend group.",
        },
      },
      {
        id: "josh",
        name: "Josh",
        role: { de: "Gastgeber des Wiedersehens", en: "Host of the reunion" },
        summary: {
          de: "Hannahs und Beths Bruder, der das Wiedersehen der Gruppe in der Berghütte organisiert.",
          en: "Hannah and Beth's brother, who organizes the group's mountain reunion.",
        },
      },
      {
        id: "ashley",
        name: "Ashley",
        role: { de: "Teil der Freundesgruppe", en: "Part of the friend group" },
        summary: {
          de: "Gehört fest zur Freundesgruppe und verbindet mit Chris eine gegenseitige Zuneigung.",
          en: "A steady part of the friend group, sharing a mutual attraction with Chris.",
        },
      },
      {
        id: "chris",
        name: "Chris",
        role: { de: "Joshs bester Freund", en: "Josh's best friend" },
        summary: {
          de: "Joshs unkomplizierter bester Freund, der Gefühle für Ashley hegt.",
          en: "Josh's easygoing best friend, who has feelings for Ashley.",
        },
      },
      {
        id: "emily",
        name: "Emily",
        role: { de: "Direkt und scharfzüngig", en: "Sharp-tongued and direct" },
        summary: {
          de: "Selbstbewusst und scharfzüngig, aktuell mit Matt zusammen und mit einer Vorgeschichte mit Mike.",
          en: "Assertive and sharp-tongued, currently with Matt and with a history involving Mike.",
        },
      },
      {
        id: "matt",
        name: "Matt",
        role: { de: "Emilys Freund", en: "Emily's boyfriend" },
        summary: {
          de: "Emilys Freund, der innerhalb der Gruppe meist unterstützend und beschützend auftritt.",
          en: "Emily's boyfriend, generally supportive and protective within the group.",
        },
      },
      {
        id: "jessica",
        name: "Jessica",
        role: { de: "Mikes neue Freundin", en: "Mike's new girlfriend" },
        summary: {
          de: "Mikes neue Freundin, die früh in die Dynamik der Gruppe hineingezogen wird.",
          en: "Mike's new girlfriend, drawn into the group's dynamics early on.",
        },
      },
    ],
    relationships: [
      {
        id: "emily-matt",
        between: ["emily", "matt"],
        summary: {
          de: "Ein aktuelles Paar innerhalb der Freundesgruppe.",
          en: "A current couple within the friend group.",
        },
      },
      {
        id: "ashley-chris",
        between: ["ashley", "chris"],
        summary: {
          de: "Zwischen beiden besteht eine gegenseitige, unausgesprochene Zuneigung.",
          en: "There's a mutual, unspoken attraction between the two of them.",
        },
      },
      {
        id: "mike-jessica",
        between: ["mike", "jessica"],
        summary: {
          de: "Ein noch junges Paar, das erst seit Kurzem zusammen ist.",
          en: "A fairly new couple who only recently got together.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 29, hasPlatinum: true },
    contentWarnings: [
      { id: "violence", label: { de: "Gewaltdarstellungen", en: "Depictions of violence" } },
      { id: "jumpscares", label: { de: "Schreckmomente (Jump Scares)", en: "Jump scares" } },
      { id: "character-death", label: { de: "Charaktertod", en: "Character death" } },
    ],
  },
  {
    slug: "man-of-medan",
    title: "The Dark Pictures Anthology: Man of Medan",
    franchise: "dark-pictures",
    theme: "man-of-medan",
    tagline: {
      de: "Ein Tauchausflug, ein Geisterschiff, kein Weg zurück.",
      en: "A diving trip, a ghost ship, no way back.",
    },
    synopsis: {
      de: "Eine Gruppe Freunde gerät auf einem Geisterschiff mitten im Pazifik in eine Falle voller Geheimnisse aus dem Zweiten Weltkrieg.",
      en: "A group of friends becomes trapped aboard a derelict ship in the Pacific, hiding secrets from the Second World War.",
    },
    releaseDate: "2019-08-30",
    platforms: [
      "PlayStation 4",
      "PlayStation 5",
      "Xbox One",
      "Xbox Series X/S",
      "PC",
      "Nintendo Switch",
    ],
    developer: "Supermassive Games",
    publisher: "Bandai Namco Entertainment",
    playtime: { minHours: 4, maxHours: 6 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "16" },
    trailerId: "OQvo4-Ly-sA",
    coverImageUrl: "/images/games/man-of-medan.png",
    characters: [
      {
        id: "alex",
        name: "Alex",
        role: { de: "Ambitionierter Student", en: "High-achieving student" },
        summary: {
          de: "Ein akademisch ambitionierter Student, der mit seiner Freundin Julia und seinem jüngeren Bruder Brad auf Tauchtour ist.",
          en: "An academically high-achieving student on a diving trip with his girlfriend Julia and his younger brother Brad.",
        },
      },
      {
        id: "brad",
        name: "Brad",
        role: { de: "Alex' jüngerer Bruder", en: "Alex's younger brother" },
        summary: {
          de: "Alex' jüngerer Bruder und begeisterter Kriegsgeschichte-Fan, der sein Studium für ein Jahr aufgeschoben hat.",
          en: "Alex's younger brother and a WWII-history enthusiast who has deferred college for a year.",
        },
      },
      {
        id: "julia",
        name: "Julia",
        role: { de: "Alex' Freundin", en: "Alex's girlfriend" },
        summary: {
          de: "Alex' Freundin und Conrads jüngere Schwester, die bei der Tauchexpedition dabei ist.",
          en: "Alex's girlfriend and Conrad's younger sister, along for the diving expedition.",
        },
      },
      {
        id: "conrad",
        name: "Conrad",
        role: { de: "Julias älterer Bruder", en: "Julia's older brother" },
        summary: {
          de: "Julias älterer Bruder aus einer wohlhabenden Familie, deren Geld den Trip mitfinanziert hat.",
          en: "Julia's older brother, from a wealthy family whose money helped fund the trip.",
        },
      },
      {
        id: "fliss",
        name: "Fliss",
        role: { de: "Kapitänin des Tauchboots", en: "Dive boat captain" },
        summary: {
          de: "Die professionelle, unaufgeregte Kapitänin des gecharterten Tauchboots.",
          en: "The professional, no-nonsense captain of the chartered dive boat.",
        },
      },
    ],
    relationships: [
      {
        id: "alex-julia",
        between: ["alex", "julia"],
        summary: {
          de: "Ein Paar, das gemeinsam mit Familie zur Tauchexpedition aufbricht.",
          en: "A couple heading out on the diving expedition together with family.",
        },
      },
      {
        id: "alex-brad",
        between: ["alex", "brad"],
        summary: {
          de: "Brüder mit sehr unterschiedlichen Lebenswegen.",
          en: "Brothers on very different paths in life.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 31, hasPlatinum: true },
    contentWarnings: [
      { id: "violence", label: { de: "Gewaltdarstellungen", en: "Depictions of violence" } },
      { id: "war-themes", label: { de: "Kriegsbezogene Themen", en: "War-related themes" } },
    ],
  },
  {
    slug: "little-hope",
    title: "The Dark Pictures Anthology: Little Hope",
    franchise: "dark-pictures",
    theme: "little-hope",
    tagline: {
      de: "Ein Nebel, eine Geisterstadt, Schatten der Vergangenheit.",
      en: "A fog, a ghost town, shadows of the past.",
    },
    synopsis: {
      de: "Nach einem Busunglück finden sich fünf Personen in der verlassenen Stadt Little Hope wieder - umgeben von Visionen einer dunklen Vergangenheit.",
      en: "After a bus accident, five people find themselves in the abandoned town of Little Hope, surrounded by visions of a dark past.",
    },
    releaseDate: "2020-10-30",
    platforms: [
      "PlayStation 4",
      "PlayStation 5",
      "Xbox One",
      "Xbox Series X/S",
      "PC",
      "Nintendo Switch",
    ],
    developer: "Supermassive Games",
    publisher: "Bandai Namco Entertainment",
    playtime: { minHours: 4, maxHours: 5 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "18" },
    trailerId: "_HwEuNql-aI",
    coverImageUrl: "/images/games/little-hope.png",
    characters: [
      {
        id: "andrew",
        name: "Andrew",
        role: { de: "Student", en: "College student" },
        summary: {
          de: "Ein Student, der Teil der Gruppe ist, die in Little Hope in die Ereignisse hineingezogen wird.",
          en: "A college student who is part of the group caught up in the events at Little Hope.",
        },
      },
      {
        id: "taylor",
        name: "Taylor",
        role: { de: "Studentin", en: "College student" },
        summary: {
          de: "Eine Studentin aus Andrews Freundeskreis, liiert mit ihrem Kommilitonen Daniel.",
          en: "A college student and one of Andrew's friends, in a relationship with fellow student Daniel.",
        },
      },
      {
        id: "daniel",
        name: "Daniel",
        role: { de: "Taylors Freund", en: "Taylor's boyfriend" },
        summary: {
          de: "Student und Taylors Freund, Teil derselben Freundesgruppe.",
          en: "A college student, Taylor's boyfriend, part of the same friend group.",
        },
      },
      {
        id: "angela",
        name: "Angela",
        role: { de: "Späteinsteigerin an der Uni", en: "Mature-age student" },
        summary: {
          de: "Eine Studentin Anfang vierzig, älter als der Rest der Gruppe, mit einer gemeinsamen Vorgeschichte mit Andrew.",
          en: "A mature-age student in her forties, older than the rest of the group, with a prior history with Andrew.",
        },
      },
      {
        id: "john",
        name: "John",
        role: { de: "Begleitender Professor", en: "Accompanying professor" },
        summary: {
          de: "Der Professor, der die Studierenden auf ihrem Ausflug begleitet.",
          en: "The professor accompanying the students on their trip.",
        },
      },
    ],
    relationships: [
      {
        id: "taylor-daniel",
        between: ["taylor", "daniel"],
        summary: {
          de: "Ein Paar innerhalb der Studierendengruppe.",
          en: "A couple within the student group.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 31, hasPlatinum: true },
    contentWarnings: [
      {
        id: "witch-trial-themes",
        label: { de: "Themen historischer Verfolgung", en: "Themes of historical persecution" },
      },
      { id: "jumpscares", label: { de: "Schreckmomente (Jump Scares)", en: "Jump scares" } },
    ],
  },
  {
    slug: "house-of-ashes",
    title: "The Dark Pictures Anthology: House of Ashes",
    franchise: "dark-pictures",
    theme: "house-of-ashes",
    tagline: {
      de: "Unter der Wüste wartet etwas Uraltes.",
      en: "Something ancient waits beneath the desert.",
    },
    synopsis: {
      de: "2003 im Irak entdeckt ein Trupp der US-Armee bei einer Mission einen unterirdischen Tempel - und ist bald nicht mehr allein in der Dunkelheit.",
      en: "During the 2003 Iraq War, a US squad discovers an underground temple during a mission - and soon realises they are not alone in the dark.",
    },
    releaseDate: "2021-10-22",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X/S", "PC"],
    developer: "Supermassive Games",
    publisher: "Bandai Namco Entertainment",
    playtime: { minHours: 5, maxHours: 6 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "18" },
    trailerId: "QBZgZdC989c",
    coverImageUrl: "/images/games/house-of-ashes.png",
    characters: [
      {
        id: "rachel",
        name: "Rachel",
        role: { de: "CIA-Agentin", en: "CIA operative" },
        summary: {
          de: "Eine CIA-Agentin, die in die Region entsandt wurde, und Erics Ehefrau.",
          en: "A CIA operative deployed to the region, and Eric's wife.",
        },
      },
      {
        id: "eric",
        name: "Eric",
        role: { de: "Offizier der US-Luftwaffe", en: "US Air Force officer" },
        summary: {
          de: "Ein Offizier der US-Luftwaffe und Rachels Ehemann.",
          en: "A U.S. Air Force officer, and Rachel's husband.",
        },
      },
      {
        id: "jason",
        name: "Jason",
        role: { de: "Force-Recon-Marine", en: "Force Recon Marine" },
        summary: {
          de: "Ein Force-Recon-Marine der US-Streitkräfte.",
          en: "A U.S. Force Recon Marine.",
        },
      },
      {
        id: "nick",
        name: "Nick",
        role: { de: "Force-Recon-Marine", en: "Force Recon Marine" },
        summary: {
          de: "Ein weiterer Force-Recon-Marine, Teil desselben Trupps wie Jason.",
          en: "Another U.S. Force Recon Marine, part of the same squad as Jason.",
        },
      },
      {
        id: "salim",
        name: "Salim",
        role: {
          de: "Soldat der irakischen Republikanischen Garde",
          en: "Iraqi Republican Guard soldier",
        },
        summary: {
          de: "Ein Soldat der irakischen Republikanischen Garde, der auf den US-Trupp trifft.",
          en: "A soldier in the Iraqi Republican Guard who crosses paths with the US squad.",
        },
      },
    ],
    relationships: [
      {
        id: "rachel-eric",
        between: ["rachel", "eric"],
        summary: {
          de: "Ein verheiratetes Paar, das sich in derselben Krisenregion wiederfindet.",
          en: "A married couple who end up in the same crisis zone.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 31, hasPlatinum: true },
    contentWarnings: [
      { id: "war-themes", label: { de: "Kriegsbezogene Themen", en: "War-related themes" } },
      { id: "violence", label: { de: "Gewaltdarstellungen", en: "Depictions of violence" } },
    ],
  },
  {
    slug: "devil-in-me",
    title: "The Dark Pictures Anthology: The Devil in Me",
    franchise: "dark-pictures",
    theme: "devil-in-me",
    tagline: {
      de: "Ein Nachbau eines berüchtigten Mordhotels - als perfekte Falle.",
      en: "A replica of an infamous murder hotel - built as the perfect trap.",
    },
    synopsis: {
      de: "Ein Filmteam wird zu einem Nachbau eines historischen Hotels eingeladen, das sich schnell als tödliche Falle entpuppt.",
      en: "A documentary crew is invited to a replica of a historic hotel that quickly turns out to be a deadly trap.",
    },
    releaseDate: "2022-11-18",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X/S", "PC"],
    developer: "Supermassive Games",
    publisher: "Bandai Namco Entertainment",
    playtime: { minHours: 6, maxHours: 8 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "18" },
    trailerId: "zcvSvh1jaWQ",
    coverImageUrl: "/images/games/devil-in-me.png",
    characters: [
      {
        id: "kate",
        name: "Kate",
        role: { de: "Investigativjournalistin", en: "Investigative journalist" },
        summary: {
          de: "Investigativjournalistin und Moderatorin vor der Kamera für das Dokumentarteam.",
          en: "An investigative journalist and on-camera presenter for the documentary crew.",
        },
      },
      {
        id: "charlie",
        name: "Charlie",
        role: { de: "Regisseur", en: "Documentary director" },
        summary: {
          de: "Regisseur der Dokumentation und Inhaber der Produktionsfirma Lonnit Entertainment.",
          en: "The director of the documentary and owner of Lonnit Entertainment, the production company behind the show.",
        },
      },
      {
        id: "mark",
        name: "Mark",
        role: { de: "Kameramann", en: "Cameraman" },
        summary: {
          de: "Der Kameramann des Teams und Kates Ex-Freund.",
          en: "The crew's cameraman, and Kate's ex-boyfriend.",
        },
      },
      {
        id: "jamie",
        name: "Jamie",
        role: { de: "Technik und Ausrüstung", en: "Grip / equipment" },
        summary: {
          de: "Zuständig für Technik und Ausrüstung des Filmteams vor Ort.",
          en: "The crew's grip, handling equipment and logistics on location.",
        },
      },
      {
        id: "erin",
        name: "Erin",
        role: { de: "Tontechnik-Praktikantin", en: "Audio production intern" },
        summary: {
          de: "Praktikantin in der Tonproduktion, die mit dem Filmteam mitreist.",
          en: "An audio production intern working with the crew.",
        },
      },
    ],
    relationships: [
      {
        id: "mark-kate",
        between: ["mark", "kate"],
        summary: {
          de: "Ein Ex-Paar, das nun wieder beruflich zusammenarbeitet.",
          en: "A former couple now working together again professionally.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 31, hasPlatinum: true },
    contentWarnings: [
      { id: "violence", label: { de: "Gewaltdarstellungen", en: "Depictions of violence" } },
      {
        id: "torture-themes",
        label: {
          de: "Themen von Folter und Gefangenschaft",
          en: "Themes of torture and captivity",
        },
      },
    ],
  },
  {
    slug: "the-quarry",
    title: "The Quarry",
    franchise: "standalone",
    theme: "the-quarry",
    tagline: {
      de: "Der letzte Sommer im Feriencamp - wenn es niemand überleben soll.",
      en: "The last summer at camp - when no one is meant to survive it.",
    },
    synopsis: {
      de: "Neun Betreuerinnen und Betreuer feiern die letzte Nacht des Sommercamps - bis sie in ein tödliches Geheimnis der Umgebung hineingezogen werden.",
      en: "Nine camp counsellors celebrate the last night of summer camp - until they are drawn into a deadly local secret.",
    },
    releaseDate: "2022-06-10",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X/S", "PC"],
    developer: "Supermassive Games",
    publisher: "2K",
    playtime: { minHours: 9, maxHours: 10 },
    suggestedDifficulty: "casual",
    ageRating: { system: "PEGI", rating: "18" },
    trailerId: "Zh2K7SxRHmo",
    coverImageUrl: "/images/games/the-quarry.png",
    characters: [
      {
        id: "jacob",
        name: "Jacob",
        role: { de: "Sportlicher Betreuer", en: "Athletic counselor" },
        summary: {
          de: "Ein selbstbewusster, sportlicher Betreuer, der sich über den Sommer mit Emma angefreundet hat.",
          en: "A confident, athletic counselor who spent the summer growing close to fellow counselor Emma.",
        },
      },
      {
        id: "emma",
        name: "Emma",
        role: { de: "Social-Media-affin", en: "Social-media savvy" },
        summary: {
          de: "Social-Media-affin und auf ihr Image bedacht, über den Sommer locker mit Jacob liiert.",
          en: "A social-media-savvy, image-conscious counselor who spent the summer in a casual relationship with Jacob.",
        },
      },
      {
        id: "ryan",
        name: "Ryan",
        role: { de: "Zurückhaltender Betreuer", en: "Laid-back counselor" },
        summary: {
          de: "Eher ruhig und zurückhaltend, wird aber beschützend, sobald es Ärger gibt.",
          en: "A quieter, laid-back counselor who becomes protective of his friends when trouble starts.",
        },
      },
      {
        id: "nick",
        name: "Nick",
        role: { de: "Australischer Betreuer", en: "Australian counselor" },
        summary: {
          de: "Ein unkomplizierter, beliebter australischer Betreuer mit unausgesprochenen Gefühlen für Abigail.",
          en: "An easygoing, well-liked Australian counselor with unspoken feelings for Abigail.",
        },
      },
      {
        id: "abigail",
        name: "Abigail",
        role: { de: "Künstlerisch begabt", en: "Artistically talented" },
        summary: {
          de: "Künstlerisch begabt und etwas zurückhaltend, mit ebenso unausgesprochenem Interesse an Nick.",
          en: "Artistically talented and somewhat reserved, with an equally unspoken interest in Nick.",
        },
      },
      {
        id: "dylan",
        name: "Dylan",
        role: { de: "Nicks bester Freund", en: "Nick's best friend" },
        summary: {
          de: "Technikbegeistert und humorvoll, Nicks bester Freund und häufig mit Kaitlyn im Schlagabtausch.",
          en: "Tech-savvy and joking, Nick's best friend, often trading banter with Kaitlyn.",
        },
      },
      {
        id: "kaitlyn",
        name: "Kaitlyn",
        role: { de: "Selbstbewusst und schlagfertig", en: "Confident and sharp-tongued" },
        summary: {
          de: "Selbstbewusst und schlagfertig, mit einem Faible für Ryan.",
          en: "Confident and sharp-tongued, with a soft spot for Ryan.",
        },
      },
      {
        id: "laura",
        name: "Laura",
        role: { de: "Neue Betreuerin", en: "Newly hired counselor" },
        summary: {
          de: "Neu im Camp-Team und angehende Tierärztin, die den Sommer mit ihrem Freund Max verbringen wollte.",
          en: "A newly hired counselor and aspiring veterinarian who came to spend the summer with her boyfriend Max.",
        },
      },
      {
        id: "max",
        name: "Max",
        role: { de: "Lauras Freund", en: "Laura's boyfriend" },
        summary: {
          de: "Lauras entspannter Freund, der gemeinsam mit ihr als Betreuer angeheuert hat.",
          en: "Laura's easygoing boyfriend, hired as a counselor alongside her.",
        },
      },
    ],
    relationships: [
      {
        id: "jacob-emma",
        between: ["jacob", "emma"],
        summary: {
          de: "Eine lockere Sommer-Romanze zwischen zwei Betreuern.",
          en: "A casual summer fling between two counselors.",
        },
      },
      {
        id: "nick-abigail",
        between: ["nick", "abigail"],
        summary: {
          de: "Beide haben Gefühle füreinander, die bisher unausgesprochen geblieben sind.",
          en: "Both have feelings for each other that remain unspoken so far.",
        },
      },
      {
        id: "laura-max",
        between: ["laura", "max"],
        summary: {
          de: "Ein Paar, das gemeinsam als Betreuer im Camp arbeitet.",
          en: "A couple working together as counselors at the camp.",
        },
      },
    ],
    achievements: { platformLabel: "PlayStation (Trophäen)", totalCount: 41, hasPlatinum: true },
    contentWarnings: [
      { id: "violence", label: { de: "Gewaltdarstellungen", en: "Depictions of violence" } },
      { id: "jumpscares", label: { de: "Schreckmomente (Jump Scares)", en: "Jump scares" } },
    ],
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}
