// FRIDAY's Marvel brain: core Avengers, their families and allies.
// Every fact here describes the world as it stands BEFORE Avengers: Doomsday.
// Fields: id, name, alias, actor, emoji, team, power (1-10 fun scale), bio, powers,
// moments (key story beats), status (where they are pre-Doomsday), rels [[id, label]],
// first (first appearance), doomsday ("confirmed" | "teased" | null), ddNote, fun.
var KB = (globalThis.MARVEL_KB = globalThis.MARVEL_KB || {});
KB.characters = (KB.characters || []).concat([
  {
    id: "tony-stark", name: "Tony Stark / Iron Man", alias: ["tony", "tony stark", "iron man", "ironman", "stark", "mr stark"],
    actor: "Robert Downey Jr.", emoji: "🦾", team: "Avengers (founding member)", power: 8,
    bio: "Billionaire genius, weapons maker turned hero. Kidnapped in Afghanistan, he built his first armor in a cave from a box of scraps, then spent the next eleven years becoming the heart of the Avengers. He kicked off the entire MCU in 2008.",
    powers: "No superpowers, just a brain the size of a planet. His Iron Man suits evolved from clunky Mark I to the nanotech Mark 85 that could build weapons out of thin air. He also built J.A.R.V.I.S., F.R.I.D.A.Y., Ultron (oops), E.D.I.T.H. and Peter Parker's suits.",
    moments: [
      "Iron Man (2008): builds the suit, ends with the iconic line 'I am Iron Man.'",
      "The Avengers (2012): flies a nuke through a wormhole into space and nearly dies. This gives him PTSD in Iron Man 3.",
      "Age of Ultron: creates Ultron trying to protect the world. It goes very badly.",
      "Civil War: signs the Sokovia Accords and fights Steve after learning Bucky (brainwashed) killed his parents.",
      "Infinity War: gets stabbed by Thanos on Titan. Doctor Strange gives up the Time Stone to save him.",
      "Endgame: invents time travel, then snaps his fingers with the Infinity Stones and dies saving the universe. Final words: 'I am Iron Man.'"
    ],
    status: "Died in Avengers: Endgame (2019). His legacy lives on through Peter Parker, Riri Williams (Ironheart), his daughter Morgan, and Pepper. Robert Downey Jr. is back in Doomsday, but playing a totally different character: Doctor Doom.",
    rels: [["pepper-potts", "wife"], ["morgan-stark", "daughter"], ["peter-parker", "mentor / father figure"], ["steve-rogers", "friend then rival then friend again"], ["james-rhodes", "best friend"], ["happy-hogan", "bodyguard & friend"], ["howard-stark", "father"], ["bruce-banner", "science bro"], ["doctor-doom", "same actor (RDJ) plays Doom in Doomsday"]],
    first: "Iron Man (2008)", doomsday: null,
    ddNote: "Tony is dead, but his face is back! Robert Downey Jr. plays Victor von Doom in Doomsday. Marvel hasn't explained in-universe why Doom looks like Tony. That's one of the biggest mysteries of the movie.",
    fun: "The 'I love you 3000' line in Endgame came from Robert Downey Jr.'s real kids, who said it to him."
  },
  {
    id: "steve-rogers", name: "Steve Rogers / Captain America", alias: ["steve", "steve rogers", "captain america", "cap", "captain", "rogers", "old steve", "old cap"],
    actor: "Chris Evans", emoji: "🛡️", team: "Avengers (founding leader)", power: 7,
    bio: "A skinny kid from Brooklyn with a huge heart who got the Super Soldier Serum in WWII. Frozen in ice for nearly 70 years, he woke up in the modern world and became the moral compass of the Avengers.",
    powers: "Peak human strength, speed and healing from the serum. Master fighter and tactician. His vibranium shield is basically indestructible. In Endgame he proved he's worthy and lifted Thor's hammer Mjolnir.",
    moments: [
      "The First Avenger (2011): gets the serum, fights Red Skull and HYDRA, crashes a plane into the Arctic, misses his date with Peggy Carter.",
      "The Winter Soldier (2014): discovers HYDRA has been hiding inside S.H.I.E.L.D. and that his best friend Bucky is alive and brainwashed.",
      "Civil War (2016): refuses the Sokovia Accords and protects Bucky, splitting the Avengers in two.",
      "Endgame (2019): 'Avengers... assemble.' Lifts Mjolnir, returns the Infinity Stones, then stays in the past to live his life with Peggy. Comes back as an old man and gives the shield to Sam Wilson."
    ],
    status: "Retired. He chose to live a full life in the past with Peggy and handed the Captain America title to Sam Wilson. In December 2025 a Doomsday teaser opened with Steve, and ended with 'Steve Rogers will return in Avengers: Doomsday.'",
    rels: [["bucky-barnes", "best friend since childhood"], ["peggy-carter", "the love of his life"], ["sam-wilson", "friend and successor as Captain America"], ["tony-stark", "teammate, rival, friend"], ["natasha-romanoff", "close friend"], ["red-skull", "WWII nemesis"], ["sharon-carter", "kissed her in Civil War (Peggy's great-niece)"]],
    first: "Captain America: The First Avenger (2011)", doomsday: "teased",
    ddNote: "A December 2025 teaser revealed Steve Rogers is returning in Doomsday. How (old Steve? a variant? his past?) hasn't been explained yet.",
    fun: "'I can do this all day' is said by Steve in The First Avenger, Civil War and Endgame, and Endgame has him say it to himself."
  },
  {
    id: "thor", name: "Thor Odinson", alias: ["thor", "thor odinson", "god of thunder", "point break", "odinson"],
    actor: "Chris Hemsworth", emoji: "⚡", team: "Avengers (founding member), briefly a Guardian of the Galaxy", power: 9,
    bio: "Asgardian God of Thunder, son of Odin. He started as an arrogant prince, got banished to Earth to learn humility, and has since lost almost everyone he loves: his mom, dad, brother, best friend Heimdall, and Jane. Somehow he keeps going, now as a dad.",
    powers: "Super strength, near-immortality, controls lightning. Wielded Mjolnir (destroyed by Hela) and Stormbreaker, an axe forged to kill Thanos that can also summon the Bifrost. In Ragnarok he learned the hammer was never the source of his power.",
    moments: [
      "Thor (2011): banished to Earth, proves he's worthy of Mjolnir again.",
      "Ragnarok (2017): Hela destroys Mjolnir, Thor loses an eye, Asgard is destroyed, and he becomes king of the surviving Asgardians.",
      "Infinity War: forges Stormbreaker, but 'should have gone for the head' when Thanos snaps.",
      "Endgame: depressed and drinking in New Asgard, then joins the Time Heist and leaves with the Guardians, handing the throne to Valkyrie.",
      "Love and Thunder (2022): fights Gorr the God Butcher, reunites with Jane (who dies), and adopts Gorr's daughter Love."
    ],
    status: "Raising his adopted daughter Love and protecting people across the cosmos as a team of two. In a December 2025 teaser, Thor prays to Odin for strength so he can return home to Love. 'Thor will return in Avengers: Doomsday.'",
    rels: [["loki", "adopted brother"], ["odin", "father"], ["frigga", "mother"], ["hela", "older sister"], ["jane-foster", "great love (died in Love and Thunder)"], ["love", "adopted daughter"], ["valkyrie", "friend; she's King of New Asgard"], ["heimdall", "best friend (killed by Thanos)"], ["bruce-banner", "'friend from work'"], ["korg", "buddy"]],
    first: "Thor (2011)", doomsday: "confirmed",
    ddNote: "Confirmed in the Doomsday cast (Chris Hemsworth). He's one of the last original six Avengers still standing.",
    fun: "Chris Hemsworth almost didn't get the role; he was cut in the first round of auditions and called back later."
  },
  {
    id: "bruce-banner", name: "Bruce Banner / Hulk", alias: ["bruce", "bruce banner", "banner", "hulk", "the hulk", "smart hulk", "professor hulk"],
    actor: "Mark Ruffalo (Edward Norton in The Incredible Hulk, 2008)", emoji: "💚", team: "Avengers (founding member)", power: 9,
    bio: "Brilliant scientist exposed to gamma radiation who turns into a giant green rage monster. Over time Bruce and Hulk made peace and merged into 'Smart Hulk' in Endgame, Bruce's brain with Hulk's body.",
    powers: "Basically limitless strength (the angrier he gets, the stronger he gets), regeneration, leaps for miles. Also a genius in gamma radiation and science.",
    moments: [
      "The Avengers (2012): 'That's my secret, Cap. I'm always angry.' Then he smashes Loki like a rag doll.",
      "Age of Ultron: Hulk vs Hulkbuster fight; a sweet romance with Natasha.",
      "Ragnarok: turns out he's been a gladiator champion on Sakaar for two years.",
      "Infinity War: gets beaten by Thanos and refuses to come out for most of the movie.",
      "Endgame: as Smart Hulk he snaps everyone back to life, permanently damaging his arm.",
      "She-Hulk (2022): trains his cousin Jennifer Walters, and is revealed to have a son, Skaar."
    ],
    status: "Alive. Spider-Man: Brand New Day (July 2026) brought Mark Ruffalo back as Bruce Banner. Not part of the announced Doomsday cast so far.",
    rels: [["jennifer-walters", "cousin"], ["natasha-romanoff", "romance in Age of Ultron"], ["tony-stark", "science bro"], ["thaddeus-ross", "old enemy who hunted him"], ["betty-ross", "ex-girlfriend"], ["abomination", "enemy turned... reformed?"], ["thor", "'friend from work'"], ["skaar", "son"]],
    first: "The Incredible Hulk (2008)", doomsday: null,
    ddNote: "Not in the announced Doomsday cast, but Bruce popped up in Spider-Man: Brand New Day just before it.",
    fun: "Mark Ruffalo is famous for accidentally spoiling Marvel movies, including livestreaming the start of Thor: Ragnarok from his phone."
  },
  {
    id: "natasha-romanoff", name: "Natasha Romanoff / Black Widow", alias: ["natasha", "natasha romanoff", "nat", "black widow", "romanoff", "widow"],
    actor: "Scarlett Johansson", emoji: "🕷️", team: "Avengers (founding member), ex-S.H.I.E.L.D.", power: 5,
    bio: "Former Russian assassin trained in the brutal Red Room, recruited into S.H.I.E.L.D. by Clint Barton. She had 'red in her ledger' and spent her life making up for it. The Avengers became her family.",
    powers: "No superpowers. Elite spy, martial artist, marksman. Widow's Bite wrist gauntlets. Master interrogator who gets villains to tell her their plans.",
    moments: [
      "Iron Man 2 (2010): first appearance, undercover as Tony's assistant 'Natalie Rushman'.",
      "The Avengers: tricks Loki into revealing his plan.",
      "Civil War: sides with Tony, then lets Steve go.",
      "Black Widow (2021): set after Civil War; returns to her 'fake family' Yelena, Melina and Alexei, and takes down the Red Room.",
      "Endgame: sacrifices herself on Vormir so the Avengers can get the Soul Stone. Clint tried to be the one to die; she wouldn't let him."
    ],
    status: "Died in Avengers: Endgame. Her 'little sister' Yelena Belova has picked up her legacy and now leads the New Avengers.",
    rels: [["clint-barton", "best friend"], ["yelena-belova", "sister (raised together in a fake family)"], ["alexei-shostakov", "father figure (Red Guardian)"], ["melina-vostokoff", "mother figure"], ["bruce-banner", "romance"], ["steve-rogers", "close friend"], ["dreykov", "the man who ran the Red Room"]],
    first: "Iron Man 2 (2010)", doomsday: null,
    ddNote: "Natasha died in Endgame. Her sister Yelena is confirmed for Doomsday.",
    fun: "Scarlett Johansson was originally cast in Iron Man 2 after Emily Blunt had to drop out."
  },
  {
    id: "clint-barton", name: "Clint Barton / Hawkeye", alias: ["clint", "clint barton", "hawkeye", "barton", "ronin"],
    actor: "Jeremy Renner", emoji: "🏹", team: "Avengers (founding member)", power: 4,
    bio: "S.H.I.E.L.D.'s master archer and secretly a family man with a farm, a wife and three kids. After his family vanished in the Snap he became the vigilante Ronin. In Hawkeye he passed the bow to Kate Bishop.",
    powers: "Never misses. Trick arrows. Expert marksman and fighter. Partially deaf (wears a hearing aid).",
    moments: [
      "Thor (2011): cameo on a crane.",
      "The Avengers: mind-controlled by Loki, then joins the team.",
      "Age of Ultron: we learn about his secret family; Pietro dies saving him.",
      "Endgame: as Ronin, then fights for the Soul Stone on Vormir where Natasha dies.",
      "Hawkeye (2021): Christmas in New York with Kate Bishop; Yelena learns the truth about Natasha's death."
    ],
    status: "Retired to his family, having passed the Hawkeye name to Kate Bishop.",
    rels: [["natasha-romanoff", "best friend"], ["kate-bishop", "protégé"], ["yelena-belova", "she blamed him for Natasha's death"], ["wanda-maximoff", "teammate"]],
    first: "Thor (2011)", doomsday: null, ddNote: "Not in the announced Doomsday cast.",
    fun: "Jeremy Renner returned for Hawkeye season 1 and later survived a terrible real-life snowplow accident in 2023, making a remarkable recovery."
  },
  {
    id: "sam-wilson", name: "Sam Wilson / Captain America (formerly Falcon)", alias: ["sam", "sam wilson", "falcon", "the falcon", "new cap", "new captain america", "captain america sam"],
    actor: "Anthony Mackie", emoji: "🦅", team: "Avengers; now Captain America", power: 5,
    bio: "Former Air Force pararescue and veteran counselor who met Steve Rogers while jogging ('On your left'). He became the Falcon and, after Steve handed him the shield, the new Captain America.",
    powers: "No superpowers. Flight via vibranium wings suit made by Wakanda, Redwing drone, vibranium shield, top-tier combat skills. Grounded and great at talking people down.",
    moments: [
      "The Winter Soldier: meets Steve and becomes Falcon.",
      "Ant-Man: fights Scott at Avengers HQ and loses, kind of.",
      "Endgame: 'On your left' over the radio, then Steve gives him the shield.",
      "Falcon and the Winter Soldier (2021): struggles with what it means for a Black man to be Captain America, finally takes the title.",
      "Brave New World (2025): stops President Ross's Red Hulk rampage and decides to rebuild the Avengers."
    ],
    status: "Captain America. At the end of Brave New World he agreed to put the Avengers back together, and in the Thunderbolts* post-credits there's a trademark fight brewing between his Avengers and Val's 'New Avengers'.",
    rels: [["steve-rogers", "friend and predecessor"], ["bucky-barnes", "frenemy turned partner"], ["joaquin-torres", "the new Falcon, his partner"], ["isaiah-bradley", "the forgotten Black super soldier he respects"], ["thaddeus-ross", "the President he protected and fought"], ["john-walker", "rival 'Captain America'"]],
    first: "Captain America: The Winter Soldier (2014)", doomsday: "confirmed",
    ddNote: "Confirmed for Doomsday. As Captain America and the guy rebuilding the Avengers, he's at the center of things.",
    fun: "Anthony Mackie campaigned for years for a Black Captain America. His first scene ever with Chris Evans was the famous jogging scene."
  },
  {
    id: "bucky-barnes", name: "Bucky Barnes / Winter Soldier", alias: ["bucky", "bucky barnes", "james buchanan barnes", "winter soldier", "barnes", "white wolf"],
    actor: "Sebastian Stan", emoji: "🦾", team: "Avengers; Thunderbolts / New Avengers", power: 6,
    bio: "Steve's best friend from Brooklyn. Fell from a train in WWII, was captured by HYDRA, given a metal arm and brainwashed into the Winter Soldier assassin for decades. Freed and healed in Wakanda, he's been slowly putting his life back together.",
    powers: "Enhanced strength and endurance from a variant of the super soldier serum, a vibranium arm (Wakandan upgrade), elite assassin skills.",
    moments: [
      "The Winter Soldier: revealed as the masked assassin, Steve's old friend.",
      "Civil War: framed for a bombing; it comes out he killed Tony's parents in 1991 while brainwashed.",
      "Infinity War: turns to dust in the Snap ('Steve?').",
      "Falcon and the Winter Soldier: makes amends for his past.",
      "Brave New World: briefly appears; he ran for Congress!",
      "Thunderbolts* (2025): a Congressman now, he helps the team stop Val and joins what becomes the New Avengers."
    ],
    status: "Congressman and member of the New Avengers (Thunderbolts*).",
    rels: [["steve-rogers", "best friend"], ["sam-wilson", "partner"], ["yelena-belova", "teammate on the New Avengers"], ["tony-stark", "killed Tony's parents while brainwashed"], ["zemo", "the man who framed him"]],
    first: "Captain America: The First Avenger (2011)", doomsday: "confirmed",
    ddNote: "Confirmed for Doomsday. He's the bridge between the old Avengers (Steve) and the New Avengers.",
    fun: "Fans call him the 'Winter Soldier' but in Wakanda kids named him 'White Wolf'."
  },
  {
    id: "james-rhodes", name: "James 'Rhodey' Rhodes / War Machine", alias: ["rhodey", "rhodes", "james rhodes", "war machine", "iron patriot"],
    actor: "Terrence Howard (Iron Man 1), Don Cheadle (since Iron Man 2)", emoji: "🤖", team: "Avengers", power: 6,
    bio: "Air Force officer and Tony's best friend. He got his own armor, War Machine. Paralyzed from the waist down in Civil War, he walks with tech leg braces.",
    powers: "Heavily armed suit of armor. Military tactician.",
    moments: ["Iron Man 2: takes a suit and becomes War Machine.", "Civil War: falls from the sky and breaks his spine.", "Secret Invasion (2023): the shock reveal is that Rhodey had been replaced by a Skrull for a while. The real Rhodey was held captive."],
    status: "Rescued at the end of Secret Invasion. He's expected in the upcoming Armor Wars project.",
    rels: [["tony-stark", "best friend"], ["sam-wilson", "teammate"], ["talos", "the Skrulls kidnapped him"]],
    first: "Iron Man (2008)", doomsday: null, ddNote: "Not in the announced Doomsday cast.",
    fun: "Don Cheadle replaced Terrence Howard; Rhodey jokes about it in Iron Man 2: 'Look, it's me, I'm here, deal with it.'"
  },
  {
    id: "nick-fury", name: "Nick Fury", alias: ["fury", "nick fury", "director fury", "eye patch guy"],
    actor: "Samuel L. Jackson", emoji: "🕶️", team: "Ex-director of S.H.I.E.L.D., now S.A.B.E.R.", power: 3,
    bio: "The guy with the eyepatch who assembled the Avengers. Spymaster, trusts no one, has a secret for every occasion. He lost his eye to a cat (well, a Flerken) in 1995.",
    powers: "None. Pure spy skills, connections and attitude.",
    moments: [
      "Iron Man post-credits (2008): 'I'm here to talk to you about the Avengers Initiative.'",
      "The Winter Soldier: fakes his own death after HYDRA tries to kill him.",
      "Infinity War: pages Captain Marvel as he turns to dust.",
      "Far From Home: actually Talos the Skrull in disguise; the real Fury was in space.",
      "Secret Invasion: battles rogue Skrulls; his wife Varra is a Skrull.",
      "The Marvels: runs the space station S.A.B.E.R."
    ],
    status: "Running S.A.B.E.R. in space.",
    rels: [["carol-danvers", "old friend from 1995"], ["maria-hill", "right hand (killed in Secret Invasion)"], ["phil-coulson", "loyal agent"], ["talos", "Skrull friend"], ["goose", "the Flerken who scratched his eye out"]],
    first: "Iron Man (2008, post-credits)", doomsday: null, ddNote: "Not in the announced Doomsday cast.",
    fun: "Samuel L. Jackson has a 9-movie contract that started with Iron Man. Marvel based the comic 'Ultimate Nick Fury' on him before he was even cast."
  },
  {
    id: "wanda-maximoff", name: "Wanda Maximoff / Scarlet Witch", alias: ["wanda", "wanda maximoff", "scarlet witch", "maximoff", "the scarlet witch"],
    actor: "Elizabeth Olsen", emoji: "🔮", team: "Avengers", power: 10,
    bio: "From Sokovia, orphaned by a Stark Industries bomb. HYDRA experimented on her with the Mind Stone, unlocking powers. Grief is her whole story: she lost her parents, her twin Pietro, and Vision. Turns out she was born a witch, the prophesied Scarlet Witch.",
    powers: "Chaos magic: telekinesis, mind control, energy blasts, reality warping. She rewrote an entire town in WandaVision. One of the most powerful beings in the MCU.",
    moments: [
      "Age of Ultron: joins the Avengers; Pietro dies.",
      "Infinity War: destroys the Mind Stone (and Vision) only for Thanos to reverse time and kill him anyway.",
      "Endgame: nearly destroys Thanos alone. 'You took everything from me.'",
      "WandaVision (2021): traps the town of Westview in a sitcom reality with Vision and twins Billy and Tommy. Learns she's the Scarlet Witch and reads the Darkhold.",
      "Multiverse of Madness (2022): corrupted by the Darkhold, hunts America Chavez to steal her power and reach a universe where her boys exist. Finally destroys the Darkhold, bringing Mount Wundagore down on herself."
    ],
    status: "Apparently died at the end of Multiverse of Madness (no body shown, so fans debate it). In Agatha All Along, her son Billy is reborn in a teenager's body.",
    rels: [["vision", "husband"], ["pietro-maximoff", "twin brother"], ["billy-kaplan", "son (reincarnated)"], ["agatha-harkness", "rival witch"], ["america-chavez", "she hunted her"], ["doctor-strange", "fought him across the multiverse"], ["clint-barton", "teammate"]],
    first: "Captain America: The Winter Soldier (2014, post-credits)", doomsday: null,
    ddNote: "Not in the announced Doomsday cast. Her fate after Multiverse of Madness is still open.",
    fun: "Elizabeth Olsen's big sisters are the Olsen twins (Mary-Kate and Ashley)."
  },
  {
    id: "vision", name: "Vision", alias: ["vision", "white vision", "the vision", "viz"],
    actor: "Paul Bettany", emoji: "💎", team: "Avengers", power: 8,
    bio: "Born in Age of Ultron from Ultron's body, J.A.R.V.I.S.'s code, the Mind Stone and Thor's lightning. A synthetic being who fell in love with Wanda. Killed by Thanos, then Wanda recreated him in WandaVision.",
    powers: "Density control (phases through walls or becomes super heavy), flight, energy beam. Worthy enough to lift Mjolnir.",
    moments: ["Age of Ultron: born, and casually hands Thor his hammer.", "Infinity War: Thanos rips the Mind Stone from his head.", "WandaVision: Wanda's illusion Vision fades; S.W.O.R.D. rebuilds the real body as a white 'White Vision', who restores his memories and flies away."],
    status: "White Vision flew off at the end of WandaVision with his old memories restored. A Vision series is in the works.",
    rels: [["wanda-maximoff", "wife"], ["tony-stark", "one of his creators"], ["ultron", "'father', of sorts"], ["billy-kaplan", "son"]],
    first: "Avengers: Age of Ultron (2015)", doomsday: null, ddNote: "Not in the announced Doomsday cast.",
    fun: "Paul Bettany voiced J.A.R.V.I.S. for seven years before becoming Vision."
  },
  {
    id: "pietro-maximoff", name: "Pietro Maximoff / Quicksilver", alias: ["pietro", "quicksilver", "pietro maximoff"],
    actor: "Aaron Taylor-Johnson", emoji: "💨", team: "Avengers (briefly)", power: 5,
    bio: "Wanda's twin brother with super speed. He died in Age of Ultron shielding Clint and a child from bullets. 'You didn't see that coming?'",
    powers: "Super speed.", moments: ["Age of Ultron: joins Ultron, switches sides, dies saving Clint.", "WandaVision: a fake 'Pietro' (Evan Peters, the Fox X-Men Quicksilver) appears; it's really a guy named Ralph Bohner under Agatha's spell."],
    status: "Dead since Age of Ultron.", rels: [["wanda-maximoff", "twin sister"], ["clint-barton", "died saving him"]],
    first: "Captain America: The Winter Soldier (2014, post-credits)", doomsday: null, ddNote: "Not in Doomsday.",
    fun: "The Fox X-Men movies had their own Quicksilver (Evan Peters) at the same time. WandaVision trolled fans by casting Evan Peters as fake Pietro."
  },
  {
    id: "scott-lang", name: "Scott Lang / Ant-Man", alias: ["scott", "scott lang", "ant man", "antman", "ant-man", "giant man"],
    actor: "Paul Rudd", emoji: "🐜", team: "Avengers", power: 6,
    bio: "Lovable ex-con turned hero, recruited by Hank Pym to wear the Ant-Man suit. He was stuck in the Quantum Realm during the Snap, which is how the Avengers got the idea for time travel.",
    powers: "Shrinks to ant size or grows into Giant-Man using Pym Particles. Controls ants. Very good at being underestimated.",
    moments: ["Ant-Man (2015): becomes Ant-Man, stops Yellowjacket.", "Civil War: turns into Giant-Man at the airport fight.", "Endgame: escapes the Quantum Realm, sparking the Time Heist.", "Quantumania (2023): battles Kang in the Quantum Realm with his daughter Cassie."],
    status: "Back home with Cassie and Hope after Quantumania, writing his book 'Look Out for the Little Guy'.",
    rels: [["hope-van-dyne", "partner and girlfriend"], ["cassie-lang", "daughter"], ["hank-pym", "mentor"], ["kang", "fought him in the Quantum Realm"]],
    first: "Ant-Man (2015)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Paul Rudd).",
    fun: "Paul Rudd seemingly doesn't age. He was named People's Sexiest Man Alive in 2021."
  },
  {
    id: "hope-van-dyne", name: "Hope van Dyne / Wasp", alias: ["hope", "hope van dyne", "wasp", "the wasp"],
    actor: "Evangeline Lilly", emoji: "🐝", team: "Avengers (Endgame battle)", power: 5,
    bio: "Hank Pym and Janet van Dyne's daughter. Better fighter than Scott and she knows it.",
    powers: "Shrinking/growing suit with wings and wrist blasters.", moments: ["Ant-Man and the Wasp (2018): becomes the Wasp.", "Quantumania: fights alongside her parents and Scott."],
    status: "Alive, with Scott.", rels: [["scott-lang", "partner"], ["hank-pym", "father"], ["janet-van-dyne", "mother"]],
    first: "Ant-Man (2015)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Evangeline Lilly was Kate on the TV show Lost."
  },
  {
    id: "hank-pym", name: "Hank Pym", alias: ["hank", "hank pym", "dr pym", "pym"],
    actor: "Michael Douglas", emoji: "🔬", team: "Original Ant-Man", power: 3,
    bio: "Scientist who invented Pym Particles and was the original Ant-Man during the Cold War. Grumpy, brilliant, hated Howard Stark.", powers: "Pym Particle tech, ants.",
    moments: ["Ant-Man: recruits Scott.", "Quantumania: brings an army of evolved ants to fight Kang."], status: "Alive.",
    rels: [["janet-van-dyne", "wife"], ["hope-van-dyne", "daughter"], ["scott-lang", "mentee"]], first: "Ant-Man (2015)", doomsday: null, ddNote: "Not in Doomsday.", fun: "A young Hank shows up in Endgame when Steve and Tony go back to 1970."
  },
  {
    id: "janet-van-dyne", name: "Janet van Dyne", alias: ["janet", "janet van dyne"],
    actor: "Michelle Pfeiffer", emoji: "🐝", team: "Original Wasp", power: 4,
    bio: "The original Wasp, lost in the Quantum Realm for 30 years. She secretly helped exile Kang there and didn't tell anyone.", powers: "Wasp suit, quantum energy.",
    moments: ["Ant-Man and the Wasp: rescued from the Quantum Realm.", "Quantumania: her secret about Kang comes out."], status: "Alive.",
    rels: [["hank-pym", "husband"], ["hope-van-dyne", "daughter"], ["kang", "helped trap him"]], first: "Ant-Man and the Wasp (2018)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Michelle Pfeiffer was Catwoman in Batman Returns."
  },
  {
    id: "cassie-lang", name: "Cassie Lang", alias: ["cassie", "cassie lang", "stature"],
    actor: "Kathryn Newton (teen), Emma Fuhrmann (Endgame), Abby Ryder Fortson (kid)", emoji: "🧒", team: "Possible Young Avenger", power: 4,
    bio: "Scott's daughter. She was a little kid until the Blip skipped five years, and now she's a teenage activist with her own suit.", powers: "Pym suit, can grow and shrink.",
    moments: ["Quantumania: builds a device that pulls the family into the Quantum Realm, then fights Kang."], status: "Alive. Kamala Khan wants to recruit her for the Young Avengers (The Marvels).",
    rels: [["scott-lang", "father"], ["kamala-khan", "potential teammate"]], first: "Ant-Man (2015)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "She's been played by three different actresses."
  },
  {
    id: "pepper-potts", name: "Pepper Potts / Rescue", alias: ["pepper", "pepper potts", "virginia potts", "rescue"],
    actor: "Gwyneth Paltrow", emoji: "🧡", team: "Stark Industries CEO", power: 3,
    bio: "Tony's assistant, then CEO of Stark Industries, then his wife. She wore her own suit, Rescue, in the final battle of Endgame.", powers: "Rescue armor.",
    moments: ["Iron Man 3: injected with Extremis, she saves Tony.", "Endgame: 'You can rest now.'"], status: "Alive, raising Morgan.",
    rels: [["tony-stark", "husband"], ["morgan-stark", "daughter"], ["happy-hogan", "friend"]], first: "Iron Man (2008)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She's one of the few people who appear in both the first MCU film and Endgame."
  },
  {
    id: "morgan-stark", name: "Morgan Stark", alias: ["morgan", "morgan stark"], actor: "Lexi Rabe", emoji: "🍔", team: "Stark family", power: 1,
    bio: "Tony and Pepper's daughter, born during the five years after the Snap. Loves cheeseburgers. Tony loves her 3000.", powers: "None (yet!).",
    moments: ["Endgame: 'I love you 3000.'"], status: "Living with Pepper.", rels: [["tony-stark", "father"], ["pepper-potts", "mother"]],
    first: "Avengers: Endgame (2019)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Tony's cheeseburger love comes from Iron Man (2008), right after he escapes the cave."
  },
  {
    id: "happy-hogan", name: "Happy Hogan", alias: ["happy", "happy hogan"], actor: "Jon Favreau", emoji: "🚗", team: "Stark Industries", power: 1,
    bio: "Tony's bodyguard/driver and later Peter Parker's grumpy babysitter. He dated Aunt May.", powers: "Boxing, complaining.",
    moments: ["Homecoming: Peter's reluctant handler.", "No Way Home: forgets Peter after Strange's spell."], status: "Alive; doesn't remember Peter Parker.",
    rels: [["tony-stark", "best friend / boss"], ["peter-parker", "mentee (forgotten)"], ["may-parker", "dated her"]], first: "Iron Man (2008)", doomsday: null, ddNote: "Not in Doomsday.",
    fun: "Jon Favreau directed Iron Man and Iron Man 2, which basically started the MCU."
  },
  {
    id: "peggy-carter", name: "Peggy Carter", alias: ["peggy", "peggy carter", "agent carter", "captain carter"],
    actor: "Hayley Atwell", emoji: "💄", team: "S.S.R., co-founder of S.H.I.E.L.D.", power: 4,
    bio: "British WWII agent who saw Steve's worth before the serum. She went on to co-found S.H.I.E.L.D. In Endgame Steve finally got his dance with her. In the multiverse, a variant took the serum herself and became Captain Carter.",
    powers: "Elite agent. Captain Carter variant: super soldier with a Union Jack shield.",
    moments: ["The First Avenger: falls for Steve.", "Civil War: her funeral.", "Endgame: Steve goes back to be with her.", "What If...?: Captain Carter.", "Multiverse of Madness: Captain Carter of Earth-838 joins the Illuminati and gets sliced in half by Wanda."],
    status: "Died of old age in 2016 (Civil War). Steve lived a life with her in a branch reality. Captain Carter variants exist in the multiverse.",
    rels: [["steve-rogers", "love of his life"], ["sharon-carter", "great-niece"], ["howard-stark", "colleague"]], first: "Captain America: The First Avenger (2011)", doomsday: null,
    ddNote: "Not in the official March 2025 Doomsday cast reveal.", fun: "She had her own TV show, Agent Carter (2015-2016)."
  },
  {
    id: "howard-stark", name: "Howard Stark", alias: ["howard", "howard stark"], actor: "Dominic Cooper (young), John Slattery (older)", emoji: "🎩", team: "S.H.I.E.L.D. co-founder", power: 2,
    bio: "Tony's dad. Genius inventor who worked on the Super Soldier program and found the Tesseract in the ocean. Killed in 1991 by the brainwashed Winter Soldier.", powers: "Genius.",
    moments: ["The First Avenger: builds Steve's gear.", "Civil War: video of his murder.", "Endgame: Tony meets him in 1970."], status: "Dead.",
    rels: [["tony-stark", "son"], ["peggy-carter", "colleague"], ["bucky-barnes", "killed by him (brainwashed)"]], first: "Iron Man 2 (2010)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Tony's line about Howard 'never telling him he loved him' gets resolved in Endgame."
  },
  {
    id: "maria-hill", name: "Maria Hill", alias: ["maria hill", "agent hill"], actor: "Cobie Smulders", emoji: "📋", team: "S.H.I.E.L.D.", power: 2,
    bio: "Fury's most trusted agent.", powers: "Spy skills.", moments: ["Secret Invasion: killed by Gravik (disguised as Fury) in episode 1."], status: "Dead.",
    rels: [["nick-fury", "boss"]], first: "The Avengers (2012)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Cobie Smulders is Robin from How I Met Your Mother."
  },
  {
    id: "phil-coulson", name: "Phil Coulson", alias: ["coulson", "phil coulson", "agent coulson"], actor: "Clark Gregg", emoji: "🃏", team: "S.H.I.E.L.D.", power: 2,
    bio: "The friendly S.H.I.E.L.D. agent who connected the early movies. Loki stabbed him in The Avengers, and his death united the team. (TV's Agents of S.H.I.E.L.D. brought him back.)", powers: "Spy skills, Captain America trading cards.",
    moments: ["Iron Man to The Avengers: the glue of Phase 1.", "Captain Marvel: a young Coulson in 1995."], status: "Dead in the films.",
    rels: [["nick-fury", "boss"], ["steve-rogers", "huge fan"]], first: "Iron Man (2008)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Coulson was invented for the movies and became so popular he was added to the comics."
  },
  {
    id: "sharon-carter", name: "Sharon Carter / Power Broker", alias: ["sharon", "sharon carter", "agent 13", "power broker"], actor: "Emily VanCamp", emoji: "🎭", team: "Ex-S.H.I.E.L.D., ex-CIA", power: 3,
    bio: "Peggy's great-niece and Steve's neighbor-spy. After helping Steve in Civil War she became a fugitive and secretly turned into the Power Broker crime boss in Madripoor.", powers: "Spy skills, criminal empire.",
    moments: ["Civil War: kisses Steve.", "Falcon and the Winter Soldier: revealed as the Power Broker, pardoned by the US government."], status: "Pardoned, working in government while secretly a crime lord.",
    rels: [["peggy-carter", "great-aunt"], ["steve-rogers", "kiss"]], first: "Captain America: The Winter Soldier (2014)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Her reveal as Power Broker is still a dangling plot thread."
  },
  {
    id: "joaquin-torres", name: "Joaquin Torres / Falcon", alias: ["joaquin", "joaquin torres", "torres", "new falcon"], actor: "Danny Ramirez", emoji: "🪽", team: "Falcon; Sam's partner", power: 4,
    bio: "Air Force lieutenant who became the new Falcon after Sam took the shield.", powers: "Falcon wings suit.", moments: ["Falcon and the Winter Soldier: introduced.", "Brave New World: flies as the new Falcon and gets badly hurt."],
    status: "The new Falcon, Sam's partner.", rels: [["sam-wilson", "partner/mentor"]], first: "The Falcon and the Winter Soldier (2021)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Danny Ramirez).", fun: "Danny Ramirez also played Fanboy in Top Gun: Maverick."
  },
  {
    id: "isaiah-bradley", name: "Isaiah Bradley", alias: ["isaiah", "isaiah bradley"], actor: "Carl Lumbly", emoji: "🎖️", team: "Super soldier", power: 6,
    bio: "A Black super soldier from the Korean War who was imprisoned and experimented on for 30 years and erased from history.", powers: "Super soldier serum.",
    moments: ["Falcon and the Winter Soldier: tells Sam why a Black man shouldn't be Captain America.", "Brave New World: mind-controlled by the Leader into shooting at President Ross."], status: "Free and exonerated.",
    rels: [["sam-wilson", "friend"], ["samuel-sterns", "controlled him"]], first: "The Falcon and the Winter Soldier (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "In the comics his grandson Eli becomes Patriot of the Young Avengers."
  },
  {
    id: "kate-bishop", name: "Kate Bishop / Hawkeye", alias: ["kate", "kate bishop"], actor: "Hailee Steinfeld", emoji: "💜", team: "Hawkeye; likely Young Avengers", power: 4,
    bio: "A rich New York archery prodigy who idolized Clint since the Battle of New York. She became the new Hawkeye.", powers: "Elite archer, gymnast, trick arrows.",
    moments: ["Hawkeye (2021): teams up with Clint, befriends Yelena, takes down her own mom's criminal ties.", "The Marvels: Kamala recruits her for the Young Avengers."], status: "The new Hawkeye.",
    rels: [["clint-barton", "mentor"], ["yelena-belova", "frenemy turned friend"], ["kamala-khan", "future teammate"]], first: "Hawkeye (2021)", doomsday: null, ddNote: "Not in the announced Doomsday cast.", fun: "Hailee Steinfeld voices Gwen Stacy in Spider-Verse."
  },
  {
    id: "yelena-belova", name: "Yelena Belova", alias: ["yelena", "yelena belova", "yelena bella"], actor: "Florence Pugh", emoji: "🖤", team: "Thunderbolts / New Avengers (leader)", power: 5,
    bio: "Natasha's 'little sister' from the fake Russian spy family. Funny, blunt, grieving. She's the heart of Thunderbolts* and leads the New Avengers.", powers: "Red Room-trained assassin, as good as Natasha.",
    moments: ["Black Widow (2021): reunites with Natasha; is freed from Red Room mind control.", "Hawkeye: hunts Clint, blaming him for Natasha's death, then learns the truth.", "Thunderbolts* (2025): gathers misfits, saves Bob from the Void by sharing her own darkness, and becomes leader of the New Avengers."],
    status: "Leader of the New Avengers, living in Avengers Tower (bought by Val), 14 months after Thunderbolts*.",
    rels: [["natasha-romanoff", "sister"], ["alexei-shostakov", "dad (Red Guardian)"], ["melina-vostokoff", "mom figure"], ["bob-reynolds", "she saved him"], ["bucky-barnes", "teammate"], ["valentina", "her boss/handler"], ["kate-bishop", "frenemy"]],
    first: "Black Widow (2021)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Florence Pugh), leading the New Avengers.",
    fun: "Florence Pugh did her own stunt jumping off the Merdeka 118 tower in Kuala Lumpur, the world's second-tallest building, in Thunderbolts*."
  },
  {
    id: "alexei-shostakov", name: "Alexei Shostakov / Red Guardian", alias: ["alexei", "red guardian", "alexei shostakov"], actor: "David Harbour", emoji: "🧔", team: "Thunderbolts / New Avengers", power: 5,
    bio: "The Soviet answer to Captain America. Loud, proud, out of shape, and Yelena's dad. Thinks he fought Cap once (he didn't).", powers: "Super soldier serum, red suit, enthusiasm.",
    moments: ["Black Widow: broken out of a Russian prison.", "Thunderbolts*: drives a limo, then joins the team."], status: "New Avengers member.",
    rels: [["yelena-belova", "daughter"], ["natasha-romanoff", "daughter figure"], ["melina-vostokoff", "'wife' in the fake family"]], first: "Black Widow (2021)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday.", fun: "David Harbour plays Hopper in Stranger Things."
  },
  {
    id: "melina-vostokoff", name: "Melina Vostokoff", alias: ["melina", "melina vostokoff"], actor: "Rachel Weisz", emoji: "🐖", team: "Ex-Red Room", power: 3,
    bio: "Red Room scientist and the 'mom' of Natasha's fake family.", powers: "Genius, spy.", moments: ["Black Widow: turns on Dreykov."], status: "Alive.",
    rels: [["yelena-belova", "daughter figure"], ["natasha-romanoff", "daughter figure"], ["alexei-shostakov", "fake husband"]], first: "Black Widow (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "She raises pigs on a farm. Yes really."
  },
  {
    id: "dreykov", name: "Dreykov", alias: ["dreykov", "general dreykov"], actor: "Ray Winstone", emoji: "🕸️", team: "Red Room", power: 2,
    bio: "Ran the Red Room, controlling widows through chemical mind control. Natasha thought she'd killed him in Budapest. She hadn't.", powers: "Pheromone that stops people attacking him.", moments: ["Black Widow: dies when the Red Room crashes."], status: "Dead.",
    rels: [["natasha-romanoff", "enemy"], ["taskmaster", "his daughter"]], first: "Black Widow (2021)", doomsday: null, ddNote: "Not in Doomsday.", fun: "'Budapest' was a mystery joke since The Avengers (2012)."
  },
  {
    id: "taskmaster", name: "Antonia Dreykov / Taskmaster", alias: ["taskmaster", "antonia", "antonia dreykov"], actor: "Olga Kurylenko", emoji: "💀", team: "Red Room, later Val's operative", power: 4,
    bio: "Dreykov's daughter, badly hurt in Natasha's Budapest attack and turned into a mimic assassin.", powers: "Copies any fighting style she sees.",
    moments: ["Black Widow: freed from control.", "Thunderbolts*: abruptly killed early in the vault fight."], status: "Dead (Thunderbolts*).",
    rels: [["dreykov", "father"], ["natasha-romanoff", "former enemy"]], first: "Black Widow (2021)", doomsday: null, ddNote: "Died in Thunderbolts*.", fun: "Her quick death in Thunderbolts* shocked fans."
  },
  {
    id: "valentina", name: "Valentina Allegra de Fontaine", alias: ["val", "valentina", "valentina allegra de fontaine", "contessa"], actor: "Julia Louis-Dreyfus", emoji: "💅", team: "CIA director, Thunderbolts boss", power: 1,
    bio: "Fabulous, shady power broker who recruits disposable super-people. Impeached, she spun the Thunderbolts into the 'New Avengers' to save herself and bought Avengers Tower.", powers: "Money, spin, zero shame.",
    moments: ["Falcon and the Winter Soldier: recruits John Walker.", "Black Widow post-credits: tells Yelena that Clint killed Natasha.", "Wakanda Forever: revealed as CIA director, Everett Ross's ex-wife.", "Thunderbolts*: tries to cover up the Sentry project, then rebrands the team as the New Avengers."],
    status: "Controls the New Avengers and Avengers Tower.", rels: [["yelena-belova", "operative"], ["john-walker", "recruited him"], ["bob-reynolds", "made him the Sentry"], ["everett-ross", "ex-husband"]],
    first: "The Falcon and the Winter Soldier (2021)", doomsday: null, ddNote: "Not in the announced Doomsday cast, though her New Avengers are.", fun: "Julia Louis-Dreyfus is Elaine from Seinfeld."
  },
  {
    id: "john-walker", name: "John Walker / U.S. Agent", alias: ["john walker", "walker", "us agent", "u s agent", "fake cap"], actor: "Wyatt Russell", emoji: "🇺🇸", team: "Thunderbolts / New Avengers", power: 6,
    bio: "Decorated soldier picked by the government to be the new Captain America. Took the serum, killed a man with the shield in public, got stripped of the title. Val rebranded him as U.S. Agent.", powers: "Super soldier serum, shield.",
    moments: ["Falcon and the Winter Soldier: the bloody shield scene.", "Thunderbolts*: joins the team grudgingly."], status: "New Avengers member.",
    rels: [["sam-wilson", "rival"], ["valentina", "handler"], ["bucky-barnes", "teammate"]], first: "The Falcon and the Winter Soldier (2021)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday.", fun: "Wyatt Russell is the son of Kurt Russell, who played Ego (Star-Lord's dad)."
  },
  {
    id: "ghost", name: "Ava Starr / Ghost", alias: ["ghost", "ava", "ava starr"], actor: "Hannah John-Kamen", emoji: "👻", team: "Thunderbolts / New Avengers", power: 5,
    bio: "Quantum accident left her phasing in and out of reality. Villain in Ant-Man and the Wasp, then a Thunderbolt.", powers: "Phasing through matter.",
    moments: ["Ant-Man and the Wasp: tries to steal Janet's quantum energy.", "Thunderbolts*: sent to kill the others, ends up joining them."], status: "New Avengers member.",
    rels: [["hank-pym", "enemy turned... fine"], ["yelena-belova", "teammate"]], first: "Ant-Man and the Wasp (2018)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday.", fun: "She's one of the few villains who got a redemption arc in a different movie."
  },
  {
    id: "bob-reynolds", name: "Bob Reynolds / The Sentry", alias: ["bob", "bob reynolds", "sentry", "the sentry", "robert reynolds"], actor: "Lewis Pullman", emoji: "☀️", team: "Thunderbolts / New Avengers", power: 10,
    bio: "A troubled guy who volunteered for Val's Project Sentry. He gained godlike powers, but also a dark side, the Void, born from his trauma and depression. The Void turned people in New York into shadows until Yelena and the team reached him with empathy.",
    powers: "Superman-level strength, flight, energy, and, as the Void, the power to swallow people into their darkest memories. Potentially the most powerful hero on Earth.",
    moments: ["Thunderbolts*: shows up confused in the vault, becomes the Sentry, then the Void, then gets hugged back to the light."], status: "A New Avengers member. Val wants to use him; the team keeps him grounded.",
    rels: [["yelena-belova", "saved him"], ["valentina", "created the Sentry"]], first: "Thunderbolts* (2025)", doomsday: "confirmed", ddNote: "Confirmed for Doomsday (Lewis Pullman). A Superman-level hero could matter a lot against Doom.",
    fun: "The asterisk in Thunderbolts* was explained at the end: they're officially 'The New Avengers'."
  },
  {
    id: "thaddeus-ross", name: "Thaddeus Ross / Red Hulk", alias: ["ross", "thaddeus ross", "thunderbolt ross", "general ross", "president ross", "red hulk", "secretary ross"],
    actor: "William Hurt (until 2021), Harrison Ford (Brave New World)", emoji: "🔴", team: "US President", power: 8,
    bio: "Army general who hunted Hulk, then Secretary of State who pushed the Sokovia Accords, then President of the United States. Secretly given gamma pills by Samuel Sterns, he turns into Red Hulk.", powers: "As Red Hulk: Hulk-level strength and heat.",
    moments: ["The Incredible Hulk: hunts Bruce.", "Civil War: delivers the Sokovia Accords.", "Brave New World: becomes Red Hulk at the White House; Sam talks him down."], status: "Locked in the Raft prison, voluntarily, reconciled with his daughter Betty.",
    rels: [["betty-ross", "daughter"], ["bruce-banner", "old enemy"], ["sam-wilson", "fought and saved by him"], ["samuel-sterns", "poisoned him"]], first: "The Incredible Hulk (2008)", doomsday: null, ddNote: "Not in Doomsday.",
    fun: "Harrison Ford took over after William Hurt died in 2022."
  },
  {
    id: "betty-ross", name: "Betty Ross", alias: ["betty", "betty ross"], actor: "Liv Tyler", emoji: "🌸", team: "Scientist", power: 1,
    bio: "Bruce's ex and Ross's daughter.", powers: "None.", moments: ["Brave New World: visits her father in the Raft."], status: "Alive.",
    rels: [["bruce-banner", "ex-boyfriend"], ["thaddeus-ross", "father"]], first: "The Incredible Hulk (2008)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Liv Tyler returned after 17 years."
  },
  {
    id: "samuel-sterns", name: "Samuel Sterns / The Leader", alias: ["sterns", "samuel sterns", "the leader", "leader"], actor: "Tim Blake Nelson", emoji: "🧠", team: "Villain", power: 4,
    bio: "Scientist infected with Bruce's blood back in 2008, which grew his brain (and head). Ross locked him up and used his genius. In revenge, he dosed Ross with gamma pills and mind-controlled people to wreck Ross's presidency.", powers: "Super-genius, predicts everything, mind control triggers.",
    moments: ["The Incredible Hulk: gets infected.", "Brave New World: the villain. Post-credits in the Raft he warns Sam about other worlds: 'You think this is the only world?' and says they'll need the Avengers."],
    status: "In the Raft prison, warning about a multiversal threat.", rels: [["thaddeus-ross", "enemy"], ["isaiah-bradley", "controlled him"]], first: "The Incredible Hulk (2008)", doomsday: null, ddNote: "Not in the cast, but his warning sets up Doomsday.", fun: "It took 17 years for his 2008 setup to pay off."
  },
  {
    id: "everett-ross", name: "Everett Ross", alias: ["everett ross", "everett", "agent ross"], actor: "Martin Freeman", emoji: "🕴️", team: "CIA", power: 1,
    bio: "CIA agent and friend of Wakanda.", powers: "None.", moments: ["Black Panther: flies the jet remotely.", "Wakanda Forever: arrested by Val (his ex-wife), rescued by Okoye."], status: "Fugitive in Wakanda's care.",
    rels: [["valentina", "ex-wife"], ["shuri", "friend"]], first: "Captain America: Civil War (2016)", doomsday: null, ddNote: "Not in Doomsday.", fun: "Martin Freeman is Bilbo in The Hobbit and Watson in Sherlock, alongside Benedict Cumberbatch."
  }
]);
