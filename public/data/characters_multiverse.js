// Spider-Man, Doctor Strange, Wakanda, Shang-Chi, Eternals and the TVA / multiverse crowd.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.characters = (KB.characters || []).concat([
  {
    id: "peter-parker", name: "Peter Parker / Spider-Man", alias: ["peter", "peter parker", "spider man", "spiderman", "spider-man", "spidey", "parker", "tom holland"],
    actor: "Tom Holland (also Tobey Maguire and Andrew Garfield as variants)", emoji: "🕸️", team: "Avengers (junior); now a solo street-level hero", power: 6,
    bio: "Queens teenager bitten by a radioactive spider. Tony Stark recruited him for Civil War and became his mentor. After No Way Home, a spell made the entire world forget Peter Parker ever existed.",
    powers: "Wall-crawling, super strength and agility, spider-sense ('Peter tingle'), web-shooters he built himself.",
    moments: [
      "Civil War: steals Cap's shield at the airport fight.",
      "Homecoming: fights the Vulture, who is his date's dad.",
      "Infinity War: 'Mr. Stark, I don't feel so good.' Dusted.",
      "Far From Home: Mysterio frames him and reveals his identity to the world.",
      "No Way Home: villains from other universes arrive; Aunt May dies; he teams up with Tobey and Andrew's Spider-Men. Strange's final spell erases everyone's memory of him. MJ and Ned don't remember him."
    ],
    status: "Alone, a street-level hero nobody remembers. Spider-Man: Brand New Day (July 31, 2026) continued his story right before Doomsday.",
    rels: [["tony-stark", "mentor"], ["mj", "girlfriend (doesn't remember him)"], ["ned-leeds", "best friend (doesn't remember him)"], ["may-parker", "aunt (died)"], ["happy-hogan", "handler"], ["doctor-strange", "cast the spell"], ["mysterio", "enemy"], ["vulture", "enemy"], ["green-goblin", "killed May"]],
    first: "Captain America: Civil War (2016)", doomsday: null,
    ddNote: "Not in the March 2025 Doomsday cast reveal. His latest story is Spider-Man: Brand New Day (July 2026).",
    fun: "Tom Holland, Tobey Maguire and Andrew Garfield all denied being in No Way Home for a year."
  },
  {
    id: "mj", name: "MJ (Michelle Jones-Watson)", alias: ["mj", "michelle", "michelle jones", "zendaya"], actor: "Zendaya", emoji: "🍩", team: "Civilian", power: 1,
    bio: "Peter's sharp, deadpan girlfriend who figured out he was Spider-Man on her own. Forgot him after No Way Home.", powers: "Sarcasm, intelligence.",
    moments: ["Far From Home: their first kiss.", "No Way Home: Peter decides not to reintroduce himself so she stays safe."], status: "Doesn't remember Peter. Last seen working at a coffee shop in New York.",
    rels: [["peter-parker", "boyfriend (forgotten)"], ["ned-leeds", "friend"]], first: "Spider-Man: Homecoming (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Zendaya and Tom Holland are a real-life couple."
  },
  {
    id: "ned-leeds", name: "Ned Leeds", alias: ["ned", "ned leeds", "guy in the chair"], actor: "Jacob Batalon", emoji: "🧱", team: "Civilian", power: 1,
    bio: "Peter's best friend and 'guy in the chair'. Showed sorcery talent in No Way Home.", powers: "Opened portals once!", moments: ["No Way Home: opens a portal with Strange's sling ring."], status: "Forgot Peter.",
    rels: [["peter-parker", "best friend"]], first: "Spider-Man: Homecoming (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "He loves LEGO Death Stars."
  },
  {
    id: "may-parker", name: "May Parker", alias: ["may", "aunt may", "may parker"], actor: "Marisa Tomei", emoji: "👓", team: "Civilian", power: 1,
    bio: "Peter's aunt. Died in No Way Home after being attacked by the Green Goblin, but first gave Peter the famous lesson: 'With great power, there must also come great responsibility.'", powers: "Heart.",
    moments: ["No Way Home: dies."], status: "Dead.", rels: [["peter-parker", "nephew"], ["happy-hogan", "dated"]], first: "Captain America: Civil War (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Her gravestone reads 'Beloved Aunt'."
  },
  {
    id: "vulture", name: "Adrian Toomes / Vulture", alias: ["vulture", "adrian toomes", "toomes"], actor: "Michael Keaton", emoji: "🦅", team: "Villain", power: 4,
    bio: "Salvage worker who stole alien tech after the Battle of New York and built a winged suit. Turns out to be the dad of Peter's homecoming date.", powers: "Wing suit.",
    moments: ["Homecoming: car scene twist."], status: "Somehow ended up in the Sony Venom universe (Morbius).", rels: [["peter-parker", "enemy"]], first: "Spider-Man: Homecoming (2017)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Michael Keaton was Batman and Birdman too."
  },
  {
    id: "mysterio", name: "Quentin Beck / Mysterio", alias: ["mysterio", "quentin beck", "beck"], actor: "Jake Gyllenhaal", emoji: "🐟", team: "Villain", power: 3,
    bio: "Ex-Stark employee who used drone illusions to pose as a multiverse hero. Dying, he framed Spider-Man and revealed his identity.", powers: "Illusion drones.",
    moments: ["Far From Home: fake 'Earth-833' story."], status: "Dead.", rels: [["peter-parker", "enemy"], ["tony-stark", "resented him"]], first: "Spider-Man: Far From Home (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "He lied about the multiverse... before the multiverse became real."
  },
  {
    id: "green-goblin", name: "Norman Osborn / Green Goblin", alias: ["green goblin", "norman osborn", "goblin", "osborn"], actor: "Willem Dafoe", emoji: "🎃", team: "Villain (from Tobey Maguire's universe)", power: 6,
    bio: "Pulled into the MCU in No Way Home from the Raimi universe. Killed Aunt May.", powers: "Super strength, glider, pumpkin bombs.", moments: ["No Way Home: cured and sent home."], status: "Back in his own universe.",
    rels: [["may-parker", "killed her"], ["peter-parker", "enemy"]], first: "Spider-Man: No Way Home (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Willem Dafoe first played him in 2002."
  },
  {
    id: "doctor-strange", name: "Stephen Strange / Doctor Strange", alias: ["strange", "doctor strange", "dr strange", "stephen strange", "doc strange", "sorcerer supreme", "defender strange", "sinister strange"],
    actor: "Benedict Cumberbatch", emoji: "🌀", team: "Avengers; Masters of the Mystic Arts", power: 9,
    bio: "Arrogant neurosurgeon whose hands were ruined in a car crash. Looking for a cure, he found magic in Kamar-Taj. He looked at 14,000,605 possible futures in Infinity War and found exactly one where they win.",
    powers: "Master sorcerer: portals, spells, astral projection, the Cloak of Levitation. Once had the Time Stone. Now has a third eye after using the Darkhold.",
    moments: [
      "Doctor Strange (2016): beats Dormammu by trapping them both in a time loop. 'Dormammu, I've come to bargain.'",
      "Infinity War: gives Thanos the Time Stone to save Tony, because it's the one path.",
      "No Way Home: the memory spell goes wrong and opens the multiverse.",
      "Multiverse of Madness (2022): protects America Chavez from Wanda, meets the Illuminati, dreamwalks into a dead variant's corpse. Ends with a third eye. Clea tells him he caused an incursion and drags him into the Dark Dimension."
    ],
    status: "Off with Clea dealing with an incursion he caused. Not the Sorcerer Supreme anymore (Wong is).",
    rels: [["wong", "best friend, Sorcerer Supreme"], ["christine-palmer", "the one who got away"], ["clea", "new partner from the Dark Dimension"], ["america-chavez", "protected her"], ["wanda-maximoff", "fought her"], ["mordo", "former friend turned enemy"], ["ancient-one", "teacher"], ["peter-parker", "cast the forgetting spell"]],
    first: "Doctor Strange (2016)", doomsday: null,
    ddNote: "Not in the March 2025 Doomsday cast reveal. But incursions, which he's tangled up in, are exactly the kind of multiverse crisis Doomsday seems to be about.",
    fun: "Benedict Cumberbatch's Cloak of Levitation is a character with its own personality."
  },
  {
    id: "wong", name: "Wong", alias: ["wong", "sorcerer supreme wong"], actor: "Benedict Wong", emoji: "📚", team: "Sorcerer Supreme", power: 7,
    bio: "Kamar-Taj librarian, Strange's best friend, and Sorcerer Supreme since Strange was dusted. Appears all over the MCU, from Shang-Chi to She-Hulk.", powers: "Sorcery.",
    moments: ["Shang-Chi: fights Abomination in an underground fight club.", "She-Hulk: binge-watches The Sopranos."], status: "Sorcerer Supreme.",
    rels: [["doctor-strange", "best friend"], ["abomination", "fight club buddy"]], first: "Doctor Strange (2016)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "He loves Beyoncé. 'Just the one name, like Adele?'"
  },
  {
    id: "christine-palmer", name: "Christine Palmer", alias: ["christine", "christine palmer"], actor: "Rachel McAdams", emoji: "🩺", team: "Doctor", power: 1,
    bio: "Surgeon, Strange's ex. Married someone else in Multiverse of Madness.", powers: "None (838 variant helped with the Illuminati).", moments: ["Multiverse of Madness: helps Strange in Earth-838."], status: "Married.",
    rels: [["doctor-strange", "ex"]], first: "Doctor Strange (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'I love you. In every universe.'"
  },
  {
    id: "clea", name: "Clea", alias: ["clea"], actor: "Charlize Theron", emoji: "🔥", team: "Dark Dimension sorceress", power: 8,
    bio: "Sorceress from the Dark Dimension (Dormammu's realm). Appears in the Multiverse of Madness mid-credits to tell Strange he caused an incursion.", powers: "Dark Dimension magic.",
    moments: ["Multiverse of Madness mid-credits."], status: "With Strange.", rels: [["doctor-strange", "partner"]], first: "Doctor Strange in the Multiverse of Madness (2022)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "In the comics she's Dormammu's niece."
  },
  {
    id: "ancient-one", name: "The Ancient One", alias: ["ancient one", "the ancient one"], actor: "Tilda Swinton", emoji: "🧘", team: "Sorcerer Supreme (former)", power: 9,
    bio: "Strange's mentor who drew on the Dark Dimension to live for centuries.", powers: "Master sorcerer.", moments: ["Doctor Strange: dies.", "Endgame: gives Bruce the Time Stone in 2012."], status: "Dead.",
    rels: [["doctor-strange", "student"], ["mordo", "student"]], first: "Doctor Strange (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She explains timeline branches in Endgame, the foundation of the multiverse."
  },
  {
    id: "mordo", name: "Karl Mordo", alias: ["mordo", "karl mordo", "baron mordo"], actor: "Chiwetel Ejiofor", emoji: "⚔️", team: "Sorcerer", power: 6,
    bio: "Strange's fellow student who believes there are too many sorcerers. His Earth-838 variant leads the Illuminati.", powers: "Sorcery.", moments: ["Doctor Strange post-credits: takes Pangborn's powers."], status: "Rogue.",
    rels: [["doctor-strange", "rival"]], first: "Doctor Strange (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'The bill comes due.'"
  },
  {
    id: "america-chavez", name: "America Chavez", alias: ["america", "america chavez", "miss america"], actor: "Xochitl Gomez", emoji: "⭐", team: "Possible Young Avenger", power: 8,
    bio: "Teen who can punch star-shaped portals between universes (only when scared, at first).", powers: "Travels the multiverse.",
    moments: ["Multiverse of Madness: hunted by Wanda; learns to control her power."], status: "Training at Kamar-Taj.",
    rels: [["doctor-strange", "protector"], ["wanda-maximoff", "hunted her"]], first: "Doctor Strange in the Multiverse of Madness (2022)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "She has two moms who accidentally vanished into a portal she made as a kid."
  },
  {
    id: "dormammu", name: "Dormammu", alias: ["dormammu"], actor: "Benedict Cumberbatch (motion capture)", emoji: "🔥", team: "Dark Dimension ruler", power: 10,
    bio: "Cosmic tyrant of the Dark Dimension.", powers: "Godlike.", moments: ["Doctor Strange: loses to Strange's time loop."], status: "In the Dark Dimension.", rels: [["doctor-strange", "enemy"], ["clea", "from his dimension"]],
    first: "Doctor Strange (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Cumberbatch played both sides of that famous conversation."
  },
  {
    id: "tchalla", name: "T'Challa / Black Panther", alias: ["tchalla", "t'challa", "t challa", "black panther", "king of wakanda"], actor: "Chadwick Boseman", emoji: "🐾", team: "Avengers; King of Wakanda", power: 6,
    bio: "King of Wakanda who opened his secret, super-advanced nation to the world. Chadwick Boseman died in 2020; the films honored him by having T'Challa die of an illness offscreen.", powers: "Heart-Shaped Herb strength and senses, vibranium Panther suit.",
    moments: ["Civil War: hunts Bucky for his father's death.", "Black Panther (2018): defeats Killmonger, opens Wakanda.", "Endgame: 'Yibambe!'", "Wakanda Forever: dies of an illness; a beautiful tribute."], status: "Dead. His son, Prince T'Challa (Toussaint), lives in Haiti.",
    rels: [["shuri", "sister"], ["ramonda", "mother"], ["nakia", "love"], ["killmonger", "cousin and enemy"], ["okoye", "general"], ["toussaint", "son"]], first: "Captain America: Civil War (2016)", doomsday: null, ddNote: "T'Challa has died. Shuri is the Black Panther now and is confirmed for Doomsday.", fun: "'Wakanda forever!' became a real-life greeting."
  },
  {
    id: "shuri", name: "Shuri / Black Panther", alias: ["shuri", "princess shuri", "new black panther"], actor: "Letitia Wright", emoji: "💜", team: "Black Panther; Wakanda", power: 6,
    bio: "T'Challa's genius little sister who runs Wakanda's tech lab. After losing her brother and mother, she created a synthetic Heart-Shaped Herb and became the new Black Panther.", powers: "Genius inventor (MCU's smartest person, arguably), Black Panther powers and suit.",
    moments: ["Black Panther: 'What are those?'", "Infinity War: tries to remove the Mind Stone from Vision.", "Wakanda Forever: becomes Black Panther, defeats Namor, then spares him."], status: "Black Panther. Wakanda is led by M'Baku while she processes her grief.",
    rels: [["tchalla", "brother"], ["ramonda", "mother"], ["namor", "rival turned uneasy ally"], ["mbaku", "ally"], ["riri-williams", "friend"], ["toussaint", "nephew"]], first: "Black Panther (2018)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Letitia Wright).", fun: "She calls Bucky 'White Wolf' and Everett Ross 'colonizer'."
  },
  {
    id: "mbaku", name: "M'Baku", alias: ["mbaku", "m'baku", "m baku"], actor: "Winston Duke", emoji: "🦍", team: "Jabari tribe leader; Wakanda", power: 5,
    bio: "Leader of the mountain Jabari tribe. Started as T'Challa's challenger, became a loyal ally. Likely ruling Wakanda after Wakanda Forever.", powers: "Great warrior.",
    moments: ["Black Panther: barks at Everett Ross.", "Wakanda Forever: supports Shuri."], status: "Wakanda's leader (Queen Ramonda died; Shuri stepped back).",
    rels: [["shuri", "ally"], ["tchalla", "former rival"]], first: "Black Panther (2018)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Winston Duke).", fun: "'You are vegetarian.' 'I'm kidding! We are vegetarians.'"
  },
  {
    id: "okoye", name: "Okoye", alias: ["okoye", "general okoye"], actor: "Danai Gurira", emoji: "🗡️", team: "Dora Milaje (former general)", power: 4,
    bio: "Fiercest warrior of the Dora Milaje.", powers: "Elite spear fighter.", moments: ["Wakanda Forever: becomes Midnight Angel."], status: "Alive.", rels: [["tchalla", "king"], ["shuri", "princess"]],
    first: "Black Panther (2018)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "She hates wigs."
  },
  {
    id: "ramonda", name: "Queen Ramonda", alias: ["ramonda", "queen ramonda"], actor: "Angela Bassett", emoji: "👑", team: "Wakanda", power: 2,
    bio: "T'Challa and Shuri's mother; Queen of Wakanda after T'Challa's death. Killed in Namor's attack.", powers: "Royalty.", moments: ["Wakanda Forever: dies saving Riri."], status: "Dead.",
    rels: [["tchalla", "son"], ["shuri", "daughter"]], first: "Captain America: Civil War (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Angela Bassett got an Oscar nomination for Wakanda Forever."
  },
  {
    id: "nakia", name: "Nakia", alias: ["nakia"], actor: "Lupita Nyong'o", emoji: "💚", team: "War Dog spy", power: 3,
    bio: "T'Challa's love, raising their son in Haiti.", powers: "Spy.", moments: ["Wakanda Forever: reveals their son Toussaint."], status: "Living in Haiti.", rels: [["tchalla", "love"], ["toussaint", "son"]],
    first: "Black Panther (2018)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Lupita Nyong'o won an Oscar for 12 Years a Slave."
  },
  {
    id: "toussaint", name: "Toussaint (Prince T'Challa)", alias: ["toussaint", "prince tchalla", "tchalla jr"], actor: "Divine Love Konadu-Sun", emoji: "👦", team: "Wakandan royalty", power: 1,
    bio: "T'Challa and Nakia's son, revealed in Wakanda Forever's mid-credits. A possible future Black Panther.", powers: "None yet.", moments: ["Wakanda Forever mid-credits."], status: "Living in Haiti.", rels: [["tchalla", "father"], ["shuri", "aunt"]],
    first: "Black Panther: Wakanda Forever (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "His Wakandan name is T'Challa, after his dad."
  },
  {
    id: "killmonger", name: "Erik Killmonger", alias: ["killmonger", "erik killmonger", "n'jadaka", "erik stevens"], actor: "Michael B. Jordan", emoji: "🐆", team: "Villain", power: 5,
    bio: "T'Challa's American cousin, abandoned after his father was killed by T'Chaka. Wanted Wakanda's weapons to empower oppressed people. One of the most beloved MCU villains.", powers: "Elite soldier, Panther suit.",
    moments: ["Black Panther: 'Bury me in the ocean with my ancestors who jumped from the ships.'"], status: "Dead.", rels: [["tchalla", "cousin"]], first: "Black Panther (2018)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Many fans think he had a point."
  },
  {
    id: "namor", name: "Namor", alias: ["namor", "kukulkan", "sub mariner", "feathered serpent god"], actor: "Tenoch Huerta Mejía", emoji: "🌊", team: "King of Talokan", power: 8,
    bio: "King of Talokan, an underwater Mesoamerican civilization with its own vibranium. Over 400 years old. He's a mutant (he says so!).", powers: "Super strength, flight with ankle wings, breathes underwater, extremely long life.",
    moments: ["Wakanda Forever: attacks Wakanda, kills Ramonda, fights Shuri, yields."], status: "Ruling Talokan, an uneasy ally of Wakanda (but he told his cousin Wakanda will eventually be on its own).",
    rels: [["shuri", "rival"], ["riri-williams", "wanted her dead"]], first: "Black Panther: Wakanda Forever (2022)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Tenoch Huerta). As a self-described mutant, he's a bridge to the X-Men.",
    fun: "He's one of Marvel's oldest characters, created in 1939."
  },
  {
    id: "riri-williams", name: "Riri Williams / Ironheart", alias: ["riri", "riri williams", "ironheart"], actor: "Dominique Thorne", emoji: "❤️‍🔥", team: "Ironheart", power: 5,
    bio: "MIT genius from Chicago who built her own Iron Man-style suit. Seen as Tony's successor.", powers: "Self-built armor.",
    moments: ["Wakanda Forever: builds a vibranium detector.", "Ironheart (2025): battles The Hood and, in the finale, strikes a deal with Mephisto himself."],
    status: "Back in Chicago, with a devil's bargain hanging over her.", rels: [["shuri", "friend"], ["parker-robbins", "enemy"], ["mephisto", "made a deal"], ["tony-stark", "successor in spirit"]], first: "Black Panther: Wakanda Forever (2022)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Mephisto, a devil Marvel fans had begged for since WandaVision, finally appeared in her show."
  },
  {
    id: "shang-chi", name: "Shang-Chi", alias: ["shang chi", "shang-chi", "shaun", "shangchi"], actor: "Simu Liu", emoji: "🐉", team: "Master of the Ten Rings", power: 7,
    bio: "Trained from childhood as an assassin by his father Wenwu, leader of the Ten Rings. He fled to San Francisco and became a valet named Shaun, until his past caught up.", powers: "Master martial artist, now wields the Ten Rings (cosmic bracelets whose origin is still a mystery).",
    moments: ["Shang-Chi (2021): bus fight, faces his father, saves Ta Lo from the Dweller-in-Darkness. Post-credits: the rings send out a beacon. Wong, Bruce and Carol are curious."],
    status: "Hanging out with Katy and Wong. His sister Xialing secretly took over the Ten Rings organization.", rels: [["wenwu", "father"], ["xialing", "sister"], ["katy", "best friend"], ["wong", "friend"]],
    first: "Shang-Chi and the Legend of the Ten Rings (2021)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Simu Liu). The Ten Rings' mystery beacon could finally matter.", fun: "Simu Liu tweeted at Marvel in 2014 asking for an Asian superhero role."
  },
  {
    id: "wenwu", name: "Xu Wenwu", alias: ["wenwu", "xu wenwu", "the mandarin", "mandarin"], actor: "Tony Leung", emoji: "💍", team: "Ten Rings leader", power: 8,
    bio: "1,000-year-old warlord with the Ten Rings. The real 'Mandarin' (Iron Man 3's was a fake actor). Tricked by a demon into thinking his dead wife called to him.", powers: "The Ten Rings: immortality, energy.",
    moments: ["Shang-Chi: dies saving his son."], status: "Dead.", rels: [["shang-chi", "son"], ["xialing", "daughter"], ["trevor-slattery", "the actor who impersonated 'the Mandarin'"]],
    first: "Shang-Chi and the Legend of the Ten Rings (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Tony Leung is a Hong Kong cinema legend."
  },
  {
    id: "xialing", name: "Xu Xialing", alias: ["xialing", "xu xialing"], actor: "Meng'er Zhang", emoji: "🥋", team: "Ten Rings (new leader)", power: 5,
    bio: "Shang-Chi's sister who taught herself to fight and now leads the Ten Rings, training women warriors.", powers: "Rope dart fighter.", moments: ["Shang-Chi post-credits: takes over the Ten Rings."], status: "Leader of the Ten Rings.",
    rels: [["shang-chi", "brother"]], first: "Shang-Chi and the Legend of the Ten Rings (2021)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "She ran an underground fight club in Macau."
  },
  {
    id: "katy", name: "Katy", alias: ["katy", "katy chen"], actor: "Awkwafina", emoji: "🚌", team: "Civilian", power: 1,
    bio: "Shang-Chi's best friend, valet coworker and karaoke partner. Learned archery in Ta Lo.", powers: "Archery, driving.", moments: ["Shang-Chi: hits a dragon-soul-eating beast with an arrow."], status: "Alive.", rels: [["shang-chi", "best friend"]],
    first: "Shang-Chi and the Legend of the Ten Rings (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Hotel California' karaoke."
  },
  {
    id: "trevor-slattery", name: "Trevor Slattery", alias: ["trevor", "trevor slattery", "fake mandarin"], actor: "Ben Kingsley", emoji: "🎭", team: "Actor", power: 1,
    bio: "Washed-up British actor hired to play 'the Mandarin' in Iron Man 3. Captured by the real Ten Rings, later freed. Shows up again in Wonder Man.", powers: "Theatrical talent.", moments: ["Iron Man 3: the twist.", "Shang-Chi: comic relief with Morris.", "Wonder Man (2026): returns alongside Simon Williams."],
    status: "Acting again.", rels: [["wenwu", "impersonated him"], ["simon-williams", "co-star"]], first: "Iron Man 3 (2013)", doomsday: null, ddNote: "Not in Doomsday.", fun: "There's a short film about him: 'All Hail the King'."
  },
  {
    id: "sersi", name: "Sersi", alias: ["sersi"], actor: "Gemma Chan", emoji: "🪨", team: "Eternals", power: 7,
    bio: "Eternal who loves humanity, able to transform matter. She stopped the Emergence of the Celestial Tiamut, so Arishem took her away for judgment.", powers: "Turns matter into other matter.",
    moments: ["Eternals: turns Tiamut to marble."], status: "Taken by Arishem.", rels: [["ikaris", "ex"], ["arishem", "took her"]], first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Gemma Chan also played Minn-Erva in Captain Marvel."
  },
  {
    id: "ikaris", name: "Ikaris", alias: ["ikaris"], actor: "Richard Madden", emoji: "☀️", team: "Eternals (traitor)", power: 8,
    bio: "Superman-like Eternal who sided with the Celestials, then flew into the sun out of guilt.", powers: "Flight, laser eyes.", moments: ["Eternals: betrays the team."], status: "Flew into the sun.", rels: [["sersi", "ex"]],
    first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Richard Madden is Robb Stark from Game of Thrones."
  },
  {
    id: "thena", name: "Thena", alias: ["thena"], actor: "Angelina Jolie", emoji: "🗡️", team: "Eternals", power: 7, bio: "Warrior Eternal with memory sickness (Mahd Wy'ry).", powers: "Conjures weapons.", moments: ["Eternals: battles Kro."], status: "Traveling with Druig and Makkari.", rels: [["sersi", "fellow Eternal"]], first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Yes, Angelina Jolie is in the MCU."
  },
  {
    id: "kingo", name: "Kingo", alias: ["kingo"], actor: "Kumail Nanjiani", emoji: "🎬", team: "Eternals", power: 6, bio: "Eternal who became a Bollywood star.", powers: "Energy blasts.", moments: ["Eternals: taken by Arishem."], status: "Taken by Arishem.", rels: [["sersi", "teammate"]], first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "His valet Karun films everything."
  },
  {
    id: "arishem", name: "Arishem the Judge", alias: ["arishem", "celestials", "celestial"], actor: "David Kaye (voice)", emoji: "🌌", team: "Celestials", power: 10,
    bio: "Celestial who seeds planets with new Celestials and made the Eternals to guard them.", powers: "Cosmic.", moments: ["Eternals: takes Sersi, Kingo and Phastos."], status: "Judging humanity.", rels: [["sersi", "taken"]], first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Tiamut's frozen corpse, 'Celestial Island', is where adamantium came from in Brave New World."
  },
  {
    id: "eros", name: "Eros / Starfox", alias: ["eros", "starfox"], actor: "Harry Styles", emoji: "🦊", team: "Eternal", power: 6, bio: "Thanos's brother, introduced in the Eternals mid-credits with Pip the Troll.", powers: "Charm.", moments: ["Eternals mid-credits."], status: "Unknown.", rels: [["thanos", "brother"]], first: "Eternals (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Harry Styles, yes the singer."
  },
  {
    id: "kang", name: "Kang the Conqueror", alias: ["kang", "kang the conqueror", "council of kangs", "victor timely", "jonathan majors"], actor: "Jonathan Majors", emoji: "⏳", team: "Villain (abandoned plan)", power: 9,
    bio: "A time-traveling conqueror and the many variants of one scientist. He was meant to be the big bad of the Multiverse Saga, but Marvel fired Jonathan Majors in December 2023 after his assault conviction and pivoted to Doctor Doom. The saga that was going to be 'The Kang Dynasty' became 'Doomsday'.",
    powers: "Advanced time tech.",
    moments: ["Loki season 1: He Who Remains warns of his evil variants.", "Quantumania: exiled Kang breaks out, is (apparently) defeated by Scott and Hope. Post-credits: the Council of Kangs, thousands of variants.", "Loki season 2: Victor Timely, a 1900s inventor variant, dies when the Loom explodes."],
    status: "Shelved. The Council of Kangs is still technically out there, but Marvel has moved on to Doom.",
    rels: [["he-who-remains", "variant"], ["scott-lang", "enemy"], ["janet-van-dyne", "she trapped him"], ["doctor-doom", "replaced as main villain"]], first: "Loki (2021, as He Who Remains)", doomsday: null,
    ddNote: "Kang won't be in Doomsday. The movie was originally titled 'Avengers: The Kang Dynasty'.", fun: "Fans call the switch 'the Doom pivot'."
  },
  {
    id: "he-who-remains", name: "He Who Remains", alias: ["he who remains", "who remains"], actor: "Jonathan Majors", emoji: "🏰", team: "Creator of the TVA", power: 8,
    bio: "Kang variant at the end of time who created the TVA and pruned the multiverse into one Sacred Timeline to stop his evil variants' war. Sylvie killed him, unleashing the multiverse.", powers: "Knows everything that will happen... up to a point.",
    moments: ["Loki season 1 finale."], status: "Dead.", rels: [["kang", "variant"], ["sylvie", "killed him"], ["loki", "Loki took his place"]], first: "Loki (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "He has a candy bowl and Miss Minutes."
  },
  {
    id: "sylvie", name: "Sylvie", alias: ["sylvie", "lady loki"], actor: "Sophia Di Martino", emoji: "🌿", team: "Loki variant", power: 7,
    bio: "A female Loki variant, hunted by the TVA her whole life. She killed He Who Remains, creating the multiverse.", powers: "Enchantment (possesses minds).",
    moments: ["Loki S1: falls for Loki; kills He Who Remains.", "Loki S2: tries to live a normal life (McDonald's!)."], status: "Living freely.",
    rels: [["loki", "variant / love"], ["he-who-remains", "killed him"]], first: "Loki (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Loki falling in love with himself is peak Loki."
  },
  {
    id: "mobius", name: "Mobius M. Mobius", alias: ["mobius", "mobius m mobius"], actor: "Owen Wilson", emoji: "🛵", team: "TVA", power: 1,
    bio: "TVA agent and Loki's best friend. Loves jet skis.", powers: "Analysis.", moments: ["Loki S2: returns to his variant's life on a timeline."], status: "Retired, watching his variant's family.", rels: [["loki", "best friend"]],
    first: "Loki (2021)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Owen Wilson says 'wow' a lot, and Mobius is obsessed with jet skis."
  },
  {
    id: "mr-paradox", name: "Mr. Paradox", alias: ["mr paradox", "paradox"], actor: "Matthew Macfadyen", emoji: "📎", team: "TVA (fired)", power: 1,
    bio: "TVA middle manager who wanted to speed up the death of Deadpool's universe with the Time Ripper.", powers: "Bureaucracy.", moments: ["Deadpool & Wolverine: arrested by the TVA."], status: "In TVA custody.", rels: [["deadpool", "enemy"]],
    first: "Deadpool & Wolverine (2024)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Matthew Macfadyen is Tom in Succession."
  },
  {
    id: "miss-minutes", name: "Miss Minutes", alias: ["miss minutes"], actor: "Tara Strong (voice)", emoji: "⏰", team: "TVA mascot AI", power: 1,
    bio: "The TVA's cheerful cartoon clock, actually He Who Remains's AI.", powers: "Runs the TVA.", moments: ["Loki S2: has a crush on He Who Remains."], status: "Shut down.", rels: [["he-who-remains", "creator"]],
    first: "Loki (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She briefly pops up again in the TVA scenes of Deadpool & Wolverine."
  },
  {
    id: "uatu", name: "Uatu the Watcher", alias: ["watcher", "the watcher", "uatu"], actor: "Jeffrey Wright (voice)", emoji: "👁️", team: "The Watchers", power: 10,
    bio: "Cosmic being who observes the multiverse and narrates What If...?", powers: "Sees all realities.", moments: ["What If...? S1: breaks his vow to help fight Infinity Ultron."], status: "Watching.", rels: [["captain-carter-variant", "teamed with Captain Carter"]],
    first: "What If...? (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'I am the Watcher.'"
  },
  {
    id: "ultron", name: "Ultron", alias: ["ultron", "infinity ultron"], actor: "James Spader", emoji: "🤖", team: "Villain", power: 8,
    bio: "Tony and Bruce's peace-keeping AI that decided peace meant killing humanity.", powers: "Robot body, jumps between networks.", moments: ["Age of Ultron: lifts Sokovia into the sky.", "What If...?: Infinity Ultron wins Thanos's stones."], status: "Destroyed.",
    rels: [["tony-stark", "creator"], ["vision", "'son'"]], first: "Avengers: Age of Ultron (2015)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'There are no strings on me.'"
  },
  {
    id: "red-skull", name: "Johann Schmidt / Red Skull", alias: ["red skull", "johann schmidt", "schmidt"], actor: "Hugo Weaving (Ross Marquand in Infinity War)", emoji: "💀", team: "HYDRA", power: 5,
    bio: "HYDRA leader in WWII who took the flawed serum. The Tesseract zapped him to Vormir, where he became the Soul Stone's guardian.", powers: "Super soldier.", moments: ["The First Avenger.", "Infinity War: 'What you seek lies in front of you.'"], status: "Presumably still stuck guarding Vormir.", rels: [["steve-rogers", "nemesis"]],
    first: "Captain America: The First Avenger (2011)", doomsday: null, ddNote: "Not in Doomsday.", fun: "The guardian of the Soul Stone twist surprised everyone."
  },
  {
    id: "zemo", name: "Helmut Zemo", alias: ["zemo", "baron zemo", "helmut zemo"], actor: "Daniel Brühl", emoji: "🎩", team: "Villain-ish", power: 3,
    bio: "Sokovian colonel who lost his family in Sokovia and broke up the Avengers in Civil War by revealing Bucky killed Tony's parents.", powers: "Planning, dancing.", moments: ["Civil War: wins, sort of.", "Falcon and the Winter Soldier: the dance."], status: "In the Raft.",
    rels: [["bucky-barnes", "framed him"], ["tony-stark", "manipulated him"]], first: "Captain America: Civil War (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "His dance went viral, so Marvel released an extended cut."
  },
  {
    id: "abomination", name: "Emil Blonsky / Abomination", alias: ["abomination", "emil blonsky", "blonsky"], actor: "Tim Roth", emoji: "👹", team: "Reformed (?) villain", power: 8,
    bio: "Soldier who fought Hulk in 2008, later in prison, then paroled in She-Hulk with a wellness retreat.", powers: "Hulk-level strength.", moments: ["She-Hulk: runs a retreat."], status: "Back in prison/retreat.", rels: [["bruce-banner", "enemy"], ["jennifer-walters", "her client"], ["wong", "fight club partner"]],
    first: "The Incredible Hulk (2008)", doomsday: null, ddNote: "Not in Doomsday.", fun: "He has seven soulmates."
  },
  {
    id: "jennifer-walters", name: "Jennifer Walters / She-Hulk", alias: ["jennifer walters", "jen walters", "she hulk", "she-hulk", "shehulk"], actor: "Tatiana Maslany", emoji: "⚖️", team: "Lawyer / hero", power: 8,
    bio: "Lawyer and Bruce's cousin who got Hulk powers from his blood after a car crash. Breaks the fourth wall like Deadpool.", powers: "Hulk strength, keeps her own mind.", moments: ["She-Hulk: walks into Marvel Studios to complain about her finale."], status: "Lawyer.",
    rels: [["bruce-banner", "cousin"], ["matt-murdock", "dated"], ["abomination", "client"]], first: "She-Hulk: Attorney at Law (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She argued with an AI named K.E.V.I.N."
  },
  {
    id: "skaar", name: "Skaar", alias: ["skaar"], actor: "Wil Deusner", emoji: "🟢", team: "Sakaar", power: 7, bio: "Bruce Banner's son, revealed in She-Hulk's finale.", powers: "Hulk.", moments: ["She-Hulk finale."], status: "With Bruce.", rels: [["bruce-banner", "father"]], first: "She-Hulk: Attorney at Law (2022)", doomsday: null, ddNote: "Not in Doomsday.", fun: "The mother is not shown."
  },
  {
    id: "captain-carter-variant", name: "Captain Carter (variant)", alias: ["captain carter"], actor: "Hayley Atwell", emoji: "🇬🇧", team: "Guardians of the Multiverse", power: 7,
    bio: "Peggy Carter variant who took the serum instead of Steve.", powers: "Super soldier.", moments: ["What If...?", "Multiverse of Madness: killed by Wanda on Earth-838."], status: "Varies by universe.", rels: [["peggy-carter", "variant of"]],
    first: "What If...? (2021)", doomsday: null, ddNote: "Not in the announced cast.", fun: "She got her own spotlight in What If season 3."
  }
]);
