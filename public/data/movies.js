// Every MCU movie released before Avengers: Doomsday, plus Doomsday itself.
// order = release order, chrono = in-story chronological order (Disney+ style).
// mustWatch: "essential" | "helpful" | "optional" for understanding Doomsday.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.movies = (KB.movies || []).concat([
  {
    id: "iron-man", title: "Iron Man", alias: ["iron man 1", "iron man movie", "iron man 2008", "first iron man"], year: 2008, phase: 1, order: 1, chrono: 3, emoji: "🦾",
    cast: ["tony-stark", "pepper-potts", "james-rhodes", "happy-hogan", "phil-coulson", "nick-fury"],
    summary: "Billionaire weapons dealer Tony Stark is kidnapped by terrorists in Afghanistan and forced to build a missile. Instead he builds a suit of armor and escapes. Back home, he shuts down weapons manufacturing, perfects the Iron Man suit, and discovers his mentor Obadiah Stane was selling weapons to the terrorists. He beats Stane in his own giant suit, then tells the world: 'I am Iron Man.'",
    events: ["Tony builds the Mark I in a cave with a box of scraps.", "Tony's arc reactor keeps shrapnel from reaching his heart.", "Ends with Tony revealing his identity, which no superhero did back then."],
    post: "Nick Fury appears in Tony's house: 'I'm here to talk to you about the Avengers Initiative.' This is where the shared universe began.",
    whyWatch: "Where it all began. You meet Tony, and Robert Downey Jr. is now Doom, so knowing his Tony is half the fun.", mustWatch: "helpful"
  },
  {
    id: "incredible-hulk", title: "The Incredible Hulk", alias: ["incredible hulk", "hulk movie", "hulk 2008"], year: 2008, phase: 1, order: 2, chrono: 5, emoji: "💚",
    cast: ["bruce-banner", "thaddeus-ross", "betty-ross", "abomination", "samuel-sterns"],
    summary: "Bruce Banner (Edward Norton) hides in Brazil, trying to cure himself, while General Ross hunts him. Ross injects soldier Emil Blonsky with serum, creating the Abomination. Hulk beats him in Harlem. Meanwhile scientist Samuel Sterns gets Bruce's blood on a head wound, setting up the Leader 17 years later.",
    events: ["Edward Norton was Bruce here; Mark Ruffalo took over from The Avengers.", "Sterns's mutation pays off in Captain America: Brave New World."],
    post: "Tony Stark visits General Ross in a bar: 'We're putting a team together.'",
    whyWatch: "Optional. Watch for Ross, Betty and Sterns, who return in Brave New World.", mustWatch: "optional"
  },
  {
    id: "iron-man-2", title: "Iron Man 2", alias: ["iron man two", "ironman 2"], year: 2010, phase: 1, order: 3, chrono: 4, emoji: "⚡",
    cast: ["tony-stark", "pepper-potts", "james-rhodes", "natasha-romanoff", "nick-fury", "happy-hogan", "howard-stark", "phil-coulson"],
    summary: "Tony's arc reactor is slowly poisoning him with palladium. Russian physicist Ivan Vanko (Whiplash), whose father was wronged by Howard Stark, teams up with rival Justin Hammer. Tony discovers a new element hidden in his father's Expo model, Rhodey becomes War Machine, and Natasha Romanoff debuts undercover.",
    events: ["Black Widow's first appearance.", "Rhodey takes a suit and becomes War Machine.", "Howard Stark's old film reel: 'My greatest creation is you.'"],
    post: "Coulson finds Thor's hammer in a crater in New Mexico.", whyWatch: "Optional. Fun, but light on plot that matters now.", mustWatch: "optional"
  },
  {
    id: "thor-1", title: "Thor", alias: ["thor 1", "thor movie", "thor 2011", "first thor"], year: 2011, phase: 1, order: 4, chrono: 6, emoji: "⚡",
    cast: ["thor", "loki", "odin", "frigga", "jane-foster", "darcy-lewis", "heimdall", "phil-coulson", "clint-barton"],
    summary: "Arrogant prince Thor starts a war with the Frost Giants, so Odin strips his powers and banishes him to Earth. He falls for scientist Jane Foster. Loki learns he's actually an adopted Frost Giant and schemes for the throne. Thor proves himself worthy, regains Mjolnir, and Loki falls into the void.",
    events: ["'Whosoever holds this hammer, if he be worthy, shall possess the power of Thor.'", "Hawkeye's quick cameo."],
    post: "Nick Fury shows Dr. Selvig the Tesseract. Loki, invisible, is controlling Selvig.", whyWatch: "Helpful: Thor and Loki are both in Doomsday.", mustWatch: "helpful"
  },
  {
    id: "captain-america-first-avenger", title: "Captain America: The First Avenger", alias: ["first avenger", "captain america 1", "the first avenger", "cap 1"], year: 2011, phase: 1, order: 5, chrono: 1, emoji: "🛡️",
    cast: ["steve-rogers", "peggy-carter", "bucky-barnes", "howard-stark", "red-skull"],
    summary: "1943. Frail Steve Rogers becomes the first successful super soldier. He fights HYDRA leader Red Skull, who wields the Tesseract. Bucky falls from a train. Steve crashes Red Skull's plane into the Arctic to save New York, promising Peggy a dance. He wakes up 70 years later in modern New York.",
    events: ["The Tesseract (the Space Stone) shows up.", "Steve and Peggy's 'dance' finally happens in Endgame."],
    post: "Fury: 'We need you, Cap.' Then a teaser for The Avengers.", whyWatch: "Helpful: Steve Rogers is teased to return in Doomsday.", mustWatch: "helpful"
  },
  {
    id: "avengers-2012", title: "The Avengers", alias: ["avengers 1", "the avengers", "avengers assemble", "avengers 2012", "first avengers"], year: 2012, phase: 1, order: 6, chrono: 7, emoji: "🅰️",
    cast: ["tony-stark", "steve-rogers", "thor", "bruce-banner", "natasha-romanoff", "clint-barton", "loki", "nick-fury", "phil-coulson", "maria-hill", "thanos"],
    summary: "Loki steals the Tesseract and leads an alien Chitauri army to invade Earth. Nick Fury assembles Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye. After lots of bickering, Coulson's death unites them, and they win the Battle of New York. Tony flies a nuke through the portal and nearly dies.",
    events: ["The famous 360° team shot.", "Hulk smashes Loki: 'Puny god.'", "Loki's scepter holds the Mind Stone."],
    post: "Mid-credits: Thanos smiles; that's the first time we see him. End credits: the team silently eats shawarma.", whyWatch: "Essential. The Avengers, and the start of the Infinity Stones story.", mustWatch: "essential"
  },
  {
    id: "iron-man-3", title: "Iron Man 3", alias: ["iron man three"], year: 2013, phase: 2, order: 7, chrono: 8, emoji: "🎆",
    cast: ["tony-stark", "pepper-potts", "james-rhodes", "happy-hogan", "trevor-slattery"],
    summary: "Tony has panic attacks after New York. A terrorist called the Mandarin attacks, but he's actually an actor, Trevor Slattery, fronting for scientist Aldrich Killian and his Extremis super-soldiers. Tony destroys all his suits for Pepper.",
    events: ["The Mandarin twist."], post: "Tony was telling the story to a sleeping Bruce Banner.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "thor-dark-world", title: "Thor: The Dark World", alias: ["thor 2", "dark world", "thor the dark world"], year: 2013, phase: 2, order: 8, chrono: 9, emoji: "🌑",
    cast: ["thor", "loki", "jane-foster", "odin", "frigga", "heimdall", "darcy-lewis"],
    summary: "Dark Elf Malekith wants the Aether (the Reality Stone) to plunge the universe into darkness. Jane absorbs it. Frigga dies. Thor and Loki team up; Loki seems to die, but actually takes Odin's place on the throne.",
    events: ["Reality Stone introduced."], post: "The Aether is given to the Collector. End: Thor returns to Jane.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "captain-america-winter-soldier", title: "Captain America: The Winter Soldier", alias: ["winter soldier", "captain america 2", "cap 2", "tws"], year: 2014, phase: 2, order: 9, chrono: 10, emoji: "❄️",
    cast: ["steve-rogers", "natasha-romanoff", "sam-wilson", "bucky-barnes", "nick-fury", "maria-hill", "sharon-carter", "peggy-carter"],
    summary: "Steve discovers HYDRA has secretly grown inside S.H.I.E.L.D. for decades. They plan to use Project Insight's helicarriers to kill millions of potential threats. A masked assassin, the Winter Soldier, turns out to be Bucky. With Natasha and new friend Sam (Falcon), Steve brings down S.H.I.E.L.D.",
    events: ["Elevator fight.", "'Bucky?' 'Who the hell is Bucky?'", "S.H.I.E.L.D. falls."],
    post: "Baron Strucker has Loki's scepter and the twins Wanda and Pietro. End: Bucky visits the Smithsonian.", whyWatch: "Essential for Sam and Bucky, both in Doomsday. Widely considered one of the best MCU movies.", mustWatch: "essential"
  },
  {
    id: "guardians-1", title: "Guardians of the Galaxy", alias: ["guardians", "guardians 1", "gotg", "gotg 1", "guardians of the galaxy 1"], year: 2014, phase: 2, order: 10, chrono: 11, emoji: "🚀",
    cast: ["peter-quill", "gamora", "rocket", "groot", "drax", "nebula", "yondu", "ronan", "thanos"],
    summary: "Peter Quill steals an Orb holding the Power Stone and ends up with a gang of misfits: Gamora, Rocket, Groot and Drax. Ronan wants the stone to destroy Xandar. The team holds the stone together, and Peter distracts Ronan with a dance-off.",
    events: ["'I am Groot.' 'We are Groot.'", "Awesome Mix Vol. 1."], post: "Baby Groot dances. Then Howard the Duck at the Collector's.", whyWatch: "Optional for Doomsday, but so much fun.", mustWatch: "optional"
  },
  {
    id: "avengers-age-of-ultron", title: "Avengers: Age of Ultron", alias: ["age of ultron", "avengers 2", "aou"], year: 2015, phase: 2, order: 11, chrono: 13, emoji: "🤖",
    cast: ["tony-stark", "steve-rogers", "thor", "bruce-banner", "natasha-romanoff", "clint-barton", "wanda-maximoff", "pietro-maximoff", "vision", "ultron", "nick-fury", "james-rhodes", "sam-wilson"],
    summary: "Tony and Bruce use the Mind Stone to create Ultron, an AI that decides humanity must go. Wanda and Pietro join, then switch sides. Vision is born. Ultron lifts the city of Sokovia into the sky. Pietro dies. The destruction in Sokovia sets up Civil War.",
    events: ["Hulk vs Hulkbuster.", "Vision lifts Mjolnir.", "Thor's vision of the Infinity Stones."], post: "Thanos puts on the Infinity Gauntlet: 'Fine. I'll do it myself.'", whyWatch: "Helpful.", mustWatch: "helpful"
  },
  {
    id: "ant-man", title: "Ant-Man", alias: ["ant man 1", "antman", "ant-man 2015"], year: 2015, phase: 2, order: 12, chrono: 14, emoji: "🐜",
    cast: ["scott-lang", "hope-van-dyne", "hank-pym", "cassie-lang", "sam-wilson"],
    summary: "Ex-con Scott Lang is recruited by Hank Pym to wear the Ant-Man suit and stop Darren Cross's Yellowjacket. Scott shrinks into the Quantum Realm and comes back.",
    events: ["First look at the Quantum Realm, key to Endgame's time travel."], post: "Hope gets the Wasp suit. Then Cap and Sam find Bucky.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "captain-america-civil-war", title: "Captain America: Civil War", alias: ["civil war", "captain america 3", "cap 3"], year: 2016, phase: 3, order: 13, chrono: 15, emoji: "⚔️",
    cast: ["steve-rogers", "tony-stark", "bucky-barnes", "sam-wilson", "natasha-romanoff", "james-rhodes", "vision", "wanda-maximoff", "clint-barton", "scott-lang", "tchalla", "peter-parker", "sharon-carter", "zemo", "thaddeus-ross", "may-parker", "everett-ross"],
    summary: "After Sokovia, the world wants the Avengers controlled by the Sokovia Accords. Tony signs; Steve refuses. Zemo frames Bucky for a bombing that kills T'Challa's father. The Avengers fight each other at an airport. Then the truth: the brainwashed Winter Soldier killed Tony's parents. Tony and Steve fight brutally; the Avengers break apart.",
    events: ["Black Panther and Tom Holland's Spider-Man debut.", "Airport battle.", "Rhodey is paralyzed."], post: "Bucky goes into cryosleep in Wakanda. Peter discovers his web-shooter's spider-signal.", whyWatch: "Essential. It explains why the Avengers fell apart, which is why Sam is rebuilding them now.", mustWatch: "essential"
  },
  {
    id: "doctor-strange-2016", title: "Doctor Strange", alias: ["doctor strange 1", "dr strange movie", "doctor strange 2016"], year: 2016, phase: 3, order: 14, chrono: 19, emoji: "🌀",
    cast: ["doctor-strange", "wong", "ancient-one", "mordo", "christine-palmer", "dormammu"],
    summary: "Surgeon Stephen Strange loses use of his hands in a car crash and seeks healing in Kamar-Taj, where the Ancient One teaches him magic. He uses the Eye of Agamotto (the Time Stone) to trap Dormammu in a time loop until he gives up.",
    events: ["'Dormammu, I've come to bargain.'", "Mind-bending city-folding visuals."], post: "Strange agrees to help Thor find Odin. Mordo starts stealing sorcerers' powers.", whyWatch: "Helpful for multiverse and magic stuff.", mustWatch: "optional"
  },
  {
    id: "guardians-2", title: "Guardians of the Galaxy Vol. 2", alias: ["guardians 2", "gotg 2", "guardians vol 2", "guardians of the galaxy 2"], year: 2017, phase: 3, order: 15, chrono: 12, emoji: "🎶",
    cast: ["peter-quill", "gamora", "rocket", "groot", "drax", "nebula", "yondu", "mantis", "ego", "adam-warlock"],
    summary: "Peter meets his father, Ego, a living planet who wants to consume the universe and killed Peter's mother. Yondu dies saving Peter. 'He may have been your father, boy, but he wasn't your daddy.'",
    events: ["Baby Groot dances through the opening fight."], post: "Five scenes, including teen Groot and the birth of Adam Warlock.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "spider-man-homecoming", title: "Spider-Man: Homecoming", alias: ["homecoming", "spider man 1", "spider-man homecoming"], year: 2017, phase: 3, order: 16, chrono: 18, emoji: "🕷️",
    cast: ["peter-parker", "tony-stark", "happy-hogan", "may-parker", "vulture", "ned-leeds", "mj"],
    summary: "Peter wants to be an Avenger, but Tony says he's not ready. He takes on the Vulture, an arms dealer selling alien tech, who turns out to be the father of his homecoming date, Liz.",
    events: ["The car scene twist."], post: "Captain America's 'patience' PSA.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "thor-ragnarok", title: "Thor: Ragnarok", alias: ["ragnarok", "thor 3"], year: 2017, phase: 3, order: 17, chrono: 20, emoji: "🌈",
    cast: ["thor", "loki", "bruce-banner", "valkyrie", "hela", "korg", "heimdall", "odin", "doctor-strange"],
    summary: "Odin dies, and his firstborn Hela returns to conquer Asgard, crushing Mjolnir. Thor crash-lands on Sakaar, where Hulk is a gladiator. With Valkyrie and Loki, Thor learns the hammer was never his power, then lets Surtur destroy Asgard to stop Hela, saving its people.",
    events: ["'He's a friend from work!'", "Thor loses an eye.", "Led Zeppelin's Immigrant Song battle."], post: "A giant ship (Thanos's) appears in front of the Asgardian refugees. End: the Grandmaster.", whyWatch: "Helpful, and probably the funniest Marvel movie.", mustWatch: "helpful"
  },
  {
    id: "black-panther", title: "Black Panther", alias: ["black panther 1", "black panther movie", "black panther 2018"], year: 2018, phase: 3, order: 18, chrono: 17, emoji: "🐾",
    cast: ["tchalla", "shuri", "okoye", "nakia", "mbaku", "ramonda", "killmonger", "everett-ross", "bucky-barnes"],
    summary: "New king T'Challa is challenged by Erik Killmonger, his abandoned American cousin, who wants to use Wakanda's vibranium weapons to arm oppressed people worldwide. T'Challa wins, and decides to open Wakanda to the world.",
    events: ["Waterfall challenges.", "'Wakanda forever!'"], post: "T'Challa announces at the UN that Wakanda will share its knowledge. Bucky wakes up in Wakanda.", whyWatch: "Helpful: Shuri and M'Baku are in Doomsday.", mustWatch: "helpful"
  },
  {
    id: "avengers-infinity-war", title: "Avengers: Infinity War", alias: ["infinity war", "avengers 3", "iw"], year: 2018, phase: 3, order: 19, chrono: 22, emoji: "💎",
    cast: ["thanos", "tony-stark", "steve-rogers", "thor", "bruce-banner", "natasha-romanoff", "doctor-strange", "peter-parker", "tchalla", "wanda-maximoff", "vision", "peter-quill", "gamora", "rocket", "groot", "drax", "nebula", "mantis", "bucky-barnes", "sam-wilson", "james-rhodes", "loki", "heimdall", "shuri", "okoye", "mbaku", "wong", "nick-fury", "maria-hill", "red-skull"],
    summary: "Thanos hunts all six Infinity Stones. He kills Loki and Heimdall, sacrifices Gamora for the Soul Stone, beats the Avengers on Titan and in Wakanda, and rips the Mind Stone from Vision. Thor's axe hits his chest, but not his head. He snaps, and half of all life turns to dust.",
    events: ["'I don't feel so good.'", "Thanos wins. The villain wins."], post: "Nick Fury pages Captain Marvel before he fades away.", whyWatch: "Essential. The biggest crossover before Doomsday, by the same directors (the Russo brothers).", mustWatch: "essential"
  },
  {
    id: "ant-man-and-the-wasp", title: "Ant-Man and the Wasp", alias: ["ant man 2", "ant-man and the wasp", "antman 2"], year: 2018, phase: 3, order: 20, chrono: 21, emoji: "🐝",
    cast: ["scott-lang", "hope-van-dyne", "hank-pym", "janet-van-dyne", "ghost", "cassie-lang"],
    summary: "Scott, on house arrest after Civil War, helps Hope and Hank rescue Janet from the Quantum Realm, while Ghost tries to steal its energy to cure herself.", events: ["Ghost debuts; she's in Thunderbolts* and Doomsday."],
    post: "Scott is in the Quantum Realm when Hank, Hope and Janet turn to dust: the Snap. He's stuck.", whyWatch: "Optional, but explains Ghost.", mustWatch: "optional"
  },
  {
    id: "captain-marvel", title: "Captain Marvel", alias: ["captain marvel movie", "captain marvel 1"], year: 2019, phase: 3, order: 21, chrono: 2, emoji: "⭐",
    cast: ["carol-danvers", "nick-fury", "phil-coulson", "goose", "talos", "maria-rambeau", "monica-rambeau", "yon-rogg", "ronan"],
    summary: "1995. A Kree warrior called Vers crashes on Earth, discovers she's really Air Force pilot Carol Danvers, and that the Kree erased her memory. The shape-shifting Skrulls are refugees, not villains. With young Nick Fury and Goose, she unleashes her full power.",
    events: ["Goose scratches out Fury's eye.", "Fury names the Avengers after Carol's call sign 'Avenger'."], post: "Carol shows up at Avengers HQ answering the pager. Goose coughs up the Tesseract.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "avengers-endgame", title: "Avengers: Endgame", alias: ["endgame", "avengers 4", "end game"], year: 2019, phase: 3, order: 22, chrono: 23, emoji: "⌛",
    cast: ["tony-stark", "steve-rogers", "thor", "bruce-banner", "natasha-romanoff", "clint-barton", "scott-lang", "carol-danvers", "nebula", "rocket", "james-rhodes", "thanos", "pepper-potts", "morgan-stark", "peggy-carter", "sam-wilson", "bucky-barnes", "wanda-maximoff", "loki", "doctor-strange", "peter-parker", "tchalla", "hope-van-dyne", "valkyrie", "gamora", "frigga", "ancient-one", "howard-stark"],
    summary: "Five years after the Snap, Scott escapes the Quantum Realm, inspiring a 'Time Heist': the Avengers travel to 2012, 2013, 2014 and 1970 to steal the stones. Natasha dies on Vormir for the Soul Stone. Hulk snaps everyone back. Past Thanos invades; every hero returns. 'Avengers... assemble.' Tony snaps Thanos away and dies. Steve returns the stones, stays in the past with Peggy, and gives Sam the shield.",
    events: ["Cap lifts Mjolnir.", "Portals scene.", "Tony's funeral.", "A 2012 Loki escapes with the Tesseract (leads to the Loki series)."],
    post: "No scene, just the sound of Tony's hammering from the first movie.", whyWatch: "Essential. Everything since flows from here, and it's the Russo brothers' last Avengers movie before Doomsday.", mustWatch: "essential"
  },
  {
    id: "spider-man-far-from-home", title: "Spider-Man: Far From Home", alias: ["far from home", "spider man 2", "ffh"], year: 2019, phase: 3, order: 23, chrono: 27, emoji: "🌍",
    cast: ["peter-parker", "mysterio", "mj", "ned-leeds", "happy-hogan", "nick-fury", "talos", "may-parker"],
    summary: "Grieving Tony, Peter goes on a school trip to Europe and meets Mysterio, a 'hero from another Earth' who's actually an ex-Stark employee faking it with drones. Peter wins and kisses MJ.",
    events: ["E.D.I.T.H. glasses."], post: "Mysterio's footage reveals Peter's identity to the world. Then: 'Fury' was Talos the Skrull all along.", whyWatch: "Helpful to follow Spider-Man.", mustWatch: "optional"
  },
  {
    id: "black-widow", title: "Black Widow", alias: ["black widow movie", "black widow 2021"], year: 2021, phase: 4, order: 24, chrono: 16, emoji: "🕷️",
    cast: ["natasha-romanoff", "yelena-belova", "alexei-shostakov", "melina-vostokoff", "dreykov", "taskmaster", "valentina"],
    summary: "After Civil War, a fugitive Natasha reunites with her fake Russian family: sister Yelena, Red Guardian Alexei and Melina. Together they destroy the Red Room, which still mind-controls girls.",
    events: ["Yelena debuts.", "Taskmaster is Dreykov's daughter."], post: "Years later, Yelena at Natasha's grave. Val tells her Clint Barton is to blame for Natasha's death.", whyWatch: "Essential for the Thunderbolts/New Avengers side of Doomsday.", mustWatch: "essential"
  },
  {
    id: "shang-chi-movie", title: "Shang-Chi and the Legend of the Ten Rings", alias: ["shang chi movie", "ten rings", "shang-chi movie"], year: 2021, phase: 4, order: 25, chrono: 28, emoji: "🐉",
    cast: ["shang-chi", "katy", "wenwu", "xialing", "wong", "trevor-slattery", "abomination"],
    summary: "Shang-Chi, raised as an assassin by his immortal father Wenwu, is pulled back into the Ten Rings when Wenwu tries to break into the hidden village of Ta Lo to 'save' his dead wife, actually freeing a soul-eating demon.",
    events: ["Bus fight.", "Dragons."], post: "Wong, Bruce and Carol study the Ten Rings, which are sending a beacon. Then: Xialing takes over the Ten Rings.", whyWatch: "Helpful: Shang-Chi is in Doomsday.", mustWatch: "helpful"
  },
  {
    id: "eternals", title: "Eternals", alias: ["eternals movie"], year: 2021, phase: 4, order: 26, chrono: 29, emoji: "🌌",
    cast: ["sersi", "ikaris", "thena", "kingo", "arishem", "eros"],
    summary: "Immortal Eternals, sent by the Celestial Arishem, have secretly lived on Earth for 7,000 years. They learn Earth is an egg for a new Celestial, Tiamut, whose birth would destroy the planet. They stop it; Tiamut freezes in the Indian Ocean.",
    events: ["Tiamut's corpse becomes 'Celestial Island' in Brave New World."], post: "Eros (Harry Styles), Thanos's brother. Then: Blade's voice speaks to Dane Whitman.", whyWatch: "Optional.", mustWatch: "optional"
  },
  {
    id: "spider-man-no-way-home", title: "Spider-Man: No Way Home", alias: ["no way home", "spider man 3", "nwh"], year: 2021, phase: 4, order: 27, chrono: 30, emoji: "🕸️",
    cast: ["peter-parker", "doctor-strange", "mj", "ned-leeds", "may-parker", "happy-hogan", "wong", "green-goblin", "matt-murdock", "eddie-brock"],
    summary: "Exposed as Spider-Man, Peter asks Doctor Strange for a spell to make the world forget. It goes wrong, pulling in villains from other Spider-Man universes, and eventually Tobey Maguire's and Andrew Garfield's Spider-Men. The Green Goblin kills Aunt May. To fix the multiverse, Strange makes everyone forget Peter Parker exists.",
    events: ["Three Spider-Men.", "Charlie Cox's Daredevil cameo."], post: "Venom's symbiote leaves a bit behind. Then a trailer for Multiverse of Madness.", whyWatch: "Essential. The multiverse cracks wide open here.", mustWatch: "essential"
  },
  {
    id: "doctor-strange-multiverse-of-madness", title: "Doctor Strange in the Multiverse of Madness", alias: ["multiverse of madness", "doctor strange 2", "mom"], year: 2022, phase: 4, order: 28, chrono: 32, emoji: "👁️",
    cast: ["doctor-strange", "wanda-maximoff", "america-chavez", "wong", "christine-palmer", "mordo", "clea", "professor-x", "reed-richards", "captain-carter-variant", "maria-rambeau"],
    summary: "America Chavez can travel between universes. Wanda, corrupted by the Darkhold, wants her power to reach a universe where her sons exist. Strange flees with America to Earth-838, meets the Illuminati (Professor X, Mr. Fantastic, Captain Carter, Captain Marvel Maria Rambeau, Black Bolt), and Wanda slaughters them. Wanda eventually destroys the Darkhold.",
    events: ["Patrick Stewart's Professor X in the MCU for the first time.", "Incursions explained: universes colliding and destroying each other."], post: "Clea: 'You caused an incursion.' Strange follows her to the Dark Dimension. End: Pizza Poppa.", whyWatch: "Essential. Incursions are probably at the heart of Doomsday and Secret Wars.", mustWatch: "essential"
  },
  {
    id: "thor-love-and-thunder", title: "Thor: Love and Thunder", alias: ["love and thunder", "thor 4"], year: 2022, phase: 4, order: 29, chrono: 34, emoji: "💛",
    cast: ["thor", "jane-foster", "valkyrie", "korg", "gorr", "love", "peter-quill", "heimdall"],
    summary: "Gorr the God Butcher is killing gods. Thor teams up with Valkyrie, Korg and his ex Jane, who is secretly fighting cancer and has become the Mighty Thor. Gorr reaches Eternity, but uses his wish to bring back his daughter Love. Jane dies; Thor adopts Love.",
    events: ["Screaming goats.", "Zeus (Russell Crowe)."], post: "Zeus sends Hercules after Thor. Then: Jane arrives in Valhalla.", whyWatch: "Helpful to know who Love is.", mustWatch: "helpful"
  },
  {
    id: "black-panther-wakanda-forever", title: "Black Panther: Wakanda Forever", alias: ["wakanda forever", "black panther 2"], year: 2022, phase: 4, order: 30, chrono: 35, emoji: "🌊",
    cast: ["shuri", "ramonda", "okoye", "mbaku", "nakia", "namor", "riri-williams", "everett-ross", "valentina", "toussaint", "tchalla"],
    summary: "After T'Challa's death, Wakanda faces Namor, king of the hidden underwater nation Talokan, who demands Wakanda hand over young genius Riri Williams. Ramonda dies. Shuri becomes the new Black Panther, defeats Namor, and chooses mercy.",
    events: ["A tribute to Chadwick Boseman."], post: "Nakia introduces T'Challa's son, Toussaint.", whyWatch: "Essential for Shuri, M'Baku and Namor, all in Doomsday.", mustWatch: "essential"
  },
  {
    id: "ant-man-quantumania", title: "Ant-Man and the Wasp: Quantumania", alias: ["quantumania", "ant man 3", "antman 3"], year: 2023, phase: 5, order: 31, chrono: 38, emoji: "⚛️",
    cast: ["scott-lang", "hope-van-dyne", "hank-pym", "janet-van-dyne", "cassie-lang", "kang"],
    summary: "Cassie's quantum device pulls the family into the Quantum Realm, where Kang the Conqueror, exiled by his variants, has built an empire. Janet hid the truth. Kang tries to escape; Scott and Hope stop him.",
    events: ["M.O.D.O.K."], post: "The Council of Kangs. Then Loki and Mobius watch Victor Timely in 1901.", whyWatch: "Optional now that Kang is shelved, but Scott is in Doomsday.", mustWatch: "optional"
  },
  {
    id: "guardians-3", title: "Guardians of the Galaxy Vol. 3", alias: ["guardians 3", "gotg 3", "guardians vol 3", "guardians of the galaxy 3"], year: 2023, phase: 5, order: 32, chrono: 39, emoji: "🦝",
    cast: ["rocket", "peter-quill", "gamora", "nebula", "drax", "mantis", "groot", "adam-warlock", "high-evolutionary"],
    summary: "Rocket is gravely wounded. To save him, the Guardians confront the High Evolutionary, who created Rocket. We see Rocket's heartbreaking origin. They win; the team splits up. Rocket leads a new Guardians lineup.",
    events: ["Rocket's friends Lylla, Teefs and Floor.", "Hallway fight to 'No Sleep Till Brooklyn'."], post: "New Guardians dance. Then: Peter with his grandpa. 'The Legendary Star-Lord will return.'", whyWatch: "Optional, but a tearjerker.", mustWatch: "optional"
  },
  {
    id: "the-marvels", title: "The Marvels", alias: ["the marvels", "captain marvel 2", "marvels"], year: 2023, phase: 5, order: 33, chrono: 41, emoji: "✨",
    cast: ["carol-danvers", "monica-rambeau", "kamala-khan", "nick-fury", "goose", "beast", "kate-bishop", "maria-rambeau"],
    summary: "Kree leader Dar-Benn's Quantum Band entangles Carol, Monica and Kamala, so they swap places whenever they use their powers. They stop Dar-Benn's jump-point attacks. Monica closes a tear in reality and gets stuck in another universe.",
    events: ["Flerkittens!", "Aladna, a planet where people sing."], post: "Kamala recruits Kate Bishop for the Young Avengers. Mid-credits: Monica wakes up in an X-Men universe with Beast (Kelsey Grammer) and her mom as Binary.", whyWatch: "Helpful: the first big X-Men tease.", mustWatch: "helpful"
  },
  {
    id: "deadpool-and-wolverine", title: "Deadpool & Wolverine", alias: ["deadpool and wolverine", "deadpool 3", "deadpool & wolverine"], year: 2024, phase: 5, order: 34, chrono: 45, emoji: "💋",
    cast: ["deadpool", "wolverine", "cassandra-nova", "mr-paradox", "gambit", "x-23", "elektra", "blade", "johnny-storm", "miss-minutes"],
    summary: "The TVA's Mr. Paradox plans to destroy Deadpool's universe, because its 'anchor being', Logan, died. Wade recruits a different Wolverine variant. They're dumped in the Void, ruled by Charles Xavier's twin Cassandra Nova, and meet forgotten heroes (Elektra, Blade, X-23, Gambit). They save Wade's universe.",
    events: ["Chris Evans cameos as Johnny Storm.", "Tons of Fox X-Men nods.", "Anchor beings explained."], post: "A behind-the-scenes montage of the Fox Marvel era, then a final gag with Chris Evans's Johnny Storm.", whyWatch: "Essential. It links the Fox X-Men to the MCU, setting up Doomsday's mutants.", mustWatch: "essential"
  },
  {
    id: "captain-america-brave-new-world", title: "Captain America: Brave New World", alias: ["brave new world", "captain america 4", "cap 4", "bnw"], year: 2025, phase: 5, order: 35, chrono: 46, emoji: "🦅",
    cast: ["sam-wilson", "joaquin-torres", "thaddeus-ross", "isaiah-bradley", "samuel-sterns", "betty-ross", "bucky-barnes"],
    summary: "Sam Wilson, now Captain America, is caught in a global incident when President Ross's summit is attacked by mind-controlled agents, including Isaiah Bradley. Nations race over adamantium from Celestial Island (Tiamut's corpse). The plot was by Samuel Sterns, the Leader, who'd been dosing Ross with gamma. Ross transforms into Red Hulk; Sam talks him down.",
    events: ["Adamantium enters the MCU.", "Sam decides to rebuild the Avengers."], post: "Sam visits Sterns in the Raft. Sterns warns: 'You think this is the only world?' Others are coming, and they'll need the Avengers.", whyWatch: "Essential for where Sam and the Avengers stand.", mustWatch: "essential"
  },
  {
    id: "thunderbolts", title: "Thunderbolts*", alias: ["thunderbolts", "thunderbolts movie", "new avengers movie"], year: 2025, phase: 5, order: 36, chrono: 47, emoji: "⚡",
    cast: ["yelena-belova", "bucky-barnes", "alexei-shostakov", "john-walker", "ghost", "taskmaster", "bob-reynolds", "valentina", "melina-vostokoff"],
    summary: "Yelena, Ghost, Taskmaster and John Walker are sent by Val to kill each other in a vault to cover up her crimes. Taskmaster dies. A man named Bob survives. Bob is the result of Val's Project Sentry, gaining godlike powers, and his dark side, the Void, engulfs New York. Yelena and the misfits go into the Void and save Bob with empathy, not fists. Val announces them as the 'New Avengers'.",
    events: ["A movie about depression with superheroes.", "The asterisk means 'The New Avengers'."], post: "Mid-credits: Alexei on a cereal box. Post-credits: 14 months later in Avengers Tower, the New Avengers argue about trademarks with Sam's team, then detect an alien ship entering Earth's atmosphere: the Fantastic Four's.", whyWatch: "Essential. The newest team in Doomsday, and its post-credits leads straight in.", mustWatch: "essential"
  },
  {
    id: "fantastic-four-first-steps", title: "The Fantastic Four: First Steps", alias: ["fantastic four first steps", "fantastic four movie", "first steps", "fantastic 4", "f4 movie"], year: 2025, phase: 6, order: 37, chrono: 48, emoji: "4️⃣",
    cast: ["reed-richards", "sue-storm", "johnny-storm", "ben-grimm", "franklin-richards", "galactus", "silver-surfer", "herbie", "doctor-doom"],
    summary: "On Earth-828, a retro-futuristic 1960s world, the Fantastic Four are beloved heroes. Sue is pregnant when the Silver Surfer announces Galactus will devour Earth. Galactus offers to spare Earth in exchange for their unborn son Franklin. They refuse. Franklin is born; Sue pushes Galactus through a portal, the Surfer turns on her master, and Franklin revives Sue.",
    events: ["Takes place in a different universe (828), not the main MCU (616)."], post: "Mid-credits: some time later, Sue finds a cloaked man sitting with Franklin, Doctor Doom's mask on the table. Post-credits: a fun Ben Grimm cartoon gag.", whyWatch: "Essential. Doom's first appearance and the family he's after.", mustWatch: "essential"
  },
  {
    id: "spider-man-brand-new-day", title: "Spider-Man: Brand New Day", alias: ["brand new day", "spider man 4", "spider-man brand new day", "bnd"], year: 2026, phase: 6, order: 38, chrono: 49, emoji: "🕷️",
    cast: ["peter-parker", "bruce-banner", "punisher"],
    summary: "Released July 31, 2026, directed by Destin Daniel Cretton. Peter Parker, forgotten by everyone, as a street-level hero. Mark Ruffalo's Bruce Banner and Jon Bernthal's Punisher appear, Sadie Sink joins in a mystery role, and Michael Mando's Scorpion returns. My notes were compiled before its plot was public, so I don't have the details of what happens. Ask the person who brought you here!",
    events: ["Released less than five months before Doomsday."], post: "Not in my notes.", whyWatch: "Watch it if you can: it's the last Marvel movie before Doomsday.", mustWatch: "helpful"
  },
  {
    id: "avengers-doomsday", title: "Avengers: Doomsday", alias: ["doomsday", "avengers doomsday", "avengers 5", "the doomsday movie"], year: 2026, phase: 6, order: 39, chrono: 50, emoji: "💥",
    cast: ["doctor-doom", "thor", "loki", "sam-wilson", "bucky-barnes", "shuri", "mbaku", "namor", "scott-lang", "shang-chi", "yelena-belova", "alexei-shostakov", "john-walker", "ghost", "bob-reynolds", "joaquin-torres", "reed-richards", "sue-storm", "johnny-storm", "ben-grimm", "professor-x", "magneto", "cyclops", "mystique", "nightcrawler", "beast", "gambit", "steve-rogers"],
    summary: "Releasing December 18, 2026, directed by Joe and Anthony Russo (Infinity War, Endgame). Robert Downey Jr. plays Doctor Doom. The cast brings together the Avengers, the New Avengers (Thunderbolts), Wakanda and Talokan, the Fantastic Four from Earth-828, and the original Fox X-Men. The plot is secret; it's the first of two parts, followed by Avengers: Secret Wars (December 17, 2027).",
    events: ["Originally titled 'Avengers: The Kang Dynasty' until Marvel pivoted to Doom.", "Moved from May 2026 to December 18, 2026.", "Cast revealed in a 5.5-hour livestream of name-tagged chairs (March 26, 2025).", "December 2025 teasers: Steve Rogers returns; Thor prays to Odin; the X-Men; Wakanda and the Fantastic Four."],
    post: "Unknown until you see it!", whyWatch: "This is the one you're watching!", mustWatch: "essential"
  }
]);
