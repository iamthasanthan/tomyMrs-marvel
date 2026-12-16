// Asgard, the Guardians, Captain Marvel's corner of space, Thanos and friends.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.characters = (KB.characters || []).concat([
  {
    id: "loki", name: "Loki", alias: ["loki", "loki laufeyson", "god of mischief", "god of stories", "president loki", "kid loki", "classic loki", "alligator loki"],
    actor: "Tom Hiddleston", emoji: "🐍", team: "Villain turned hero; now holds the multiverse together", power: 8,
    bio: "Thor's adopted brother, a Frost Giant raised as an Asgardian prince. He began as the first Avengers villain and ended up, in his own show, sacrificing himself to become the God of Stories, holding every timeline of the multiverse together.",
    powers: "Illusions, shapeshifting, sorcery, knives. After Loki season 2, he can control time and sits at the center of the multiverse.",
    moments: [
      "Thor (2011): discovers he's adopted and turns bitter.",
      "The Avengers (2012): invades New York with the Chitauri army. 'I am burdened with glorious purpose.'",
      "Ragnarok: helps save the Asgardians.",
      "Infinity War: killed by Thanos in the first scene. (That Loki stays dead.)",
      "Endgame: a 2012 Loki variant escapes with the Tesseract during the Time Heist.",
      "Loki season 1 (2021): the TVA arrests that variant. He meets Mobius and Sylvie (a female Loki), and Sylvie kills He Who Remains, breaking time into a multiverse.",
      "Loki season 2 (2023): the Temporal Loom fails, so Loki grabs the dying timelines with his bare hands and sits on a throne at the end of time, becoming the living 'World Tree' that holds the multiverse together."
    ],
    status: "Sitting on the throne at the end of time, holding the multiverse's branches together alone. The 2012-variant Loki is the one who's alive.",
    rels: [["thor", "adopted brother"], ["odin", "adoptive father"], ["frigga", "adoptive mother; she taught him magic"], ["sylvie", "variant of himself... and his love interest"], ["mobius", "best friend"], ["he-who-remains", "replaced him at the end of time"], ["hela", "adoptive sister"]],
    first: "Thor (2011)", doomsday: "confirmed",
    ddNote: "Confirmed for Doomsday (Tom Hiddleston). Since he's literally holding the multiverse together, a multiverse-crashing threat like Doom matters to him a lot.",
    fun: "Tom Hiddleston originally auditioned to play Thor."
  },
  {
    id: "odin", name: "Odin", alias: ["odin", "allfather", "odin allfather"], actor: "Anthony Hopkins", emoji: "👁️", team: "King of Asgard", power: 9,
    bio: "King of Asgard, Thor's father, and a former conqueror who locked away his firstborn daughter Hela.", powers: "Odinforce, god-level magic.",
    moments: ["Thor: banishes Thor.", "Ragnarok: dies peacefully in Norway, releasing Hela."], status: "Dead. Thor still prays to him (in a Doomsday teaser).",
    rels: [["thor", "son"], ["loki", "adopted son"], ["hela", "daughter"], ["frigga", "wife"]], first: "Thor (2011)", doomsday: null, ddNote: "Thor prays to Odin in a Doomsday teaser.", fun: "Loki impersonated Odin for years between The Dark World and Ragnarok."
  },
  {
    id: "frigga", name: "Frigga", alias: ["frigga", "queen frigga"], actor: "Rene Russo", emoji: "👑", team: "Queen of Asgard", power: 5,
    bio: "Queen of Asgard, Thor and Loki's mother. Killed defending Jane in The Dark World.", powers: "Sorcery, swordplay.",
    moments: ["The Dark World: dies.", "Endgame: Thor meets her in 2013 and she knows he's from the future."], status: "Dead.",
    rels: [["thor", "son"], ["loki", "adopted son"], ["odin", "husband"]], first: "Thor (2011)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Her Endgame scene with Thor is a fan favorite tearjerker."
  },
  {
    id: "hela", name: "Hela", alias: ["hela", "goddess of death"], actor: "Cate Blanchett", emoji: "💀", team: "Villain", power: 9,
    bio: "Odin's firstborn and Thor's older sister, the Goddess of Death. She crushed Mjolnir with one hand.", powers: "Conjures blades, nearly unbeatable while on Asgard.",
    moments: ["Ragnarok: destroys Mjolnir; dies when Surtur destroys Asgard."], status: "Presumed dead.",
    rels: [["thor", "brother"], ["odin", "father"], ["loki", "adopted brother"]], first: "Thor: Ragnarok (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Cate Blanchett has two Oscars."
  },
  {
    id: "jane-foster", name: "Jane Foster / Mighty Thor", alias: ["jane", "jane foster", "mighty thor", "lady thor"], actor: "Natalie Portman", emoji: "🔨", team: "Scientist; Mighty Thor", power: 8,
    bio: "Astrophysicist who fell for Thor in 2011. Years later, fighting cancer, she was chosen by the rebuilt Mjolnir and became the Mighty Thor. Each use of the hammer drained her body's strength to fight the illness.", powers: "As Mighty Thor: everything Thor can do, with Mjolnir.",
    moments: ["Thor (2011): hits Thor with her car (twice).", "The Dark World: absorbs the Aether (the Reality Stone).", "Love and Thunder: becomes Mighty Thor and dies a hero, landing in Valhalla."], status: "Dead, in Valhalla, greeted by Heimdall.",
    rels: [["thor", "great love"], ["darcy-lewis", "best friend/intern"]], first: "Thor (2011)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Eat my hammer!' was her catchphrase in Love and Thunder."
  },
  {
    id: "darcy-lewis", name: "Darcy Lewis", alias: ["darcy", "darcy lewis"], actor: "Kat Dennings", emoji: "📻", team: "Scientist", power: 1,
    bio: "Jane's sarcastic intern turned astrophysicist who figured out the Westview anomaly in WandaVision.", powers: "Sarcasm.", moments: ["WandaVision: watches the sitcom from outside."], status: "Alive.",
    rels: [["jane-foster", "best friend"]], first: "Thor (2011)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She tased Thor in 2011."
  },
  {
    id: "valkyrie", name: "Valkyrie (Brunnhilde)", alias: ["valkyrie", "brunnhilde", "king valkyrie"], actor: "Tessa Thompson", emoji: "🐴", team: "King of New Asgard", power: 7,
    bio: "The last of Asgard's elite women warriors. A drunk bounty hunter on Sakaar until Thor reminded her who she was. Now King of New Asgard in Norway.", powers: "Asgardian warrior, flying horse (Pegasus).",
    moments: ["Ragnarok: joins the Revengers.", "Endgame: Thor names her king.", "Love and Thunder: fights Gorr."], status: "Ruling New Asgard.",
    rels: [["thor", "friend"], ["korg", "friend"]], first: "Thor: Ragnarok (2017)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Valkyrie was the first openly bisexual hero in the MCU."
  },
  {
    id: "heimdall", name: "Heimdall", alias: ["heimdall"], actor: "Idris Elba", emoji: "🌈", team: "Asgard's gatekeeper", power: 6,
    bio: "All-seeing guardian of the Bifrost. Killed by Thanos in Infinity War after sending Hulk to Earth.", powers: "Sees everything across the Nine Realms.",
    moments: ["Infinity War: sends Hulk to Earth with his last breath.", "Love and Thunder: welcomes Jane to Valhalla."], status: "Dead (in Valhalla).",
    rels: [["thor", "best friend"]], first: "Thor (2011)", doomsday: null, ddNote: "Not in Doomsday.", fun: "His son Axl shows up in Love and Thunder."
  },
  {
    id: "korg", name: "Korg", alias: ["korg"], actor: "Taika Waititi (voice)", emoji: "🪨", team: "Thor's buddy", power: 5,
    bio: "Gentle rock creature with a soft voice and a revolution in mind.", powers: "Made of rocks.",
    moments: ["Ragnarok: 'I'm Korg. I'm made of rocks.'", "Love and Thunder: narrates the movie."], status: "Alive, happily partnered.",
    rels: [["thor", "friend"]], first: "Thor: Ragnarok (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Taika Waititi, the director, voices him."
  },
  {
    id: "love", name: "Love", alias: ["love", "thors daughter", "thor's daughter"], actor: "India Rose Hemsworth", emoji: "💛", team: "Thor's adopted daughter", power: 5,
    bio: "Gorr's daughter, brought back to life by Eternity. Thor adopted her. She has powers of her own.", powers: "Powered by Eternity; she wields a star-sword.",
    moments: ["Love and Thunder ending: Thor and Love fight bad guys together as 'Love and Thunder'."], status: "With Thor. In a Doomsday teaser, Thor prays to come home to her.",
    rels: [["thor", "adoptive father"], ["gorr", "biological father"]], first: "Thor: Love and Thunder (2022)", doomsday: null, ddNote: "Mentioned in Thor's Doomsday teaser.", fun: "She's played by Chris Hemsworth's real daughter."
  },
  {
    id: "gorr", name: "Gorr the God Butcher", alias: ["gorr", "god butcher", "gorr the god butcher"], actor: "Christian Bale", emoji: "🗡️", team: "Villain", power: 7,
    bio: "A grieving father whose god mocked him, so he took the Necrosword and vowed to kill all gods. With his last wish, he chose love and brought his daughter back.", powers: "Necrosword: summons shadow monsters.",
    moments: ["Love and Thunder: kidnaps Asgardian children, then wishes his daughter Love back to life."], status: "Dead.",
    rels: [["love", "daughter"], ["thor", "enemy"]], first: "Thor: Love and Thunder (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Christian Bale was Batman in The Dark Knight trilogy."
  },
  {
    id: "carol-danvers", name: "Carol Danvers / Captain Marvel", alias: ["carol", "carol danvers", "captain marvel", "danvers", "vers", "the annihilator"],
    actor: "Brie Larson", emoji: "⭐", team: "Avengers", power: 10,
    bio: "Air Force pilot who absorbed the power of the Tesseract-powered light-speed engine in 1989. The Kree erased her memory and made her a soldier until she broke free in 1995. She's one of the strongest beings in the MCU.",
    powers: "Cosmic energy blasts, flight, space travel without a suit, super strength. Went toe to toe with Thanos.",
    moments: ["Captain Marvel (1995 setting): discovers the Kree lied, the Skrulls are refugees.", "Endgame: destroys Thanos's ship alone and headbutts him.", "The Marvels (2023): swaps places with Monica and Kamala, restores Hala's sun."],
    status: "Out in space. She was last seen after The Marvels; Monica is stuck in another universe.",
    rels: [["monica-rambeau", "her best friend's daughter"], ["maria-rambeau", "best friend"], ["kamala-khan", "superfan turned teammate"], ["nick-fury", "old friend"], ["goose", "her 'cat'"], ["yon-rogg", "Kree mentor who lied"], ["talos", "Skrull friend"]],
    first: "Captain Marvel (2019)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Goose the 'cat' is actually a Flerken that can swallow things."
  },
  {
    id: "monica-rambeau", name: "Monica Rambeau", alias: ["monica", "monica rambeau", "photon", "spectrum"], actor: "Teyonah Parris", emoji: "🌈", team: "S.W.O.R.D. agent", power: 7,
    bio: "Carol's 'niece' (her best friend's daughter). Gained powers crossing Wanda's Hex in WandaVision.", powers: "Sees and absorbs energy, can phase.",
    moments: ["WandaVision: crosses the Hex.", "The Marvels: closes a tear between universes and gets stranded in another universe, where her mother Maria is the hero Binary and Beast (Kelsey Grammer) works with the X-Men."],
    status: "Stuck in another universe with the X-Men.", rels: [["carol-danvers", "aunt figure"], ["maria-rambeau", "mother"], ["beast", "met him in another universe"]],
    first: "Captain Marvel (2019, as a kid)", doomsday: null, ddNote: "Not in the announced Doomsday cast, but her stranding in an X-Men universe links to Doomsday's mutants.", fun: "Kid Monica named Carol 'Auntie Lieutenant Trouble'."
  },
  {
    id: "maria-rambeau", name: "Maria Rambeau", alias: ["maria rambeau", "binary"], actor: "Lashana Lynch", emoji: "✈️", team: "Pilot", power: 3,
    bio: "Carol's best friend and Monica's mom. Died of cancer during the Blip. On Earth-838 a variant was Captain Marvel; in another universe she's Binary.", powers: "Pilot; variants have Carol's powers.",
    moments: ["Captain Marvel: helps Carol.", "Multiverse of Madness: Earth-838's Captain Marvel."], status: "Dead in our universe.",
    rels: [["carol-danvers", "best friend"], ["monica-rambeau", "daughter"]], first: "Captain Marvel (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Lashana Lynch was the new 007 in No Time to Die."
  },
  {
    id: "goose", name: "Goose the Flerken", alias: ["goose", "flerken", "chewie", "cat"], actor: "Reggie (the cat)", emoji: "🐈", team: "Flerken", power: 6,
    bio: "Looks like an orange cat. Is actually a Flerken: tentacles in the mouth, pocket dimension inside, lays eggs.", powers: "Swallows things whole (even the Tesseract).",
    moments: ["Captain Marvel: scratches out Fury's eye.", "The Marvels: has dozens of kittens who save S.A.B.E.R. staff by swallowing them."], status: "Alive, with Carol.",
    rels: [["carol-danvers", "owner"], ["nick-fury", "took his eye"]], first: "Captain Marvel (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Goose swallowed the Tesseract, then coughed it up years later."
  },
  {
    id: "talos", name: "Talos", alias: ["talos"], actor: "Ben Mendelsohn", emoji: "🦎", team: "Skrull leader", power: 3,
    bio: "Skrull general. Introduced as a villain, revealed as a refugee looking for a home. Fury's friend.", powers: "Shapeshifting.",
    moments: ["Captain Marvel: twist reveal.", "Far From Home: pretends to be Fury.", "Secret Invasion: killed by Gravik."], status: "Dead.",
    rels: [["nick-fury", "friend"], ["carol-danvers", "friend"]], first: "Captain Marvel (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "His daughter G'iah got 'Super Skrull' powers in Secret Invasion."
  },
  {
    id: "yon-rogg", name: "Yon-Rogg", alias: ["yon rogg", "yon-rogg"], actor: "Jude Law", emoji: "🛸", team: "Kree Starforce", power: 4,
    bio: "Carol's Kree commander who manipulated her for six years.", powers: "Kree soldier.", moments: ["Captain Marvel: Carol blasts him and sends him home."], status: "Alive on Hala.",
    rels: [["carol-danvers", "manipulated her"]], first: "Captain Marvel (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'I have nothing to prove to you.'"
  },
  {
    id: "thanos", name: "Thanos", alias: ["thanos", "mad titan", "the mad titan", "purple guy", "big purple"], actor: "Josh Brolin", emoji: "🟣", team: "Villain", power: 10,
    bio: "Titan warlord obsessed with halving all life to 'save' the universe from overpopulation. He collected all six Infinity Stones and snapped away half of everything. The Avengers spent ten years building up to him.",
    powers: "Immense strength even without the stones. With the Infinity Gauntlet: anything.",
    moments: ["The Avengers (2012, post-credits): first reveal.", "Infinity War (2018): sacrifices Gamora for the Soul Stone and wins. The Snap.", "Endgame: Thor beheads him at the start; a 2014 Thanos comes forward in time and loses. 'I am inevitable.' Tony snaps him to dust."],
    status: "Dead (both versions).", rels: [["gamora", "adopted daughter he killed"], ["nebula", "adopted daughter he tortured"], ["tony-stark", "Tony snapped him away"], ["thor", "beheaded him"], ["loki", "killed him"]],
    first: "The Avengers (2012, post-credits)", doomsday: null, ddNote: "Thanos is gone. Doom is the new big bad.", fun: "Thanos is entirely motion capture; Josh Brolin wore a helmet with cameras pointed at his face."
  },
  {
    id: "peter-quill", name: "Peter Quill / Star-Lord", alias: ["peter quill", "quill", "star lord", "starlord", "star-lord", "legendary outlaw"],
    actor: "Chris Pratt", emoji: "🎧", team: "Guardians of the Galaxy (former leader)", power: 4,
    bio: "Abducted from Earth as a kid in 1988 right after his mom died, raised by space pirates (the Ravagers). Dance-off enthusiast, mixtape lover. His dad turned out to be a living planet.",
    powers: "Half-Celestial (lost his powers when Ego died). Blasters, jet boots, a helmet, and Awesome Mix Vol. 1.",
    moments: ["Guardians (2014): steals the Orb (Power Stone), saves Xandar with a dance-off.", "Vol. 2: kills his evil father Ego.", "Infinity War: punches Thanos after learning Gamora is dead, ruining the plan.", "Vol. 3: goes home to Earth to see his grandfather."],
    status: "Back on Earth with his grandpa. 'The Legendary Star-Lord will return.'", rels: [["gamora", "love"], ["rocket", "friend"], ["yondu", "adoptive father"], ["ego", "biological father"], ["drax", "friend"]],
    first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Chris Pratt lost 60 pounds for the role."
  },
  {
    id: "gamora", name: "Gamora", alias: ["gamora"], actor: "Zoe Saldana", emoji: "💚", team: "Guardians (former); Ravagers", power: 6,
    bio: "Thanos's adopted daughter, the 'deadliest woman in the galaxy'. Thanos sacrificed her for the Soul Stone. A 2014 version came forward in Endgame and doesn't remember Peter.", powers: "Elite assassin.",
    moments: ["Infinity War: thrown off the cliff on Vormir.", "Vol. 3: the 2014 Gamora works with the Ravagers, helps save Rocket."], status: "The 2014 version is alive and with the Ravagers.",
    rels: [["peter-quill", "love"], ["nebula", "sister"], ["thanos", "adoptive father"]], first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Zoe Saldana is also in Avatar and Star Trek."
  },
  {
    id: "nebula", name: "Nebula", alias: ["nebula"], actor: "Karen Gillan", emoji: "🤖", team: "Guardians", power: 6,
    bio: "Gamora's adopted sister. Thanos replaced parts of her body with machinery every time she lost a fight. Her arc is one of the most satisfying in the MCU.", powers: "Cyborg strength.",
    moments: ["Endgame: kills her past self.", "Vol. 3: stays on Knowhere to lead it."], status: "Running Knowhere.",
    rels: [["gamora", "sister"], ["thanos", "abusive adoptive father"], ["tony-stark", "stranded in space together"]], first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Karen Gillan shaved her head for the role."
  },
  {
    id: "rocket", name: "Rocket", alias: ["rocket", "rocket raccoon", "raccoon", "89p13"], actor: "Bradley Cooper (voice)", emoji: "🦝", team: "Guardians (current leader)", power: 4,
    bio: "A genetically modified raccoon with a temper, a genius brain and a tragic backstory. The High Evolutionary experimented on him (subject 89P13).", powers: "Engineering and weapons genius.",
    moments: ["Vol. 3: his origin; becomes leader of the Guardians."], status: "Captain of the new Guardians of the Galaxy.",
    rels: [["groot", "best friend"], ["high-evolutionary", "creator / torturer"], ["peter-quill", "friend"]], first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Don't call him a raccoon. Or a rabbit (Thor's line)."
  },
  {
    id: "groot", name: "Groot", alias: ["groot", "baby groot", "i am groot"], actor: "Vin Diesel (voice)", emoji: "🌳", team: "Guardians", power: 6,
    bio: "Tree-like being who only says 'I am Groot'. The first Groot died saving the team; the current one is his offspring, grown from a twig.", powers: "Regrows, stretches, sprouts.",
    moments: ["Guardians: 'We are Groot.'", "Infinity War: provides Stormbreaker's handle."], status: "Guardian.", rels: [["rocket", "best friend"]],
    first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "In Vol. 3 he finally says 'I love you guys' (to the audience's ears)."
  },
  {
    id: "drax", name: "Drax", alias: ["drax", "drax the destroyer"], actor: "Dave Bautista", emoji: "💪", team: "Guardians (retired)", power: 6,
    bio: "Takes everything literally, laughs loudly, believes he can be invisible if he stands still.", powers: "Super strength.",
    moments: ["Vol. 3: stays on Knowhere to care for kids."], status: "Living on Knowhere.", rels: [["mantis", "best friend"], ["peter-quill", "friend"]],
    first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Nothing goes over my head. My reflexes are too fast. I would catch it.'"
  },
  {
    id: "mantis", name: "Mantis", alias: ["mantis"], actor: "Pom Klementieff", emoji: "🐞", team: "Guardians (left to explore)", power: 4,
    bio: "Empath who was raised by Ego. Turns out she's Peter's half-sister.", powers: "Feels and controls emotions by touch, puts people to sleep.",
    moments: ["Holiday Special: kidnaps Kevin Bacon for Peter.", "Vol. 3: leaves to find her own path."], status: "Exploring the galaxy.", rels: [["peter-quill", "half-sister"], ["ego", "father"], ["drax", "best friend"]],
    first: "Guardians of the Galaxy Vol. 2 (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Pom Klementieff was in Mission: Impossible."
  },
  {
    id: "yondu", name: "Yondu Udonta", alias: ["yondu"], actor: "Michael Rooker", emoji: "🎵", team: "Ravagers", power: 4,
    bio: "Ravager captain who kidnapped Peter and raised him, rough but loving. 'He may have been your father, boy, but he wasn't your daddy.'", powers: "Whistle-controlled arrow.",
    moments: ["Vol. 2: dies saving Peter."], status: "Dead.", rels: [["peter-quill", "adoptive son"]], first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'I'm Mary Poppins, y'all!'"
  },
  {
    id: "ego", name: "Ego", alias: ["ego", "ego the living planet"], actor: "Kurt Russell", emoji: "🪐", team: "Celestial villain", power: 10,
    bio: "A living planet. Peter's father. He wanted to remake the universe into himself and killed Peter's mom with a tumor.", powers: "Celestial: planet-scale power.", moments: ["Vol. 2: destroyed by Peter."], status: "Dead.",
    rels: [["peter-quill", "son"], ["mantis", "raised her"]], first: "Guardians of the Galaxy Vol. 2 (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Brandy, you're a fine girl...'"
  },
  {
    id: "high-evolutionary", name: "The High Evolutionary", alias: ["high evolutionary", "the high evolutionary"], actor: "Chukwudi Iwuji", emoji: "🧬", team: "Villain", power: 6,
    bio: "Cruel scientist obsessed with creating a perfect society, who made Rocket and countless suffering animals.", powers: "Genius, enhanced body.", moments: ["Vol. 3: defeated, his face torn off; left alive."], status: "Alive, defeated.",
    rels: [["rocket", "creator"]], first: "Guardians of the Galaxy Vol. 3 (2023)", doomsday: null, ddNote: "Not in Doomsday.", fun: "One of the most hated MCU villains for being genuinely evil."
  },
  {
    id: "adam-warlock", name: "Adam Warlock", alias: ["adam warlock", "adam"], actor: "Will Poulter", emoji: "✨", team: "Guardians", power: 7,
    bio: "Golden being created by the Sovereign. Naive, strong, joins the new Guardians.", powers: "Super strength, energy, flight.", moments: ["Vol. 3: saves Peter's life."], status: "Guardian.",
    rels: [["rocket", "teammate"]], first: "Guardians of the Galaxy Vol. 3 (2023)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Teased all the way back in Vol. 2's credits."
  },
  {
    id: "ronan", name: "Ronan the Accuser", alias: ["ronan", "ronan the accuser"], actor: "Lee Pace", emoji: "🔨", team: "Kree villain", power: 7,
    bio: "Kree fanatic who used the Power Stone to try to destroy Xandar.", powers: "Universal Weapon hammer.", moments: ["Guardians: defeated by the Guardians holding the Power Stone together."], status: "Dead.",
    rels: [["thanos", "former ally"], ["nebula", "ally"]], first: "Guardians of the Galaxy (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Lee Pace is also Thranduil in The Hobbit."
  },
  {
    id: "kamala-khan", name: "Kamala Khan / Ms. Marvel", alias: ["kamala", "kamala khan", "ms marvel", "ms. marvel"], actor: "Iman Vellani", emoji: "🌟", team: "Recruiting the Young Avengers", power: 5,
    bio: "Jersey City teen, Avengers superfan and fanfic artist. A family bangle awakened her powers, and she turned out to be a mutant (the first officially called that in the MCU).", powers: "Hard-light constructs: giant fists, platforms.",
    moments: ["Ms. Marvel (2022): gets her powers; Bruno says her genes are different: mutant.", "The Marvels: teams with her idol Carol; recruits Kate Bishop for the Young Avengers."], status: "Building the Young Avengers.",
    rels: [["carol-danvers", "her idol"], ["kate-bishop", "recruit"], ["cassie-lang", "possible recruit"]], first: "Ms. Marvel (2022)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Iman Vellani is a genuine Marvel superfan who knows more trivia than most of the crew."
  }
]);
