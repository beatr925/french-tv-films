import type { Drama, DramaEpisode, EpisodeSource } from "./drama-types";

// Catalogue captured from shortical.com. Server-only so pages load one drama at a time
// instead of shipping the whole list to the browser.
const DRAMAS: Drama[] = [
  {
    "slug": "crown-of-scars-250",
    "title": "Crown of Scars",
    "description": "Dante took three bullets for his mafia father — and got five marriage dossiers as thanks. When he refuses to wed any Lombardi daughter, his own foster sisters blackmail him for his rare blood to save the grifter he despises.",
    "genres": [
      "Mafia",
      "Revenge",
      "Betrayal",
      "Against All Odds"
    ],
    "poster": "/site-assets/92d5c2b56d90acb4.webp",
    "episodes": 17,
    "viewCount": 209249,
    "likeCount": 1374
  },
  {
    "slug": "sweet-lies-blood-ties-310",
    "title": "Sweet Lies, Blood Ties",
    "description": "Nora Whitaker comes home to propose and finds her fiancé engaged to her sister. For revenge, she marries a stranger at City Hall: Enzo Marcetti, her ex's powerful uncle, whose mafia family hides secrets that could get her killed.",
    "genres": [
      "Contract Marriage",
      "Mafia"
    ],
    "poster": "/site-assets/bd1fa9a034333abe.webp",
    "episodes": 15,
    "viewCount": 16084,
    "likeCount": 1609
  },
  {
    "slug": "the-mafia-queens-secret-brother-309",
    "title": "The Mafia Queen's Secret Brother",
    "description": "A mafia Donna hid her little brother for ten years so he could grow up clean. When he comes home to marry her off, her groom's crew frames him as the rat who sold the family, and she hunts him without knowing who he is.",
    "genres": [
      "Mafia",
      "Hidden Identity"
    ],
    "poster": "/site-assets/3dba1a31a7def769.webp",
    "episodes": 15,
    "viewCount": 22091,
    "likeCount": 2210
  },
  {
    "slug": "falling-for-my-mafia-stepbrother-312",
    "title": "Falling for My Mafia Stepbrother",
    "description": "At her mother's engagement gala, an outsider catches the mafia heir with a rival don's wife, minutes before learning he's about to become her stepbrother. Their blackmail turns into forbidden desire under a roof where one secret means death.",
    "genres": [
      "Mafia",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/8e78c9062678624b.webp",
    "episodes": 20,
    "viewCount": 44875,
    "likeCount": 1971
  },
  {
    "slug": "pearl-of-the-deep-poseidons-chains-235",
    "title": "Pearl of the Deep: Poseidon's Chains",
    "description": "An innocent mermaid princess saves a mysterious man and awakens a forbidden desire. Now pregnant with his child, she’s forced to marry Poseidon’s dangerously irresistible son—without knowing he’s the same man who changed her forever.",
    "genres": [
      "Paranormal",
      "Forbidden Romance",
      "Dark Romance",
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/79cee7eb539446d7.webp",
    "episodes": 20,
    "viewCount": 42171,
    "likeCount": 1624
  },
  {
    "slug": "my-olympus-lover-260",
    "title": "My Olympus Lover",
    "description": "Tired of empty worship, Dionysus, god of wine, trades Olympus for five mortal years to find love. He marries Jessica and secretly turns her vineyard into an empire, but she treats him like a servant. With days left, will she see what she’s losing?",
    "genres": [
      "Against All Odds",
      "Double Lives and Dark Secrets",
      "Contract Marriage",
      "Hidden Identity",
      "Paranormal"
    ],
    "poster": "/site-assets/173521e4d1f64bbd.webp",
    "episodes": 20,
    "viewCount": 169773,
    "likeCount": 2380
  },
  {
    "slug": "the-runaway-bride-and-the-dragon-rider-336",
    "title": "The Runaway Bride and the Dragon Rider",
    "description": "A bride flees her wedding feast into the room of a hungover dragon rider and begs him to hide her. Only the king can end her marriage, and when her husband comes to claim her, she leaps from a tower onto the rider's dragon.",
    "genres": [
      "Paranormal",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/13a9c1ba73faa671.webp",
    "episodes": 14,
    "viewCount": 28443,
    "likeCount": 2845
  },
  {
    "slug": "the-girl-who-saw-fairies-338",
    "title": "The Girl Who Saw Fairies",
    "description": "England, 1925. An orphan who can see fairies escapes being sold, stows away on a shipping magnate's yacht and saves his life. Taken into his estate, she must win over his grieving niece while his scheming fiancée plots to get rid of them both.",
    "genres": [
      "Paranormal",
      "Tearjerker"
    ],
    "poster": "/site-assets/07e519f3a56cbabd.webp",
    "episodes": 16,
    "viewCount": 25639,
    "likeCount": 2564
  },
  {
    "slug": "the-dark-king-i-was-bound-to-347",
    "title": "The Dark King I Was Bound To",
    "description": "To save her defeated people, the Princess of Light is forced to marry the cruel Dark King who chains her magic. But his loyal raven bows to her, and only her touch can calm the fire burning inside him, while his jealous ex wants her dead.",
    "genres": [
      "Paranormal",
      "Enemies to Lovers"
    ],
    "poster": "/site-assets/a0035f973cf3ab82.webp",
    "episodes": 15,
    "viewCount": 19373,
    "likeCount": 1938
  },
  {
    "slug": "bitten-by-the-wrong-brother-350",
    "title": "Bitten by the Wrong Brother",
    "description": "A shy human servant has loved her vampire master for nine years. The night she offers him her first time, he humiliates her for his cruel new lover. Then his older brother Evan returns and offers to coach her, but his lessons come with a bite.",
    "genres": [
      "Paranormal",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/905c0d7ec13c6489.webp",
    "episodes": 16,
    "viewCount": 21360,
    "likeCount": 2137
  },
  {
    "slug": "the-champ-is-back-197",
    "title": "The Champ Is Back",
    "description": "He gave up everything for love. She threw him away. Now the man she never valued is becoming the champion everyone wants.",
    "genres": [
      "Revenge",
      "Second Chance"
    ],
    "poster": "/site-assets/514aa44d2dfea04c.webp",
    "episodes": 30,
    "viewCount": 5687804,
    "likeCount": 12828
  },
  {
    "slug": "the-wife-he-forgot-to-want-202",
    "title": "The Wife He Forgot to Want",
    "description": "Married into a global empire, laughed at by an entire room. She left broken. She returns unstoppable — and he finally sees what he almost lost.",
    "genres": [
      "Revenge",
      "Contract Marriage"
    ],
    "poster": "/site-assets/ff454026b1ecc6fc.webp",
    "episodes": 34,
    "viewCount": 2710883,
    "likeCount": 9698
  },
  {
    "slug": "viking-vengeance-212",
    "title": "Viking Vengeance",
    "description": "A Viking princess will risk her crown, her heart, and her life to claim the future that was stolen from her.",
    "genres": [
      "Revenge",
      "Second Chance",
      "Fantasy",
      "Strong Heroine"
    ],
    "poster": "/site-assets/f26f6387772ef84d.webp",
    "episodes": 62,
    "viewCount": 4883552,
    "likeCount": 13577
  },
  {
    "slug": "after-love-231",
    "title": "After Love",
    "description": "A devoted housewife trapped in a toxic, cheating marriage finally walks away and resurrects the music career she gave up for love. As she rises from invisible wife to global star, success becomes freedom—and the ultimate revenge.",
    "genres": [
      "Female lead",
      "Second Chance",
      "Revenge"
    ],
    "poster": "/site-assets/bc99db41764dea2a.webp",
    "episodes": 21,
    "viewCount": 50297,
    "likeCount": 1278
  },
  {
    "slug": "the-shoguns-secret-weapon-232",
    "title": "The Shogun's Secret Weapon",
    "description": "When Shogun Masanori is assassinated, legendary warrior Kage-Yari hides as a servant to guard his crippled heir. As rival clans close in, she must fight in a brutal tournament without revealing her true identity.",
    "genres": [
      "Hidden Identity",
      "Revenge"
    ],
    "poster": "/site-assets/3b4c6e00257c3898.webp",
    "episodes": 50,
    "viewCount": 4633520,
    "likeCount": 5543
  },
  {
    "slug": "secret-queen-2287",
    "title": "Secret Queen",
    "description": "She was cast out as a disgraced bride with nowhere to turn. He is the king who takes her in — and can't stop watching her. Neither expects her husband's return to change everything.",
    "genres": [
      "Hidden Identity"
    ],
    "poster": "/site-assets/b3870a7fc690ceb5.webp",
    "viewCount": 98700
  },
  {
    "slug": "spartan-bloodline-245",
    "title": "Spartan Bloodline",
    "description": "When a fire nearly kills his commander's son, a grieving slave swaps the boy for his own dying child — and raises him as a weapon of revenge. Twenty years later, 'Drakon' claws his way toward the family that doesn't know he's already theirs.",
    "genres": [
      "Hidden Identity",
      "Revenge",
      "Against All Odds",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/094a045f7b60e201.webp",
    "episodes": 50,
    "viewCount": 1813214,
    "likeCount": 2208
  },
  {
    "slug": "my-billionaire-country-star-282",
    "title": "My Billionaire Country Star",
    "description": "A secret record label heiress catches her fiancé cheating, then agrees to a contract marriage with America's biggest country star. Both have something to win from his ruthless family, but the fake vows are turning into something real.",
    "genres": [
      "Contract Marriage",
      "Revenge",
      "Hidden Identity",
      "Billionaire"
    ],
    "poster": "/site-assets/52bebab7894b8eb4.webp",
    "episodes": 15,
    "viewCount": 55038,
    "likeCount": 1940
  },
  {
    "slug": "body-double-313",
    "title": "Body Double",
    "description": "A fearless Hollywood stuntwoman learns the cold studio CEO in her bed is engaged to her half sister. When her stable burns to the ground, she stops being anyone's double and goes after everything they took: his heart, their merger, their name.",
    "genres": [
      "Revenge",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/1fc3da3ef57b67ea.webp",
    "episodes": 15,
    "viewCount": 19856,
    "likeCount": 1986
  },
  {
    "slug": "the-diamond-he-threw-away-311",
    "title": "The Diamond He Threw Away",
    "description": "Ava Whitmore secretly designs her family's diamond empire while her half-sister takes the credit. Her billionaire bodyguard Liam loves the girl who saved him from a fire, believing it was Bella. It was Ava, and she just agreed to marry another man.",
    "genres": [
      "Revenge",
      "Hidden Identity"
    ],
    "poster": "/site-assets/8a514349c001b367.webp",
    "episodes": 15,
    "viewCount": 37124,
    "likeCount": 2198
  },
  {
    "slug": "get-off-my-private-jet-326",
    "title": "Get Off My Private Jet",
    "description": "A billionaire flies her own private jet posing as a junior admin. A coworker given a free ride tells his snobbish family the jet is his, and they humiliate the quiet girl in the corner, never guessing who really owns the plane.",
    "genres": [
      "Billionaire",
      "Hidden Identity",
      "Strong Heroine",
      "Revenge"
    ],
    "poster": "/site-assets/e5ae32f30adee2eb.webp",
    "episodes": 15,
    "viewCount": 39294,
    "likeCount": 2346
  },
  {
    "slug": "the-hospitals-forgotten-founder-342",
    "title": "The Hospital's Forgotten Founder",
    "description": "A retired heart surgeon brings her grandson in for an urgent transplant, only to see his operating room handed to a rich donor. Humiliated as a poor grandma, she quietly returns to the hospital empire she built to destroy those responsible.",
    "genres": [
      "Revenge",
      "Hidden Identity"
    ],
    "poster": "/site-assets/c8087159fefeaffc.webp",
    "episodes": 15,
    "viewCount": 12367,
    "likeCount": 1102
  },
  {
    "slug": "the-bodyguard-he-underestimated-353",
    "title": "The Bodyguard He Underestimated",
    "description": "A legendary bodyguard retired to marry and secretly built her husband's security empire. When his first love moves in and takes her place, she walks out and enters a billionaire's security games without revealing who she is.",
    "genres": [
      "Hidden Identity",
      "Revenge"
    ],
    "poster": "/site-assets/853a8e87d9f36108.webp",
    "episodes": 15,
    "viewCount": 37148,
    "likeCount": 2677
  },
  {
    "slug": "invisible-no-more-358",
    "title": "Invisible No More",
    "description": "Discarded by the school star who secretly loves her sister, an overlooked girl faces a devastating heartbreak alone. But when a mysterious music producer discovers her raw voice, she turns her deepest betrayal into an unstoppable rise to stardom.",
    "genres": [
      "Revenge",
      "Female lead",
      "Toxic Relationship"
    ],
    "poster": "/site-assets/997133f65bfd14c9.webp",
    "episodes": 17,
    "viewCount": 36841,
    "likeCount": 1698
  },
  {
    "slug": "room-service-193",
    "title": "Room Service",
    "description": "An unexpected pregnancy binds a struggling young woman to an icy billionaire whose heart may be the hardest prize of all.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/b7b76b874c30218b.webp",
    "episodes": 164,
    "viewCount": 118959804,
    "likeCount": 64314
  },
  {
    "slug": "breaking-the-bro-code-194",
    "title": "Breaking the Bro Code",
    "description": "She swore she'd never fall for her brother's rival. But some promises are made to be broken. A forbidden romance that will leave you breathless.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/a5bbe7985112d453.webp",
    "episodes": 20,
    "viewCount": 1595170,
    "likeCount": 6461
  },
  {
    "slug": "blind-vows-2227",
    "title": "Blind Vows",
    "description": "A blind tycoon and a reluctant bride are drawn into a dangerous love where passion, power and secrets intertwine.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/f9e6c93d7274642c.webp",
    "viewCount": 5400000
  },
  {
    "slug": "step-lovers-2240",
    "title": "Step-Lovers",
    "description": "She just swore to hate the most sought-after young man in the city — only to discover he's her new stepbrother. Now they share a secret, a hatred turning into dangerous attraction, and six months to decide which one wins.",
    "genres": [
      "Forbidden Romance"
    ],
    "poster": "/site-assets/fd0f00f4e8dd5242.webp",
    "viewCount": 1000000
  },
  {
    "slug": "bound-by-my-author-209",
    "title": "Bound By My Author",
    "description": "She’s a married waitress with nothing to lose. He’s a billionaire author who can’t write without her. But as Mason turns Lily into his muse, their forbidden attraction becomes the one story neither of them can control.",
    "genres": [
      "Romance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/2c44acd8a3b14a47.webp",
    "episodes": 15,
    "viewCount": 752718,
    "likeCount": 6496
  },
  {
    "slug": "the-cruise-empires-final-boss-214",
    "title": "The Cruise Empire's Final Boss",
    "description": "A cruise heiress marries a mysterious stranger for revenge on her cheating husband. Both are hiding who they really are. Neither believes the other's wild claims. But behind the lies, something real starts to grow.",
    "genres": [
      "Romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/1be16a7021f63aba.webp",
    "episodes": 109,
    "viewCount": 16963306,
    "likeCount": 28546
  },
  {
    "slug": "obsessed-in-paradise-2216",
    "title": "Obsessed in Paradise",
    "description": "Michelle escapes to a tropical paradise—and falls for the one man she should never touch: her best friend’s father.\n    Every stolen kiss pulls them deeper into a seductive web of desire, betrayal, and danger.\n    In paradise, temptation has a price.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/712f3a9ba7e03b8b.webp",
    "viewCount": 4500000
  },
  {
    "slug": "outrider-220",
    "title": "Outrider",
    "description": "Outrider follows Robin, a guilt-ridden superhero who hides his identity after failing to save his parents. When Eve pulls him back into the fight against an alien invasion, he must rediscover his purpose—and his will to live.",
    "genres": [
      "Romance",
      "Hidden Identity",
      "Fantasy"
    ],
    "poster": "/site-assets/cd4b78f660c967fb.webp",
    "episodes": 53,
    "viewCount": 5941348,
    "likeCount": 13570
  },
  {
    "slug": "accidentally-married-my-boss-221",
    "title": "Accidentally Married My Boss",
    "description": "She hates billionaires. He hides behind an ordinary life because he fears gold diggers. After accidentally marrying her own boss, they find the love they've always wanted—until the truth threatens to destroy it.",
    "genres": [
      "Romance",
      "CEO",
      "Rom-Com"
    ],
    "poster": "/site-assets/8750f0ac347e174b.webp",
    "episodes": 70,
    "viewCount": 4726124,
    "likeCount": 10909
  },
  {
    "slug": "her-naked-muse-227",
    "title": "Her Naked Muse",
    "description": "Young aspiring artist Sasha Wren lands the opportunity of a lifetime with celebrated painter Vivienne Sorel. But inside Vivienne’s seductive world of art, desire and control, Sasha discovers that becoming a muse may change far more than her work.",
    "genres": [
      "Romance",
      "Forbidden Romance",
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/a93bee60adca4be6.webp",
    "episodes": 48,
    "viewCount": 3330451,
    "likeCount": 5392
  },
  {
    "slug": "the-hidden-dragon-236",
    "title": "The Hidden Dragon",
    "description": "Betrayed and murdered by her own sister, Princess Jia gets a second chance at life. This time, she rejects a prince and chooses a poor miner, unaware he is the legendary Dragon King.",
    "genres": [
      "Hidden Identity",
      "Romance"
    ],
    "poster": "/site-assets/36dcb4665b75be32.webp",
    "episodes": 19,
    "viewCount": 67275,
    "likeCount": 1521
  },
  {
    "slug": "the-five-star-final-boss-237",
    "title": "The Five-Star Final Boss",
    "description": "Dumped by her cheating husband on their anniversary, secret hotel heiress Ava fake-marries a runaway rock star. Both hide their fortunes. Neither believes the other. Until they crash the gala and bring her ex to his knees.",
    "genres": [
      "Contract Marriage",
      "Hidden Identity",
      "Romance"
    ],
    "poster": "/site-assets/cbd873899dc78006.webp",
    "episodes": 20,
    "viewCount": 381434,
    "likeCount": 2506
  },
  {
    "slug": "fated-to-the-empires-king-238",
    "title": "Fated To The Empire’s King",
    "description": "Nine days to the coronation. A blindfolded encounter throws maid Julia into the arms of scarred general Gaius. One forbidden touch reignites a dangerous memory- and a child's secret that could tear Rome apart.",
    "genres": [
      "Romance",
      "Second Chance"
    ],
    "poster": "/site-assets/1f9986b0ba05325b.webp",
    "episodes": 20,
    "viewCount": 178949,
    "likeCount": 1738
  },
  {
    "slug": "becoming-my-masters-muse-239",
    "title": "Becoming My Master’s Muse",
    "description": "A dark proposition is her only hope: surrender her body as a submissive muse to a predatory artist to fund her brother's transplant. But between wax, silk restraints, and dangerous games, she starts craving the woman who controls her.",
    "genres": [
      "Double Lives and Dark Secrets",
      "Forbidden Romance",
      "Romance"
    ],
    "poster": "/site-assets/9b8eb4ee7eebb268.webp",
    "episodes": 20,
    "viewCount": 138468,
    "likeCount": 1313
  },
  {
    "slug": "dress-code-253",
    "title": "Dress Code",
    "description": "Fired by her icy billionaire boss, an aspiring designer discovers his child is growing inside her. Forced into his luxury penthouse to guard his heir, she battles their forbidden sparks and the deadly lie holding them together.",
    "genres": [
      "Against All Odds",
      "Billionaire",
      "Romance",
      "Fake Marriages"
    ],
    "poster": "/site-assets/764e60b9465c4a2c.webp",
    "episodes": 20,
    "viewCount": 102315,
    "likeCount": 1799
  },
  {
    "slug": "swipe-to-forever-224",
    "title": "Swipe to Forever",
    "description": "To keep her brother sober, Emma enters a contract marriage with a stranger she’s never met. After landing her dream job, she falls for Alex, her irresistible new boss, never realizing he’s her husband, as they fight a forbidden romance.",
    "genres": [
      "Contract Marriage",
      "Against All Odds",
      "Rom-Com"
    ],
    "poster": "/site-assets/960c05471d6892d2.webp",
    "episodes": 59,
    "viewCount": 4064504,
    "likeCount": 13768
  },
  {
    "slug": "my-fair-texan-262",
    "title": "My Fair Texan",
    "description": "After Liz catches her boyfriend cheating with her best friend, she kisses a stranger for revenge—only to learn he’s the billionaire behind her hotel. When he hires her, one impulsive kiss turns into a romance her enemies will do anything to destroy.",
    "genres": [
      "CEO",
      "Female lead",
      "Rom-Com"
    ],
    "poster": "/site-assets/0a2005dbd924f563.webp",
    "episodes": 20,
    "viewCount": 60519,
    "likeCount": 2141
  },
  {
    "slug": "my-poor-husband-is-the-future-king-314",
    "title": "My Poor Husband Is The Future King",
    "description": "A sharp tongued peasant girl smashes a pie into the face of the wrong man. He's the crown prince, and the dying king orders them married. To learn if she can love him without the crown, the prince poses as a simple soldier.",
    "genres": [
      "Hidden Identity",
      "Rom-Com"
    ],
    "poster": "/site-assets/436bfdc7148c2d7f.webp",
    "episodes": 15,
    "viewCount": 35129,
    "likeCount": 1781
  },
  {
    "slug": "my-broke-husband-owns-vegas-327",
    "title": "My Broke Husband Owns Vegas",
    "description": "Heiress Nia Bellamy must marry by morning or lose her family's Vegas hotel. She weds a broke baccarat dealer in a neon chapel. Her family humiliates him, never guessing Nick Sterling secretly owns the biggest casino empire on the Strip.",
    "genres": [
      "Billionaire",
      "Hidden Identity",
      "Contract Marriage",
      "Rom-Com"
    ],
    "poster": "/site-assets/adab925a7cef342f.webp",
    "episodes": 15,
    "viewCount": 12612,
    "likeCount": 1262
  },
  {
    "slug": "breaking-news-119",
    "title": "Breaking News",
    "description": "She was a virgin. He was her ruthless boss. Now, a medical error has tied them together forever. Summer is about to learn that in Benji Banks’ world, secrets don't just stay buried—they change everythingֿ",
    "genres": [
      "Against All Odds",
      "Billionaire",
      "Rom-Com"
    ],
    "poster": "/site-assets/f95c1c1f7f056483.webp",
    "episodes": 68,
    "viewCount": 26713621,
    "likeCount": 53995
  },
  {
    "slug": "keys-to-my-heart-25",
    "title": "Keys to My Heart",
    "description": "When small-town waitress Sophie Baker reunites with her high school sweetheart—now a rising country music star—she must hide the truth: that her 7-year-old daughter is his child. As fame, lies, and betrayal swirl around them, their forbidden love is reignited, sparking scandal and danger.",
    "genres": [
      "Romance",
      "Against All Odds",
      "Rom-Com"
    ],
    "poster": "/site-assets/b0805d6bca718c5b.webp",
    "episodes": 66,
    "viewCount": 32841500,
    "likeCount": 86993
  },
  {
    "slug": "marrying-a-prisoner-2082",
    "title": "Marrying a Prisoner",
    "description": "On a mission to fulfill her father's last wish against all odds, a kind-hearted nurse unexpectedly finds herself in a fake marriage with a rugged ex-con — only to be swept into a thrilling romance with a seemingly perfect man, who is secretly a powerful billionaire.",
    "genres": [
      "Hidden Identity"
    ],
    "poster": "/site-assets/4055000aedfb46b3.webp",
    "viewCount": 8900000
  },
  {
    "slug": "against-all-odds-175",
    "title": "Against All Odds",
    "description": "Forced to leave the man she loves while secretly pregnant, Sarah spends a decade raising their son alone—until fate brings them back together.",
    "genres": [
      "Romance",
      "Against All Odds",
      "Rom-Com"
    ],
    "poster": "/site-assets/8c75a9fdc93b0240.webp",
    "episodes": 59,
    "viewCount": 8943154,
    "likeCount": 20065
  },
  {
    "slug": "papa-dont-destroy-my-home-205",
    "title": "Papa, Don't Destroy My Home",
    "description": "He believes his daughter died five years ago. He’s wrong. When the billionaire returns to the island where he lost her, he is about to destroy her new home—without realizing that the wild girl fighting against him is his daughter, who survived and was raised by wolves. Now father and daughter are going to war, before either of them discovers the truth.",
    "genres": [
      "Tearjerker",
      "Second Chance"
    ],
    "poster": "/site-assets/5e077aaaaa2fb9be.webp",
    "episodes": 21,
    "viewCount": 122482,
    "likeCount": 1693
  },
  {
    "slug": "love-beyond-the-wild-2231",
    "title": "Love Beyond The Wild",
    "description": "After disappearing in the jungle as a child, Rose is raised by wolves, unaware that her powerful family never stopped searching for her. As love, secrets, and ambition collide, she must choose between the only home she's ever known and the family fate has been leading her back to.",
    "genres": [
      "Tearjerker"
    ],
    "poster": "/site-assets/2e56613a2c3e76ae.webp",
    "viewCount": 1200000
  },
  {
    "slug": "rodeo-girl-244",
    "title": "Rodeo Girl",
    "description": "Rodeo queen Jessie is framed for fraud by the fiancé who sold their baby and told her the child died. Years later, she's hired as nanny to a little girl who looks right through her — for a father hunting the woman he can't forget.",
    "genres": [
      "Second Chance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/78da6d53dcc44df4.webp",
    "episodes": 15,
    "viewCount": 276310,
    "likeCount": 2000
  },
  {
    "slug": "love-fire-and-dragons-2274",
    "title": "Love, Fire and Dragons",
    "description": "After eight years at war, Prince Chris returns home to find the woman he once loved sentenced to death — and a daughter he never knew existed. With Queen Maggie's iron grip tightening and young Zoe's powers impossible to hide, Chris must choose between the crown he was born to wear and the family he was never meant to have.",
    "genres": [
      "Second Chance",
      "Against All Odds",
      "Fantasy"
    ],
    "poster": "/site-assets/ab6367c0ce7e40bc.webp",
    "episodes": 155,
    "viewCount": 92701,
    "likeCount": 2366
  },
  {
    "slug": "out-of-sight-374",
    "title": "Out Of Sight",
    "description": "Eddie thought he was leaving it all behind… until secrets, betrayal, and fire changed everything. One love. One unforgettable story.",
    "genres": [
      "Revenge",
      "Second Chance"
    ],
    "poster": "/site-assets/48f6e5bc1b5c46e1.webp",
    "episodes": 30,
    "viewCount": 161617,
    "likeCount": 1724
  },
  {
    "slug": "love-in-the-air-124",
    "title": "Love in the Air",
    "description": "Trapped in a suffocating, loveless union for three years, Joyce’s world fractures on their anniversary night when she discovers the man she still loved locked in a passionate kiss with another woman. In a storm of heartbreak, her desperate flight ends in a catastrophic car crash that erases her recollection of the past three years. As she readies herself to rebuild her life and career far from the husband she no longer recognizes, Hank undergoes a shocking transformation—suddenly devoted, tender, and relentless in his campaign to reclaim her heart. Now, Joyce stands at a crossroads: trust the man who’s become a perfect stranger *and* a familiar ghost, or risk uncovering a past so painful it might destroy her hope for happiness. Will her fractured memories hold the key to truth… or trap her in a lie?",
    "genres": [
      "Contract Marriage",
      "Second Chance"
    ],
    "poster": "/site-assets/4f95c2b659e59cfc.webp",
    "episodes": 64,
    "viewCount": 5444015,
    "likeCount": 8244
  },
  {
    "slug": "one-week-until-my-heart-forgets-130",
    "title": "One Week Until My Heart Forgets",
    "description": "When Hector realized that Shannon truly no longer loved him, he was overwhelmed with grief. Desperate to hold onto something, anything that reminded him of their past together, he turned to their shared memories. He replayed every moment they had spent together, from their first meeting to their last argument. He relived the love they had shared, the pain they had endured, and the hope they had held onto. But no matter how hard he tried, he couldn't bring her back.",
    "genres": [
      "Romance",
      "Second Chance"
    ],
    "poster": "/site-assets/0d1ba012be310282.webp",
    "episodes": 43,
    "viewCount": 260722,
    "likeCount": 2991
  },
  {
    "slug": "the-maid-did-it-143",
    "title": "The Maid Did It",
    "description": "When Brittany, a maid in a billionaire’s mansion, watches her billionaire boss suddenly drop dead during dinner, his vicious family frames her for murder. To survive, she must expose the real killer before she’s next.",
    "genres": [
      "Romance",
      "Second Chance"
    ],
    "poster": "/site-assets/c40226ea6d74f19f.webp",
    "episodes": 63,
    "viewCount": 3489811,
    "likeCount": 15207
  },
  {
    "slug": "the-maid-and-the-ice-prince-2141",
    "title": "The Maid And The Ice Prince",
    "description": "Nina, a maid in a billionaire’s estate, reunites with her first love, Tony—now the hockey league’s hottest star—but their forbidden romance could cost them everything.",
    "genres": [
      "Second Chance"
    ],
    "poster": "/site-assets/90110cde8602a40a.webp",
    "viewCount": 3800000
  },
  {
    "slug": "bound-by-fire-2150",
    "title": "Bound by Fire",
    "description": "After eight years at war, Prince Chris returns home to find the woman he once loved sentenced to death — and a daughter he never knew existed. With Queen Maggie's iron grip tightening and young Zoe's powers impossible to hide, Chris must choose between the crown he was born to wear and the family he was never meant to have.",
    "genres": [
      "Second Chance"
    ],
    "poster": "/site-assets/cd117ecd3af0bb04.webp",
    "viewCount": 22000000
  },
  {
    "slug": "bittersweet-symphony-180",
    "title": "Bittersweet Symphony",
    "description": "Eddie thought he was leaving it all behind… until secrets, betrayal, and fire changed everything. One love. One unforgettable story.",
    "genres": [
      "Revenge",
      "Second Chance"
    ],
    "poster": "/site-assets/99188227e09dc55e.webp",
    "episodes": 104,
    "viewCount": 14916655,
    "likeCount": 24463
  },
  {
    "slug": "he-saved-his-secret-baby-289",
    "title": "He Saved His Secret Baby",
    "description": "To save her dying son, a desperate mother must beg her bitter billionaire ex for help. He never knew she was pregnant, and blinded by heartbreak and his upcoming wedding, he dismisses her cries as nothing but a cruel, greedy scam.",
    "genres": [
      "Secret Baby",
      "Strong Heroine",
      "Billionaire"
    ],
    "poster": "/site-assets/fe377daf922e7860.webp",
    "episodes": 18,
    "viewCount": 29704,
    "likeCount": 2971
  },
  {
    "slug": "his-forbidden-muse-203",
    "title": "His Forbidden Muse",
    "description": "Hired to inspire his darkest romance, she becomes the heroine of her own. But her past won't let her go.",
    "genres": [
      "Strong Heroine"
    ],
    "poster": "/site-assets/8ce190f678be5512.webp",
    "episodes": 21,
    "viewCount": 2312847,
    "likeCount": 5132
  },
  {
    "slug": "the-return-of-jupiters-lost-heir-2261",
    "title": "The Return Of Jupiter’s Lost Heir",
    "description": "Raised far from the Capitol, Aurelia has always known she was different. Armed with mysterious powers and questions about her past, she enters a ruthless world of gods and warriors—where discovering who she truly is could change everything.",
    "genres": [
      "Female lead"
    ],
    "poster": "/site-assets/dc56aa73c178ae6f.webp",
    "viewCount": 1000000
  },
  {
    "slug": "taming-the-four-spirits-233",
    "title": "Taming The Four Spirits",
    "description": "At an enchanted academy where spirit animals define your power, outcast Mia’s mysterious spirit catches the attention of the school’s most powerful boy, and their rivalry sparks into something unexpected.",
    "genres": [
      "Enemies to Lovers",
      "Strong Heroine"
    ],
    "poster": "/site-assets/bb3e9e2aa04183f5.webp",
    "episodes": 57,
    "viewCount": 4608038,
    "likeCount": 14558
  },
  {
    "slug": "bound-by-blood-252",
    "title": "Bound By Blood",
    "description": "Sent as a hostage to die for a family that despises her, Elowen has until an hourglass runs dry to spare her kingdom — and finds herself falling for the very prince sworn to destroy it.",
    "genres": [
      "Enemies to Lovers",
      "Strong Heroine"
    ],
    "poster": "/site-assets/7ca27fad2b530675.webp",
    "episodes": 21,
    "viewCount": 27916,
    "likeCount": 2792
  },
  {
    "slug": "rejected-omega-awakened-queen-263",
    "title": "Rejected Omega, Awakened Queen",
    "description": "Framed by her treacherous sister and cast out by her pack as a wolfless Omega, Sienna escapes execution by fleeing into enemy territory. Captured by a ruthless rival Alpha, she must hide that her dormant primordial Lycan queen has just awakened.",
    "genres": [
      "Female lead",
      "Enemies to Lovers",
      "Strong Heroine"
    ],
    "poster": "/site-assets/b6789d5f812a6bef.webp",
    "episodes": 16,
    "viewCount": 47973,
    "likeCount": 1856
  },
  {
    "slug": "academy-of-lies-2113",
    "title": "Academy of Lies",
    "description": "Mia enters an elite arts academy determined to hide that she’s the daughter of dance legend Olivia Campbell. But when another girl steals her identity, takes her spotlight, and turns her life into a nightmare, Mia must fight back for her name, her talent, and her place on the stage.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/d74b50d3fce8c1ab.webp",
    "viewCount": 4000000
  },
  {
    "slug": "my-bestie-is-the-superstar-queen-2148",
    "title": "My Bestie Is The Superstar Queen",
    "description": "She came back disguised as a cleaner. But when her best friend’s life starts falling apart and her old bullies haven’t changed, staying hidden is no longer an option.",
    "genres": [
      "Hidden Identity"
    ],
    "poster": "/site-assets/shortical-174-poster.webp",
    "viewCount": 3600000
  },
  {
    "slug": "plus-one-264",
    "title": "Plus One",
    "description": "On the verge of jumping after her husband's affair, a devastated wife is dared by a handsome window cleaner to use her anniversary tickets instead. When her ex appears at the resort, her devoted companion defends her, hiding his billionaire empire.",
    "genres": [
      "Hidden Identity",
      "Billionaire",
      "Sweet Romance"
    ],
    "poster": "/site-assets/af8db0abb64ff0c3.webp",
    "episodes": 15,
    "viewCount": 332394,
    "likeCount": 1591
  },
  {
    "slug": "oh-no-i-fell-for-my-sons-best-friend-277",
    "title": "OH NO! I Fell For My Son's Best Friend",
    "description": "After catching her husband cheating with his young assistant, heartbroken Joanna gets physically drawn to a mysterious young man in an alley. The next morning, he walks into her home: her son's best friend. And he isn't letting her go.",
    "genres": [
      "Romance",
      "Forbidden Romance",
      "Female lead",
      "Toxic Relationship"
    ],
    "poster": "/site-assets/aba189f95cd3fae2.webp",
    "episodes": 16,
    "viewCount": 21600
  },
  {
    "slug": "bound-by-the-alphas-chain-2247",
    "title": "Bound by the Alpha’s Chain",
    "description": "A steamy M/M werewolf romance where forbidden attraction turns into dangerous obsession. At an elite academy ruled by Alphas, Kai and Reagan must navigate desire, rivalry and a ruthless world divided by status. ",
    "genres": [
      "Forbidden Romance"
    ],
    "poster": "/site-assets/deb55bd0dc25e972.webp",
    "viewCount": 4500000
  },
  {
    "slug": "the-alpha-prince-is-my-wolf-baby-daddy-290",
    "title": "The Alpha Prince Is My Wolf Baby Daddy",
    "description": "Thea, a poor young woman, discovers that one forbidden night with a mysterious stranger left her pregnant by Silverfang’s most powerful Alpha. With the woman he’s expected to marry determined to tear them apart, can their love survive the odds?",
    "genres": [
      "Forbidden Romance",
      "Werewolf / shifter romance"
    ],
    "poster": "/site-assets/02636456f9f77297.webp",
    "episodes": 15,
    "viewCount": 73949,
    "likeCount": 2344
  },
  {
    "slug": "my-lost-daughter-chose-my-alpha-292",
    "title": "My Lost Daughter Chose My Alpha",
    "description": "Jessica has searched eight years for the daughter taken from her. When she saves a wolf pup who begs her to marry her dad, she weds a humble forest ranger, unaware he's Moncrest's hidden Alpha and the girl may be her own child.",
    "genres": [
      "Werewolf / shifter romance",
      "Lost and Found"
    ],
    "poster": "/site-assets/229e43d41ca93385.webp",
    "episodes": 17,
    "viewCount": 47032,
    "likeCount": 2800
  },
  {
    "slug": "my-boyfriends-dad-is-my-fated-mate-321",
    "title": "My Boyfriend's Dad Is My Fated Mate",
    "description": "Drugged on her boyfriend's birthday, a human vet student escapes into the woods and falls into the arms of a stranger who claims her as his fated mate. He's the Alpha of the werewolf pack and her boyfriend's father.",
    "genres": [
      "Werewolf / shifter romance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/3cd6dc80ec7cb1d9.webp",
    "episodes": 15,
    "viewCount": 26211,
    "likeCount": 2595
  },
  {
    "slug": "the-alpha-kings-hidden-daughter-343",
    "title": "The Alpha King's Hidden Daughter",
    "description": "The Alpha King's secret daughter gave up her crown to live as a rankless wolf beside her husband Rhys. When he leaves her for another woman and his family throws her out, she returns under a false name as CEO, and he is waiting in her boardroom.",
    "genres": [
      "Werewolf / shifter romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/b39cd88c88dbaf3a.webp",
    "episodes": 16,
    "viewCount": 21669,
    "likeCount": 2167
  },
  {
    "slug": "blood-lines-380",
    "title": "Blood Lines",
    "description": "Tina, the rebellious daughter of a powerful werewolf pack’s Alpha, is desperate to break free from her father’s control and the strict rules governing her life. When Byron, a powerful and dangerously attractive werewolf, is assigned to protect her, their opposing personalities quickly clash, sparking an undeniable attraction. Determined to resist anyone telling her what to do, Tina constantly challenges Byron, while he secretly helps her discover and master her own wolf powers. But as their connection deepens, Byron begins to suspect that Tina is his fated mate - the one woman he can never claim without betraying his Alpha. Torn between his loyalty to her father and a bond neither can resist, Byron and Tina must choose between following the rules of the pack or risking everything to be together.",
    "genres": [
      "Forbidden Romance",
      "Werewolf / shifter romance"
    ],
    "poster": "/site-assets/shortical-380-poster.webp",
    "episodes": 20,
    "viewCount": 48583,
    "likeCount": 1530
  },
  {
    "slug": "after-divorce-i-become-hybrid-alphas-luna-65",
    "title": "After Divorce I Become Hybrid Alpha's Luna",
    "description": "Exiled by her trusted Alpha Alex, Luna Vanessa reunites with her first love Damon, the rogue wolf &demon hybrid Alpha. Together, they navigate through a world made of forbidden desires and power struggles, going on a journey to reclaim their stolen fates.",
    "genres": [
      "Romance",
      "Forbidden Romance",
      "Werewolf / shifter romance"
    ],
    "poster": "/site-assets/shortical-65-poster.webp",
    "episodes": 60,
    "viewCount": 995461,
    "likeCount": 1618
  },
  {
    "slug": "alpha-of-shadows-the-queen-returns-133",
    "title": "Alpha of Shadows: The Queen Returns",
    "description": "Former Silvermoon Alpha Ada hides as a healer to protect her unawakened daughter Daisy. When Daisy is bullied and abducted by the ruthless Knight family, Ada must unleash her dormant Alpha power. As she confronts betrayal, wolfsbane plots, and a shocking truth—Daisy’s father is Darkmoon Alpha Rex—will Ada save her daughter, end the pack war, and embrace her destiny?",
    "genres": [
      "Revenge",
      "Hidden Identity",
      "Werewolf / shifter romance"
    ],
    "poster": "/site-assets/shortical-133-poster.webp",
    "episodes": 52,
    "viewCount": 1082655,
    "likeCount": 3919
  },
  {
    "slug": "owned-by-the-wolf-2250",
    "title": "Owned by the Wolf",
    "description": "Sold to save her father, Sarah becomes the Alpha's bride. Fear turns into an unforgettable romance.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/9d640391e4610df1.webp",
    "viewCount": 27200000
  },
  {
    "slug": "love-and-open-marriage-96",
    "title": "Love & Open Marriage",
    "description": "At a secret swingers club, a betrayed wife meets a masked billionaire — and one forbidden night changes everything.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/shortical-96-poster.webp",
    "episodes": 54,
    "viewCount": 12265041,
    "likeCount": 38415
  },
  {
    "slug": "from-trailer-park-to-mansion-2214",
    "title": "From Trailer Park to Mansion",
    "description": "Casey is tricked into marrying Dylan, a secretly wealthy man hiding in a trailer park. Casey is tricked into marrying Dylan, a secretly wealthy man hiding in a trailer park. While navigating a manipulative teacher obsessed with Dylan and his agoraphobic daughter's mistrust, she fights to prove she belongs- and falls in love.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/shortical-2214-poster.webp",
    "viewCount": 9200000
  },
  {
    "slug": "his-bride-by-bet-2118",
    "title": "His Bride by Bet",
    "description": "When a high-stakes poker bet ends in unthinkable betrayal, innocent Ellie Evans becomes the unwilling bride of Mark Danahil, Las Vegas's most ruthless mafia boss. Trapped in his deadly, glamorous world, she refuses to surrender her soul—igniting a dangerous, intoxicating battle of wills with the devil himself.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/shortical-162-poster.webp",
    "viewCount": 14300000
  },
  {
    "slug": "step-aside-the-chairman-is-here-2101",
    "title": "Step Aside, The Chairman is Here",
    "description": "Noah is secretly the chairman of the world’s richest investment firm. Unaware of his true identity, his girlfriend Donna dumps him, believing he’s just a penniless loser. After a sudden contract marriage with powerful lawyer Ellie White, Noah uses his hidden empire to protect her—and make his ex regret throwing him away.",
    "genres": [
      "Hidden Identity"
    ],
    "poster": "/site-assets/shortical-131-poster.webp",
    "viewCount": 16900000
  },
  {
    "slug": "off-limits-2156",
    "title": "Off Limits",
    "description": "A forbidden love begins where trust is the most dangerous thing to give. Anna Colombo is trying to build a life beyond her father’s powerful world, until fate puts her under the protection of Chris Moratti — the one man she should never fall for. Between buried secrets, dangerous loyalties, and a past that refuses to stay hidden, their connection becomes impossible to ignore.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/shortical-177-poster.webp",
    "viewCount": 13100000
  },
  {
    "slug": "how-to-fake-date-your-enemy-198",
    "title": "How to Fake Date Your Enemy",
    "description": "A fierce rivalry, undeniable attraction, and one unforgettable summer at a tropical resort where every argument changes everything.",
    "genres": [
      "Against All Odds",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/ea9fac56e71ab1df.webp",
    "episodes": 30,
    "viewCount": 4171389,
    "likeCount": 12446
  },
  {
    "slug": "the-stable-girl-and-the-billionaire-2108",
    "title": "The Stable Girl and the Billionaire",
    "description": "Sarah, an illiterate stable girl, becomes pregnant after one forbidden night with Vince Sterling, a returning war hero and the ranch’s successful  heir. Pulled into a world of wealth, legacy, and ruthless enemies, she must survive betrayal and deadly threats as Vince fights to protect her, their baby and the ranch.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/shortical-2106-poster.webp",
    "viewCount": 10800000
  },
  {
    "slug": "his-wife-is-back-and-she-is-stunning-2144",
    "title": "His Wife Is Back And She Is Stunning",
    "description": "A brilliant heiress transforms her body to escape humiliation, only to discover that revenge means nothing if she can’t learn to love herself.",
    "genres": [
      "Revenge"
    ],
    "poster": "/site-assets/shortical-2144-poster.webp",
    "viewCount": 15600000
  },
  {
    "slug": "my-commander-thinks-im-a-boy-206",
    "title": "My Commander Thinks I’m A Boy",
    "description": "Disguised as a male cadet at elite Fort Raven Academy, Sharon must survive brutal training and her ruthless Commander, Cole. As Cole pushes \"Ron\" to the limit, dangerous attraction ignites—threatening her secret and both of their hearts.",
    "genres": [
      "Enemies to Lovers",
      "Female lead"
    ],
    "poster": "/site-assets/750e7ad2ff5fd65d.webp",
    "episodes": 31,
    "viewCount": 2308168,
    "likeCount": 8482
  },
  {
    "slug": "never-betray-a-mafia-heiress-2265",
    "title": "Never Betray A Mafia Heiress",
    "description": "1929 New York. When Anna's gangster husband betrays her for the police commissioner's daughter, he forgets one thing: behind her quiet elegance runs the blood of an Italian mafia dynasty — and she is done being underestimated.",
    "genres": [
      "Betrayal"
    ],
    "poster": "/site-assets/387d4ea415423b74.webp",
    "viewCount": 100900
  },
  {
    "slug": "my-fake-mate-is-the-alpha-i-hate-216",
    "title": "My Fake Mate Is the Alpha I Hate",
    "description": "She hated the Alpha who ruined her life. Now she must pretend to be his mate. A dangerous romance of desire, rivalry, and a wolf awakening.",
    "genres": [
      "Forbidden Romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/ad982874f788b568.webp",
    "episodes": 49,
    "viewCount": 7561890,
    "likeCount": 16486
  },
  {
    "slug": "do-not-disturb-229",
    "title": "Do Not Disturb",
    "description": "Maya accidentally becomes pregnant with a billionaire’s baby. Their arrangement is strictly business, until living together turns into something neither expected",
    "genres": [
      "Against All Odds",
      "Billionaire",
      "Contract Marriage"
    ],
    "poster": "/site-assets/819ce1e41ce4f997.webp",
    "episodes": 59,
    "viewCount": 2495166,
    "likeCount": 3206
  },
  {
    "slug": "foul-play-with-my-brothers-best-friend-152",
    "title": "Foul Play With My Brother's Best Friend",
    "description": "Lu breaks the ultimate rule by falling for her brother’s rival. Now, their explosive chemistry and dark secrets could destroy everyone.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/5515b86689b73fc2.webp",
    "episodes": 67,
    "viewCount": 35285973,
    "likeCount": 63963
  },
  {
    "slug": "lost-and-found-2055",
    "title": "Lost & Found",
    "description": "A broke, grieving woman saves a girl at a luxury beauty company—triggering a fake-family deal, secret identity, romance, and enemies. ",
    "genres": [
      "Against All Odds"
    ],
    "poster": "/site-assets/c8cd66203740c0e2.webp",
    "viewCount": 16700000
  },
  {
    "slug": "no-escape-from-his-vows-183",
    "title": "No Escape From His Vows",
    "description": "During a night shift, veterinarian Scarlett Reed saves a dying man — only to discover he is Leon Volkov, a ruthless mafia boss. After seeing his face, she is forced into a brutal choice: marry him, or lose his protection. Trapped in his dangerous world, Scarlett has thirty days to choose between freedom and the cruel man who has captured her heart.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/2a168936134f97aa.webp",
    "episodes": 63,
    "viewCount": 22979891,
    "likeCount": 38106
  },
  {
    "slug": "rejected-by-the-gods-now-they-regret-215",
    "title": "Rejected By The Gods Now They Regret",
    "description": "They thought Thea would always forgive them. They were wrong. After four gods betray her for Aphrodite, the wounded nymph rejects them all and chooses Ares — the dangerous war god who may be her only salvation.",
    "genres": [
      "Against All Odds"
    ],
    "poster": "/site-assets/10d1c54bfd443bb5.webp",
    "episodes": 20,
    "viewCount": 292111,
    "likeCount": 2864
  },
  {
    "slug": "game-changer-270",
    "title": "Game Changer",
    "description": "Concession worker Lily Carter is publicly humiliated at the stadium she works in — then rescued by Ethan Hayes, the billionaire owner who fathered the twins she's carrying. Now she must find out if he wants her, or only the heirs she carries.",
    "genres": [
      "Against All Odds",
      "Romance",
      "Female lead",
      "Billionaire"
    ],
    "poster": "/site-assets/36d9bf00c507ee8b.webp",
    "episodes": 20,
    "viewCount": 396747,
    "likeCount": 1637
  },
  {
    "slug": "undress-a-billionaire-102",
    "title": "Undress a Billionaire",
    "description": "A young artist loses everything and enters a secretive art studio, where a masked model pulls her into a world of mystery, passion, and danger. A romantic suspense about identity, fate, and the secrets people hide.",
    "genres": [
      "Against All Odds",
      "Romance"
    ],
    "poster": "/site-assets/e762b0fab3254f46.webp",
    "episodes": 53,
    "viewCount": 11779601,
    "likeCount": 40632
  },
  {
    "slug": "haute-couture-empire-243",
    "title": "Haute Couture Empire",
    "description": "The world's most elusive billionaire hides behind a stranger's clothes — until an heiress's midnight marriage proposal changes everything. But the woman he really loved just chose money over him, with no idea who she gave up.",
    "genres": [
      "Billionaire",
      "Contract Marriage"
    ],
    "poster": "/site-assets/52b4b1876c73f352.webp",
    "episodes": 15,
    "viewCount": 531862,
    "likeCount": 2183
  },
  {
    "slug": "snowbound-with-the-patriarch-248",
    "title": "Snowbound with the Patriarch",
    "description": "Dumped by her cheating fiancé mid-blizzard, Mia Lorne stumbles — soaked and humiliated — straight into the lap of Sebastian Von Stein, the ruthless Alpine patriarch. One scorching night at his snowbound chalet, and there's no walking away untouched.",
    "genres": [
      "Billionaire",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/7231fb3bb8b0b300.webp",
    "episodes": 15,
    "viewCount": 1814951,
    "likeCount": 5724
  },
  {
    "slug": "the-titanic-i-chose-a-beggar-over-a-billionaire-271",
    "title": "THE TITANIC - I Chose a Beggar Over a Billionaire",
    "description": "An emotionally driven historical romantic drama set around the maiden voyage of the Titanic, following Kate, a once-privileged young woman whose world collapses when her wealthy fiancé James betrays and publicly rejects her after her family loses everything. Humiliated and stripped of the future she believed was secure, Kate is unexpectedly drawn toward Leonardo, a seemingly ordinary young man whose true connection to wealth and power remains hidden. As class prejudice, jealousy, betrayal, social ambition and forbidden attraction collide aboard the ship, Kate is forced to discover who values her for her status—and who sees her for who she truly is.",
    "genres": [
      "Double Lives and Dark Secrets",
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/cc27e078f39cf74e.webp",
    "episodes": 28,
    "viewCount": 129455,
    "likeCount": 1419
  },
  {
    "slug": "the-christmas-nanny-miracle-275",
    "title": "The Christmas Nanny Miracle",
    "description": "A single mother loses her baby, her home, and her fiancé in one Christmas night. Six years later she's nanny to a billionaire's daughter who feels strangely familiar, falling for her boss while an old enemy threatens to expose her past.",
    "genres": [
      "Billionaire",
      "Romance"
    ],
    "poster": "/site-assets/73f8921867aeab4f.webp",
    "episodes": 28,
    "viewCount": 41349,
    "likeCount": 2585
  },
  {
    "slug": "worlds-no-1-is-my-baby-daddy-322",
    "title": "World's No. 1 Is My Baby Daddy",
    "description": "Desperate to pay for her father's surgery, a physical therapist spends one night with a masked stranger who pays her off and vanishes. A month later she's pregnant and working for the world's number one tennis star, the stranger himself.",
    "genres": [
      "Billionaire",
      "Romance"
    ],
    "poster": "/site-assets/29bce659d51d77b4.webp",
    "episodes": 17,
    "viewCount": 119065,
    "likeCount": 2733
  },
  {
    "slug": "the-cattle-kings-hired-wife-324",
    "title": "The Cattle King's Hired Wife",
    "description": "A tough ranch hand fired from 27 jobs needs money to save her parents' diner. A cattle baron offers her five million dollars to be his wife for a year, but her real job is protecting his silent little daughter from the people around her.",
    "genres": [
      "Contract Marriage",
      "Billionaire"
    ],
    "poster": "/site-assets/6ac58cf089622125.webp",
    "episodes": 15,
    "viewCount": 94109,
    "likeCount": 1905
  },
  {
    "slug": "carrying-my-bosss-baby-122",
    "title": "Carrying My Boss’s Baby",
    "description": "In the company, I was my boss’s secretary, but privately, I was his bed partner.",
    "genres": [
      "CEO",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/70f7d1eba1509e8b.webp",
    "episodes": 96,
    "viewCount": 3531818,
    "likeCount": 1906
  },
  {
    "slug": "ceo-and-the-country-girl-136",
    "title": "CEO & the Country Girl",
    "description": "When her sister betrays her and a ruthless CEO targets her family farm, fiery small-town cowgirl Avery Rogers clashes—and sparks—with Tyler Sinclair, the corporate heir sent to take her land. But as lust and loyalty collide, a small-town cookout—Tyler’s bold bid to save Avery and her father’s legacy—turns enemies into something dangerously close to lovers, and turning their worlds upside down.",
    "genres": [
      "CEO",
      "Hidden Identity"
    ],
    "poster": "/site-assets/9ad68219c0da7cdc.webp",
    "episodes": 59,
    "viewCount": 1825582,
    "likeCount": 9545
  },
  {
    "slug": "falling-for-a-superstar-2-138",
    "title": "Falling for a Superstar 2",
    "description": "After a perfect year of marriage, Austin and Rachel's lives are shattered when his vengeful ex-costar Amanda is released from prison—claiming she’s his real wife. Thrust into a public “divorce” while the cameras roll on a blockbuster film, Austin and Rachel uncover secrets that could tear them apart forever… or make them fall in love all over again.",
    "genres": [
      "Romance",
      "CEO"
    ],
    "poster": "/site-assets/a0174743c41aec5f.webp",
    "episodes": 63,
    "viewCount": 1751334,
    "likeCount": 8280
  },
  {
    "slug": "the-crowns-surrogate-296",
    "title": "The Crown's Surrogate",
    "description": "After a pregnancy spell goes wrong, a humble palace gardener discovers she’s carrying the King’s heir. But falling for the cold-hearted King was never part of the spell.",
    "genres": [
      "Romance",
      "Female lead",
      "Contract Marriage"
    ],
    "poster": "/site-assets/ab36fde2f3a9b814.webp",
    "episodes": 20,
    "viewCount": 366913,
    "likeCount": 2586
  },
  {
    "slug": "from-contract-lover-to-the-billionaires-bride-120",
    "title": "From Contract Lover to the Billionaires Bride",
    "description": "After being betrayed by her boyfriend, Mason, Chloe meets a handsome man at the bar and tries to seduce him. Just before they get to the point, Chloe recognizes the man she kissed—Ethan Foster, the well-known lawyer in the city, a billionaire, and her ex-boyfriend's brother-in-law. Chloe flees the bar and gets a phone call: her father has been framed by Mason and taken into custody. Mason tells Chloe that no one would dare to take this case except Ethan. Chloe begs for Ethan’s help over and over again, but Ethan is only interested in having her in bed. Ethan refuses Chloe because he doesn't want to upset his sister. When Chloe is desperate, Ethan makes a deal with her and takes over her father’s case. As Ethan’s contract lover, Chloe falls in love with him. The return of Ethan’s ex-girlfriend, Anita, pushes Ethan into confessing his love for Chloe and proposing her. While Chloe is drowning in the happiness of being engaged, she overhears Ethan admitting in his own words that marriage means nothing to him…",
    "genres": [
      "Contract Marriage",
      "Billionaire"
    ],
    "poster": "/site-assets/c4b1ed2e04a2a298.webp",
    "episodes": 76,
    "viewCount": 10739993,
    "likeCount": 8827
  },
  {
    "slug": "be-my-heart-be-your-eye-98",
    "title": "Be My Heart Be Your Eye",
    "description": "Tim, a wealthy heir, marries his socialite fiancée to fulfill his family's ambitions, coldly abandoning his assistant and secret lover of three years, Laura. Unbeknownst to him, Laura is suffering from critical heart failure. Her attempts to reveal her condition are cruelly thwarted. Heartbroken and believing her end is near, Laura decides to find her blind childhood friend—also named Tim—to donate her corneas to him before she dies, unaware that he is the very man who abandoned her, who had been adopted and regained his sight years prior. As Laura tries to resign, she faces relentless bullying and framing by Tim's fiancée, even to the point of near-fatal collapse. Tim, however, blinded by his fiancée's lies, believes her deceptions instead. This causes him and Laura to repeatedly miss chances to reconcile and uncover the truth. While putting on a cold facade, Tim develops an intense, possessive desire for Laura. His attempts to protect her in secret are constantly undermined by misunderstandings and manipulation, further wounding her until she becomes utterly disillusioned.Incited by his fiancée, Tim ignores Laura's deteriorating health, pushing her to the brink of death. She is saved only by a timely heart transplant, aided by a second male lead. After realizing the truth and his own feelings, Tim abandons everything to win Laura back, but she returns as the fiancée of her savior. Tim embarks on a arduous journey to reclaim her love. Just as Laura's heart begins to soften, his former fiancée kidnaps and attacks her. Tim throws himself into the danger to save Laura, sustaining critical injuries. On what seems to be his deathbed, he finally reveals his identity as her childhood friend and offers her his heart. Laura is profoundly shaken and learns the whole truth.Miraculously, Tim survives. He makes his choice definitively clear: it is only Laura. His former fiancée's final attempt at vengeance is thwarted by the second male lead, and she faces justice. The second male lead selflessly steps aside, allowing Tim and Laura to finally unite.",
    "genres": [
      "Contract Marriage",
      "Fake Marriages"
    ],
    "poster": "/site-assets/b87aa1f79dd43f69.webp",
    "episodes": 59,
    "viewCount": 1885004,
    "likeCount": 2391
  },
  {
    "slug": "a-billionaires-double-life-35",
    "title": "A Billionaire's Double Life",
    "description": "Forced into a marriage of convenience to save her mother, Hira finds herself entangled in a web of betrayal, secrets, and unexpected love with the mysterious billionaire Kivanch. As lies unravel and enemies close in, their fake union blossoms into a powerful bond that could conquer even the darkest truths.",
    "genres": [
      "Contract Marriage",
      "Romance"
    ],
    "poster": "/site-assets/22ca952302f3841e.webp",
    "episodes": 50,
    "viewCount": 2475133,
    "likeCount": 3901
  },
  {
    "slug": "the-seventh-bride-267",
    "title": "The Seventh Bride",
    "description": "Disguised as a royal bride, a scarred servant is sacrificed to an icy beast. Anton expects a spoiled royal, only to find an orphan who does not fear him. As his frozen heart begins to melt, the dark secret of his six dead wives threatens them both.",
    "genres": [
      "Dark Romance",
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/4d5f598d210273eb.webp",
    "episodes": 15,
    "viewCount": 28077,
    "likeCount": 2808
  },
  {
    "slug": "the-mafia-boss-who-fell-for-me-341",
    "title": "The Mafia Boss Who Fell for Me",
    "description": "One week before her wedding, a young engineer saves a wounded stranger, then catches her fiancé cheating. To keep her late father's company, she accepts the stranger's contract marriage, never guessing her new husband is a ruthless mafia boss.",
    "genres": [
      "Billionaire",
      "Double Lives and Dark Secrets",
      "Fake Marriages",
      "Hidden Identity"
    ],
    "poster": "/site-assets/086c047c25925a32.webp",
    "episodes": 15,
    "viewCount": 26285,
    "likeCount": 2629
  },
  {
    "slug": "dont-mess-with-the-billionaire-mother-129",
    "title": "Don’t Mess with the Billionaire Mother",
    "description": "When Emily Howard—heiress to the most powerful dynasty in the land—storms into her daughter Lily’s preschool, ready to crush the bullies tormenting her girl, she slams headfirst into a secret that blows her world apart: her husband David has been leading a double life, with another woman, Sarah, and their son Ethan—a child who shares her daughter’s last name. But the outrage doesn’t stop there. In a sick, twisted farce, Emily herself is branded the home-wrecker, set upon by a mob of jeering strangers, and subjected to relentless, public humiliation that makes her blood boil. When will the truth of who she really is explode into the open? And what brutal reckoning awaits the cheating husband and those sadistic tormentors who dared cross her?",
    "genres": [
      "Revenge",
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/f6de758b1c66c7c4.webp",
    "episodes": 45,
    "viewCount": 225307,
    "likeCount": 1136
  },
  {
    "slug": "inevitable-181",
    "title": "Inevitable",
    "description": "After selling his likeness to an AI company to spend more time with his daughter, actor Aki Avni is framed for murder and forced on the run to uncover the truth, before he loses his family, his freedom, and his identity.",
    "genres": [
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/21a22500bde329f7.webp",
    "episodes": 24,
    "viewCount": 86672,
    "likeCount": 2933
  },
  {
    "slug": "the-alphas-unwilling-bride-381",
    "title": "The Alpha’s Unwilling Bride",
    "description": "Sold to save her father, Sarah becomes the Alpha's bride. Fear turns into an unforgettable romance.",
    "genres": [
      "Contract Marriage",
      "Double Lives and Dark Secrets"
    ],
    "poster": "/site-assets/ca1f87bab4ac01b9.webp",
    "episodes": 15,
    "viewCount": 16314,
    "likeCount": 1632
  },
  {
    "slug": "gladiators-of-love-256",
    "title": "Gladiators Of Love",
    "description": "In ancient Rome, two rival gladiators are forced to fight to the death, but bitter rivalry ignites into a forbidden love. Defying a sadistic patrician and the arena’s brutal laws, they choose passion over slaughter in an epic saga of defiance.",
    "genres": [
      "Enemies to Lovers"
    ],
    "poster": "/site-assets/e85f6ca4f2cb31d6.webp",
    "episodes": 20,
    "viewCount": 235952,
    "likeCount": 3019
  },
  {
    "slug": "a-taste-of-you-265",
    "title": "A Taste of You",
    "description": "A human girl spends one forbidden night with a vampire prince and disappears with his secret child. Now she must return to St. Luna, where love, danger and the truth are waiting.",
    "genres": [
      "Enemies to Lovers",
      "Romance"
    ],
    "poster": "/site-assets/89c90b1330186a56.webp",
    "episodes": 15,
    "viewCount": 17683,
    "likeCount": 1769
  },
  {
    "slug": "boyband-rules-they-all-want-her-284",
    "title": "Boyband Rules: They All Want Her",
    "description": "A broke waitress humiliates the biggest boy band in the world and goes viral. To save their image, they hire her as a live-in assistant. Her one rule: nobody touches her. Their secret bet: the first to sleep with her wins.",
    "genres": [
      "Female lead",
      "Enemies to Lovers",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/5e36eb19b2efa90d.webp",
    "episodes": 18,
    "viewCount": 64624,
    "likeCount": 1880
  },
  {
    "slug": "secretly-yours-294",
    "title": "Secretly Yours",
    "description": "An ambitious maid working for a billionaire owner risks her future when she falls for his reckless star hockey player. Staying secret is her only chance to survive, but every stolen touch pulls them closer to the one betrayal that will ruin her.",
    "genres": [
      "Forbidden Romance",
      "Enemies to Lovers",
      "Female lead"
    ],
    "poster": "/site-assets/11505419fe393a62.webp",
    "episodes": 17,
    "viewCount": 54801,
    "likeCount": 1513
  },
  {
    "slug": "my-billionaire-husbands-secret-life-34",
    "title": "My Billionaire Husband's Secret Life",
    "description": "A broke fashion assistant agrees to a fake marriage with a mysterious billionaire to save her dying brother—only to discover he’s using a secret identity to reclaim his family’s empire, and she may be the only one who can save his soul before lies destroy them both.",
    "genres": [
      "Billionaire",
      "Fake Marriages"
    ],
    "poster": "/site-assets/52877c2033d5e912.webp",
    "episodes": 62,
    "viewCount": 8872176,
    "likeCount": 27811
  },
  {
    "slug": "pulse-of-love-24",
    "title": "Pulse of Love",
    "description": "A nurse saves a billionaire’s grandfather—and ends up in a fake marriage with his charming grandson. As sparks fly, their arrangement turns dangerously real. But love must survive secrets, sabotage, and a past that won’t stay buried.",
    "genres": [
      "Revenge",
      "Fake Marriages"
    ],
    "poster": "/site-assets/de4afa72d010f757.webp",
    "episodes": 71,
    "viewCount": 13515074,
    "likeCount": 42353
  },
  {
    "slug": "wake-up-dad-wedding-time-13",
    "title": "Wake Up Dad! Wedding Time",
    "description": "Ex-heiress Laila, cast out due to an unexpected pregnancy, agrees to a contractual marriage with Roman, the world’s richest man and the father of her child, in order to secure medical treatment for their son.",
    "genres": [
      "Romance",
      "Fake Marriages"
    ],
    "poster": "/site-assets/595a33a48310948e.webp",
    "episodes": 69,
    "viewCount": 1595189,
    "likeCount": 5294
  },
  {
    "slug": "once-upon-a-divorce-the-double-life-of-lady-diana-11",
    "title": "Once Upon a Divorce The Double Life of Lady Diana",
    "description": "After being betrayed, the secret daughter of a billionaire unexpectedly enters into a contract marriage with a wealthy tycoon. Together, they take down the deceitful ex and navigate intense family rivalries, ultimately finding their path to happiness.",
    "genres": [
      "Revenge",
      "Fake Marriages"
    ],
    "poster": "/site-assets/80f9800a35b260e8.webp",
    "episodes": 70,
    "viewCount": 1194675,
    "likeCount": 4290
  },
  {
    "slug": "no-brakes-with-my-brothers-best-friend-268",
    "title": "No Brakes With My Brother's Best Friend",
    "description": "Lou breaks the ultimate rule by falling for her brother's fierce rival. To him, she was just the kid in the stands. Now, their forbidden chemistry and dark secrets threaten to wreck everyone.",
    "genres": [
      "Female lead",
      "Romance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/c6492b4ed0a58c2b.webp",
    "episodes": 14,
    "viewCount": 162273,
    "likeCount": 2695
  },
  {
    "slug": "crossing-the-line-with-my-neighbor-112",
    "title": "Crossing The Line With My Neighbor",
    "description": "After a brutal break-in, Kate is sent to stay with her father’s quiet but dangerous neighbor, Dylan. He’s meant to protect her - not make things complicated. But their attraction is impossible to ignore. As the threat grows closer, they agree on one rule: don’t fall for each other. It’s the one rule they won’t be able to keep.",
    "genres": [
      "Forbidden Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/b4902879c0b30d2f.webp",
    "episodes": 61,
    "viewCount": 28534543,
    "likeCount": 69682
  },
  {
    "slug": "owned-by-the-wolf-184",
    "title": "Owned by the Wolf",
    "description": "Sold to save her father, Sarah becomes the Alpha's bride. Fear turns into an unforgettable romance.",
    "genres": [
      "Romance",
      "Billionaire",
      "Fantasy",
      "Werewolf / shifter romance"
    ],
    "poster": "/site-assets/abaa3fbb12251234.webp",
    "episodes": 150,
    "viewCount": 27173710,
    "likeCount": 42891
  },
  {
    "slug": "bound-by-fire-163",
    "title": "Bound by Fire",
    "description": "After eight years at war, Prince Chris returns home to find the woman he once loved sentenced to death — and a daughter he never knew existed. With Queen Maggie's iron grip tightening and young Zoe's powers impossible to hide, Chris must choose between the crown he was born to wear and the family he was never meant to have.",
    "genres": [
      "Second Chance",
      "Against All Odds",
      "Fantasy"
    ],
    "poster": "/site-assets/aa62480bb6b2c4e6.webp",
    "episodes": 142,
    "viewCount": 21954680,
    "likeCount": 33395
  },
  {
    "slug": "step-aside-the-chairman-is-here-131",
    "title": "Step Aside, The Chairman is Here",
    "description": "Noah is secretly the chairman of the world’s richest investment firm. Unaware of his true identity, his girlfriend Donna dumps him, believing he’s just a penniless loser. After a sudden contract marriage with powerful lawyer Ellie White, Noah uses his hidden empire to protect her—and make his ex regret throwing him away.",
    "genres": [
      "Hidden Identity",
      "Billionaire"
    ],
    "poster": "/site-assets/802ffb975641c381.webp",
    "episodes": 61,
    "viewCount": 16920821,
    "likeCount": 32988
  },
  {
    "slug": "lost-and-found-121",
    "title": "Lost & Found",
    "description": "A broke, grieving woman saves a girl at a luxury beauty company—triggering a fake-family deal, secret identity, romance, and enemies.",
    "genres": [
      "Against All Odds",
      "Billionaire"
    ],
    "poster": "/site-assets/7108d200dd218195.webp",
    "episodes": 56,
    "viewCount": 16658075,
    "likeCount": 34349
  },
  {
    "slug": "his-wife-is-back-and-she-is-stunning-170",
    "title": "His Wife Is Back And She Is Stunning",
    "description": "A brilliant heiress transforms her body to escape humiliation, only to discover that revenge means nothing if she can’t learn to love herself.",
    "genres": [
      "Revenge",
      "Contract Marriage"
    ],
    "poster": "/site-assets/d5caab74bcb8bc3d.webp",
    "episodes": 73,
    "viewCount": 15584739,
    "likeCount": 25444
  },
  {
    "slug": "his-bride-by-bet-162",
    "title": "His Bride by Bet",
    "description": "When a high-stakes poker bet ends in unthinkable betrayal, innocent Ellie Evans becomes the unwilling bride of Mark Danahil, Las Vegas's most ruthless mafia boss. Trapped in his deadly, glamorous world, she refuses to surrender her soul—igniting a dangerous, intoxicating battle of wills with the devil himself.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/14f76ad8e4e447c2.webp",
    "episodes": 73,
    "viewCount": 14269806,
    "likeCount": 33713
  },
  {
    "slug": "off-limits-177",
    "title": "Off Limits",
    "description": "A forbidden love begins where trust is the most dangerous thing to give. Anna Colombo is trying to build a life beyond her father’s powerful world, until fate puts her under the protection of Chris Moratti — the one man she should never fall for. Between buried secrets, dangerous loyalties, and a past that refuses to stay hidden, their connection becomes impossible to ignore.",
    "genres": [
      "Forbidden Romance",
      "Romance"
    ],
    "poster": "/site-assets/629905dfa592ccd0.webp",
    "episodes": 50,
    "viewCount": 13073413,
    "likeCount": 36717
  },
  {
    "slug": "forgive-me-father-118",
    "title": "Forgive Me Father",
    "description": "When a mysterious new priest arrives, a young woman’s quiet life is shaken by an impossible love. Desire, faith, and danger collide in a town where secrets don’t stay buried.",
    "genres": [
      "Forbidden Romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/be3c38827d497ec3.webp",
    "episodes": 68,
    "viewCount": 10895891,
    "likeCount": 34278
  },
  {
    "slug": "the-stable-girl-and-the-billionaire-139",
    "title": "The Stable Girl and the Billionaire",
    "description": "Sarah, an illiterate stable girl, becomes pregnant after one forbidden night with Vince Sterling, a returning war hero and the ranch’s successful heir. Pulled into a world of wealth, legacy, and ruthless enemies, she must survive betrayal and deadly threats as Vince fights to protect her, their baby and the ranch.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/98043444d69e3b73.webp",
    "episodes": 64,
    "viewCount": 10778886,
    "likeCount": 30614
  },
  {
    "slug": "from-trailer-park-to-mansion-182",
    "title": "From Trailer Park to Mansion",
    "description": "Casey is tricked into marrying Dylan, a secretly wealthy man hiding in a trailer park. Casey is tricked into marrying Dylan, a secretly wealthy man hiding in a trailer park. While navigating a manipulative teacher obsessed with Dylan and his agoraphobic daughter's mistrust, she fights to prove she belongs- and falls in love.",
    "genres": [
      "Romance",
      "Billionaire",
      "Rom-Com"
    ],
    "poster": "/site-assets/381e145b62448b19.webp",
    "episodes": 72,
    "viewCount": 9222050,
    "likeCount": 22751
  },
  {
    "slug": "marrying-a-prisoner-127",
    "title": "Marrying a Prisoner",
    "description": "On a mission to fulfill her father's last wish against all odds, a kind-hearted nurse unexpectedly finds herself in a fake marriage with a rugged ex-con — only to be swept into a thrilling romance with a seemingly perfect man, who is secretly a powerful billionaire.",
    "genres": [
      "Hidden Identity",
      "Contract Marriage",
      "Rom-Com"
    ],
    "poster": "/site-assets/2c337dd722175d9a.webp",
    "episodes": 68,
    "viewCount": 8908655,
    "likeCount": 29310
  },
  {
    "slug": "marry-the-chairman-178",
    "title": "Marry the Chairman",
    "description": "Adam is secretly the chairman of the world’s richest investment firm. Unaware of his true identity, his girlfriend dumps him, believing he’s just a penniless loser. After a sudden contract marriage with powerful lawyer Nora Reed, Adam uses his hidden empire to protect her—and make his ex regret throwing him away.",
    "genres": [
      "Hidden Identity",
      "Contract Marriage"
    ],
    "poster": "/site-assets/4ca043412b8845e9.webp",
    "episodes": 62,
    "viewCount": 6273627,
    "likeCount": 15147
  },
  {
    "slug": "blind-vows-199",
    "title": "Blind Vows",
    "description": "A blind tycoon and a reluctant bride are drawn into a dangerous love where passion, power and secrets intertwine.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/b81fe9a112a65575.webp",
    "episodes": 29,
    "viewCount": 5394154,
    "likeCount": 19499
  },
  {
    "slug": "spoiled-by-my-billionaire-sugar-daddy-19",
    "title": "Spoiled By My Billionaire Sugar Daddy",
    "description": "In the grip of her brother's addiction and her mother's debts, a struggling young woman seeks refuge in a contractual affair with her charismatic CEO. But as their bond deepens, she realizes she's merely a stand-in for his ex-girlfriend.",
    "genres": [
      "Billionaire",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/6f832d7588fb199f.webp",
    "episodes": 59,
    "viewCount": 4558950,
    "likeCount": 11554
  },
  {
    "slug": "abstinent-ceos-pregnant-sweetheart-27",
    "title": "Abstinent CEO's Pregnant Sweetheart",
    "description": "✍A poor schoolgirl, Bella's parents died and she grew up under the abuse of her stepmother. In order to pay for her college tuition and living expenses, Bella works part-time and lives frugally,but her step-sister still robbed her saving. In desperation, Bella accidentally has sex with Ian, a cold and ascetic CEO, and becomes pregnant with Ian's triplets. Ian, who has fertility problems,and his family are ecstatic at the news. From then on, Bella's life is turned upside down, enjoying the unbridled favor of Ian's entire family. Although Bella is pregnant with Ian's child, she is bullied at school by Ian's admirer, Elsa, and when Ian and his mother learn of the heroine's bullying, they step in and take revenge on her behalf against all the bullies, removing their family from the school. Eventually Bella gives birth to triplets, lives happily with Ian, and becomes pregnant again.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/96f101b682f1792c.webp",
    "episodes": 60,
    "viewCount": 3380325,
    "likeCount": 7850
  },
  {
    "slug": "academy-of-lies-125",
    "title": "Academy of Lies",
    "description": "Mia enters an elite arts academy determined to hide that she’s the daughter of dance legend Olivia Campbell. But when another girl steals her identity, takes her spotlight, and turns her life into a nightmare, Mia must fight back for her name, her talent, and her place on the stage.",
    "genres": [
      "Romance",
      "Hidden Identity",
      "Strong Heroine"
    ],
    "poster": "/site-assets/cc97882333a40a07.webp",
    "episodes": 55,
    "viewCount": 4042056,
    "likeCount": 20671
  },
  {
    "slug": "after-divorce-three-aces-beg-to-marry-me-59",
    "title": "After Divorce Three Aces Beg To Marry Me",
    "description": "Melissa Levinson, who hides her identity as the esteemed Levinson Heiress, decides to leave her scumbag husband Jeffrey who’s been repeatedly cheating on her with his colleague Jocelyn. At the same time, the Three Aces, Melissa’s childhood friends—Finn Wallace, a resourceful and billionaire entrepreneur; Marco Diaz, a charismatic tech mogul; and Vinny Marcello, a passionate rapper— all billionaires of their ventures, begin pursuing Melissa at her father’s request. As she navigates these complex relationships, Melissa faces sabotage from not only Jocelyn and Jeffrey, but also Celine Waterford, Finn’s possessive would-be fiancée and Gabby Levinson, the illegitimate child of Melissa’s uncle. Through emotional confrontations, rekindled affections, and betrayals, Melissa realizes her true love was there all along. In the end, she makes her choice—not just in love, but in reclaiming her own identity.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/edbd4bfe30ae347b.webp",
    "episodes": 59,
    "viewCount": 1192982,
    "likeCount": 2691
  },
  {
    "slug": "after-i-sold-my-special-service-to-a-billionaire-6",
    "title": "After I Sold My Special Service to a Billionaire",
    "description": "Elizabeth disguises herself as a sex worker to deal with a date with a notorious chauvinist pig, set up by her evil stepsister. But she accidentally sits at the wrong table, leading to her chance meeting with the richest billionaire in town. Even more to her surprise, he proposes to buy her... \"special services\"?",
    "genres": [
      "Against All Odds",
      "Billionaire"
    ],
    "poster": "/site-assets/34b0ef016a24226c.webp",
    "episodes": 82,
    "viewCount": 4307492,
    "likeCount": 13424
  },
  {
    "slug": "all-you-need-is-love-126",
    "title": "All You Need Is Love",
    "description": "A billionaire's one night with a stranger leaves her pregnant and alone. Seven years later, fate reunite them, and make the family whole.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/62edf0461a8f3330.webp",
    "episodes": 57,
    "viewCount": 3922302,
    "likeCount": 15008
  },
  {
    "slug": "beach-volleyball-virgin-99",
    "title": "Beach Volleyball Virgin",
    "description": "Jenny Taylor dreams of losing virginity to her nemesis stepbrother, Chris Riggins, and accidentally kisses him the next day, resulting in public shaming by Chris’ girlfriend Natalie and the rest of the volleyball team. However, Chris suddenly becomes caring and considerate, defending Jenny every step of the way. Could this actually be the start of a taboo relationship?",
    "genres": [
      "Forbidden Romance"
    ],
    "poster": "/site-assets/26e5b4ed62b8584c.webp",
    "episodes": 52,
    "viewCount": 1782239,
    "likeCount": 2279
  },
  {
    "slug": "billionaire-playboys-replacement-bride-10",
    "title": "Billionaire Playboy‘s Replacement Bride",
    "description": "Under her stepmother's pressure, Alicia substitutes her sister to marry a stranger. Disheartened, she finds solace in Lucius's company for a night. Later, at the wedding, she discovers Lucius is the groom, sparking an unexpected love story.",
    "genres": [
      "Romance",
      "Contract Marriage"
    ],
    "poster": "/site-assets/576e0f7ae0b4c203.webp",
    "episodes": 70,
    "viewCount": 2453055,
    "likeCount": 6521
  },
  {
    "slug": "bound-by-the-alphas-chain-210",
    "title": "Bound by the Alpha’s Chain",
    "description": "A steamy M/M werewolf romance where forbidden attraction turns into dangerous obsession. At an elite academy ruled by Alphas, Kai and Reagan must navigate desire, rivalry and a ruthless world divided by status.",
    "genres": [
      "Forbidden Romance",
      "Against All Odds",
      "Werewolf / shifter romance",
      "Fantasy"
    ],
    "poster": "/site-assets/3a1528246e18d237.webp",
    "episodes": 49,
    "viewCount": 4456453,
    "likeCount": 17908
  },
  {
    "slug": "bound-by-the-billionaire-141",
    "title": "Bound by the Billionaire",
    "description": "Diane makes a deathbed promise to her grandmother to have a baby—only to immediately uncover proof of her husband Miles' affair. Devastated, she ends their seven-year marriage. In a drunken rebound move (courtesy of her bold bestie Maggie), Diane spends a wild night with a gorgeous callboy named Eddie… but her night blindness hides a jaw-dropping truth: Eddie is actually Dominic—her and Miles'college classmate who's been secretly in love with her for years. After studying abroad, he's now returned as a ruthless billionaire… and he'll stop at nothing to win Diane back. By day, he's a powerful tycoon; by night, he voluntarily plays her devoted callboy, determined to make her fall for him.",
    "genres": [
      "Romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/7f8616df515dea07.webp",
    "episodes": 67,
    "viewCount": 682121,
    "likeCount": 2410
  },
  {
    "slug": "broken-body-no-forgiveness-115",
    "title": "Broken Body, No Forgiveness",
    "description": "The moment the Reed family’s true daughter returned, Sienna was cast aside, deemed guilty, and thrown into juvenile detention. They believed she was living well, but she had endured inhuman torment, even losing an arm. In despair, Sienna married a so-called “fool.” Much to their surprise, this “fool” was actually a wealthy business magnate, and the girl they had abandoned and destroyed was their real daughter...",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/c9b9586ef4ab03b2.webp",
    "episodes": 48,
    "viewCount": 1003569,
    "likeCount": 3782
  },
  {
    "slug": "burning-love-in-the-ashes-of-la-74",
    "title": "Burning Love In The Ashes of LA",
    "description": "The Palisade wildfire raged as Margaret Foster rushed to save her mother's heirlooms, only to discover her fiancé in bed with her half-sister. Trapped in the flames, Margaret was rescued by a firefighter named Chris. To secure the inheritance of her late mother's company, the heartbroken Margaret impulsively married Chris—the man who had saved her—shattering her father Jacob's plans to forge a political alliance through her marriage to the Los Angeles mayor. Little did she know...",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/a2ce17bfc7e0c8ee.webp",
    "episodes": 53,
    "viewCount": 725551,
    "likeCount": 2509
  },
  {
    "slug": "but-daddy-i-love-him-63",
    "title": "But Daddy I Love Him",
    "description": "After losing her memory, a woman is saved by men who hide her identity by making her their bodyguard, known to outsiders as a strong \"cat woman.\" The male lead enters a fake marriage to expand his business, but when his fiancée discovers the bodyguard's true identity",
    "genres": [
      "Revenge",
      "Romance"
    ],
    "poster": "/site-assets/c8902a54bf8e1015.webp",
    "episodes": 60,
    "viewCount": 1174304,
    "likeCount": 1159
  },
  {
    "slug": "claimed-by-the-mafia-king-185",
    "title": "Claimed by the Mafia King",
    "description": "When a high-stakes poker bet ends in unthinkable betrayal, innocent Sarah becomes the unwilling bride of Bert Willson, Las Vegas's most ruthless mafia boss. Trapped in his deadly, glamorous world, she refuses to surrender her soul—igniting a dangerous, intoxicating battle of wills with the devil himself.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/ff61c067795011fe.webp",
    "episodes": 14,
    "viewCount": 3629799,
    "likeCount": 17032
  },
  {
    "slug": "dash-of-fire-164",
    "title": "Dash of Fire",
    "description": "After a brutal betrayal destroys his career , elite chef Troy Davenport teams up with ambitious restaurateur Corrine Miller. Together, they must blend their clashing egos and undeniable chemistry to win a high-stakes culinary war against his exes and serve up the ultimate revenge.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/8fdab18239271ca2.webp",
    "episodes": 44,
    "viewCount": 2131050,
    "likeCount": 12288
  },
  {
    "slug": "dracula-a-vampires-bride-257",
    "title": "Dracula - A Vampire’s Bride",
    "description": "In 15th-century Transylvania, a fiercely defiant young woman is chosen as the latest bride of the feared Count Dracula. But when Mina refuses to surrender to his rules, his bed, or his bite, she risks not only her own life but her family’s. Trapped in his deadly world of blood, desire, and jealous women, she must find a way to escape before the monster holding her prisoner becomes the man she can no longer resist.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/431adae49de6d4be.webp",
    "episodes": 33,
    "viewCount": 1743796,
    "likeCount": 5928
  },
  {
    "slug": "enemies-with-benefits-the-ceos-matchmaker-strikes-79",
    "title": "Enemies with Benefits: The CEOs Matchmaker Strikes",
    "description": "To save her home, matchmaker Emma disguises herself as the wealthy billionaire Chase's dating prospect. But she never expected that he would fall for her, relentlessly pursuing her and refusing to let her go.",
    "genres": [
      "Contract Marriage",
      "Hidden Identity"
    ],
    "poster": "/site-assets/9932c56aa28842cd.webp",
    "episodes": 65,
    "viewCount": 2498346,
    "likeCount": 6806
  },
  {
    "slug": "fall-into-sweet-trap-12",
    "title": "Fall Into Sweet Trap",
    "description": "In a contract marriage, two hearts are drawing closer. Caitlin, struggling to survive office politics and her ex-husband's betrayal. Simon is tasked with revitalizing his family's business. When fate leads them into a loveless marriage, will they continue to abide by the contract or bravely pursue their true feelings?",
    "genres": [
      "Romance",
      "Contract Marriage"
    ],
    "poster": "/site-assets/e79df2d394bd1ef2.webp",
    "episodes": 65,
    "viewCount": 2532739,
    "likeCount": 8079
  },
  {
    "slug": "falling-for-a-superstar-137",
    "title": "Falling for a Superstar",
    "description": "Rachel thought delivering food was hard enough, but after one wrong order, she ended up working as the personal assistant to Hollywood's biggest star, Austin Cooper! She never imagined she'd be pulled into the glitzy world of fame—or that she'd have to deal with his vengeful ex, Amanda. But pretending to be Austin's girlfriend? That was definitely not in the job description!",
    "genres": [
      "Romance",
      "Revenge"
    ],
    "poster": "/site-assets/336eb890d2571fae.webp",
    "episodes": 66,
    "viewCount": 2488041,
    "likeCount": 8310
  },
  {
    "slug": "falling-for-my-forbidden-guardian-75",
    "title": "Falling for My Forbidden Guardian",
    "description": "After losing her parents in a car accident, Leeann was taken in by Dallas’, who was a long-time family friend. Over the years, she fell for Dallas, but he rejected her to protect her from the truth—her parents’ deaths might be tied to his family—until heartbreak finally drove her away.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/a38a60007eee62c6.webp",
    "episodes": 64,
    "viewCount": 2302128,
    "likeCount": 8457
  },
  {
    "slug": "fly-me-away-my-captain-husband-117",
    "title": "Fly Me Away My Captain Husband",
    "description": "Alana Davies, dreaming of becoming a flight attendant, unexpectedly discovers she’s pregnant after a one-night stand with the airline's pilot and CEO, Travis Irwin. Sold to a despicable man by her evil stepmother and facing sexual harassment and violence, Alana calls Travis for help. Travis comes to Alana's rescue and offers her a place to stay in his mansion. They fall in love while Emily Cooper, a rich girl who wants to marry Travis and is supported by his mother, swears to tear them apart and get rid of Alana’s baby.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/1d0300aa040bc66e.webp",
    "episodes": 57,
    "viewCount": 3155928,
    "likeCount": 11734
  },
  {
    "slug": "forbidden-bonds-with-my-brothers-71",
    "title": "Forbidden Bonds with My Brothers",
    "description": "Vera, the wealthy daughter of the Smith Group, loses her memory in a mishap and is taken in by a poor family. Years later, she reenters the Smith Group workforce as Samantha, a financially struggling woman. Samantha faces constant hardships from her brother Bert and biological mother due to her humble background. Fate plays a hand as she falls in love with her brother Joseph. However, as Samantha's true identity slowly emerges, the future of this taboo love becomes uncertain...",
    "genres": [
      "Forbidden Romance"
    ],
    "poster": "/site-assets/37845e6ab2004325.webp",
    "episodes": 56,
    "viewCount": 1864738,
    "likeCount": 3451
  },
  {
    "slug": "forbidden-fragrance-81",
    "title": "Forbidden Fragrance",
    "description": "When Sarah Green discovers the strange power of the “Forbidden Fragrance,” billionaire Blake Hazel, her scheming stepmother Margaret, and jealous stepsister Lisa are all drawn into her life in ways she never imagined. Torn between saving her dying father and surviving the dangerous pull of Blake’s obsession, Sarah begins to wonder if this intoxicating gift will destroy her or set her free",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/3543af9dfed82c43.webp",
    "episodes": 60,
    "viewCount": 1706113,
    "likeCount": 8928
  },
  {
    "slug": "forever-yours-186",
    "title": "Forever Yours",
    "description": "A lost love. A secret daughter. A country superstar who never stopped loving her.",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/7a107243d92f7657.webp",
    "episodes": 15,
    "viewCount": 622799,
    "likeCount": 6164
  },
  {
    "slug": "freeze-my-wanted-lover-23",
    "title": "Freeze! My Wanted Lover",
    "description": "A cop goes undercover to take down a notorious mob boss but faces a dilemma when she falls for her target, especially since he's the main suspect in her father's murder.",
    "genres": [
      "Revenge",
      "Romance"
    ],
    "poster": "/site-assets/173185d094677842.webp",
    "episodes": 60,
    "viewCount": 1965651,
    "likeCount": 3040
  },
  {
    "slug": "got-pregnant-by-billionaire-brothers-7",
    "title": "Got Pregnant by Billionaire Brothers",
    "description": "💔 Audrey, the sole heir to a business empire, faces her father’s ultimatum: find a suitable husband at her debut party. As she plots her escape, she stumbles into the seductive world of the Vanderbilt brothers. ✨ Caspian, a notorious playboy with a hidden heart of gold, and Killian, a brooding, tortured soul with hypnotic eyes. A surprise beach getaway turns their friendship into a tangled love triangle. 😱 But the real shock comes when Audrey discovers she’s pregnant... without knowing which brother is the father! Can she navigate this dangerous “Devil’s Triangle,\"\" or will it consume her?",
    "genres": [
      "Forbidden Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/26e3e6bb9f8b73bf.webp",
    "episodes": 75,
    "viewCount": 3749715,
    "likeCount": 16133
  },
  {
    "slug": "hands-off-ex-husband-78",
    "title": "Hands off, Ex-Husband!",
    "description": "Trapped in a gilded cage of betrayal, Sophie’s world shatters when her husband Ben’s affair leads to a tragic miscarriage. Under the icy control of her mother-in-law Olivia and the venomous schemes of mistress Bella, Sophie fights to reclaim her medical career with the help of enigmatic surgeon Alex. But as Ben’s obsession deepens and Bella’s lethal plots escalate, a fiery showdown erupts. From corporate sabotage to explosive scandals, Sophie must outsmart enemies within and forge her own path. A gripping tale of resilience, revenge, and rebirth—watch a scorned woman rise from ashes, scalpel in hand, to rewrite her destiny in flames!",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/9ac55bd82dc62da3.webp",
    "episodes": 60,
    "viewCount": 2164694,
    "likeCount": 3505
  },
  {
    "slug": "his-brother-my-lover-77",
    "title": "His Brother, My Lover!",
    "description": "Pregnant Layla attends her husband Matt’s funeral in grief, only to be interrogated by the police—until a man named Orlando, who claims to be Matt’s younger brother, drives them away and forcibly takes Layla with him. She soon learns that her late husband was the godfather of the most powerful mafia family, and Orlando has now inherited everything. For the sake of her unborn child, Layla has no choice but to live with Orlando. After a kidnapping incident, Layla loses the baby, but Orlando risks his life to save her and cares for her devotedly. As misunderstandings between them fade, their bond deepens into love—until Orlando’s mother discovers their affair and forces him into an arranged marriage with another woman. However, at his wedding, Orlando shocks everyone by proposing to Layla instead. Just then, her supposedly dead husband, Matt, suddenly returns—alive. He demands Layla back and seeks to reclaim his title as godfather, revealing his faked death as part of a sinister scheme. Can Layla and Orlando survive the storm ahead?",
    "genres": [
      "Double Lives and Dark Secrets",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/8c55740b504a3388.webp",
    "episodes": 60,
    "viewCount": 1824509,
    "likeCount": 4035
  },
  {
    "slug": "hold-me-tight-mr-firefighter-76",
    "title": "Hold Me Tight, Mr. Firefighter",
    "description": "Raymond Longwood may be a heroic firefighter by day, but beneath the uniform lies a secret—he’s also the sole heir to the powerful Longwood Group. Pressured by his grandfather to marry, Raymond refuses to settle until he finds the mysterious girl who once saved his life in a raging fire. Fate brings them back together during a rescue mission, and sparks fly instantly. A whirlwind flash marriage follows—only for Raymond to discover that his new bride, Chris Solomons, is not only the formidable CEO of rival Luna Group, but also the woman his grandfather despises most. Even worse, Raymond’s own family is responsible for the tragedy that destroyed hers. As business wars ignite, secrets unravel, and desire blurs into betrayal, Raymond and Chris must confront the question: Can love survive when everything else is built on lies?",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/b740c8d8bd899f57.webp",
    "episodes": 62,
    "viewCount": 2277233,
    "likeCount": 4789
  },
  {
    "slug": "how-to-be-a-billionaires-wife-33",
    "title": "How To Be a Billionaire's Wife",
    "description": "How To Be a Billionaire's Wife",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/c06325d57fba462e.webp",
    "episodes": 50,
    "viewCount": 545294,
    "likeCount": 2745
  },
  {
    "slug": "how-to-tame-a-gangster-134",
    "title": "How to Tame a Gangster",
    "description": "A mob boss falls for the woman who saved his life, but their story evolves beyond obsession into real partnership. As they build a life together, they face threats from a vengeful ex-fiancée and a former friend turned enemy.",
    "genres": [
      "Forbidden Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/ed44539265e9b584.webp",
    "episodes": 60,
    "viewCount": 2181564,
    "likeCount": 10119
  },
  {
    "slug": "i-conned-a-billionaire-to-be-my-husband-66",
    "title": "I Conned a Billionaire to be My Husband",
    "description": "Amelia, a struggling sales woman, gets a visit by her estranged brother who blackmails her into a job of assuming someone else’s identity and seducing CEO Noah Greer in order to tank Greer Corp or else her mother might be killed. Under pressure, Amelia applies a job at Greer Corp and runs into Noah accidentally. However she doesn’t recognize him despite saving him years ago, while Noah vaguely remembers her by her name tag. Noah doesn’t reveal his true identity at first and the two are quickly delves into heated romance. As time goes along, Noah’s identity is revealed and threats against Amelia becomes more evident with Trevor’s never-ending pester , risking her identity being exposed as well. Will he forgive her if he finds out what she’s really up to?",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/04d2e62fd2714697.webp",
    "episodes": 60,
    "viewCount": 1024769,
    "likeCount": 2124
  },
  {
    "slug": "in-love-with-my-exs-uncle-61",
    "title": "In Love With My Ex's Uncle",
    "description": "Ella Newton discovers she's terminally ill, gets kicked out of the family company and betrayed by her fiancé Trevor and best friend Sophie all on the same day. She is later killed by Trevor and finds that Trevor’s charasmatic uncle Alexander has been secretly in love with her. Vowed to rewrite her fate, she was reborn into ten years earlier and starts exposeing Trevor and Sophie's deceit, eventually allying with Alexander. As Ella and Alexander grow closer, they confront treacherous schemes from Ella’s stepmother Mary and stepbrother Logan, who seek to strip her of her family business. With Alexander's unwavering support, Ella reclaims her position as CEO, dissolves the corrupt board, and solidifies her power. Along the way, their romance deepens, blending passion with mutual respect.",
    "genres": [
      "Romance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/cd0166cd4e5587bf.webp",
    "episodes": 60,
    "viewCount": 818446,
    "likeCount": 2117
  },
  {
    "slug": "knocked-up-by-the-king-of-wall-street-333",
    "title": "Knocked Up by the King of Wall Street",
    "description": "Desperate to save her sick brother, Ivy Bennett spends one night with Sebastian Cross, the ruthless King of Wall Street, and refuses his million dollar check. Weeks later she is pregnant and interning at his firm, hiding his heir in plain sight.",
    "genres": [
      "Billionaire",
      "Hidden Identity"
    ],
    "poster": "/site-assets/1d58b6a13041674b.webp",
    "episodes": 17,
    "viewCount": 17236,
    "likeCount": 1724
  },
  {
    "slug": "laid-off-while-pregnant-100",
    "title": "Laid Off While Pregnant",
    "description": "Victoria Wintour, pillar of Maison Levaux, saves the top design company from brink of disaster while 8-month pregnant. However, upon giving birth and returning to office, her new boss Holly terminates her for absent without leave while her protege Rachel claims to be the one who saved the company. In order to keep the rest of the pregnant staff on payroll, Victoria voluntarily leaves with little severance pay. Vincent Chevalier, her childhood sweetheart and rival of Maison Levaux, finds Victoria and offers her a second chance. Will Victoria thrive again to the top?",
    "genres": [
      "Billionaire"
    ],
    "poster": "/site-assets/3cb1a3e8d811176e.webp",
    "episodes": 56,
    "viewCount": 1436372,
    "likeCount": 2728
  },
  {
    "slug": "love-again-at-40-62",
    "title": "Love Again At 40",
    "description": "Emily, a janitor with minimum wage and a sick daughter to care for, flash marries her ex-boyfriend Mark Cardmon twenty years after he disappeared and got his face reconfigured due to a car accident. However, neither Emily nor Mark suspected each other of being the person they knew before while falling with each other in love for the second time. Through helping Emily's daughter Selene with her surgery and fending Emily at work from toxic colleagues, Mark gradually realizes that Emily is his boyfriend and Selene is his daughter. Will they finally be able to get married now they are well into their 40s?",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/c16c0aa022425d0c.webp",
    "episodes": 58,
    "viewCount": 1383562,
    "likeCount": 1288
  },
  {
    "slug": "love-at-first-class-332",
    "title": "Love At First Class",
    "description": "She was just a flight attendant. He was the billionaire who owned the skies. One unexpected encounter pulls her into a world of luxury, power, jealousy, and forbidden desire. But falling for Cole Blackwood could cost Mia everything.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/e36a76e36e233e31.webp",
    "episodes": 29,
    "viewCount": 280280,
    "likeCount": 2249
  },
  {
    "slug": "love-beyond-the-wild-213",
    "title": "Love Beyond The Wild",
    "description": "After disappearing in the jungle as a child, Rose is raised by wolves, unaware that her powerful family never stopped searching for her. As love, secrets, and ambition collide, she must choose between the only home she's ever known and the family fate has been leading her back to.",
    "genres": [
      "Tearjerker",
      "Second Chance"
    ],
    "poster": "/site-assets/3789111e369bb687.webp",
    "episodes": 24,
    "viewCount": 1205372,
    "likeCount": 3408
  },
  {
    "slug": "love-lies-and-frank-222",
    "title": "Love, Lies & Frank",
    "description": "A romantic comedy about love, ambition and dangerous secrets, as a young creative director is caught between two brothers—and a world of werewolves.",
    "genres": [
      "Double Lives and Dark Secrets",
      "CEO"
    ],
    "poster": "/site-assets/067ce4930a5ef44b.webp",
    "episodes": 46,
    "viewCount": 1205648,
    "likeCount": 7605
  },
  {
    "slug": "married-by-contract-142",
    "title": "Married by Contract",
    "description": "Lizzie hires Jack (who she assumes is a waiter) to pretend to be her fake boyfriend to go to her ex-fiance and step- sister’s engagement party, but when he proposes in front of her entire family she has to accept. Little does Lizzie know Jack’s not an out-of-work actor but the grandson of a billionaire hotel owner who needs to get a girl to love him for him to secure his business.",
    "genres": [
      "Hidden Identity",
      "Contract Marriage"
    ],
    "poster": "/site-assets/635346675fa092ac.webp",
    "episodes": 69,
    "viewCount": 522781,
    "likeCount": 1822
  },
  {
    "slug": "miss-secretary-dont-do-this-to-me-20",
    "title": "Miss Secretary, Don't Do This to Me",
    "description": "Caroline Sinclair, the hidden heir of the Montgomery family, has been Nathan Reed's loyal secretary and secret lover for years. When she realizes that he won't give up his fiancée, Vivian, for her, she decides to leave and regain her independence. After returning to the business world, she faces schemes and suppression from Vivian and her cousin, Oliver Montgomery.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/ded42b9d493b6a61.webp",
    "episodes": 61,
    "viewCount": 2180356,
    "likeCount": 6777
  },
  {
    "slug": "mistaken-surrogate-for-the-b-ball-bad-boy-68",
    "title": "Mistaken Surrogate For The B-ball Bad Boy",
    "description": "Haley Watson is a financially struggling college student who was supposed to be artificially inseminated with a sperm sample from her ex-boyfriend and professor, Ben Ferguson, but was mistakenly implanted with the sample of her longtime rival, Justin Crosby. According to the plan, Ben was supposed to give Haley a check after the procedure to help her save her brother, but he backed out at the last minute, claiming he would only fulfill his promise if Haley actually got pregnant. Under constant bullying from her classmate Regina and mounting pressure from Ben, Haley was pushed to her limits. At this point, Justin stepped in and actively helped her with kindness and generosity. Haley's perception of him gradually changed, and she began to develop feelings for him, but she never dared to tell him that the child was his. Can they overcome these challenges together and ultimately find their way to each other?",
    "genres": [
      "Romance",
      "Contract Marriage"
    ],
    "poster": "/site-assets/ea52f21418bb5236.webp",
    "episodes": 54,
    "viewCount": 1463393,
    "likeCount": 2360
  },
  {
    "slug": "mr-santa-i-want-you-113",
    "title": "Mr. Santa, I Want You!",
    "description": "An unexpected kiss before Christmas makes werewolf.",
    "genres": [
      "Hidden Identity",
      "Romance"
    ],
    "poster": "/site-assets/0dcc419d60a315b7.webp",
    "episodes": 65,
    "viewCount": 424913,
    "likeCount": 2772
  },
  {
    "slug": "mr-vampire-wants-me-everyday-60",
    "title": "Mr. Vampire Wants Me EveryDay",
    "description": "A human girl accidentally enters a vampire's forbidden territory. Just as she is about to be drained of blood, the most powerful vampire lord in history discovers that she is his destined blood mate. After a passionate night together, the girl flees and returns to work, only to be shocked when she realizes that her boss—the most successful and wealthy man in the city—is the very vampire who took her virginity the night before. From that moment on, she becomes the vampire's bride and slave, beginning a tangled and fateful romance between the two.",
    "genres": [
      "Romance",
      "Hidden Identity"
    ],
    "poster": "/site-assets/b72215a7dd67c534.webp",
    "episodes": 60,
    "viewCount": 1344206,
    "likeCount": 2443
  },
  {
    "slug": "my-bestie-is-the-superstar-queen-174",
    "title": "My Bestie Is The Superstar Queen",
    "description": "She came back disguised as a cleaner. But when her best friend’s life starts falling apart and her old bullies haven’t changed, staying hidden is no longer an option.",
    "genres": [
      "Hidden Identity",
      "Billionaire",
      "Strong Heroine"
    ],
    "poster": "/site-assets/a94f1d8c48947212.webp",
    "episodes": 58,
    "viewCount": 3601276,
    "likeCount": 12483
  },
  {
    "slug": "my-call-boy-billionaire-daddy-72",
    "title": "My Call Boy Billionaire Daddy",
    "description": "Ines, jilted by the wealthy Ward family, had a one-night stand with a male escort due to her cousin's scheme. That same night, her broke father committed suicide. Fleeing Los Angeles in disgrace, she returned four years later with her son, Charlie. At SKY CLUB, she recognized the escort by his tattoo and demanded compensation, forcing him into a debt repayment agreement. Meanwhile, her company's CEO, Louis, mysteriously targeted her, leaving Ines puzzled about their past connection.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/b2d0bddccda914bf.webp",
    "episodes": 75,
    "viewCount": 1392104,
    "likeCount": 2429
  },
  {
    "slug": "my-cold-hearted-mafia-king-69",
    "title": "My Cold-Hearted Mafia King",
    "description": "After her father's death, Vivian was abandoned by her stepmother Catherine and stepsister Olivia, then kidnapped and trafficked—until she was rescued by Damien Russo, the king of the mafia, and brought into his home. Despite their age gap, Vivian gradually develops feelings for Damien, while he struggles to resist the temptation. When an arranged marriage between Olivia and Damien is revealed, chaos ensues, putting their already complicated and budding romance to the ultimate test. Facing countless obstacles, will they ultimately find their way to each other?",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/8c5d3ece7dc3ecf4.webp",
    "episodes": 55,
    "viewCount": 2954444,
    "likeCount": 4545
  },
  {
    "slug": "my-husbands-royal-secret-140",
    "title": "My Husband’s Royal Secret",
    "description": "Prince Philip of the young Kingdom of Lavinia went to the US to avoid being pressured into marriage. There he met and helped Anna, an American girl who had just been betrayed by her boyfriend. Philip claimed to be a royal gardener and agreed to a flash marriage with Anna. After their marriage, the two worked together to take on Anna's stepmother and stepsister, helping Anna successfully inherit her mother's company and obtain the authorization for royal portraits. In the end, Philip revealed his true identity, got his parents to accept Anna, and the two lived a happy life in California.",
    "genres": [
      "Hidden Identity",
      "Contract Marriage"
    ],
    "poster": "/site-assets/370d878a7563259d.webp",
    "episodes": 58,
    "viewCount": 515119,
    "likeCount": 2051
  },
  {
    "slug": "my-secret-lover-is-my-besties-son-123",
    "title": "My Secret Lover Is My Bestie’s Son",
    "description": "On the day she dumps her cheating fiancé, Sophie meets her best friend's son, Karl, a handsome, energetic swimmer. She promised her best friend that she would take care of Karl for a while until the end of the swim competition. However, when Karl moves into her house, for some reason she always \"just happens\" to run into his most seductive side. Sophie was amazed at how much Karl had grown into a hormone-filled man, and she couldn't help but be seduced by him... Even though she knew that Karl's her best friend's son and that she's 14 years older than Karl, she still slept with Karl and the two fell in love. As Sophie struggles to balance her feelings and morals, she is shocked to find out that her fiancé's cheating partner is actually her best friend! And her relationship with Karl was discovered by her best friend at the same time......",
    "genres": [
      "Forbidden Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/d34f01064b3cb3a3.webp",
    "episodes": 57,
    "viewCount": 2560234,
    "likeCount": 3325
  },
  {
    "slug": "my-sugar-baby-turns-out-to-be-nycs-richest-man-8",
    "title": "My Sugar Baby Turns Out To Be NYC's Richest Man",
    "description": "Isabella, a wealthy young lady, falls in love with Andrew at first sight. When she learns that Andrew lives in poverty, she offers to “adopt” him and “buy” his love with money. Andrew gradually fell in love with her. However, Isabella's father's company suddenly goes bankrupt and is heavily in debt. Her father commits suicide and Andrew suddenly loses contact with her. Isabella has to pay off her debts and lives a life of misery. Years pass, and now Isabella works part-time in a bar, where she once again reunites with Andrew, who has become the richest man in New York. At this time, Isabella realizes that she has never forgotten the man who hurt her the most. However, their identities have long been different. In the midst of enormous pressure, will they be able to come together again?",
    "genres": [
      "Billionaire",
      "Revenge"
    ],
    "poster": "/site-assets/060a1bc15086bfb1.webp",
    "episodes": 80,
    "viewCount": 1844091,
    "likeCount": 6436
  },
  {
    "slug": "my-xxl-makeover-132",
    "title": "My XXL Makeover",
    "description": "Maddie, a 250-pound housewife, is heartbroken when her husband Luke abandons her for his mistress, Olivia. Determined to rebuild her life, she undergoes a dramatic weight-loss transformation and emerges as a stunning, confident woman. With the help of Felix—her childhood friend, secret admirer, and now a billionaire—Maddie exacts a calculated revenge on Luke, Olivia, and even Luke’s manipulative mother.",
    "genres": [],
    "poster": "/site-assets/6219564ad6d4bd46.webp",
    "episodes": 63,
    "viewCount": 853115,
    "likeCount": 2202
  },
  {
    "slug": "never-betray-a-mafia-heiress-230",
    "title": "Never Betray A Mafia Heiress",
    "description": "1929 New York. When Anna's gangster husband betrays her for the police commissioner's daughter, he forgets one thing: behind her quiet elegance runs the blood of an Italian mafia dynasty — and she is done being underestimated.",
    "genres": [
      "Betrayal",
      "Hidden Identity"
    ],
    "poster": "/site-assets/58e459b2e99d56c9.webp",
    "episodes": 18,
    "viewCount": 100268,
    "likeCount": 2836
  },
  {
    "slug": "objection-the-legal-queen-in-charge-now-73",
    "title": "Objection! The Legal Queen in Charge Now",
    "description": "Elly Spears, the undefeated queen of law, secretly built a global empire but gave it all up for love. After marrying George, she became a housewife—only to be betrayed. During the high-profile Louis assassination case, George steals credit and pushes Elly to the brink. Humiliated and heartbroken, she loses her child and vows revenge. As Elly returns to claim her power, she reunites with Will Carpio, a hidden billionaire who has always loved her. Together, they take down their enemies—until revenge turns into redemption, and love takes root again.",
    "genres": [
      "Hidden Identity",
      "Revenge"
    ],
    "poster": "/site-assets/cd694a9f89e7e6ce.webp",
    "episodes": 61,
    "viewCount": 1191930,
    "likeCount": 2567
  },
  {
    "slug": "obsessed-in-paradise-219",
    "title": "Obsessed in Paradise",
    "description": "Michelle escapes to a tropical paradise—and falls for the one man she should never touch: her best friend’s father. Every stolen kiss pulls them deeper into a seductive web of desire, betrayal, and danger. In paradise, temptation has a price.",
    "genres": [
      "Romance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/a87ba0101bef577b.webp",
    "episodes": 38,
    "viewCount": 4450788,
    "likeCount": 14170
  },
  {
    "slug": "offside-wedding-with-my-one-night-stand-64",
    "title": "Offside Wedding With My One Night Stand",
    "description": "Marie gives up her position in the top London soccer academy to pursue a marriage with Luke but soon finds out Luke cheated on her with her stepsister on the night of the wedding. Drugged and delirious, Marie ends up at a different event, meeting Jude Larson, a British Soccer player and Euro Champion who recently joined a New York soccer club. After a one-night stand, Marie sneaks out before Jude wakes up, deciding to pursue the academy from which she received an offer. Neither of them knows who each other is. Years later, Marie returns to the US after finishing her soccer academy. She has a son named Ethan at this point, and they run into Jude, with her son instantly calling Jude his Daddy. Will they ever figure out who Ethan's Dad really is?",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/b1cb806b99e4cdc3.webp",
    "episodes": 58,
    "viewCount": 955214,
    "likeCount": 2919
  },
  {
    "slug": "penalty-box-354",
    "title": "Penalty Box",
    "description": "Rink therapist Maya confesses her love and asks to be his first, only to discover the man on her table isn't team captain Jace. It's his older brother Rhett, a hiding NHL enforcer, whose price for silence is a deal: he'll coach her to win Jace.",
    "genres": [
      "Forbidden Romance",
      "Romance"
    ],
    "poster": "/site-assets/d6fd0a1a7d07a55a.webp",
    "episodes": 16,
    "viewCount": 18860,
    "likeCount": 1886
  },
  {
    "slug": "queen-of-the-deck-391",
    "title": "Queen of the Deck",
    "description": "A cruise heiress marries a mysterious stranger for revenge on her cheating husband. Both are hiding who they really are. Neither believes the other's wild claims. But behind the lies, something real starts to grow.",
    "genres": [
      "Hidden Identity",
      "Romance"
    ],
    "poster": "/site-assets/3339ba54b8ca850d.webp",
    "episodes": 16,
    "viewCount": 18801,
    "likeCount": 1881
  },
  {
    "slug": "secret-queen-234",
    "title": "Secret Queen",
    "description": "She was cast out as a disgraced bride with nowhere to turn. He is the king who takes her in — and can't stop watching her. Neither expects her husband's return to change everything.",
    "genres": [
      "Hidden Identity",
      "Revenge"
    ],
    "poster": "/site-assets/dd3039c1c1e12f98.webp",
    "episodes": 23,
    "viewCount": 98436,
    "likeCount": 2860
  },
  {
    "slug": "step-lovers-204",
    "title": "Step-Lovers",
    "description": "She just swore to hate the most sought-after young man in the city — only to discover he's her new stepbrother. Now they share a secret, a hatred turning into dangerous attraction, and six months to decide which one wins.",
    "genres": [
      "Forbidden Romance",
      "Romance"
    ],
    "poster": "/site-assets/212df1d5995c7b42.webp",
    "episodes": 23,
    "viewCount": 1027756,
    "likeCount": 4013
  },
  {
    "slug": "tempted-by-my-exs-professor-daddy-101",
    "title": "Tempted By My Ex's Professor Daddy",
    "description": "After getting bullied and cheated on by her boyfriend, Tom, Evelyn slept with Nathaniel, an older gentleman who happens to visit the same bar as her. She realized soon however that Nathaniel turns out to be her new professor and Tom’s father. Will Nathaniel defend Evelyn and will a spark ignite?",
    "genres": [
      "Forbidden Romance"
    ],
    "poster": "/site-assets/46f9b245ee8adbd6.webp",
    "episodes": 55,
    "viewCount": 1924145,
    "likeCount": 3563
  },
  {
    "slug": "the-billionaire-heiress-ex-ectomy-67",
    "title": "The Billionaire Heiress Ex-ectomy",
    "description": "Emily Carter is a renowned surgeon and the heir to the immensely powerful Carter family. While pregnant and taking care of her family, she unexpectedly discovers that her husband, Ryan, is having an affair with his stepsister, Samantha. Completely unaware of Emily's true identity, Ryan and Samantha slander and bully her, ultimately causing her to miscarry and leading to her divorce from Ryan. With her childhood friend, James Thompson, and other members of the Carter family returning to support her, can Emily make a comeback and reclaim her former glory?",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/23630077ddf79818.webp",
    "episodes": 57,
    "viewCount": 1914842,
    "likeCount": 2778
  },
  {
    "slug": "the-cleaner-with-a-billion-dollar-secret-26",
    "title": "The Cleaner With a Billion Dollar Secret",
    "description": "Female lead is the daughter of the richest man, but pretends to be a cleaner for her boyfriend, and secretly brings him great benefits.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/39040160d46e0189.webp",
    "episodes": 64,
    "viewCount": 3047852,
    "likeCount": 4157
  },
  {
    "slug": "the-girl-they-left-behind-128",
    "title": "The Girl They Left Behind",
    "description": "Left behind after a childhood car accident, Elena grows up with no past—only scars. To save her adoptive father, she infiltrates the wealthy Chandler family as a maid—only to watch them shower love on an imposter who stole her name, her home, and even her childhood fiancé. Forced to serve the woman who took everything, Elena stays silent… until she doesn’t. “You chose a fraud as your daughter. Don’t blame me when I tear this lie apart.”",
    "genres": [
      "Romance",
      "Against All Odds"
    ],
    "poster": "/site-assets/16b8b0cc085ea9f3.webp",
    "episodes": 60,
    "viewCount": 1717072,
    "likeCount": 5645
  },
  {
    "slug": "the-maid-and-the-ice-prince-2120",
    "title": "The Maid And The Ice Prince",
    "description": "Nina, a maid in a billionaire’s estate, reunites with her first love, Tony—now the hockey league’s hottest star—but their forbidden romance could cost them everything.",
    "genres": [
      "Second Chance",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/ce1f85cc79c775fa.webp",
    "episodes": 60,
    "viewCount": 3779316,
    "likeCount": 17135
  },
  {
    "slug": "the-mvps-girlfriend-stunning-return-135",
    "title": "The MVP's Girlfriend Stunning Return",
    "description": "In a tale of transformation and revenge, bullied high schooler Alexandra reinvents herself as \"Lexi\" with the help of childhood friend Dan, returning to expose her tormentors, reclaim her dignity, and find true love.",
    "genres": [
      "Revenge",
      "Hidden Identity"
    ],
    "poster": "/site-assets/606f158a71d80a42.webp",
    "episodes": 49,
    "viewCount": 507988,
    "likeCount": 2290
  },
  {
    "slug": "the-office-pushover-is-the-real-heiress-15",
    "title": "The Office Pushover Is the Real Heiress",
    "description": "Katherine Foden, a wealthy heiress, enters a company as an intern to escape an arranged marriage, only to be bullied in the workplace by a fake heiress, Kathleen who has stolen her identity and claims to be the fiancée of the CEO. Unbeknownst to her at first, the fiancée Katherine’s father has chosen for her, David McGuire, is the CEO of the company she’s interning at. Later, she gradually falls for David as David falls for her as well.",
    "genres": [
      "Against All Odds",
      "Billionaire"
    ],
    "poster": "/site-assets/b558f0b1841c3aac.webp",
    "episodes": 60,
    "viewCount": 3774063,
    "likeCount": 4369
  },
  {
    "slug": "the-officer-fell-for-me-70",
    "title": "The Officer Fell For Me",
    "description": "Lorenzo found Jane's photo in a dead comrade's stuff. He protected her from harassment at the base, thinking she was the comrade's widow. This led to misunderstandings. Jane uncovered a deadly plot. Lorenzo, jealous and deceptive, pushed her away, and she left, tricked by a rival. Believing him missing, she sought revenge but was trapped. Lorenzo rescued...",
    "genres": [
      "Hidden Identity"
    ],
    "poster": "/site-assets/ce8580cdb0557a9f.webp",
    "episodes": 65,
    "viewCount": 879615,
    "likeCount": 1970
  },
  {
    "slug": "the-oscar-winner-is-my-ex-16",
    "title": "The Oscar Winner Is My Ex",
    "description": "Lois Kane, a financial reporter, discovers her husband Jim’s infidelity with her best friend Stella, leading to a bitter divorce. Forced to work under Stella at a new job, Lois encounters A-list actor Clark Cavill, her high school sweetheart whom she sacrificed years ago for his career. As their romance rekindles amidst workplace sabotage and public scandals, Clark and Lois navigate misunderstandings, paparazzi, and vengeful schemes from Jim and Stella.",
    "genres": [
      "Revenge"
    ],
    "poster": "/site-assets/dc757e7683068599.webp",
    "episodes": 59,
    "viewCount": 3130540,
    "likeCount": 3403
  },
  {
    "slug": "the-price-of-my-love-32",
    "title": "The Price of My Love",
    "description": "The Price Of Love",
    "genres": [
      "Romance",
      "Revenge"
    ],
    "poster": "/site-assets/d21fdd1abae8f19f.webp",
    "episodes": 55,
    "viewCount": 624902,
    "likeCount": 2132
  },
  {
    "slug": "the-return-of-jupiters-lost-heir-226",
    "title": "The Return Of Jupiter’s Lost Heir",
    "description": "Raised far from the Capitol, Aurelia has always known she was different. Armed with mysterious powers and questions about her past, she enters a ruthless world of gods and warriors—where discovering who she truly is could change everything.",
    "genres": [
      "Female lead",
      "Hidden Identity",
      "Strong Heroine"
    ],
    "poster": "/site-assets/25eed350ac53e408.webp",
    "episodes": 26,
    "viewCount": 1003035,
    "likeCount": 2272
  },
  {
    "slug": "the-reunion-of-genius-baby-18",
    "title": "The Reunion of Genius Baby",
    "description": "Single mother Caroline participated in an AI competition with her genius son, but unexpectedly her first love boyfriend John was the organizer. Ten years ago, Caroline was an intern at STM Group and fell in love with John. On Christmas, John invited Caroline to a family gathering, and Caroline unexpectedly discovered that John's mother may have been the culprit behind the parents' fall.",
    "genres": [
      "Revenge"
    ],
    "poster": "/site-assets/df9a4cc54bd96806.webp",
    "episodes": 60,
    "viewCount": 2568268,
    "likeCount": 4082
  },
  {
    "slug": "the-sheriffs-regret-200",
    "title": "The Sheriff's Regret",
    "description": "He broke her heart. So she married his greatest enemy. A sweeping western romance of love, betrayal, and destiny.",
    "genres": [],
    "poster": "/site-assets/dbc00e8e59ff11fb.webp",
    "episodes": 33,
    "viewCount": 2786363,
    "likeCount": 6553
  },
  {
    "slug": "the-way-back-into-love-116",
    "title": "The Way Back into Love",
    "description": "After knowing she had cancer and wouldn't have much time left to live, in order not to become a burden to her boyfriend who booked a big role in hollywood, she allied with his best friend to play \"cheating\" and successfully got caught in bed by him. However, she was pregnant and more surprisingly, eight years later, he came back for her being a super star...",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/b82187e7d11c4cb1.webp",
    "episodes": 67,
    "viewCount": 1753608,
    "likeCount": 8642
  },
  {
    "slug": "triple-life-with-my-billionaire-crush-9",
    "title": "Triple Life with My Billionaire Crush",
    "description": "\"What? Engagement? No way, no so-called golden bachelor compares to my boss Wesley.\" said Aurora, heiress to the Burton family. She ran from her engagement party, determined to get back to her job as Wesley's little assistant. But instead, she found herself face-to-face with Wesley Ashford, her boss, who'd been drugged accidentally. Wesley pulled her into his arms, kissed her hard, and said, \"Spr**d your legs.\" She ended up pregnant but scared to tell Wesley coz she didn't want him to disguise her. Watching him go to crazy lengths trying to find the woman from that night, she was on the brink of confessing. At that moment, another woman showed up holding a positive pregnancy test… Just when Aurora thought she’d lost her chance to tell Wesley the truth, he turned to her and said, \"I thought it was you, my fiancée.\"",
    "genres": [
      "Against All Odds",
      "Billionaire"
    ],
    "poster": "/site-assets/4066edb9ef51de23.webp",
    "episodes": 71,
    "viewCount": 1942472,
    "likeCount": 8123
  },
  {
    "slug": "ugly-cinderella-and-her-hobo-billionaire-114",
    "title": "Ugly Cinderella and Her Hobo Billionaire",
    "description": "Kind-hearted Cinderella with a scarred face helps a homeless man— he's secretly the heir to Montana's richest family, and she's the golden-hearted woman of his dreams.",
    "genres": [
      "Romance"
    ],
    "poster": "/site-assets/61420746897bc515.webp",
    "episodes": 54,
    "viewCount": 2260124,
    "likeCount": 8940
  },
  {
    "slug": "under-the-sunlight-17",
    "title": "Under The Sunlight",
    "description": "Alice Black was once a golden child: the daughter of a prominent Los Angeles lawyer and a Yale Law graduate. Her life fell apart after a tragic accident killed her parents and left her sister gravely injured. While seeking answers and revenge, she crossed paths with Sebastian Winker, the eldest son of a powerful family, who offered her a deal: pose as his secret girlfriend and help him secure his inheritance.",
    "genres": [
      "Revenge",
      "Forbidden Romance"
    ],
    "poster": "/site-assets/6cf94acf09fe9736.webp",
    "episodes": 70,
    "viewCount": 2083153,
    "likeCount": 7114
  },
  {
    "slug": "uptown-girl-and-the-billionaire-cowboy-173",
    "title": "Uptown Girl & The Billionaire Cowboy",
    "description": "She thought she had lost him forever. He never knew he had a daughter. When fate brings them together again, she discovers the rugged cowboy she once loved is secretly the richest man in the country—but powerful enemies, family betrayal, and a shocking secret could destroy their chance at happily ever after.",
    "genres": [
      "Hidden Identity",
      "Revenge"
    ],
    "poster": "/site-assets/23532a0025a2e68a.webp",
    "episodes": 15,
    "viewCount": 1474780,
    "likeCount": 12777
  },
  {
    "slug": "why-rich-woman-kills-22",
    "title": "Why Rich Woman Kills",
    "description": "At her father's funeral, a woman discovers her husband's secret homosexual affair. Driven by revenge, she begins her perilous plan by igniting a passionate affair with a seductive man—who unexpectedly turns out to be her new assistant and the hidden heir to her rival company. What makes a rich woman turn into an angel of vengeance?",
    "genres": [
      "Billionaire",
      "Romance"
    ],
    "poster": "/site-assets/ff4855d0df945c69.webp",
    "episodes": 60,
    "viewCount": 1297258,
    "likeCount": 1952
  },
  {
    "slug": "yes-mr-ceo-we-have-a-baby-14",
    "title": "Yes Mr. CEO, We Have A Baby!",
    "description": "Six years ago, Shirley's life shattered at her own promotion party — drugged by her half-sister, she woke up next to a stranger, reputation ruined, and soon vanished with a secret: she was pregnant. Now she’s back — with her son — ready to expose the truth. Working at her sister's fiancé’s company, Shirley starts digging… but things get complicated. Neil, the cold, emotionally distant fiancé, suddenly feels familiar. Her son connects with him instantly. And Shirley can’t shake the feeling that Neil might be more than just a coincidence. Is Neil the man from that night? What she finds could change everything.",
    "genres": [
      "Romance",
      "Billionaire"
    ],
    "poster": "/site-assets/8b5a96a0172909f4.webp",
    "episodes": 80,
    "viewCount": 1622025,
    "likeCount": 5218
  }
];

const STATIC_BY_SLUG = new Map(DRAMAS.map((drama) => [drama.slug, drama]));

type CacheEntry<T> = { value: T; expiresAt: number };
const cache = new Map<string, CacheEntry<unknown>>();
const DYNAMIC_DRAMAS = new Map<string, Drama>();

function getCached<T>(key: string): T | undefined {
  const hit = cache.get(key);
  if (!hit) return undefined;
  if (Date.now() > hit.expiresAt) {
    cache.delete(key);
    return undefined;
  }
  return hit.value as T;
}

function setCached<T>(key: string, value: T, ttlMs: number): T {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  return value;
}

function getUpstreamBaseUrl(): string {
  const envUrl =
    typeof process !== "undefined" ? process.env?.["DRAMA_UPSTREAM_URL"] : undefined;
  return (envUrl || "https://shortdrama.beatr.workers.dev").replace(/\/+$/, "");
}

function slugifyTitle(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return `${base || "drama"}-${id}`;
}

function parseNumericIdFromSlug(slug: string): string | undefined {
  const match = slug.match(/-(\d+)$/);
  return match?.[1];
}

function isRealBookId(id?: string): id is string {
  return Boolean(id && /^\d{9,}$/.test(id));
}

function parseCompactCount(val: unknown): number | undefined {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val !== "string") return undefined;
  const clean = val.trim().toUpperCase();
  const match = clean.match(/^([\d.]+)\s*([KMB]?)$/);
  if (!match) return undefined;
  const num = Number(match[1]);
  if (!Number.isFinite(num) || num <= 0) return undefined;
  const mult =
    match[2] === "B"
      ? 1_000_000_000
      : match[2] === "M"
        ? 1_000_000
        : match[2] === "K"
          ? 1_000
          : 1;
  return Math.round(num * mult);
}

async function fetchJsonSafe(
  url: string,
  timeoutMs = 7000,
): Promise<unknown | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json, text/plain, */*",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function mapApiBookToDrama(raw: Record<string, unknown>): Drama | null {
  const bookId = String(raw["bookId"] ?? raw["id"] ?? "").trim();
  const title = String(raw["bookName"] ?? raw["title"] ?? "").trim();
  if (!isRealBookId(bookId) || !title) return null;

  const slug = slugifyTitle(title, bookId);
  const episodes = Number(raw["totalEpisodes"] ?? raw["chapterCount"] ?? 0);
  const tags = Array.isArray(raw["tags"])
    ? raw["tags"].map((t) => String(t)).filter(Boolean)
    : [];

  const drama: Drama = {
    slug,
    title,
    description: String(raw["introduction"] ?? raw["description"] ?? ""),
    genres: tags.length > 0 ? tags : ["Drama"],
    poster: String(raw["coverWap"] ?? raw["cover"] ?? ""),
    sourceId: bookId,
    provider: "dramabox",
  };
  // Optional fields are left out rather than set to undefined.
  if (Number.isFinite(episodes) && episodes > 0) drama.episodes = episodes;
  const viewCount = parseCompactCount(raw["playCount"]);
  if (viewCount !== undefined) drama.viewCount = viewCount;

  DYNAMIC_DRAMAS.set(slug, drama);
  return drama;
}

function extractItemsArray(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.filter(
      (x): x is Record<string, unknown> => Boolean(x && typeof x === "object"),
    );
  }
  if (!payload || typeof payload !== "object") return [];
  const obj = payload as Record<string, unknown>;
  for (const key of ["data", "list", "results", "chapters", "episodes", "records"]) {
    const val = obj[key];
    if (Array.isArray(val)) {
      return val.filter(
        (x): x is Record<string, unknown> => Boolean(x && typeof x === "object"),
      );
    }
    if (val && typeof val === "object") {
      const nested = val as Record<string, unknown>;
      for (const subKey of ["data", "list", "records", "chapters", "episodes", "items"]) {
        if (Array.isArray(nested[subKey])) {
          return (nested[subKey] as unknown[]).filter(
            (x): x is Record<string, unknown> => Boolean(x && typeof x === "object"),
          );
        }
      }
    }
  }
  return [];
}

/** Fetches and caches live DramaBox catalog items from your Cloudflare Worker. */
export async function getLiveCatalog(): Promise<Drama[]> {
  const cached = getCached<Drama[]>("live-catalog");
  if (cached) return cached;

  const baseUrl = getUpstreamBaseUrl();
  const [trendingJson, homepageJson, latestJson] = await Promise.all([
    fetchJsonSafe(`${baseUrl}/api/trending`),
    fetchJsonSafe(`${baseUrl}/api/homepage`),
    fetchJsonSafe(`${baseUrl}/api/latest`),
  ]);

  const seen = new Set<string>();
  const live: Drama[] = [];

  for (const payload of [trendingJson, homepageJson, latestJson]) {
    for (const item of extractItemsArray(payload)) {
      const mapped = mapApiBookToDrama(item);
      if (mapped && !seen.has(mapped.slug)) {
        seen.add(mapped.slug);
        live.push(mapped);
      }
    }
  }

  return setCached("live-catalog", live, 10 * 60 * 1000);
}

export function findDrama(slug: string): Drama | undefined {
  return DYNAMIC_DRAMAS.get(slug) ?? STATIC_BY_SLUG.get(slug);
}

export async function findDramaAsync(slug: string): Promise<Drama | undefined> {
  const existing = findDrama(slug);
  if (existing) return existing;

  await getLiveCatalog();
  const fromCatalog = findDrama(slug);
  if (fromCatalog) return fromCatalog;

  const bookId = parseNumericIdFromSlug(slug);
  if (isRealBookId(bookId)) {
    const baseUrl = getUpstreamBaseUrl();
    const detailJson = await fetchJsonSafe(
      `${baseUrl}/api/drama/${encodeURIComponent(bookId)}`,
    );
    if (detailJson && typeof detailJson === "object") {
      const root = detailJson as Record<string, unknown>;
      const layer1 =
        root["data"] && typeof root["data"] === "object"
          ? (root["data"] as Record<string, unknown>)
          : root;
      const layer2 =
        layer1["data"] && typeof layer1["data"] === "object"
          ? (layer1["data"] as Record<string, unknown>)
          : layer1;
      const mapped = mapApiBookToDrama({ ...layer2, bookId });
      if (mapped) {
        DYNAMIC_DRAMAS.set(slug, { ...mapped, slug });
        return DYNAMIC_DRAMAS.get(slug);
      }
    }
  }

  return undefined;
}

/** Other dramas sharing a genre with this one, closest matches first. */
export function findRelatedDramas(drama: Drama, limit: number): Drama[] {
  const pool = [...DYNAMIC_DRAMAS.values(), ...DRAMAS];
  const genres = new Set(drama.genres);
  const seenTitles = new Set([drama.title]);
  return pool
    .map((other) => ({
      other,
      shared: other.genres.filter((genre) => genres.has(genre)).length,
    }))
    .filter((entry) => entry.shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared || (b.other.viewCount ?? 0) - (a.other.viewCount ?? 0),
    )
    .filter((entry) => {
      if (seenTitles.has(entry.other.title)) return false;
      seenTitles.add(entry.other.title);
      return true;
    })
    .slice(0, limit)
    .map((entry) => entry.other);
}

function buildPlaceholderEpisodes(count?: number): DramaEpisode[] {
  const total = count ?? 0;
  return Array.from({ length: total }, (_, idx) => ({
    number: idx + 1,
    title: `Episode ${idx + 1}`,
  }));
}

async function resolveUpstreamBookId(
  drama: Drama,
  baseUrl: string,
): Promise<string | null> {
  if (isRealBookId(drama.sourceId)) return drama.sourceId;
  const fromSlug = parseNumericIdFromSlug(drama.slug);
  if (isRealBookId(fromSlug)) return fromSlug;

  const searchJson = await fetchJsonSafe(
    `${baseUrl}/api/search?q=${encodeURIComponent(drama.title)}`,
  );
  const hits = extractItemsArray(searchJson);
  if (hits.length === 0) return null;

  const exact = hits.find(
    (item) =>
      String(item["bookName"] ?? item["title"] ?? "")
        .trim()
        .toLowerCase() === drama.title.trim().toLowerCase(),
  );
  const picked = exact ?? hits[0];
  const bookId = picked?.["bookId"] ?? picked?.["id"] ?? picked?.["book_id"];
  return isRealBookId(String(bookId ?? "")) ? String(bookId) : null;
}

export async function resolveDramaDetails(
  slug: string,
): Promise<Drama | undefined> {
  const cached = getCached<Drama>(`drama:${slug}`);
  if (cached) return cached;

  const base = await findDramaAsync(slug);
  if (!base) return undefined;

  const baseUrl = getUpstreamBaseUrl();
  const bookId = await resolveUpstreamBookId(base, baseUrl);

  if (!bookId) {
    return setCached(
      `drama:${slug}`,
      { ...base, episodeList: buildPlaceholderEpisodes(base.episodes) },
      10 * 60 * 1000,
    );
  }

  const chaptersJson = await fetchJsonSafe(
    `${baseUrl}/api/drama/${encodeURIComponent(bookId)}/chapters`,
  );
  const rawChapters = extractItemsArray(chaptersJson);

  const episodeList: DramaEpisode[] =
    rawChapters.length > 0
      ? rawChapters.map((ch, idx) => {
          const epNum = Number(
            ch["episode"] ??
              ch["number"] ??
              (typeof ch["chapterIndex"] === "number"
                ? ch["chapterIndex"] + 1
                : idx + 1),
          );
          return {
            number: Number.isFinite(epNum) && epNum > 0 ? epNum : idx + 1,
            title: String(
              ch["chapterName"] ?? ch["title"] ?? ch["name"] ?? `Episode ${idx + 1}`,
            ),
            ...(typeof ch["chapterImg"] === "string" ? { thumbnail: ch["chapterImg"] } : {}),
            locked: Boolean(ch["isCharge"] === 1 || ch["locked"]),
          };
        })
      : buildPlaceholderEpisodes(base.episodes);

  const episodeCount = Math.max(base.episodes ?? 0, episodeList.length);
  return setCached(
    `drama:${slug}`,
    {
      ...base,
      sourceId: bookId,
      ...(episodeCount > 0 ? { episodes: episodeCount } : {}),
      episodeList,
    },
    15 * 60 * 1000,
  );
}

export async function resolveEpisodeSource(
  slug: string,
  episodeNumber: number,
): Promise<EpisodeSource | null> {
  const cacheKey = `stream:${slug}:${episodeNumber}`;
  const cached = getCached<EpisodeSource>(cacheKey);
  if (cached) return cached;

  const drama = await resolveDramaDetails(slug);
  const matchingEpisode = drama?.episodeList?.find(
    (ep) => ep.number === episodeNumber,
  );
  if (matchingEpisode?.source?.url) {
    return setCached(cacheKey, matchingEpisode.source, 5 * 60 * 1000);
  }

  const rawOverrides =
    typeof process !== "undefined" ? process.env?.["DRAMA_STREAM_OVERRIDES"] : undefined;
  if (rawOverrides) {
    try {
      const parsed = JSON.parse(rawOverrides) as Record<
        string,
        Record<string, string>
      >;
      const overrideUrl = parsed[slug]?.[String(episodeNumber)];
      if (overrideUrl) {
        return setCached(
          cacheKey,
          {
            url: overrideUrl,
            format: overrideUrl.includes(".m3u8") ? "hls" : "mp4",
          },
          5 * 60 * 1000,
        );
      }
    } catch {
      // Ignore malformed JSON in env
    }
  }

  const baseUrl = getUpstreamBaseUrl();
  const bookId = drama?.sourceId;
  if (!isRealBookId(bookId)) return null;

  const streamJson = await fetchJsonSafe(
    `${baseUrl}/api/drama/${encodeURIComponent(bookId)}/stream-url/${episodeNumber}`,
  );

  if (streamJson && typeof streamJson === "object") {
    const root = streamJson as Record<string, unknown>;
    const layer1 =
      root["data"] && typeof root["data"] === "object"
        ? (root["data"] as Record<string, unknown>)
        : root;
    const layer2 =
      layer1["data"] && typeof layer1["data"] === "object"
        ? (layer1["data"] as Record<string, unknown>)
        : layer1;
    const chapter =
      layer2["chapter"] && typeof layer2["chapter"] === "object"
        ? (layer2["chapter"] as Record<string, unknown>)
        : layer2;
    const video =
      chapter["video"] && typeof chapter["video"] === "object"
        ? (chapter["video"] as Record<string, unknown>)
        : chapter;

    const mp4Url = typeof video["mp4"] === "string" ? video["mp4"].trim() : "";
    const m3u8Url = typeof video["m3u8"] === "string" ? video["m3u8"].trim() : "";
    const fallbackDirect = String(
      video["streamUrl"] ?? video["url"] ?? video["videoUrl"] ?? "",
    ).trim();

    if (mp4Url.startsWith("http")) {
      return setCached(
        cacheKey,
        { url: mp4Url, format: "mp4", quality: "720p" },
        5 * 60 * 1000,
      );
    }

    if (m3u8Url.startsWith("http")) {
      return setCached(
        cacheKey,
        { url: m3u8Url, format: "hls", quality: "720p" },
        5 * 60 * 1000,
      );
    }

    if (fallbackDirect.startsWith("http")) {
      return setCached(
        cacheKey,
        {
          url: fallbackDirect,
          format: fallbackDirect.includes(".m3u8") ? "hls" : "mp4",
        },
        5 * 60 * 1000,
      );
    }
  }

  return setCached(
    cacheKey,
    {
      url: `${baseUrl}/api/stream/${encodeURIComponent(bookId)}/${episodeNumber}`,
      format: "mp4",
    },
    2 * 60 * 1000,
  );
}
