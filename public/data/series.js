// Disney+ series and specials, plus the Fox X-Men films that matter for Doomsday.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.series = (KB.series || []).concat([
  {
    id: "wandavision", title: "WandaVision", alias: ["wandavision", "wanda vision", "wanda show"], year: 2021, kind: "series", emoji: "📺",
    cast: ["wanda-maximoff", "vision", "agatha-harkness", "monica-rambeau", "darcy-lewis", "billy-kaplan"],
    summary: "Grieving Vision, Wanda traps the town of Westview in a sitcom fantasy that moves through TV decades, with Vision and twin boys Billy and Tommy. Neighbor 'Agnes' is secretly the witch Agatha Harkness, who reveals Wanda is the Scarlet Witch. Wanda frees the town, losing her family again, and studies the Darkhold.",
    events: ["Each episode is a different sitcom era.", "'It was Agatha all along!'", "White Vision is created."], post: "Wanda reads the Darkhold while hearing her sons call for help.", whyWatch: "Helpful for Wanda and Billy.", mustWatch: "helpful"
  },
  {
    id: "falcon-winter-soldier", title: "The Falcon and the Winter Soldier", alias: ["falcon and the winter soldier", "fatws", "falcon winter soldier", "falcon show"], year: 2021, kind: "series", emoji: "🦅",
    cast: ["sam-wilson", "bucky-barnes", "john-walker", "zemo", "sharon-carter", "isaiah-bradley", "joaquin-torres", "valentina"],
    summary: "Sam gives away the shield; the government gives it to John Walker. Sam and Bucky (with Zemo's help!) chase the Flag Smashers, super soldiers who want a world without borders. Walker kills a man with the shield. Sam learns about Isaiah Bradley, then claims the mantle: Captain America.",
    events: ["Zemo's dance.", "Sharon is secretly the Power Broker.", "Val recruits Walker as U.S. Agent."], post: "Sharon is pardoned and plans to sell government secrets.", whyWatch: "Essential for Sam, Bucky, John Walker and Joaquin.", mustWatch: "essential"
  },
  {
    id: "loki-s1", title: "Loki (Season 1)", alias: ["loki season 1", "loki series", "loki show", "loki s1"], year: 2021, kind: "series", emoji: "🐍",
    cast: ["loki", "mobius", "sylvie", "he-who-remains", "miss-minutes"],
    summary: "The 2012 Loki who escaped in Endgame is arrested by the Time Variance Authority (TVA), which keeps one 'Sacred Timeline' by erasing deviations. He works with agent Mobius to hunt a Loki variant, Sylvie. They discover the TVA's agents are kidnapped variants, then find He Who Remains, the man behind it all. Sylvie kills him, and the timeline explodes into the multiverse.",
    events: ["Alligator Loki.", "The Void at the end of time.", "The multiverse begins here."], post: "Loki returns to a TVA where a statue of Kang has replaced the Time-Keepers.", whyWatch: "Essential. This is where the multiverse begins.", mustWatch: "essential"
  },
  {
    id: "loki-s2", title: "Loki (Season 2)", alias: ["loki season 2", "loki s2"], year: 2023, kind: "series", emoji: "🌳",
    cast: ["loki", "mobius", "sylvie", "kang", "miss-minutes"],
    summary: "Loki starts 'time-slipping'. The TVA's Temporal Loom can't handle the infinite branching timelines. Loki learns to control time, and after countless attempts, realizes the only way: he breaks the Loom and personally holds every timeline together, sitting on the throne at the end of time, the timelines forming a tree (Yggdrasil).",
    events: ["Ouroboros (OB) the repair man.", "Victor Timely (a Kang variant)."], post: "None.", whyWatch: "Essential. Loki is literally holding the multiverse together going into Doomsday.", mustWatch: "essential"
  },
  {
    id: "what-if", title: "What If...?", alias: ["what if", "what if series"], year: 2021, kind: "animated series", emoji: "👁️",
    cast: ["uatu", "captain-carter-variant", "doctor-strange", "ultron"],
    summary: "Animated anthology narrated by the Watcher, showing alternate universes: Peggy takes the serum (Captain Carter), T'Challa becomes Star-Lord, Strange becomes Strange Supreme, Infinity Ultron. Three seasons (2021, 2023, 2024).", events: ["Guardians of the Multiverse."], post: "", whyWatch: "Optional, but it's the multiverse in action.", mustWatch: "optional"
  },
  {
    id: "hawkeye-series", title: "Hawkeye", alias: ["hawkeye series", "hawkeye show"], year: 2021, kind: "series", emoji: "🎄",
    cast: ["clint-barton", "kate-bishop", "yelena-belova", "maya-lopez", "kingpin"],
    summary: "Christmas in New York. Clint wants to get home to his family, but young archer Kate Bishop gets tangled up with the Tracksuit Mafia. Yelena hunts Clint for revenge. Kingpin is behind it all. Clint passes the torch to Kate.",
    events: ["'Rogers: The Musical'."], post: "The full 'Save the City' number from Rogers: The Musical.", whyWatch: "Helpful for Yelena.", mustWatch: "optional"
  },
  {
    id: "moon-knight-series", title: "Moon Knight", alias: ["moon knight series", "moon knight show"], year: 2022, kind: "series", emoji: "🌙",
    cast: ["moon-knight", "layla", "khonshu"], summary: "A gift-shop worker named Steven discovers he shares his body with Marc Spector, a mercenary serving the moon god Khonshu, fighting cult leader Arthur Harrow.", events: ["Taweret the hippo goddess."], post: "Jake Lockley, a third personality.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "ms-marvel-series", title: "Ms. Marvel", alias: ["ms marvel series", "ms marvel show"], year: 2022, kind: "series", emoji: "🌟",
    cast: ["kamala-khan"], summary: "Kamala Khan's family bangle gives her powers, linked to her family history and Partition. In the finale she's revealed to have a mutation.", events: ["X-Men '97 theme music plays when 'mutation' is mentioned."], post: "Kamala swaps places with Carol (sets up The Marvels).", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "she-hulk-series", title: "She-Hulk: Attorney at Law", alias: ["she hulk series", "she hulk show"], year: 2022, kind: "series", emoji: "⚖️",
    cast: ["jennifer-walters", "bruce-banner", "abomination", "wong", "matt-murdock", "skaar"], summary: "Lawyer Jen Walters becomes She-Hulk and heads a superhuman law division. Comedy with fourth-wall breaks.", events: ["Daredevil appears."], post: "Wong and Abomination.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "werewolf-by-night", title: "Werewolf by Night", alias: ["werewolf by night special"], year: 2022, kind: "special", emoji: "🐺", cast: ["jack-russell"],
    summary: "Black-and-white Halloween special: monster hunters compete for a powerful relic; Jack is secretly a werewolf.", events: [], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "guardians-holiday-special", title: "The Guardians of the Galaxy Holiday Special", alias: ["holiday special", "guardians holiday special"], year: 2022, kind: "special", emoji: "🎅", cast: ["mantis", "drax", "peter-quill"],
    summary: "Mantis and Drax kidnap Kevin Bacon as a Christmas present for Peter. Reveals Mantis is Peter's half-sister.", events: [], post: "", whyWatch: "Optional, adorable.", mustWatch: "optional"
  },
  {
    id: "secret-invasion", title: "Secret Invasion", alias: ["secret invasion series"], year: 2023, kind: "series", emoji: "🦎",
    cast: ["nick-fury", "talos", "maria-hill", "james-rhodes"], summary: "Rogue Skrulls led by Gravik infiltrate Earth's governments. Maria Hill and Talos die. Rhodey is revealed as a Skrull impostor. Fury leaves Earth.", events: ["Skrull Rhodey."], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "echo-series", title: "Echo", alias: ["echo series", "echo show"], year: 2024, kind: "series", emoji: "🖐️", cast: ["maya-lopez", "kingpin", "matt-murdock"],
    summary: "Maya Lopez returns home to Oklahoma, reconnects with her Choctaw roots and ancestral power, and confronts Kingpin.", events: ["Daredevil fight."], post: "Fisk sees news about the mayor's race.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "agatha-all-along", title: "Agatha All Along", alias: ["agatha series", "agatha show", "agatha all along"], year: 2024, kind: "series", emoji: "🧙‍♀️",
    cast: ["agatha-harkness", "billy-kaplan", "rio-vidal"], summary: "Powerless Agatha walks the Witches' Road with a coven of misfits and a mysterious 'Teen', who is really Billy, Wanda's reincarnated son. Rio Vidal is Death herself. Agatha dies and returns as a ghost.", events: ["'The Ballad of the Witches' Road'."], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "daredevil-born-again", title: "Daredevil: Born Again", alias: ["born again", "daredevil born again", "daredevil series", "daredevil show"], year: 2025, kind: "series", emoji: "😈",
    cast: ["matt-murdock", "kingpin", "punisher", "foggy-nelson", "karen-page"], summary: "Season 1 (March 2025): Bullseye kills Foggy; Matt hangs up the suit; Wilson Fisk becomes Mayor of New York, creates an Anti-Vigilante Task Force, and declares martial law. Matt builds an army. Season 2 premiered March 2026 (my notes don't cover its plot).", events: ["Netflix's Daredevil is officially canon."], post: "", whyWatch: "Optional for Doomsday.", mustWatch: "optional"
  },
  {
    id: "ironheart-series", title: "Ironheart", alias: ["ironheart series", "ironheart show"], year: 2025, kind: "series", emoji: "❤️‍🔥", cast: ["riri-williams", "parker-robbins", "mephisto"],
    summary: "Riri Williams returns to Chicago, joins The Hood's crew to fund her suit, and battles a mix of tech and magic. In the finale, Mephisto appears and Riri makes a deal with the devil.", events: ["Mephisto finally debuts."], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "eyes-of-wakanda", title: "Eyes of Wakanda", alias: ["eyes of wakanda"], year: 2025, kind: "animated series", emoji: "👁️", cast: [],
    summary: "Animated adventures of Wakandan War Dogs throughout history recovering stolen vibranium.", events: [], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "marvel-zombies", title: "Marvel Zombies", alias: ["marvel zombies"], year: 2025, kind: "animated series", emoji: "🧟", cast: ["kamala-khan", "kate-bishop", "yelena-belova", "alexei-shostakov"],
    summary: "Animated horror miniseries spun off from What If...?: young heroes survive in a zombie-overrun universe ruled by a zombified Scarlet Witch. Not the main universe.", events: [], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "wonder-man-series", title: "Wonder Man", alias: ["wonder man series", "wonder man show"], year: 2026, kind: "series", emoji: "🎬", cast: ["simon-williams", "trevor-slattery"],
    summary: "January 2026 Hollywood satire: aspiring actor Simon Williams, who secretly has powers, auditions for a superhero movie, alongside Trevor Slattery.", events: [], post: "", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "fox-xmen-films", title: "The Fox X-Men films (2000-2019)", alias: ["x men movies", "x-men movies", "fox x men", "xmen movies", "x men films", "old x men"], year: 2000, kind: "film series (Fox)", emoji: "❌",
    cast: ["professor-x", "magneto", "cyclops", "mystique", "nightcrawler", "beast", "wolverine", "quicksilver-fox"],
    summary: "Before Disney bought Fox in 2019, the X-Men had their own film universe: X-Men (2000), X2 (2003), The Last Stand (2006), X-Men Origins: Wolverine (2009), First Class (2011), The Wolverine (2013), Days of Future Past (2014), Apocalypse (2016), Logan (2017), Dark Phoenix (2019) and the Deadpool films. Doomsday brings back the original-trilogy actors: Patrick Stewart, Ian McKellen, James Marsden, Rebecca Romijn, Alan Cumming and Kelsey Grammer.",
    events: ["X2 is the best of the originals, with Nightcrawler's White House attack.", "Days of Future Past reset the timeline, bringing Cyclops back.", "Logan ended Charles and Logan's story."], post: "", whyWatch: "Helpful: X-Men (2000) and X2 introduce every mutant coming back in Doomsday.", mustWatch: "helpful"
  },
  {
    id: "x-men-97", title: "X-Men '97", alias: ["x men 97", "xmen 97"], year: 2024, kind: "animated series", emoji: "📼", cast: [],
    summary: "Revival of the beloved 1990s X-Men cartoon. Not part of the MCU timeline, but huge with fans. Its theme song played in Ms. Marvel.", events: [], post: "", whyWatch: "Optional.", mustWatch: "optional"
  }
]);
