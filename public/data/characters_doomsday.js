// Doctor Doom, the Fantastic Four, the X-Men, Deadpool & Wolverine, and street-level heroes.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.characters = (KB.characters || []).concat([
  {
    id: "doctor-doom", name: "Victor von Doom / Doctor Doom", alias: ["doom", "doctor doom", "dr doom", "victor von doom", "victor", "von doom", "lord doom", "latveria", "rdj doom", "god emperor doom"],
    actor: "Robert Downey Jr.", emoji: "🟢", team: "The villain of Avengers: Doomsday", power: 10,
    bio: "In the comics, Victor von Doom is the ruler of the small European nation Latveria, a scientific genius on Reed Richards's level AND a master sorcerer. His face was scarred (he blames Reed), so he hides behind an iron mask and green cloak. He genuinely believes the world would be better if he ruled it. He's arguably Marvel's greatest villain.",
    powers: "Genius-level intellect, powered armor, sorcery (he trained with mystics), diplomatic immunity, and an ego the size of a galaxy. In the famous 'Secret Wars' (2015) comic, when the multiverse collapses, Doom steals the power of godlike beings and becomes God Emperor of Battleworld, a patchwork planet built from the surviving pieces of dead universes.",
    moments: [
      "July 2024, San Diego Comic-Con: Robert Downey Jr. pulled off a mask on stage to reveal he's playing Doom. The crowd lost it.",
      "The Fantastic Four: First Steps (2025) mid-credits: Sue Storm reads to little Franklin; she looks away, and a figure in a green cloak (Doom's hands, his mask on the table) is sitting with the boy.",
      "Thunderbolts* post-credits: the Fantastic Four's ship arrives in our universe (616), implying they had a reason to leave theirs. Doom is a strong guess."
    ],
    status: "Doom has only been glimpsed (that mid-credits scene with Franklin). How a man with Tony Stark's face exists is the movie's big secret.",
    rels: [["reed-richards", "arch-rival (in comics, his former college roommate)"], ["franklin-richards", "visited baby Franklin in First Steps mid-credits"], ["tony-stark", "same actor; any connection is unrevealed"], ["kang", "replaced Kang as the saga's villain"], ["sue-storm", "in comics, Doom has an obsession with Sue"]],
    first: "The Fantastic Four: First Steps (2025, mid-credits glimpse)", doomsday: "confirmed",
    ddNote: "The title villain. Marvel hasn't explained why he looks like Tony. The theories: a Tony variant from another universe, a coincidence of casting, or Doom deliberately taking Tony's face. Nobody outside Marvel knows yet.",
    fun: "Doom always refers to himself in the third person. 'Doom does not ask. Doom demands.'"
  },
  {
    id: "reed-richards", name: "Reed Richards / Mister Fantastic", alias: ["reed", "reed richards", "mr fantastic", "mister fantastic", "stretch"], actor: "Pedro Pascal (John Krasinski played an Earth-838 Reed in Multiverse of Madness)", emoji: "🧪", team: "Fantastic Four (leader)", power: 7,
    bio: "Leader of the Fantastic Four from Earth-828, a retro-futuristic 1960s-style world. Smartest man alive. Overthinker. Got his powers along with his family when their spaceflight was hit by cosmic rays.", powers: "Stretches his body into any shape; super-genius.",
    moments: ["First Steps: figures out how to move all of Earth to escape Galactus, then builds a teleport plan instead.", "Multiverse of Madness: the Earth-838 Reed (John Krasinski) is shredded by Wanda."],
    status: "Earth-828. Raising Franklin. The family's ship is seen arriving in our universe in Thunderbolts*' post-credits.",
    rels: [["sue-storm", "wife"], ["franklin-richards", "son"], ["johnny-storm", "brother-in-law"], ["ben-grimm", "best friend"], ["doctor-doom", "arch-nemesis in comics"]],
    first: "Doctor Strange in the Multiverse of Madness (2022, a variant); The Fantastic Four: First Steps (2025)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Pedro Pascal).", fun: "Pedro Pascal is everywhere: The Mandalorian, The Last of Us, Gladiator II."
  },
  {
    id: "sue-storm", name: "Sue Storm / Invisible Woman", alias: ["sue", "sue storm", "susan storm", "invisible woman", "invisible girl", "sue richards"], actor: "Vanessa Kirby", emoji: "🫥", team: "Fantastic Four", power: 9,
    bio: "The heart and real powerhouse of the Fantastic Four. Diplomat, mother, and in First Steps the one who stops Galactus herself.", powers: "Invisibility and force fields strong enough to push back a planet-eater.",
    moments: ["First Steps: gives birth to Franklin in space while fleeing the Silver Surfer, then uses all her power to push Galactus into a portal. She dies and Franklin brings her back."],
    status: "Earth-828, raising Franklin.", rels: [["reed-richards", "husband"], ["franklin-richards", "son"], ["johnny-storm", "brother"], ["doctor-doom", "in First Steps mid-credits Doom appears with her son"]],
    first: "The Fantastic Four: First Steps (2025)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Vanessa Kirby).", fun: "Vanessa Kirby played Princess Margaret in The Crown."
  },
  {
    id: "johnny-storm", name: "Johnny Storm / Human Torch", alias: ["johnny", "johnny storm", "human torch", "torch", "flame on"], actor: "Joseph Quinn (Chris Evans played a Fox version in Deadpool & Wolverine)", emoji: "🔥", team: "Fantastic Four", power: 7,
    bio: "Sue's hotheaded little brother. In First Steps he becomes fascinated with the Silver Surfer and decodes her language.", powers: "Bursts into flame and flies. 'Flame on!'",
    moments: ["First Steps: lures the Surfer; deciphers Galactus's signals.", "Deadpool & Wolverine: a Fox-universe Johnny (Chris Evans) gets ripped apart by Cassandra Nova."], status: "Earth-828.",
    rels: [["sue-storm", "sister"], ["ben-grimm", "teasing buddy"], ["silver-surfer", "fascinated by her"]], first: "The Fantastic Four: First Steps (2025)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Joseph Quinn).", fun: "Joseph Quinn was Eddie Munson in Stranger Things."
  },
  {
    id: "ben-grimm", name: "Ben Grimm / The Thing", alias: ["ben", "ben grimm", "the thing", "thing", "clobberin time"], actor: "Ebon Moss-Bachrach", emoji: "🪨", team: "Fantastic Four", power: 8,
    bio: "Reed's best friend, turned into a living rock monster. Gruff, soft-hearted, loves cooking and his neighborhood.", powers: "Super strength, rock-hard body. 'It's clobberin' time!'",
    moments: ["First Steps: romance with teacher Rachel Rozman; a post-credit scene shows him reading to kids."], status: "Earth-828.",
    rels: [["reed-richards", "best friend"], ["johnny-storm", "buddy"]], first: "The Fantastic Four: First Steps (2025)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Ebon Moss-Bachrach).", fun: "Ebon Moss-Bachrach is Richie from The Bear."
  },
  {
    id: "franklin-richards", name: "Franklin Richards", alias: ["franklin", "franklin richards", "baby franklin"], actor: "(baby/child)", emoji: "👶", team: "Fantastic Four family", power: 10,
    bio: "Reed and Sue's son, born in First Steps. Galactus wanted him because he senses Franklin has cosmic power, enough to take over Galactus's hunger. In comics, Franklin can create entire universes. That's why Doom visiting him is terrifying.",
    powers: "Unknown in the MCU yet; he revived his mother with a touch. In comics, reality-warping on a universal scale.",
    moments: ["First Steps: born in space; revives Sue.", "Mid-credits: Doom sits with him."], status: "A toddler on Earth-828 who Doom has his eye on.",
    rels: [["reed-richards", "father"], ["sue-storm", "mother"], ["doctor-doom", "Doom visited him"], ["galactus", "wanted him"]], first: "The Fantastic Four: First Steps (2025)", doomsday: null, ddNote: "Not announced, but he's probably the key to Doom's interest in the Fantastic Four.", fun: "In comics, Franklin once created a pocket universe as a kid."
  },
  {
    id: "galactus", name: "Galactus", alias: ["galactus", "devourer of worlds", "planet eater"], actor: "Ralph Ineson", emoji: "🌑", team: "Cosmic being", power: 10,
    bio: "A giant cosmic entity who must eat planets to survive. He offered to spare Earth-828 in exchange for baby Franklin.", powers: "Planet-devouring cosmic power.", moments: ["First Steps: banished through a portal by Sue."], status: "Exiled far away in Earth-828's universe.",
    rels: [["silver-surfer", "his herald"], ["franklin-richards", "wanted him"]], first: "The Fantastic Four: First Steps (2025)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Ralph Ineson's famously deep voice is also in The Witch and The Green Knight."
  },
  {
    id: "silver-surfer", name: "Shalla-Bal / Silver Surfer", alias: ["silver surfer", "shalla bal", "shalla-bal", "surfer"], actor: "Julia Garner", emoji: "🏄‍♀️", team: "Herald of Galactus (turned)", power: 8,
    bio: "She serves Galactus to protect her home world. In First Steps she turns against him to save Earth.", powers: "Cosmic power, surfboard, light speed travel.", moments: ["First Steps: shields Earth and sacrifices herself fighting Galactus."], status: "Fate uncertain, last seen with Galactus.",
    rels: [["galactus", "former master"], ["johnny-storm", "connected with him"]], first: "The Fantastic Four: First Steps (2025)", doomsday: null, ddNote: "Not in Doomsday.", fun: "In the comics the Surfer is Norrin Radd. The MCU went with the gender-swapped Shalla-Bal."
  },
  {
    id: "herbie", name: "H.E.R.B.I.E.", alias: ["herbie", "h.e.r.b.i.e.", "robot"], actor: "Matthew Wood (voice)", emoji: "🤖", team: "Fantastic Four robot", power: 2,
    bio: "Humanoid Experimental Robot B-Type Integrated Electronics. The family's adorable helper bot.", powers: "Babysitting.", moments: ["First Steps: looks after Franklin."], status: "Earth-828.", rels: [["franklin-richards", "babysits"]],
    first: "The Fantastic Four: First Steps (2025)", doomsday: null, ddNote: "Unknown.", fun: "Fans adored him on sight."
  },
  {
    id: "professor-x", name: "Charles Xavier / Professor X", alias: ["professor x", "charles xavier", "xavier", "charles", "prof x"], actor: "Patrick Stewart (James McAvoy played young Charles)", emoji: "🧠", team: "X-Men founder", power: 9,
    bio: "World's most powerful telepath, founder of the X-Men and of a school for 'gifted youngsters'. Dreams of peace between mutants and humans. Patrick Stewart played him in Fox's X-Men films (2000-2017, dying in 2017's Logan), and an Earth-838 Xavier in Multiverse of Madness.",
    powers: "Telepathy (reads and controls minds), Cerebro amplifies it. Uses a wheelchair.",
    moments: ["X-Men films (2000-2006): leads the X-Men.", "Logan (2017): an old, ailing Charles dies.", "Multiverse of Madness: Earth-838's Xavier, killed by Wanda.", "December 2025 Doomsday teaser: Patrick Stewart's Xavier returns alongside McKellen's Magneto."],
    status: "Returning in Doomsday. Which version, and how, is unexplained.", rels: [["magneto", "best friend and ideological enemy"], ["cyclops", "student"], ["mystique", "adopted sister (prequel films)"], ["cassandra-nova", "twin sister (Deadpool & Wolverine)"], ["beast", "student/colleague"]],
    first: "X-Men (2000, Fox); Doctor Strange in the Multiverse of Madness (2022, MCU)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Patrick Stewart).", fun: "Patrick Stewart is also Captain Picard from Star Trek."
  },
  {
    id: "magneto", name: "Erik Lehnsherr / Magneto", alias: ["magneto", "erik lehnsherr", "erik", "max eisenhardt"], actor: "Ian McKellen (Michael Fassbender young)", emoji: "🧲", team: "Brotherhood of Mutants (leader)", power: 9,
    bio: "Holocaust survivor who believes humans will never accept mutants, so mutants must rule or fight. Charles's best friend and opposite. Played by Ian McKellen in Fox's X-Men films.", powers: "Controls magnetism and metal. His helmet blocks telepathy.",
    moments: ["X-Men (2000): plans to turn world leaders into mutants.", "X2: teams up with the X-Men.", "The Last Stand: loses his powers (temporarily).", "December 2025 Doomsday teaser: back with Xavier."],
    status: "Returning in Doomsday.", rels: [["professor-x", "frenemy"], ["mystique", "right hand"], ["quicksilver-fox", "son (Fox films)"]],
    first: "X-Men (2000, Fox)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Ian McKellen).", fun: "Ian McKellen is also Gandalf. So in Doomsday, Gandalf meets Captain Picard again."
  },
  {
    id: "cyclops", name: "Scott Summers / Cyclops", alias: ["cyclops", "scott summers", "summers"], actor: "James Marsden", emoji: "🕶️", team: "X-Men (field leader)", power: 7,
    bio: "Leader of the X-Men in the field, Jean Grey's love. His eyes shoot uncontrollable force beams, so he wears a ruby visor. Killed offscreen by Phoenix in X-Men: The Last Stand, then shown alive in Days of Future Past's reset future.", powers: "Optic blasts.",
    moments: ["X-Men trilogy.", "Days of Future Past ending: alive again."], status: "Returning in Doomsday.", rels: [["professor-x", "mentor"], ["wolverine", "rival for Jean"]],
    first: "X-Men (2000, Fox)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (James Marsden). Fans are thrilled since he was badly sidelined in the Fox films.", fun: "James Marsden is Prince Edward in Enchanted."
  },
  {
    id: "mystique", name: "Raven Darkhölme / Mystique", alias: ["mystique", "raven", "raven darkholme"], actor: "Rebecca Romijn (Jennifer Lawrence in the prequels)", emoji: "💙", team: "Brotherhood of Mutants", power: 6,
    bio: "Blue-skinned shapeshifter and Magneto's lieutenant.", powers: "Shapeshifts into anyone, acrobatic fighter.", moments: ["X-Men trilogy: infiltrates everywhere."], status: "Returning in Doomsday.",
    rels: [["magneto", "ally"], ["nightcrawler", "son (comics)"], ["professor-x", "adoptive sibling in the prequels"]], first: "X-Men (2000, Fox)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Rebecca Romijn).", fun: "Rebecca Romijn's makeup took up to 9 hours."
  },
  {
    id: "nightcrawler", name: "Kurt Wagner / Nightcrawler", alias: ["nightcrawler", "kurt wagner", "kurt"], actor: "Alan Cumming", emoji: "😈", team: "X-Men", power: 6,
    bio: "Blue, devoutly religious German circus acrobat who teleports with a 'bamf'. His X2 White House attack is one of the best superhero openings ever.", powers: "Teleportation, tail, acrobatics.",
    moments: ["X2 (2003): White House attack under mind control."], status: "Returning in Doomsday.", rels: [["mystique", "mother (comics)"], ["professor-x", "ally"]],
    first: "X2: X-Men United (2003, Fox)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Alan Cumming), his first time back in over 20 years.", fun: "Alan Cumming wasn't in X-Men 3 because the makeup was brutal."
  },
  {
    id: "beast", name: "Hank McCoy / Beast", alias: ["beast", "hank mccoy", "mccoy"], actor: "Kelsey Grammer (Nicholas Hoult in the prequels)", emoji: "🦁", team: "X-Men", power: 6,
    bio: "Blue-furred genius mutant who quotes poetry. Kelsey Grammer played him in X-Men: The Last Stand (2006), then surprised everyone in The Marvels' post-credits scene, where Monica wakes up in an X-Men universe.", powers: "Super strength, agility, genius.",
    moments: ["The Last Stand: Secretary of Mutant Affairs.", "The Marvels post-credits: 'Oh my stars and garters.'"], status: "In the universe where Monica is stranded; returning in Doomsday.", rels: [["monica-rambeau", "met her"], ["professor-x", "colleague"]],
    first: "X-Men: The Last Stand (2006, Fox); The Marvels (2023, MCU)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Kelsey Grammer).", fun: "Kelsey Grammer is Frasier."
  },
  {
    id: "gambit", name: "Remy LeBeau / Gambit", alias: ["gambit", "remy", "remy lebeau"], actor: "Channing Tatum", emoji: "🃏", team: "X-Men; Void survivor", power: 6,
    bio: "Charming Cajun thief who charges objects (usually playing cards) with explosive energy. Channing Tatum's Gambit movie was famously cancelled, so Deadpool & Wolverine gave him a scene in the Void as a 'never-was' hero.", powers: "Kinetic charging, bo staff, card throwing.",
    moments: ["Deadpool & Wolverine: fights Cassandra Nova with Elektra, Blade and X-23."], status: "Last seen in the Void. Returning in Doomsday.", rels: [["deadpool", "ally"], ["wolverine", "ally"]],
    first: "Deadpool & Wolverine (2024)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Channing Tatum)! His accent alone is worth the ticket.", fun: "Fans can barely understand his accent. Deadpool roasts it."
  },
  {
    id: "cassandra-nova", name: "Cassandra Nova", alias: ["cassandra nova", "cassandra"], actor: "Emma Corrin", emoji: "🖐️", team: "Villain", power: 10,
    bio: "Charles Xavier's evil twin, who ruled the Void at the end of time. She could reach inside people's heads, literally.", powers: "Telepathy and telekinesis beyond Charles's.", moments: ["Deadpool & Wolverine: destroyed by the Time Ripper."], status: "Dead.",
    rels: [["professor-x", "twin brother"], ["deadpool", "enemy"]], first: "Deadpool & Wolverine (2024)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She had a giant Ant-Man skull as her lair."
  },
  {
    id: "deadpool", name: "Wade Wilson / Deadpool", alias: ["deadpool", "wade", "wade wilson", "merc with a mouth", "dogpool", "ladypool"], actor: "Ryan Reynolds", emoji: "💋", team: "Not a team player. Now MCU-adjacent.", power: 6,
    bio: "Fast-talking mercenary who knows he's in a movie. Cancer treatment gave him a healing factor and scars. Deadpool & Wolverine (2024) brought him from Fox's universe (Earth-10005) into the MCU's multiverse via the TVA.", powers: "Healing factor, swords, breaking the fourth wall.",
    moments: ["Deadpool (2016) and Deadpool 2 (2018): Fox films.", "Deadpool & Wolverine: saves his universe with a Wolverine variant; his friends survive."], status: "Home on Earth-10005, with Logan.", rels: [["wolverine", "best frenemy"], ["mr-paradox", "enemy"], ["cassandra-nova", "enemy"]],
    first: "Deadpool (2016, Fox); Deadpool & Wolverine (2024, MCU)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Deadpool & Wolverine was the highest-grossing R-rated movie ever."
  },
  {
    id: "wolverine", name: "Logan / Wolverine", alias: ["wolverine", "logan", "james howlett", "worst wolverine"], actor: "Hugh Jackman", emoji: "🐺", team: "X-Men (Fox); now with Deadpool", power: 7,
    bio: "Mutant with adamantium claws and a healing factor. Hugh Jackman played him for 17 years and died as him in Logan (2017). In Deadpool & Wolverine, Wade recruits a different variant, 'the worst Wolverine', whose X-Men all died.", powers: "Healing factor, adamantium skeleton and claws.",
    moments: ["Logan (2017): dies.", "Deadpool & Wolverine: finally wears the yellow suit."], status: "With Deadpool on Earth-10005.", rels: [["deadpool", "partner"], ["professor-x", "father figure"], ["x-23", "clone daughter"]],
    first: "X-Men (2000, Fox)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Hugh Jackman held the Guinness record for longest career as a live-action Marvel superhero."
  },
  {
    id: "x-23", name: "Laura / X-23", alias: ["x-23", "x23", "laura kinney"], actor: "Dafne Keen", emoji: "🔪", team: "Mutant", power: 6, bio: "Logan's clone daughter, from Logan (2017) and the Void.", powers: "Claws, healing.", moments: ["Deadpool & Wolverine: in the Void resistance."], status: "Returned home.", rels: [["wolverine", "clone father"]], first: "Logan (2017, Fox)", doomsday: null, ddNote: "Not in the announced cast.", fun: "Dafne Keen was 11 in Logan."
  },
  {
    id: "matt-murdock", name: "Matt Murdock / Daredevil", alias: ["daredevil", "matt murdock", "matt", "murdock", "man without fear"], actor: "Charlie Cox", emoji: "😈", team: "Street-level hero", power: 5,
    bio: "Blind lawyer by day, vigilante of Hell's Kitchen by night. His heightened senses let him 'see' the world. Netflix's Daredevil (2015-2018) is now considered canon, and Daredevil: Born Again continues his story on Disney+.", powers: "Radar sense, elite martial arts, billy clubs, Catholic guilt.",
    moments: ["No Way Home cameo: catches a brick.", "She-Hulk: dates Jen.", "Born Again (2025): Foggy is killed by Bullseye; Kingpin becomes Mayor of New York and outlaws vigilantes; Matt builds a resistance."],
    status: "Fighting Mayor Fisk's anti-vigilante regime in New York (Born Again season 2 premiered March 2026).", rels: [["kingpin", "nemesis"], ["foggy-nelson", "best friend (killed)"], ["karen-page", "friend/love"], ["punisher", "uneasy ally"], ["jennifer-walters", "fling"], ["maya-lopez", "sparred with her"]],
    first: "Spider-Man: No Way Home (2021, MCU); Daredevil (2015, Netflix)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "His hallway fight scenes are famous for being one long continuous take."
  },
  {
    id: "kingpin", name: "Wilson Fisk / Kingpin", alias: ["kingpin", "wilson fisk", "fisk", "mayor fisk"], actor: "Vincent D'Onofrio", emoji: "🏢", team: "Villain; Mayor of New York", power: 4,
    bio: "Crime lord of New York, a giant of a man with a calm voice and terrifying temper. Now Mayor of New York in Daredevil: Born Again.", powers: "Strength, money, menace.",
    moments: ["Hawkeye: Maya Lopez shoots him.", "Echo: Maya confronts him.", "Born Again: elected mayor, declares martial law on vigilantes."], status: "Mayor of New York.", rels: [["matt-murdock", "nemesis"], ["maya-lopez", "adoptive 'uncle'"]],
    first: "Daredevil (2015, Netflix); Hawkeye (2021, MCU)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "He's survived getting shot in the face."
  },
  {
    id: "punisher", name: "Frank Castle / The Punisher", alias: ["punisher", "frank castle", "the punisher"], actor: "Jon Bernthal", emoji: "💀", team: "Vigilante", power: 4, bio: "Brutal vigilante whose family was killed. Appears in Born Again and Spider-Man: Brand New Day.", powers: "Guns.", moments: ["Born Again: allies with Matt."], status: "Active.", rels: [["matt-murdock", "uneasy ally"]], first: "Daredevil season 2 (2016, Netflix)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Jon Bernthal also showed up in Spider-Man: Brand New Day (2026)."
  },
  {
    id: "foggy-nelson", name: "Foggy Nelson", alias: ["foggy", "foggy nelson"], actor: "Elden Henson", emoji: "⚖️", team: "Nelson & Murdock", power: 1, bio: "Matt's best friend and law partner.", powers: "Loyalty.", moments: ["Born Again episode 1: killed by Bullseye."], status: "Dead.", rels: [["matt-murdock", "best friend"]], first: "Daredevil (2015, Netflix)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Fans were devastated."
  },
  {
    id: "karen-page", name: "Karen Page", alias: ["karen page", "karen"], actor: "Deborah Ann Woll", emoji: "📰", team: "Nelson & Murdock", power: 1, bio: "Matt's friend and investigator.", powers: "Courage.", moments: ["Born Again: returns."], status: "Alive.", rels: [["matt-murdock", "love"]], first: "Daredevil (2015, Netflix)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She's a fan favorite."
  },
  {
    id: "maya-lopez", name: "Maya Lopez / Echo", alias: ["echo", "maya lopez", "maya"], actor: "Alaqua Cox", emoji: "🖐️", team: "Vigilante", power: 5, bio: "Deaf Choctaw fighter raised in Kingpin's crime family. Copies any movement she sees. Her ancestral power heals and restores.", powers: "Photographic reflexes, ancestral healing power.",
    moments: ["Hawkeye: shoots Fisk.", "Echo (2024): breaks from Fisk."], status: "Home in Oklahoma.", rels: [["kingpin", "adoptive uncle / enemy"], ["clint-barton", "enemy (he killed her dad as Ronin)"]], first: "Hawkeye (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Alaqua Cox is deaf and an amputee and does her own fights."
  },
  {
    id: "moon-knight", name: "Marc Spector / Steven Grant / Moon Knight", alias: ["moon knight", "marc spector", "steven grant", "jake lockley", "mr knight"], actor: "Oscar Isaac", emoji: "🌙", team: "Avatar of Khonshu", power: 6,
    bio: "Mercenary with dissociative identity disorder (Marc, Steven, and secretly Jake) who serves as the fist of Khonshu, the Egyptian moon god.", powers: "Enhanced strength, healing, armor summoned by Khonshu.",
    moments: ["Moon Knight (2022): fights Arthur Harrow and the goddess Ammit."], status: "Still serving Khonshu (via Jake).", rels: [["layla", "wife"], ["khonshu", "god"]], first: "Moon Knight (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Steven has a goldfish named Gus, which kept changing fin counts."
  },
  {
    id: "layla", name: "Layla El-Faouly / Scarlet Scarab", alias: ["layla", "scarlet scarab"], actor: "May Calamawy", emoji: "🪲", team: "Hero", power: 5, bio: "Marc's wife, temporary avatar of the goddess Taweret.", powers: "Flight, strength.", moments: ["Moon Knight finale."], status: "Alive.", rels: [["moon-knight", "husband"]], first: "Moon Knight (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "First Egyptian superhero in the MCU."
  },
  {
    id: "khonshu", name: "Khonshu", alias: ["khonshu"], actor: "F. Murray Abraham (voice)", emoji: "🦴", team: "Egyptian god", power: 9, bio: "Bird-skulled moon god, judgmental, petty.", powers: "Godly.", moments: ["Moon Knight: reverses the night sky."], status: "Freed.", rels: [["moon-knight", "avatar"]], first: "Moon Knight (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "He shifted the stars to 2,000 years ago."
  },
  {
    id: "agatha-harkness", name: "Agatha Harkness", alias: ["agatha", "agatha harkness", "agnes"], actor: "Kathryn Hahn", emoji: "🧙‍♀️", team: "Witch", power: 7,
    bio: "Centuries-old witch who stole other witches' power. Posed as nosy neighbor 'Agnes' in WandaVision. 'It was Agatha all along!' In her own show she walks the Witches' Road and dies, then lingers as a ghost.", powers: "Witchcraft, power absorption.",
    moments: ["WandaVision: reveals herself.", "Agatha All Along (2024): dies, becomes a ghost with Billy."], status: "A ghost, traveling with Billy to find his brother Tommy.", rels: [["wanda-maximoff", "rival"], ["billy-kaplan", "frenemy"], ["rio-vidal", "ex-lover (Death)"]],
    first: "WandaVision (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Agatha All Along' won an Emmy for its song."
  },
  {
    id: "billy-kaplan", name: "Billy Kaplan / Wiccan", alias: ["billy", "billy kaplan", "wiccan", "teen", "billy maximoff"], actor: "Joe Locke (Julian Hilliard as kid Billy)", emoji: "✨", team: "Future Young Avenger", power: 8,
    bio: "Wanda's son from WandaVision, whose soul jumped into a dying teen named Billy Kaplan. He now knows who he is and is searching for his twin, Tommy.", powers: "Chaos magic, like his mom.", moments: ["Agatha All Along: 'Teen' reveals he's Billy Maximoff."], status: "Searching for Tommy with ghost-Agatha.",
    rels: [["wanda-maximoff", "mother"], ["vision", "father"], ["agatha-harkness", "mentor/frenemy"]], first: "WandaVision (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Joe Locke is from Netflix's Heartstopper."
  },
  {
    id: "rio-vidal", name: "Rio Vidal / Death", alias: ["rio", "rio vidal", "death", "lady death"], actor: "Aubrey Plaza", emoji: "🥀", team: "Death herself", power: 10, bio: "The literal personification of Death, and Agatha's ex.", powers: "Death.", moments: ["Agatha All Along: takes Agatha."], status: "Eternal.", rels: [["agatha-harkness", "ex"]], first: "Agatha All Along (2024)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Aubrey Plaza is April from Parks and Rec."
  },
  {
    id: "mephisto", name: "Mephisto", alias: ["mephisto", "the devil"], actor: "Sacha Baron Cohen", emoji: "😈", team: "Demon", power: 10, bio: "Marvel's devil. Fans expected him in WandaVision; he finally appeared in the Ironheart finale, making a deal with Riri.", powers: "Deals, damnation.", moments: ["Ironheart (2025) finale."], status: "Out there, making deals.",
    rels: [["riri-williams", "deal"]], first: "Ironheart (2025)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Sacha Baron Cohen is Borat."
  },
  {
    id: "parker-robbins", name: "Parker Robbins / The Hood", alias: ["parker robbins", "the hood", "hood"], actor: "Anthony Ramos", emoji: "🧥", team: "Villain", power: 5, bio: "Thief-leader who wears a demonic cloak.", powers: "Cloak: invisibility, fire, shadows.", moments: ["Ironheart: fights Riri."], status: "Defeated.", rels: [["riri-williams", "enemy"]], first: "Ironheart (2025)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Anthony Ramos was in Hamilton."
  },
  {
    id: "simon-williams", name: "Simon Williams / Wonder Man", alias: ["simon williams", "wonder man", "simon"], actor: "Yahya Abdul-Mateen II", emoji: "🎬", team: "Actor with powers", power: 7,
    bio: "Struggling actor who secretly has powers, auditioning for a superhero movie remake of 'Wonder Man'. A Hollywood satire series from January 2026, with Trevor Slattery.", powers: "Ionic energy (in comics: super strength, flight).",
    moments: ["Wonder Man (2026)."], status: "Trying to make it in Hollywood.", rels: [["trevor-slattery", "co-star / mentor"]], first: "Wonder Man (2026)", doomsday: null, ddNote: "Not in the announced cast.", fun: "Yahya Abdul-Mateen II played Doctor Manhattan in Watchmen."
  },
  {
    id: "eddie-brock", name: "Eddie Brock / Venom", alias: ["venom", "eddie brock", "symbiote", "we are venom"], actor: "Tom Hardy", emoji: "🖤", team: "Sony's Spider-Man Universe", power: 7,
    bio: "Journalist bonded with the alien symbiote Venom. Briefly visited the MCU at the end of No Way Home and left a piece of the symbiote behind. His trilogy ended with Venom: The Last Dance (2024).", powers: "Symbiote: strength, shapeshifting, eats heads.",
    moments: ["No Way Home post-credits: in a Mexican bar, sent home, leaving a bit of goo."], status: "Venom died in The Last Dance (Sony). A piece of symbiote remains in the MCU.", rels: [["peter-parker", "never met"]],
    first: "Venom (2018, Sony)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Tom Hardy talked with Venom's voice in his head too."
  },
  {
    id: "jack-russell", name: "Jack Russell / Werewolf by Night", alias: ["werewolf by night", "jack russell", "man thing", "elsa bloodstone"], actor: "Gael García Bernal", emoji: "🐺", team: "Monster hunter", power: 6, bio: "Monster hunter who's secretly a werewolf. Black-and-white Halloween special (2022) also introduced Elsa Bloodstone and Man-Thing.", powers: "Werewolf form.", moments: ["Werewolf by Night (2022)."], status: "Alive.", rels: [], first: "Werewolf by Night (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Directed by composer Michael Giacchino."
  },
  {
    id: "blade", name: "Blade", alias: ["blade", "eric brooks", "daywalker"], actor: "Wesley Snipes (Mahershala Ali cast for an MCU reboot, now in limbo)", emoji: "🗡️", team: "Vampire hunter", power: 6, bio: "Half-vampire 'Daywalker' who hunts vampires. Wesley Snipes's version reappeared in Deadpool & Wolverine's Void. Mahershala Ali's voice cameo was in Eternals.", powers: "Vampire strength, sword.", moments: ["Deadpool & Wolverine: in the Void resistance."], status: "Unclear.", rels: [["deadpool", "ally"]], first: "Blade (1998)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Blade (1998) helped prove Marvel movies could work, a decade before Iron Man."
  },
  {
    id: "elektra", name: "Elektra", alias: ["elektra"], actor: "Jennifer Garner", emoji: "🔱", team: "Assassin", power: 5, bio: "Sai-wielding assassin, from the 2003 Daredevil movie and 2005's Elektra, reappeared in Deadpool & Wolverine.", powers: "Martial arts.", moments: ["Deadpool & Wolverine."], status: "Returned home.", rels: [["deadpool", "ally"]], first: "Daredevil (2003, Fox)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Jennifer Garner and Ben Affleck met on Daredevil (2003)."
  },
  {
    id: "quicksilver-fox", name: "Peter Maximoff (Fox Quicksilver)", alias: ["fox quicksilver", "peter maximoff"], actor: "Evan Peters", emoji: "⚡", team: "X-Men (Fox)", power: 6, bio: "The Fox X-Men films' Quicksilver, Magneto's son, star of the slow-motion kitchen scene. Evan Peters also played 'fake Pietro' in WandaVision.", powers: "Super speed.", moments: ["Days of Future Past: Pentagon kitchen scene."], status: "Fox universe.", rels: [["magneto", "father"]], first: "X-Men: Days of Future Past (2014, Fox)", doomsday: null, ddNote: "Not in the announced cast.", fun: "'Time in a Bottle' scene."
  }
]);
