// stations-data.js — single source of truth for all BlackBuddaFM station data
// Track entries use plain objects {title, note} — rendering is the component's job

const STATIONS = [
  {
    freq: 88.9,
    epNum: "01",
    genre: "JUNGLE",
    title: "EP 01 \u2013 JUNGLE: ORIGINAL NUTTAH SHOCKWAVE",
    subtitle: "THE ROOTS OF THE BREAKBEAT",
    desc: "Enter the era when London\u2019s illegal warehouse raves mutated into a darker, breakneck sound born from the concrete. This opening chapter traces jungle\u2019s explosive rise from 1991\u20131993, where chopped breaks met deep sub-bass and Caribbean sound system culture. Lock your frequency and stay tuned to the underground pulse.",
    duration1: "52:14",
    duration2: "35:20",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ CHARING CROSS, LONDON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    colors: {
      neonGreen: "#39FF14",
      neonPink: "#FF2DAA",
      surfaceLowest: "#0e0d0a",
      surfaceLow: "#1c1b18"
    },
    hostName: "DJ President Bailey",
    hostBio: "Original London breakbeat selector holding down the towers since '92. Straight dubplates.",
    vinylImg: "images/vinyl_02.webp",
    cardImg: "images/Jungle Magazine.webp",
    cardDate: "11.10.25",
    cardEp: "EP 01 / SYSTEM",
    tracks1: [
      { title: "Lennie De Ice \u2013 We Are I.E. (1991)", note: "The ultimate sonic bridge; unites bleep techno with heavy sub-bass and accelerated breakbeats." },
      { title: "SL2 \u2013 On A Ragga Tip (1992)", note: "Collides UK rave with Jamaican sound system culture, establishing the foundational ragga jungle blueprint." },
      { title: "Rufige Kru \u2013 Terminator (1992)", note: "Pioneers time-stretching on drum breaks to birth the metallic, moody darkcore aesthetic." },
      { title: "Origin Unknown \u2013 Valley of the Shadows (1993)", note: "Perfects atmospheric early jungle, balancing a legendary vocal sample with sweeping, sci-fi production." },
      { title: "Omni Trio \u2013 Renegade Snares (Foul Play Remix) (1993)", note: "Elevates the breakbeat from a rhythmic backing track into a complex, chopped lead instrument." },
      { title: "DJ Crystl \u2013 Warpdrive (1993)", note: "Captures the futuristic, intelligent pirate radio energy just before the underground exploded." }
    ],
    tracks2: [
      { title: "UK Apachi with Shy FX \u2013 Original Nuttah (1994)", note: "The ultimate crossover anthem; exports raw ragga jungle from the underground into the national charts." },
      { title: "M-Beat feat. General Levy \u2013 Incredible (1994)", note: "The commercial peak of ragga jungle that triggered an underground backlash and a deeper sonic shift." },
      { title: "Goldie \u2013 Inner City Life (1994)", note: "A lush, emotional masterpiece proving the genre belonged on full-length LPs, not just dancefloor 12-inches." },
      { title: "Roni Size \u2013 Music Box (1995)", note: "Unveils the rolling Bristol sound, driving sophisticated jazz double-bass licks to the forefront." },
      { title: "Alex Reece \u2013 Pulp Fiction (1995)", note: "Strips away chaotic breakbeats for a clean, driving two-step rhythm, piloting modern drum and bass." },
      { title: "DJ Trace \u2013 Mutant Revisited (1995)", note: "Birth of tech-step; deploys cold, dystopian Reese basslines to signal a dark new era." }
    ]
  },
  {
    freq: 91.2,
    epNum: "02",
    genre: "DRUM & BASS",
    title: "EP 02 \u2013 DRUM & BASS: SYMPHONIES IN THE SUB",
    subtitle: "THE ART OF THE ROLLING BREAKBEAT",
    desc: "Witness the rave retreat underground as late-90s jungle mutates into the sleek machine pressure of drum & bass. Relentless two-step rhythms and snarling tech-step basslines redefine the sound of the city. Hold the frequency and stay locked to the heartbeat of the streets.",
    duration1: "59:08",
    duration2: "40:15",
    duration3: "45:30",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ HOXTON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    trackUrl3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    colors: {
      neonPink: "#0066FF",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0f0a0a",
      surfaceLow: "#1d1919"
    },
    hostName: "DJ President Bailey",
    hostBio: "Hoxton pressure specialist. Bridging intelligent jazzy rollers with heavy techstep bass weight.",
    vinylImg: "images/vinyl_02.webp",
    cardImg: "images/Drum n Bass Magazine.webp",
    cardDate: "28.11.25",
    cardEp: "EP 02 / MOTION",
    tracks1: [
      { title: "Adam F \u2013 Circles (1997)", note: "Fuses atmospheric jungle roots with precise D&B engineering using a rolling jazz sample." },
      { title: "Roni Size / Reprazent \u2013 Brown Paper Bag (1997)", note: "Brings live acoustic instrumentation to D&B, securing a historic Mercury Prize for the scene." },
      { title: "Ed Rush, Optical & Fierce \u2013 Alien Girl (1998)", note: "The definitive neurofunk blueprint; introduces heavy, mechanical, undulating Reese basslines." },
      { title: "Bad Company UK \u2013 The Nine (1998)", note: "Stripped of all melody; stands as the absolute pinnacle of underground groove and dancefloor engineering." },
      { title: "Dillinja \u2013 Hard Noize (1998)", note: "Peak tear-out sound; saturated sub-bass engineered to push heavy club hardware to its breaking point." },
      { title: "Micky Finn & Aphrodite \u2013 Bad Ass (1996)", note: "Laid the rowdy blueprint for early jump-up with bouncy beats and massive hip-hop sampling." }
    ],
    tracks2: [
      { title: "Shy FX & T Power \u2013 Shake Ur Body (2001)", note: "Defies brooding underground rules to score an inescapable daytime radio and pop chart hit." },
      { title: "High Contrast \u2013 Racing Green (2004)", note: "The quintessential liquid anthem; fires up lush soul and disco influences at a rolling 170 BPM." },
      { title: "Pendulum \u2013 Tarantula (2005)", note: "Deploys massive rock-band energy and synth leads to rip D&B out of clubs onto global festival stages." },
      { title: "DJ Hazard & D Minds \u2013 Mr Happy (2007)", note: "An inescapable jump-up phenomenon; its screeching, modulating bassline completely dominated the clubs." },
      { title: "Chase & Status \u2013 No Problem (2011)", note: "Blends hyper-aggressive modern production with tribal and reggae energy for stadium-level dominance." },
      { title: "DJ Zinc \u2013 138 Trek (1999)", note: "A chronological pivot; drops the tempo to 138 BPM and accidentally bridges D&B to early garage." }
    ],
    tracks3: [
      { title: "Noisia & The Upbeats \u2013 Dead Limit (2015)", note: "The peak of modern electronic sound design, pushing neurofunk to hyper-detailed extremes." },
      { title: "Dimension & Sub Focus \u2013 Desire (2018)", note: "A stadium-sized masterclass in cinematic, emotional festival D&B for the global stage." },
      { title: "Hedex \u2013 MHITR (Semi-Automatic) (2023)", note: "Violently catchy modern jump-up designed for the social media age and a new generation of ravers." },
      { title: "Nia Archives \u2013 Baian\u00e1 (2022)", note: "Ignites the modern DIY jungle revival, pairing live vocals with raw, classic chopped breaks." },
      { title: "venbee, goddard. \u2013 messy in heaven (2022)", note: "Pairs personal singer-songwriter vocals with heavy liquid rollers to conquer the UK Top 40." },
      { title: "Chase & Status feat. Bou \u2013 Baddadan (2023)", note: "A heavy, definitive decade-defining roller bridging sound system roots with hyper-modern production." }
    ]
  },
  {
    freq: 93.5,
    epNum: "03",
    genre: "UK GARAGE",
    title: "EP 03 \u2013 UK GARAGE & 2-STEP: THE CHAMPAGNE SHUFFLE",
    subtitle: "2 STEP & NIGHT BUS ANTHEMS",
    desc: "Step into the late-90s Sunday club scene where UK Garage brought soul, swagger, and designer style to the underground. At 130 BPM, producers fused house, sub-bass, and chopped vocals into the unmistakable swing of 2-step. Tune the system and stay locked to this syncopated lineage.",
    duration1: "42:17",
    duration2: "38:40",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ SOHO",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    colors: {
      neonPink: "#D4AF37",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0e0e0e",
      surfaceLow: "#1c1b1b"
    },
    hostName: "DJ President Bailey",
    hostBio: "Soho Sunday session veteran. Strictly champagne swing, 4x4 bumps, and smooth 2-step vocals.",
    vinylImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_wEXSaYe5BZlrbBz85FsiQPhXYuNmtsceeT8911HmmvBcYb70OvO05QR6z0iBcVhFC6BkaeY2rkmdWMmtTiP4_60J5CEXvMFVrO7gTG5ElV40pvpCdtt_gDmDP4XJVZHxNlLfB2ybldd71gezzBsalGNrMCebFuNSHxa3bAb7zzqBKPJHhtFLQPRys7jCtHasO0X8SDn0yStshoHpgrUatItDnucGtsFMBk44IN_eo9QVEXRlITTyCRXFvREzsoIfs7OgEhHu5qQ",
    cardImg: "images/Garage Magazine.webp",
    cardDate: "04.12.25",
    cardEp: "EP 03 / SOUTH",
    tracks1: [
      { title: "Roy Davis Jr. ft. Peven Everett \u2013 Gabriel (Live Garage Mix) (1996)", note: "The foundational US-born blueprint that gave the UK scene a soulful escape from frantic breakbeats." },
      { title: "Tina Moore \u2013 Never Gonna Let You Go (Kelly G Bump-N-Go Dub) (1997)", note: "Syncopated vocal remix style that defined and maximized dancefloor swing for glamorous Sunday club nights." },
      { title: "Todd Edwards \u2013 Saved My Life (1995)", note: "Micro-chops vocals into rhythmic, percussive melodies, creating the absolute signature UKG production style." },
      { title: "Double 99 \u2013 Ripgroove (1997)", note: "The heavy speed garage template; weaponizes a 4x4 house beat with time-stretched vocal samples and jungle sub-bass." },
      { title: "Tuff Jam \u2013 Need Good Love (1997)", note: "The quintessential 4x4 champagne-era sound, packed with infectious swing and aspirational Sunday club energy." },
      { title: "MJ Cole \u2013 Sincere (1998)", note: "A broken, syncopated masterclass that removed the standard second and fourth kick drums to birth 2-step." },
      { title: "Shanks & Bigfoot \u2013 Sweet Like Chocolate (1999)", note: "Broke out of the underground to hit number one, cementing garage as a daytime radio pop phenomenon." },
      { title: "Sweet Female Attitude \u2013 Flowers (Sunship Mix) (2000)", note: "The definitive emotional peak, demonstrating that garage could carry deep, heartfelt soulful expression." }
    ],
    tracks2: [
      { title: "Artful Dodger \u2013 Re-Rewind (1999)", note: "A massive transatlantic anthem that shifted garage from underground to national pop phenomenon." },
      { title: "DJ Luck & MC Neat \u2013 A Little Bit of Luck (1999)", note: "The perfect MC-led anthem; establishes the classic DJ-MC pairing that defined the next decade of UK club music." },
      { title: "Wookie \u2013 Battle (2000)", note: "An irresistible fusion of deep house spirituality and UK garage syncopation, totally unique in its class." },
      { title: "Private / Zed Bias \u2013 Neighbourhood (2000)", note: "A moodier, deeper sound that signals the underground\u2019s natural evolution and the beginning of proto-grime." },
      { title: "Sticky ft. Ms. Dynamite \u2013 Booo! (2001)", note: "A feminist declaration and street landmark; Ms. Dynamite\u2019s raw lyricism reshapes the MC\u2019s cultural role." },
      { title: "Oxide & Neutrino \u2013 Bound 4 Da Reload (Casualty) (2000)", note: "Completely stripped-back production; this is the raw pirate radio anthem that bridges garage directly into grime." },
      { title: "So Solid Crew \u2013 21 Seconds (2001)", note: "A generation-defining chart-topper; gives 21 solo voices 21 seconds each, the purest distillation of collective power." },
      { title: "Pay As U Go Cartel \u2013 Champagne Dance (2001)", note: "An essential crew anthem bridging the gap between garage\u2019s champagne-era glamour and the raw energy of nascent grime." }
    ]
  },
  {
    freq: 95.8,
    epNum: "04",
    genre: "GRIME",
    title: "EP 04 \u2013 GRIME: ESKIMO ICE AGE",
    subtitle: "8-BAR BEATS & RAW STREET POETRY",
    desc: "Enter East London in 2002 as a new generation builds a colder, harder sound from the concrete up. Garage is stripped back into icy synths, sharp 8-bar rhythms, and pirate radio clashes. Lock in the dial and stay tuned to the raw underground pulse.",
    duration1: "38:45",
    duration2: "35:10",
    duration3: "32:15",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ BOW E3",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    trackUrl3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    colors: {
      neonPink: "#ffff00",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0d0d0c",
      surfaceLow: "#1c1c1a"
    },
    hostName: "DJ President Bailey",
    hostBio: "Eskimo-certified Bow E3 transmitter. Bringing cold 8-bar digital loops and raw street clashes.",
    vinylImg: "images/vinyl_03.webp",
    cardImg: "images/Grime magazine.webp",
    cardDate: "28.11.25",
    cardEp: "EP 04 / SKYLINE",
    tracks1: [
      { title: "Wiley \u2013 Eskimo (2002)", note: "The blueprint. Icy synths, stuttering rhythms and minimalist production define grime\u2019s foundational sound." },
      { title: "Wiley \u2013 Igloo (2003)", note: "Perfects the Eskimo Beat sound; an Arctic digital landscape that launched an entire scene." },
      { title: "Musical Mob \u2013 Pulse X (2002)", note: "The undetonated original; considered the first true grime instrumental recorded." },
      { title: "Dizzee Rascal \u2013 I Luv U (2003)", note: "Rascal\u2019s ferocious, complex debut; sets a whole new bar for lyrical complexity and aggression in UK music." },
      { title: "Roll Deep \u2013 Terrible (2003)", note: "The defining collective anthem; showcases Roll Deep\u2019s staggering lyrical depth and crew unity." },
      { title: "Lethal Bizzle \u2013 Pow (Forward) (2004)", note: "A violent, anarchic club phenomenon; its uncontrollable energy got it banned from multiple venues." },
      { title: "Kano \u2013 P\u2019s & Q\u2019s (2004)", note: "Kano\u2019s definitive arrival; connects raw street poetry with elevated artistry and mainstream potential." },
      { title: "Ruff Sqwad \u2013 Functions on the Low (2004)", note: "A deeply melancholic yet hard-edged classic; cinematic emotionalism meets raw grime production." }
    ],
    tracks2: [
      { title: "Jme \u2013 Serious (2006)", note: "The Boy Better Know aesthetic crystallised; uncompromising, dry, and sharply self-aware." },
      { title: "Tempa T \u2013 Next Hype (2009)", note: "Pure, unfiltered aggression as an art form; became one of the genre\u2019s greatest viral anthems." },
      { title: "Meridian Dan \u2013 German Whip (2014)", note: "The unexpected resurrection; a stripped-back, deadpan banger that reignited the mainstream\u2019s interest in grime." },
      { title: "Skepta ft. Jme \u2013 That\u2019s Not Me (2014)", note: "The manifesto of a generation refusing to compromise; the catalyst for grime\u2019s global renaissance." },
      { title: "Stormzy \u2013 Shut Up (2015)", note: "Pure disdain as a masterpiece; became a UK chart phenomenon through an unstoppable internet campaign." },
      { title: "Skepta \u2013 Shutdown (2015)", note: "The ultimate peak of Boy Better Know\u2019s movement; a genre-defining, generation-rallying anthem." },
      { title: "Kano \u2013 3 Wheel-ups (2016)", note: "Effortlessly bridges street credibility and sophisticated artistry; the most celebrated MC/actor of his generation." }
    ],
    tracks3: [
      { title: "Stormzy \u2013 Big For Your Boots (2017)", note: "Commanding mainstream dominance while staying firmly rooted in grime\u2019s confrontational values." },
      { title: "Dave & AJ Tracey \u2013 Thiago Silva (2016)", note: "A future grime legend is born; an effortlessly detailed lyrical showcase demanding a major record deal." },
      { title: "Ghetts ft. Skepta \u2013 IC3 (2020)", note: "A landmark collaboration; two legends at their absolute peak delivering one of grime\u2019s finest moments." },
      { title: "D Double E ft. Kano \u2013 Tell Me A Ting (2019)", note: "Veteran excellence personified; a masterclass in controlled aggression and earned authority." },
      { title: "Kano ft. D Double E & Ghetts \u2013 Class of Deja (2019)", note: "A reunion of unparalleled significance; the three founding MCs reunite on Kano\u2019s critically acclaimed HBO show." },
      { title: "Manga Saint Hilare \u2013 That\u2019s How We Like It (2020)", note: "Underground authenticity preserved; Manga rejects all commercial compromise to deliver relentless, complex bars." }
    ]
  },
  {
    freq: 98.1,
    epNum: "05",
    genre: "DUBSTEP",
    title: "EP 05 \u2013 DUBSTEP: SOUTH OF THE RIVER SHADOWS",
    subtitle: "SUB-LOW FREQUENCIES & HALF-TIME BEATS",
    desc: "Travel to early-2000s Croydon where a quiet revolution reshaped underground bass music forever. Sparse rhythms and deep half-step basslines create a dark, meditative sound built to shake the floorboards. Dial in and keep the system locked to the deep underground.",
    duration1: "48:32",
    duration2: "32:45",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ CROYDON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    colors: {
      neonPink: "#2b21de",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0a0d0e",
      surfaceLow: "#181a1c"
    },
    hostName: "DJ President Bailey",
    hostBio: "Croydon sub-bass architect. Meditative half-time vibrations to shake the metropolitan transit system.",
    vinylImg: "images/vinyl_04.webp",
    cardImg: "images/Dubstep Magazine .webp",
    cardDate: "15.12.25",
    cardEp: "EP 05 / SUB LOW",
    tracks1: [
      { title: "El-B \u2013 Buck & Bury (2001)", note: "The proto-dubstep prototype; combines broken garage rhythms with an impossibly deep, rattling sub-bass." },
      { title: "Benga & Skream \u2013 The Judgement (2003)", note: "An early Rinse FM pirate radio recording that captures the nascent south London scene at its most raw." },
      { title: "Digital Mystikz \u2013 Haunted (2005)", note: "Pure atmospheric dread; DMZ\u2019s defining sound of dark, spacious, meditative sub-bass pressure." },
      { title: "Loefah \u2013 Mud (2006)", note: "Industrial grade weight; Loefah\u2019s bass hits like concrete, defining the most brutal end of the DMZ sound." },
      { title: "Skream \u2013 Midnight Request Line (2005)", note: "A transcendent dubstep classic; melodic enough for the charts, dark enough for the underground." },
      { title: "Burial \u2013 Archangel (2007)", note: "A genre-defining masterpiece; street-level melancholy and urban solitude given perfect musical form." }
    ],
    tracks2: [
      { title: "Benga & Coki \u2013 Night (2008)", note: "The explosive transition moment; bridges underground DMZ experimentalism with high-energy rave culture." },
      { title: "Rusko \u2013 Cockney Thug (2007)", note: "Where dubstep goes brostep; aggressive wobble bass designed for maximum dancefloor carnage." },
      { title: "Magnetic Man \u2013 I Need Air (2010)", note: "The mainstream summit; three dubstep titans combine to deliver a chart-friendly, emotionally resonant anthem." },
      { title: "La Roux \u2013 In For The Kill (Skream Remix) (2009)", note: "The crossover that changed everything; makes dubstep's wobble bass a global pop production tool." },
      { title: "Katy B \u2013 Katy On A Mission (2010)", note: "A defining cultural moment; the perfect marriage of garage-rave energy and modern dubstep production." },
      { title: "Joy Orbison \u2013 Hyph Mngo (2009)", note: "A beautiful, melancholic anomaly; brings genuine emotional depth and restraint back to the bass underground." },
      { title: "James Blake \u2013 CMYK (2010)", note: "Post-dubstep\u2019s artistic peak; dismantles the genre\u2019s aggression entirely, leaving only raw emotional space." }
    ]
  },
  {
    freq: 100.4,
    epNum: "06",
    genre: "BASSLINE",
    title: "EP 06 \u2013 BASSLINE & NICHE: UP THE M1 MOTORWAY",
    subtitle: "UP THE M1 MOTORWAY",
    desc: "Head north as Yorkshire and the Midlands flip garage into a faster, louder club rebellion. Sweet R&B vocals collide with sharp 4x4 rhythms and wild mid-range bass pressure. Tune the system and stay locked to the rhythm of the North.",
    duration1: "45:30",
    duration2: "31:15",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ SHEFFIELD",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    colors: {
      neonPink: "#FF2DAA",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0e0a0d",
      surfaceLow: "#1c181b"
    },
    hostName: "DJ President Bailey",
    hostBio: "Up the M1 Sheffield pioneer. Bouncing 4x4 rhythms and heavy mid-range squelch workouts.",
    vinylImg: "images/vinyl_05.webp",
    cardImg: "images/Baseline magazine.webp",
    cardDate: "08.01.26",
    cardEp: "EP 06 / NORTH",
    tracks1: [
      { title: "Agent X \u2013 Decoy (2003)", note: "The skeleton key; unleashes a sharp, mid-range squelch bassline that defines Sheffield\u2019s raw underground sound." },
      { title: "Booda ft. Richard O \u2013 Niche Anthem (2003)", note: "The definitive declaration; names the club, names the sound, names a generation of northern ravers." },
      { title: "TRC \u2013 Oo Aa Ee (2005)", note: "Maximal northern energy; sweet female vocals collide with a distorted, mid-heavy bassline for pure dancefloor carnage." },
      { title: "Delinquent ft. Kcat \u2013 My Destiny (2006)", note: "The emotional peak of the genre; a bittersweet R&B vocal elevated by heavyweight Yorkshire bass pressure." },
      { title: "TS7 \u2013 Bradford (2007)", note: "The Bradford anthem; raw, unfiltered regional pride delivered over a relentlessly bouncing 4x4 rhythm." },
      { title: "DJ Q \u2013 The Original (2004)", note: "The title says it all; DJ Q crystallises the original, purist bassline house sound with expert precision." }
    ],
    tracks2: [
      { title: "T2 ft. Jodie \u2013 Heartbroken (2007)", note: "Crossover gold; an irresistible, emotionally direct anthem that carried bassline into the national mainstream." },
      { title: "H \u201cTwo\u201d O ft. Platnum \u2013 What\u2019s It Gonna Be (2008)", note: "The chart breakthrough that proved bassline\u2019s pop potential, despite the underground\u2019s fierce resistance." },
      { title: "DJ Q ft. MC Bonez \u2013 You Wot! (2007)", note: "The ultimate MC-led bassline anthem; raw energy and unmistakable northern accent define a scene\u2019s voice." },
      { title: "Danny Bond \u2013 The Pipe (2008)", note: "Pure, mechanical aggression; a monster sub-bass workout built for maximum system pressure and dancefloor dominance." },
      { title: "Wideboys \u2013 Sambuca (Bassline Mix) (2008)", note: "The London connection; West London producers make an unlikely, successful pilgrimage up the M1 motorway." },
      { title: "Crazy Cousinz \u2013 Bongo Jam (2008)", note: "A crucial transitional record that connects bassline\u2019s northern energy directly to London\u2019s emerging UK Funky movement." }
    ]
  },
  {
    freq: 102.7,
    epNum: "07",
    genre: "UK FUNKY",
    title: "EP 07 \u2013 UK FUNKY: THE TRIBAL SHIFT",
    subtitle: "SOCA PERCUSSION & EUPHORIC VOCALS",
    desc: "Feel warmth return to the underground as London swaps darkness for movement and celebration. Soulful house blends with syncopated African percussion to create a fresh new bounce. Lock in the dial and keep the sound system tuned to the evolution.",
    duration1: "50:11",
    duration2: "34:50",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ STRATFORD, EAST LONDON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    colors: {
      neonPink: "#FF6B1A",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0a0e0a",
      surfaceLow: "#181c18"
    },
    hostName: "DJ President Bailey",
    hostBio: "Stratford tribal house commander. Soca-infused percussion and warm, uplifting urban syncopation.",
    vinylImg: "images/vinyl_03.webp",
    cardImg: "images/Funky house magazine.webp",
    cardDate: "19.01.26",
    cardEp: "EP 07 / TRIBAL",
    tracks1: [
      { title: "Fish Go Deep \u2013 The Cure & The Cause (Dennis Ferrer Remix) (2006)", note: "The deep house foundation stone; African percussion and soulful chords establish the genre\u2019s warm blueprint." },
      { title: "Apple \u2013 Mr Choc (2007)", note: "An early UK Funky cornerstone; percussive, driving and deceptively sparse." },
      { title: "Crazy Cousinz \u2013 Bongo Jam (2008)", note: "The crucial bridge; transitions bassline\u2019s northern energy directly into London\u2019s emerging tribal house scene." },
      { title: "Princess Nyah \u2013 Frontline (Ill Blu Remix) (2008)", note: "Euphoric female vocals over complex tribal rhythms; the perfect encapsulation of UK Funky\u2019s celebratory spirit." },
      { title: "Lil Silva \u2013 Seasons (2008)", note: "A deeply atmospheric, melancholic counterpoint; proves the genre can carry complex emotional weight." },
      { title: "Roska \u2013 Squark (2009)", note: "Raw percussive energy at its finest; Roska\u2019s production is stripped back, organic and physically irresistible." },
      { title: "Marcus Nasty & Macabre Unit \u2013 Funky Monkey (2009)", note: "The pirate radio anthem; raw, unapologetic and perfectly calibrated for illegal Rinse FM transmission." },
      { title: "Donae\u2019o \u2013 Party Hard (2009)", note: "The crossover moment; UK Funky\u2019s irresistible rhythmic bounce breaks out of the underground and into clubs nationwide." }
    ],
    tracks2: [
      { title: "Egypt \u2013 In The Morning (2009)", note: "Sophisticated soulful vocals over a complex, multi-layered percussion groove that rewards repeated listens." },
      { title: "Gracious K \u2013 Migraine Skank (2009)", note: "A ridiculous, joyful viral phenomenon; the migraine skank dance move transcends the underground entirely." },
      { title: "K.I.G \u2013 Head, Shoulders, Kneez & Toez (2009)", note: "Novelty song to national phenomenon; an irresistible earworm that introduced UK Funky to the mainstream." },
      { title: "DJ Zinc ft. Ms. Dynamite \u2013 Wile Out (2010)", note: "A veteran legend reinventing himself; connects the jungle\u2019s DNA to UK Funky\u2019s tribal rhythms seamlessly." },
      { title: "Sneakbo \u2013 Touch Ah Button (2011)", note: "A transitional landmark; UK Funky\u2019s tribal bass begins dissolving into the afro-influenced sound of Afroswing." },
      { title: "D\u2019banj \u2013 Oliver Twist (2012)", note: "Global Afrobeats crossover complete; Nigerian pop fully colonises the UK charts and signals the genre\u2019s endpoint." }
    ]
  },
  {
    freq: 105.0,
    epNum: "08",
    genre: "ROAD RAP",
    title: "EP 08 \u2013 UK ROAD RAP: TALKIN\u2019 THE HARDEST",
    subtitle: "SOUTH LONDON STREET STORIES",
    desc: "Step into 2007 as a new wave of street storytellers slows the tempo and speaks with brutal clarity. DVD culture, mixtapes, and heavy 808s shape a raw new voice from the estates. Dial in and stay locked to the underground pulse.",
    duration1: "48:12",
    duration2: "33:20",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ BRIXTON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    colors: {
      neonPink: "#c8d5d6",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0d0a0a",
      surfaceLow: "#1a1515"
    },
    hostName: "DJ President Bailey",
    hostBio: "Brixton mixtape and DVD archivist. Gritty, unhurried stories over slow, heavy 808s.",
    vinylImg: "images/vinyl_07.webp",
    cardImg: "images/Road Rap magazine.webp",
    cardDate: "02.02.26",
    cardEp: "EP 08 / ROAD",
    tracks1: [
      { title: "Giggs \u2013 Talkin the Hardest (2007)", note: "The founding document; Giggs\u2019s deep, unhurried delivery and vivid street storytelling launch a whole new genre." },
      { title: "PDC \u2013 Villain (2008)", note: "Raw collective power from Peckham\u2019s finest; uncompromising street narratives over heavyweight 808 production." },
      { title: "K Koke \u2013 Are You Listening (2010)", note: "Lyrical precision over dark, cinematic beats; K Koke establishes himself as road rap\u2019s most gifted wordsmith." },
      { title: "Blade Brown \u2013 Bags and Boxes (2010)", note: "Effortlessly cool delivery over a hazy, atmospheric beat; Blade Brown\u2019s most iconic and influential record." },
      { title: "Youngs Teflon \u2013 Nandos (2010)", note: "Vivid, hyperlocal London street detail and sharp wit; a future road rap classic that defined an era." },
      { title: "Sneakbo \u2013 The Wave (2011)", note: "The South London sound fully formed; Sneakbo\u2019s melodic flow bridges road rap to the incoming Afroswing movement." },
      { title: "Nines \u2013 From Church Road to Hollywood (2011)", note: "Biographical mastery; Nines translates complex personal hardship into compelling, cinematic street narrative." }
    ],
    tracks2: [
      { title: "Potter Payper \u2013 Training Day (2013)", note: "A bruising, unfiltered masterclass; lyrical density and personal authenticity at the absolute peak of road rap." },
      { title: "Casisdead \u2013 Drugs Don\u2019t Work (2013)", note: "Deadpan darkness elevated to art; an anonymous, masked figure reframes the entire genre with black humour." },
      { title: "Krept & Konan \u2013 Don\u2019t Waste My Time (2013)", note: "Duo chemistry perfectly showcased; two very different flows create an irresistible and deeply personal narrative." },
      { title: "Skrapz \u2013 Los Pollos Hermanos (2014)", note: "Pop culture lyricism meets raw street reality; Skrapz\u2019s clever cultural references elevate road rap\u2019s artistic range." },
      { title: "Section Boyz \u2013 Lock Arff (2015)", note: "A wave-defining collective anthem; Section Boyz fuse road rap\u2019s weight with a melodic, drillish energy that previews the future." },
      { title: "67 \u2013 Let\u2019s Lurk (2016)", note: "Ruthless, energetic menace over sinister production; a transitional record bridging road rap and the incoming UK drill sound." }
    ]
  },
  {
    freq: 107.3,
    epNum: "09",
    genre: "UK DRILL",
    title: "EP 09 \u2013 UK DRILL: BRIXTON BLUEPRINT",
    subtitle: "SLIDING BASS & BRUTALIST NARRATIVES",
    desc: "Witness the rise of Britain\u2019s most controversial and globally influential street sound. Chicago drill is rebuilt in South London with sliding basslines, sharp snares, and rapid-fire hats. Tune the system and hold the frequency of the streets.",
    duration1: "44:50",
    duration2: "30:40",
    bitrate: "320 KBPS",
    location: "BLACK BUDDHA HQ KENNINGTON",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    colors: {
      neonPink: "#FF2A2A",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0a070e",
      surfaceLow: "#15101c"
    },
    hostName: "DJ President Bailey",
    hostBio: "Kennington drill relay station. Menacing slides, sharp hats, and brutalist street poetry.",
    vinylImg: "images/vinyl_04.webp",
    cardImg: "images/Drill Magazine.webp",
    cardDate: "16.02.26",
    cardEp: "EP 09 / BRIXTON",
    tracks1: [
      { title: "150 \u2013 Look How I\u2019m Smiling (2014)", note: "The zero-hour record; raw, unyielding violence as testimony, establishing the UK\u2019s own drill grammar." },
      { title: "67 \u2013 Let\u2019s Lurk (2016)", note: "Cold-blooded energy over sinister sliding basslines; the record that fully defines the South London drill aesthetic." },
      { title: "Harlem Spartans \u2013 Kennington Where It Started (2017)", note: "Hyperlocal pride anthem; the Spartans\u2019 vivid, visceral geography puts Kennington on the global map." },
      { title: "Zone 2 \u2013 Zone 2 Step (2017)", note: "Collective aggression weaponized; Tottenham\u2019s Zone 2 bring North London energy to a genre previously dominated by the South." },
      { title: "Loski \u2013 Hazards (2017)", note: "Effortless flow over atmospheric production; Loski\u2019s technical mastery and streetwise intelligence set him apart immediately." },
      { title: "Headie One x RV \u2013 Know Better (2018)", note: "Two contrasting voices in perfect dialogue; the record that signalled Headie One\u2019s evolution into a genuine superstar." },
      { title: "Unknown T \u2013 Homerton B (2018)", note: "East London\u2019s definitive declaration; raw, hyperlocal pride and unrelenting energy from Hackney\u2019s finest." }
    ],
    tracks2: [
      { title: "Russ Millions x Tion Wayne \u2013 Keisha & Becky (2019)", note: "Playful, commercial drill perfected; flips the genre\u2019s aggression into irresistible pop-culture hooks." },
      { title: "Headie One \u2013 18HUNNA (2019)", note: "Drill goes luxury; Headie bridges gritty street reality with high-end aesthetics, cementing his crossover status." },
      { title: "Central Cee \u2013 Day in the Life (2020)", note: "The independent takeover; Central Cee strips away block affiliations for sleek, universal street observations." },
      { title: "Central Cee \u2013 Loading (2020)", note: "Commercial drill masterclass; nostalgic jazz horns meet rolling 808s, expanding the genre\u2019s global demographic." },
      { title: "Tion Wayne x Russ Millions \u2013 Body (2021)", note: "The historic apex; the first pure UK drill record to capture the Official Singles Number 1 spot." },
      { title: "SR \u2013 Welcome To Brixton (2020)", note: "A menacing warning siren and dark underground textures hijack the international digital algorithm." },
      { title: "Dave & Central Cee \u2013 Sprinter (2023)", note: "Elite UK star power combines a lightweight drill bounce with luxury acoustic guitar loops for a 10-week Number 1 run." }
    ]
  },
  {
    freq: 109.8,
    epNum: "10",
    genre: "AFROSWING",
    title: "EP 10 \u2013 AFROSWING: TRANSATLANTIC ROYALTY",
    subtitle: "MELODIC DANCEHALL & AFROBEATS FUSION",
    desc: "Step out of the darkness as Afroswing brings melody, rhythm, and celebration to the forefront. British bass culture merges with West African highlife and Jamaican dancehall into something vibrant and global. Lock in the dial and stay tuned to the sound system.",
    duration1: "53:40",
    duration2: "36:15",
    bitrate: "320 KBPS",
    location: "EAST LONDON TRANSIT DOCK",
    trackUrl1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    trackUrl2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    colors: {
      neonPink: "#00C2B2",
      neonGreen: "#a1fb00",
      surfaceLowest: "#0e090b",
      surfaceLow: "#1c1216"
    },
    hostName: "DJ President Bailey",
    hostBio: "Peckham transatlantic wave controller. Blending afrobeats melodies with dancehall riddims.",
    vinylImg: "images/vinyl_09.webp",
    cardImg: "images/Afro swing Magazine.webp",
    cardDate: "02.03.26",
    cardEp: "EP 10 / ROYAL",
    tracks1: [
      { title: "J Hus \u2013 Did You See (2017)", note: "The undisputed blueprint. J Hus and Jae5 balance London rap cadences with undeniable African melodies, shifting British pop history." },
      { title: "Kojo Funds x J Hus \u2013 Warning (2016)", note: "Underground clash of titans; crystallizes the genre\u2019s title with a rugged, dancehall-infused vocal style carrying immense street weight." },
      { title: "Not3s \u2013 Addison Lee (2017)", note: "Digital virality unlocked; trades complex lyricism for an inescapable, lighthearted hook that defined London\u2019s youth culture." },
      { title: "Dave ft. J Hus \u2013 Samantha (2017)", note: "Elite lyricism meets melodic diaspora waves. Dave\u2019s introspective piano storytelling provides a stark contrast to Hus\u2019s infectious chorus." },
      { title: "IAMDDB \u2013 Shade (2017)", note: "Manchester\u2019s female vanguard injects hazy trap and neo-soul into the rhythmic bounce, creating a smoked-out club staple." },
      { title: "Ramz \u2013 Barking (2017)", note: "Total chart saturation; an upbeat, universally relatable anthem peaks at Number 2, establishing Afroswing as the national soundtrack." }
    ],
    tracks2: [
      { title: "Krept & Konan \u2013 Freak of the Week (2015)", note: "Early foundational crossover template; high-end R&B trends collide with a massive, platinum-selling club bounce." },
      { title: "MoStack \u2013 Shine Girl (2019)", note: "The superstar link-up; MoStack utilizes his signature cheeky, melodic flow alongside Stormzy to craft an empowering summer staple." },
      { title: "D-Block Europe \u2013 Kitchen Kings (2019)", note: "The evolution into the \u2018Wave\u2019; Young Adz and Dirtbike LB fuse Atlanta\u2019s autotuned trap aesthetics with raw UK slang." },
      { title: "Aitch \u2013 Taste (Make It Shake) (2019)", note: "The melodic swing travels North; Manchester\u2019s Aitch delivers a highly charismatic, bouncy flow over a stripped-back bass-heavy riddim." },
      { title: "Dave ft. Burna Boy \u2013 Location (2019)", note: "Cross-continental bridge; a flawless, multi-platinum anthem linking elite UK rap directly with the global Afrobeats explosion." },
      { title: "Stormzy ft. Ed Sheeran & Burna Boy \u2013 Own It (2019)", note: "A historic Number 1 hit uniting UK rap weight, global pop royalty, and African giants on one dancefloor." },
      { title: "J Hus ft. Drake \u2013 Who Told You (2023)", note: "Reclaiming the Afroswing crown; an effortlessly smooth summer hit backed by a massive transatlantic co-sign from Toronto." },
      { title: "NSG \u2013 Grandad (2020)", note: "The East London collective perfects the communal, laid-back afro-fusion vibe for the 2020s scene." }
    ]
  }
];

if (typeof module !== 'undefined') { module.exports = STATIONS; }

// player.js — Black Buddha FM

// ── Tuner constants ───────────────────────────────────────────────────────────
const MIN_FREQ = 88.9;
const MAX_FREQ = 109.8;
const SIGNAL_LOCK_THRESH = 0.2;   // freq distance for "locked" state
const SIGNAL_FADE_THRESH = 1.5;   // freq distance for complete fade
const TUNE_LERP_FACTOR = 0.15;  // animation smoothing (0–1)

// ── Fallback genre images (single source of truth) ───────────────────────────
// Used by both renderMagazineCover() and renderBookletSpread()
const GENRE_FALLBACK_IMAGES = {
  'JUNGLE': 'images/fallback_jungle.webp',
  'DRUM & BASS': 'images/fallback_dnb.webp',
  'UK GARAGE': 'images/fallback_garage.webp',
  'GRIME': 'images/fallback_grime.webp',
  'DUBSTEP': 'images/fallback_dubstep.webp',
  'BASSLINE': 'images/fallback_bassline.webp',
  'UK FUNKY': 'images/fallback_funky.webp',
  'ROAD RAP': 'images/fallback_roadrap.webp',
  'UK DRILL': 'images/fallback_drill.webp',
  'AFROSWING': 'images/fallback_afroswing.webp',
  _default: 'images/fallback_jungle.webp',
};

// Larger resolution variants for the booklet gallery page
const GENRE_GALLERY_IMAGES = {
  'JUNGLE': 'images/gallery_jungle.webp',
  'DRUM & BASS': 'images/gallery_dnb.webp',
  'UK GARAGE': 'images/gallery_jungle.webp', // fallback for garage
  'GRIME': 'images/gallery_grime.webp',
  'DUBSTEP': 'images/gallery_dubstep.webp',
  'BASSLINE': 'images/gallery_bassline.webp',
  'UK FUNKY': 'images/gallery_funky.webp',
  'ROAD RAP': 'images/gallery_roadrap.webp',
  'UK DRILL': 'images/gallery_drill.webp',
  'AFROSWING': 'images/gallery_afroswing.webp',
  _default: 'images/gallery_jungle.webp',
};

function genreFallbackImg(genre, map) {
  return map[genre] || map._default;
}

// ── SVG icon strings ──────────────────────────────────────────────────────────
const SVG_PLAY = '<path d="M8 5v14l11-7z"/>';
const SVG_PAUSE = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';

// ── Helper: station lookups ───────────────────────────────────────────────────
function getStationByGenre(genre) {
  return STATIONS.find(s => s.genre === genre) || null;
}

// ── Helper: time formatting ───────────────────────────────────────────────────

/**
 * Parse a "MM:SS" duration string into seconds.
 * Returns null (instead of a silent magic number) when the string is missing
 * or malformed — callers must handle null explicitly.
 */
function parseDuration(str) {
  if (!str || typeof str !== 'string') return null;
  const parts = str.split(':');
  if (parts.length !== 2) return null;
  const m = parseInt(parts[0], 10);
  const s = parseInt(parts[1], 10);
  if (isNaN(m) || isNaN(s)) return null;
  return m * 60 + s;
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// ── Helper: hex → "r, g, b" string (single definition used everywhere) ────────
function hexToRgb(hex) {
  const shorthand = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const full = hex.replace(shorthand, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(full);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '255, 255, 255';
}

// ── Pre-calculate rgb strings on the STATIONS array ──────────────────────────
function precalculateColors() {
  STATIONS.forEach(s => {
    s.colors.rgb = hexToRgb(s.colors.neonPink);
  });
}

// ── Genre-specific Pirate Radio Shoutouts Database ───────────────────────────
const GENRE_SHOUTOUTS = {
  'JUNGLE': [
    "SHOUTOUT TO THE HACKNEY AND PECKHAM CREWS LOCKING IN!",
    "REWIND THAT SELECTA! WHEEL IT BACK!",
    "LOCKED ONTO 88.9 FM - ORIGINAL JUNGLE MASSIVE IN THE AREA!",
    "MC CHATTER: 'ALL THE RAVERS IN THE DANCE, PUT YOUR HANDS UP!'",
    "THE SOUND OF THE LONDON UNDERGROUND BASS CULTURE"
  ],
  'DRUM & BASS': [
    "DRUM & BASS PRESSURE IN FULL EFFECT!",
    "SHOUTOUT TO THE BRISTOL DRUM & BASS RAVERS!",
    "KEEP THE BASS WEIGHT RIGID, SYSTEM LOCKED!",
    "WARNING: HEAVY SUB-BASS LEVELS DETECTED!",
    "SHOUTOUT TO THE ORIGINAL RAVE REPUBLICS!"
  ],
  'UK GARAGE': [
    "IT'S A UK G THING TONIGHT - SPEED GARAGE IN SESSION!",
    "SHOUTOUT TO THE AYLESBURY ESTATE RAVERS LOCKING IN!",
    "MC: 'I'VE GOT THE FLAVA, THE RHYTHM, THE VIBE!'",
    "SPIN IT BACK SELECTA! TWICE AS NICE!",
    "BUMPING 2-STEP BASSLINES BROADCASTING LIVE"
  ],
  'GRIME': [
    "BOW E3 TO THE WORLD - GRIME ESKIMO BEATS LOADED!",
    "SHOUTOUT TO THE SKYLINE CREW RINSING THE SIGNAL!",
    "PIRATE LEVEL GRID: MC CLASH IN EAST LONDON BOOTH!",
    "LOCKED ON 95.8 FM - GRIME IN ITS PUREST FORM",
    "SHOUTOUT TO ALL MCs SPITTING COLD BARS!"
  ],
  'DUBSTEP': [
    "SUB-LOW FREQUENCIES CRYSTALLIZING IN CROYDON",
    "SHOUTOUT TO THE MEDITATIVE DEEP BASS MOVEMENT",
    "HALF-TIME PRESSURE SHAKING THE FLOORBOARDS ON 98.1",
    "DARKNESS IN SOUTH LONDON UNDERGROUND DOCK SESSIONS",
    "LOCKED ONTO THE SHADOWS OF THE BASS TRANSIT SYSTEM"
  ],
  'BASSLINE': [
    "UP THE M1 MOTORWAY - SHEFFIELD NICHE ANTHEMS!",
    "SHOUTOUT TO THE NORTHERN RAVERS LOCKING IN LIVE!",
    "4X4 RHYTHMS COLLIDING WITH HEAVY MID-RANGE BASS!",
    "SHOUTOUT TO BRADFORD AND LEEDS IN THE HOUSE!",
    "DJ SPIN THE BASSLINE TRACK AND MAKE IT BOUNCE!"
  ],
  'UK FUNKY': [
    "THE TRIBAL SHIFT - SOCA PERCUSSION IN THE CITY!",
    "SHOUTOUT TO STRATFORD AND EAST LONDON DOCK RAVERS!",
    "WARM SOULFUL HOUSE VOCALS MEETS TRIBAL BOUNCE!",
    "DANCEFLOOR SATURATION IN STRATFORD CLUB NIGHTS",
    "LOCKED ON FOR THE CELEBRATORY BASS ANTHEMS"
  ],
  'ROAD RAP': [
    "SOUTH LONDON STREET STORIES BROADCASTING LIVE",
    "SHOUTOUT TO THE CHURCH ROAD AND PECKHAM CREWS!",
    "RAW 808 BEATS AND UNFILTERED STORYTELLING",
    "TALKIN THE HARDEST FROM THE BRIXTON ESTATES",
    "DVD MIXTAPE CULTURE PRESERVING THE TRUE UNDERGROUND"
  ],
  'UK DRILL': [
    "THE BRIXTON DRILL BLUEPRINT IN FULL TRANSMISSION",
    "SHOUTOUT TO HARLEM SPARTANS AND THE KENNINGTON CREW!",
    "SLIDING 808 BASSLINES AND BRUTALIST NARRATIVES ON 107.3",
    "LOCKED ON FOR THE EAST LONDON HOMERTON DRILL CLASH",
    "STREET INTELLIGENCE TRANSIT GRID IN OPERATION"
  ],
  'AFROSWING': [
    "TRANSATLANTIC MELODIC DIASPORA VIBES",
    "SHOUTOUT TO NSG AND THE GRANDAD CREW LOCKING IN!",
    "MELODIC DANCEHALL FUSED WITH AFROBEATS RHYTHMS",
    "EAST LONDON TRANSIT DOCK IN CELEBRATORY MOVEMENT",
    "LOCKED ON FOR THE WEST AFRICAN HIGHLIFE VIBRATIONS"
  ]
};

// ── Build ticker from STATIONS data ──────────────────────────────────────────
function buildTicker() {
  const ticker = document.getElementById('ticker');
  if (!ticker) return;
  // Initialize ticker text using default active station (Jungle)
  updateTickerForStation(STATIONS[0]);
}

/** Feature 2: Update ticker text dynamically when station changes */
function updateTickerForStation(station) {
  const ticker = document.getElementById('ticker');
  if (!ticker || !station) return;

  const genre = station.genre.toUpperCase();
  const shoutouts = GENRE_SHOUTOUTS[genre] || [
    "BROADCASTING LIVE ON THE BASS TRANSIT NETWORK",
    "BLACK BUDDHA FM - PIRATE RADIO 24/7"
  ];

  const items = [
    `NOW TRANSMITTING: EP ${station.epNum} — ${station.genre}`,
    `TUNED FREQUENCY: ${station.freq.toFixed(1)} FM`,
    ...shoutouts,
    "BLACK BUDDHA FM — 30 YEARS OF BASS CULTURE"
  ];

  ticker.innerHTML = [...items, ...items].map(t => `<span>★</span> ${t.toUpperCase()}`).join(' &nbsp;&nbsp;&nbsp;&nbsp; ');
}

// ── Build miniature cassette shelf ───────────────────────────────────────────
function buildArchiveCards() {
  const grid = document.getElementById('cards-grid');
  if (!grid) return;

  STATIONS.forEach(station => {
    const color = station.colors.neonPink;
    const rgb = station.colors.rgb;
    const btn = document.createElement('button');
    btn.className = 'cassette-spine';
    btn.setAttribute('aria-label', `${station.title} - ${station.genre}`);

    btn.style.setProperty('--genre-color', color);
    btn.style.setProperty('--genre-color-alpha-heavy', `rgba(${rgb}, 0.4)`);
    btn.style.setProperty('--genre-color-alpha-glow', `rgba(${rgb}, 0.15)`);
    btn.style.setProperty('--genre-color-sticker', `rgba(${rgb}, 0.85)`);

    // Dynamic stagger rotations (max 1.5deg) and widths (35px to 41px)
    const randomWidth = 35 + Math.random() * 6;
    const randomRot = (Math.random() - 0.5) * 3;
    btn.style.width = `${randomWidth}px`;
    btn.style.transform = `rotate(${randomRot}deg)`;

    const hasBarcode = Math.random() < 0.4;
    const barcodeHtml = hasBarcode ? '<div class="spine-barcode-sticker"></div>' : '';

    const parts = station.title.split(/[\u2013\u2014-]/);
    const epShortName = parts[0] ? parts[0].trim() : `EP ${station.epNum}`;
    const epDisplayTitle = parts.slice(1).join('-').trim();

    btn.innerHTML = `
      <div class="cassette-3d-card">
        <div class="spine-body">
          <div class="spine-label">
            <div class="spine-stripe"></div>
            <div class="spine-text-rotated">
              <div class="rotated-inner">
                <span class="rotated-title">${epDisplayTitle}</span>
                <span class="rotated-subtitle">${epShortName}</span>
              </div>
            </div>
          </div>
          ${barcodeHtml}
          <div class="spine-tape-bottom">
            <div class="tape-block" style="height:4px;"></div>
            <div class="tape-block" style="height:3px;"></div>
            <div class="tape-block" style="height:4px;"></div>
          </div>
        </div>
        <div class="cover-body">
          <div class="cover-jcard">
            <div class="cover-stripe"></div>
            <div class="cover-content">
              <div class="cover-header">
                <span class="cover-genre">${station.genre}</span>
                <span class="cover-number">${epShortName}</span>
              </div>
              <div class="cover-main">
                <h3 class="cover-title">${epDisplayTitle}</h3>
                <span class="cover-dj">PRESIDENT BAILEY</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;

    btn.addEventListener('click', () => {
      initAudio();
      if (audioCtx) audioCtx.resume();

      // Set target lock for Option C transition
      window.targetStationLock = station;

      // Instantly change active station and UI theme
      activeStation = station;
      lastActiveStation = station;
      updateUIForStation(station);

      if (isAudioInitialized) {
        resetPartProgressUI(2);
        resetPartProgressUI(3);
        currentPart = 1;
        const wasPlaying = !audioEl.paused;
        audioEl.src = station.trackUrl1;
        audioEl.load();
        if (wasPlaying) {
          audioEl.play().catch(e => console.warn(e));
          updatePlayStateUI(true);
        }
      }

      // Animate the needle with the lock active
      animateTunerTo(station.freq, true);
    });

    grid.appendChild(btn);
  });
}

// ── Build controls panels ─────────────────────────────────────────────────────
function createControlsPanel(partNum, label) {
  const panel = document.createElement('div');
  panel.className = 'controls-panel';
  panel.id = `controls-part${partNum}`;
  if (partNum === 3) panel.style.display = 'none';

  const barHeightSets = [
    [40, 60, 30, 80, 20, 90, 40, 10],
    [30, 50, 20, 70, 40, 80, 30, 15],
    [25, 45, 15, 65, 35, 75, 25, 50],
  ];
  const heights = barHeightSets[partNum - 1] || barHeightSets[0];

  panel.innerHTML = `
    <div class="panel-part-label" id="label-pt${partNum}">${label}</div>
    <div class="ctrl-row">
      <button class="play-btn" id="play-btn-${partNum}" aria-label="Play Part ${partNum}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">${SVG_PLAY}</svg>
      </button>
      <div class="host-info">
        <span class="host-micro">HOST</span>
        <span class="host-name">PRESIDENT BAILEY</span>
      </div>
    </div>
    <div class="progress-block">
      <div class="progress-meta">
        <span class="prog-time" id="time-${partNum}">00:00 / 00:00</span>
        <span class="prog-signal" id="prog-signal-${partNum}">SIGNAL STABLE</span>
      </div>
      <div class="mini-wave" id="mini-wave-${partNum}">
        ${heights.map(h => `<div class="mini-bar" style="height:${h}%"></div>`).join('')}
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" id="fill-${partNum}"></div>
      </div>
    </div>`;

  return panel;
}

function buildControlsPanels() {
  const container = document.getElementById('controls-container');
  if (!container) return;
  container.appendChild(createControlsPanel(1, 'PART 1: THE MIX'));
  container.appendChild(createControlsPanel(2, 'PART 2: THE INTERVIEW'));
  container.appendChild(createControlsPanel(3, 'PART 3: THE SECTOR CHANGE'));
}

// ── DOM cache ─────────────────────────────────────────────────────────────────
// NOTE: cacheDOMRefs() must be called AFTER buildControlsPanels() and
//       buildArchiveCards() so the dynamically-created IDs already exist.
let DOM = {};

function cacheDOMRefs() {
  DOM = {
    tunerDisplay: document.getElementById('tuner-display'),
    tunerNeedle: document.getElementById('tuner-needle'),
    tunerStrength: document.getElementById('tuner-strength'),
    signalBadgeText: document.getElementById('signal-badge-text'),
    vinylFrame: document.getElementById('vinyl-frame'),
    heroBayPlayBtn: document.getElementById('hero-play-btn'),
    epBadge: document.getElementById('ep-badge'),
    statLength: document.getElementById('stat-length'),
    statGenre: document.getElementById('stat-genre'),
    statLocation: document.getElementById('stat-location'),
    // Optional monitor refs — null-checked before use (no shim divs needed)
    monitorTitle: document.getElementById('monitor-title'),
    monitorDuration: document.getElementById('monitor-duration'),
    monitorFreq: document.getElementById('monitor-freq'),
    gainKnob: document.getElementById('gain-knob'),
    knobLine: document.getElementById('knob-line'),
    recFlicker: document.querySelector('.rec-row .flicker'),
    heroBars: document.querySelectorAll('#hero-wave .wave-bar'),
    monitorBars: document.querySelectorAll('#monitor-bars .green-bar'),
    stationMarks: null, // populated after setupTunerUI()
    // 1-based part refs stored in plain objects (avoids null-at-0 footgun)
    progSignals: {
      1: document.getElementById('prog-signal-1'),
      2: document.getElementById('prog-signal-2'),
      3: document.getElementById('prog-signal-3'),
    },
    playBtns: {
      1: document.getElementById('play-btn-1'),
      2: document.getElementById('play-btn-2'),
      3: document.getElementById('play-btn-3'),
    },
    timeDisplays: {
      1: document.getElementById('time-1'),
      2: document.getElementById('time-2'),
      3: document.getElementById('time-3'),
    },
    fills: {
      1: document.getElementById('fill-1'),
      2: document.getElementById('fill-2'),
      3: document.getElementById('fill-3'),
    },
    vuSegmentsLeft: document.querySelectorAll('#vu-meter-left .vu-segment'),
    vuSegmentsRight: document.querySelectorAll('#vu-meter-right .vu-segment'),
  };
}

// ── Player state ──────────────────────────────────────────────────────────────
let currentFreq = 88.9;
let isDragging = false;
let lastElapsedSecond = -1;
let lastProgressPct = -1;
let activeStation = null;
let lastActiveStation = null;
let currentPart = 1;
let volumeFactor = 0.8;
let staticFactor = 0.06;
let currentBand = 'FM';
let currentThemeClass = null;
let isVisualizerRunning = false;

// ── Web Audio ─────────────────────────────────────────────────────────────────
let audioCtx = null;
let audioEl = null;
let audioSource = null;
let staticNode = null;
let staticGain = null;
let musicGain = null;
let filterNode = null;
let analyserNode = null;
let bassFilter = null;
let midFilter = null;
let trebleFilter = null;
let isAudioInitialized = false;

function initAudio() {
  if (isAudioInitialized) return;

  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioEl = new Audio();
  audioEl.crossOrigin = 'anonymous';
  audioEl.loop = true;

  audioSource = audioCtx.createMediaElementSource(audioEl);

  // Initialize EQ filters
  bassFilter = audioCtx.createBiquadFilter();
  bassFilter.type = 'lowshelf';
  bassFilter.frequency.value = 150;
  bassFilter.gain.value = 0;

  midFilter = audioCtx.createBiquadFilter();
  midFilter.type = 'peaking';
  midFilter.frequency.value = 1000;
  midFilter.Q.value = 1.0;
  midFilter.gain.value = 0;

  trebleFilter = audioCtx.createBiquadFilter();
  trebleFilter.type = 'highshelf';
  trebleFilter.frequency.value = 4000;
  trebleFilter.gain.value = 0;

  filterNode = audioCtx.createBiquadFilter();
  filterNode.type = 'lowpass';
  filterNode.frequency.value = 20000;

  musicGain = audioCtx.createGain();
  staticGain = audioCtx.createGain();
  analyserNode = audioCtx.createAnalyser();
  analyserNode.fftSize = 64;

  // White noise buffer for static effect
  const bufferSize = 2 * audioCtx.sampleRate;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

  staticNode = audioCtx.createBufferSource();
  staticNode.buffer = noiseBuffer;
  staticNode.loop = true;

  // Connect EQ nodes in series: audioSource -> Bass -> Mid -> Treble -> lowpass -> musicGain -> Analyser -> destination
  audioSource.connect(bassFilter);
  bassFilter.connect(midFilter);
  midFilter.connect(trebleFilter);
  trebleFilter.connect(filterNode);
  filterNode.connect(musicGain);

  musicGain.connect(analyserNode);
  staticNode.connect(staticGain);
  staticGain.connect(analyserNode);
  analyserNode.connect(audioCtx.destination);

  staticNode.start(0);
  staticGain.gain.value = 0;

  audioEl.addEventListener('play', () => {
    startProgressLoop();
    startVisualizerLoop();
    // Reapply playback rate on play to counter browser resets
    const pitchSlider = document.getElementById('pitch-slider');
    if (pitchSlider) {
      const val = parseFloat(pitchSlider.value);
      audioEl.playbackRate = val;
      const baseDur = 3.5;
      const newDur = baseDur / val;
      document.getElementById('reel-left')?.style.setProperty('--spindle-spin-dur', newDur + 's');
      document.getElementById('reel-right')?.style.setProperty('--spindle-spin-dur', newDur + 's');
    }
  });
  audioEl.addEventListener('loadedmetadata', () => {
    const pitchSlider = document.getElementById('pitch-slider');
    if (pitchSlider) {
      const val = parseFloat(pitchSlider.value);
      audioEl.playbackRate = val;
      const baseDur = 3.5;
      const newDur = baseDur / val;
      document.getElementById('reel-left')?.style.setProperty('--spindle-spin-dur', newDur + 's');
      document.getElementById('reel-right')?.style.setProperty('--spindle-spin-dur', newDur + 's');
    }
  });
  audioEl.addEventListener('pause', stopProgressLoop);

  isAudioInitialized = true;
  startVisualizer();
}

/**
 * Tear down the audio graph and stop the static source.
 * Called on window beforeunload to prevent AudioContext leaks.
 */
function teardownAudio() {
  if (!isAudioInitialized) return;
  try {
    if (audioEl) { audioEl.pause(); audioEl.src = ''; }
    if (staticNode) staticNode.stop();
    if (audioCtx) audioCtx.close();
  } catch (_) { /* ignore errors during teardown */ }
}

// ── Frequency helpers ─────────────────────────────────────────────────────────
function freqToPercent(freq) {
  const ratio = (freq - MIN_FREQ) / (MAX_FREQ - MIN_FREQ);
  return 5 + ratio * 90;
}

function percentToFreq(pct) {
  const ratio = Math.max(0, Math.min(1, (pct - 5) / 90));
  return MIN_FREQ + ratio * (MAX_FREQ - MIN_FREQ);
}

// ── Tuner UI setup ────────────────────────────────────────────────────────────
function setupTunerUI() {
  const ticksContainer = document.getElementById('tuner-ticks');
  const stationsContainer = document.getElementById('tuner-stations-container');

  const startTick = 88.5, endTick = 110.0;
  const totalTicks = Math.floor((endTick - startTick) / 0.5);
  for (let i = 0; i <= totalTicks; i++) {
    const f = startTick + i * 0.5;
    if (f < MIN_FREQ || f > MAX_FREQ) continue;
    const tick = document.createElement('div');
    const isMajor = Number.isInteger(Math.round(f * 10) / 10);
    tick.className = 'tuner-tick' + (isMajor ? ' major' : '');
    tick.style.left = freqToPercent(f) + '%';
    ticksContainer.appendChild(tick);
  }

  STATIONS.forEach(station => {
    const mark = document.createElement('div');
    mark.className = 'tuner-station-mark';
    mark.style.left = freqToPercent(station.freq) + '%';
    mark.setAttribute('data-freq', station.freq);
    mark.innerHTML = `<span class="freq-num">${station.freq.toFixed(1)}</span><span class="genre-name">${station.genre}</span>`;
    mark.addEventListener('click', e => {
      e.stopPropagation();
      initAudio();
      if (audioCtx) audioCtx.resume();
      animateTunerTo(station.freq);
    });
    stationsContainer.appendChild(mark);
  });

  DOM.stationMarks = document.querySelectorAll('.tuner-station-mark');
}

// ── Needle animation ──────────────────────────────────────────────────────────
let tunerAnimationId = null;

function animateTunerTo(targetFreq, isTapeClick = false) {
  if (!isTapeClick) {
    window.targetStationLock = null;
  }
  if (tunerAnimationId) cancelAnimationFrame(tunerAnimationId);
  const step = () => {
    const diff = targetFreq - currentFreq;
    if (Math.abs(diff) < 0.05) {
      currentFreq = targetFreq;
      window.targetStationLock = null;
      renderTuningState();
    } else {
      currentFreq += diff * TUNE_LERP_FACTOR;
      renderTuningState();
      tunerAnimationId = requestAnimationFrame(step);
    }
  };
  step();
}

// ── Tuning state — decomposed into focused functions ─────────────────────────

/** Pure signal math: returns { volume, staticVol, filterFreq, minDiff, nearest } */
function calcSignalMath() {
  let nearest = null, minDiff = Infinity;
  if (window.targetStationLock) {
    nearest = window.targetStationLock;
    minDiff = Math.abs(currentFreq - window.targetStationLock.freq);
  } else {
    STATIONS.forEach(s => {
      const d = Math.abs(currentFreq - s.freq);
      if (d < minDiff) { minDiff = d; nearest = s; }
    });
  }

  let volume = 0, staticVol = 1.0, filterFreq = 300;
  if (minDiff < SIGNAL_FADE_THRESH) {
    const ratio = minDiff / SIGNAL_FADE_THRESH;
    volume = Math.max(0, 1 - ratio);
    staticVol = ratio;
    filterFreq = 300 + (1 - ratio) * 19700;
  }

  return { volume, staticVol, filterFreq, minDiff, nearest };
}

/** Apply volume/filter values to the audio graph */
function applyAudioSignal(volume, staticVol, filterFreq) {
  if (!isAudioInitialized) return;
  const t = audioCtx.currentTime;
  musicGain.gain.setTargetAtTime(volume * volumeFactor, t, 0.05);
  staticGain.gain.setTargetAtTime(
    staticVol * staticFactor * (audioEl && audioEl.paused ? 0.3 : 1.0),
    t, 0.05
  );
  if (currentBand === 'AM') {
    filterNode.type = 'bandpass';
    filterNode.frequency.setTargetAtTime(Math.min(filterFreq, 2800), t, 0.05);
  } else {
    filterNode.type = 'lowpass';
    filterNode.frequency.setTargetAtTime(filterFreq, t, 0.05);
  }
  startVisualizerLoop();
}

/** Update header badge, needle, station-mark highlights, strength readout */
function updateNeedleUI(minDiff, nearest) {
  DOM.tunerNeedle.style.left = freqToPercent(currentFreq) + '%';
  DOM.signalBadgeText.textContent = `SIGNAL: ${currentFreq.toFixed(1)} FM`;

  const locked = minDiff < SIGNAL_LOCK_THRESH;
  DOM.stationMarks.forEach(mark => {
    const f = parseFloat(mark.getAttribute('data-freq'));
    if (nearest && nearest.freq === f && locked) {
      mark.classList.add('active');
    } else {
      mark.classList.remove('active');
    }
  });

  if (locked) {
    DOM.tunerStrength.textContent = `STRENGTH: ${Math.round((1 - minDiff / SIGNAL_LOCK_THRESH) * 20 + 80)}%`;
    setSignalStatus('SIGNAL STABLE', 'var(--neon-green)');
  } else if (minDiff < SIGNAL_FADE_THRESH) {
    DOM.tunerStrength.textContent = `STRENGTH: ${Math.round((1 - minDiff / SIGNAL_FADE_THRESH) * 40)}%`;
    setSignalStatus('SIGNAL DRIFT', 'var(--neon-pink)');
  } else {
    DOM.tunerStrength.textContent = 'STRENGTH: 0%';
    setSignalStatus('NO SIGNAL', 'var(--neon-pink)');
  }
}

/** Dim/undim cassette spines in the shelf */
function updateShelfHighlight() {
  document.querySelectorAll('#cards-grid .cassette-spine').forEach(spine => {
    const label = spine.getAttribute('aria-label');
    if (activeStation && label.includes(activeStation.title)) {
      spine.classList.remove('dimmed');
      spine.classList.add('active-tape');
    } else {
      spine.classList.remove('active-tape');
      if (activeStation) {
        spine.classList.add('dimmed');
      } else {
        spine.classList.remove('dimmed');
      }
    }
  });
}

/** Top-level coordinator — called on every needle move */
function renderTuningState() {
  const { volume, staticVol, filterFreq, minDiff, nearest } = calcSignalMath();

  const inRange = minDiff < SIGNAL_FADE_THRESH;
  const newActiveStation = inRange ? nearest : null;

  let stationChanged = false;
  if (window.targetStationLock) {
    if (newActiveStation === window.targetStationLock && activeStation !== window.targetStationLock) {
      lastActiveStation = window.targetStationLock;
      activeStation = window.targetStationLock;
      stationChanged = true;
    }
  } else {
    stationChanged = newActiveStation && newActiveStation !== lastActiveStation;
    if (stationChanged) {
      lastActiveStation = newActiveStation;
      activeStation = newActiveStation;
    }
  }

  if (stationChanged) {
    updateUIForStation(activeStation);

    if (isAudioInitialized) {
      resetPartProgressUI(2);
      resetPartProgressUI(3);
      currentPart = 1;
      const wasPlaying = !audioEl.paused;
      audioEl.src = activeStation.trackUrl1;
      audioEl.load();
      if (wasPlaying) audioEl.play().catch(e => console.warn(e));
    }
  } else if (!newActiveStation && !window.targetStationLock) {
    lastActiveStation = null;
    activeStation = null;
  }

  applyAudioSignal(volume, staticVol, filterFreq);
  updateNeedleUI(minDiff, nearest);
  updateShelfHighlight();
}

function setSignalStatus(text, color) {
  [1, 2, 3].forEach(i => {
    const el = DOM.progSignals[i];
    if (el) { el.textContent = text; el.style.color = color; }
  });
}

// ── Part progress UI helpers ──────────────────────────────────────────────────
function resetPartProgressUI(partNum) {
  if (DOM.fills[partNum]) DOM.fills[partNum].style.width = '0%';
  if (DOM.timeDisplays[partNum] && activeStation) {
    DOM.timeDisplays[partNum].textContent = `00:00 / ${activeStation[`duration${partNum}`] || '00:00'}`;
  }
  if (partNum === currentPart) {
    lastElapsedSecond = -1;
    lastProgressPct = -1;
  }
}

// ── Cassette animation helpers ────────────────────────────────────────────────
function animateCassetteLoading(station) {
  const door = document.getElementById('tape-door-lid');
  const tapeWrap = document.getElementById('cassette-tape-wrap');

  if (!door || !tapeWrap) return;

  // 1. Open the door
  door.classList.add('open');

  // 2. Slide the tape out
  tapeWrap.classList.remove('slide-in');
  tapeWrap.classList.add('slide-out');

  setTimeout(() => {
    // 3. Update the labels while the tape is hidden
    const epLabel = document.getElementById('cassette-ep-label');
    const genreLabel = document.getElementById('cassette-genre-label');
    const titleLabel = document.getElementById('cassette-title-label');

    if (epLabel) epLabel.textContent = `EP 0${station.epNum || 1}`;
    if (genreLabel) genreLabel.textContent = station.genre || 'PIRATE';
    if (titleLabel) {
      const cleanTitle = station.title.includes(':')
        ? station.title.split(':').slice(1).join(':').trim()
        : station.title.split(/[\u2013\u2014-]/).slice(1).join('-').trim();
      titleLabel.textContent = cleanTitle;
    }

    // 4. Slide the new tape in
    tapeWrap.classList.remove('slide-out');
    tapeWrap.classList.add('slide-in');

    setTimeout(() => {
      // 5. Close the door
      door.classList.remove('open');
    }, 600);
  }, 400);
}

function updateTapeReels(percent) {
  const rollLeft = document.getElementById('tape-roll-left');
  const rollRight = document.getElementById('tape-roll-right');
  if (!rollLeft || !rollRight) return;

  const minSize = 16;
  const maxSize = 34;

  const leftSize = maxSize - (percent / 100) * (maxSize - minSize);
  const rightSize = minSize + (percent / 100) * (maxSize - minSize);

  rollLeft.style.width = `${leftSize}px`;
  rollLeft.style.height = `${leftSize}px`;
  rollRight.style.width = `${rightSize}px`;
  rollRight.style.height = `${rightSize}px`;
}

function updatePartSelectorUI(partNum) {
  // Update aria-pressed states on part selector buttons
  document.querySelectorAll('.tape-part-btn').forEach(btn => {
    const partVal = parseInt(btn.getAttribute('data-part'), 10);
    btn.setAttribute('aria-pressed', partVal === partNum ? 'true' : 'false');
  });
  announceToScreenReader(`Active tape part changed to Part ${partNum}.`);
  document.querySelectorAll('.tape-part-btn').forEach(btn => {
    const p = parseInt(btn.getAttribute('data-part'), 10);
    if (p === partNum) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// ── Full UI update when station changes ───────────────────────────────────────
function updateUIForStation(station, partNum = 1) {
  // Theme class swap
  if (currentThemeClass) document.body.classList.remove(currentThemeClass);
  currentThemeClass = `theme-ep${station.epNum}`;
  document.body.classList.add(currentThemeClass);

  // Dynamic host & bio update
  const djNameEl = document.getElementById('now-tx-dj-name');
  const djBioEl = document.getElementById('now-tx-dj-bio');
  if (djNameEl) djNameEl.textContent = station.hostName || "DJ President Bailey";
  if (djBioEl) djBioEl.textContent = station.hostBio || "";

  // Dynamic screen glitch transition overlay
  const tapeArea = document.querySelector('.cassette-tape-area');
  if (tapeArea) {
    tapeArea.querySelector('.skin-transition-glitch')?.remove();
    const glitch = document.createElement('div');
    glitch.className = 'skin-transition-glitch';
    glitch.innerHTML = `
      <div style="animation: text-flicker 0.15s infinite alternate; font-family: 'Permanent Marker', cursive;">NOW SKINNING:</div>
      <div style="font-size: 16px; font-family: 'Permanent Marker', cursive; text-transform: uppercase; margin-top: 4px; color: var(--theme-primary); text-shadow: 0 0 10px var(--theme-primary);">${station.genre}</div>
    `;
    tapeArea.appendChild(glitch);
    setTimeout(() => {
      glitch.style.transition = 'opacity 0.2s ease-out';
      glitch.style.opacity = '0';
      setTimeout(() => glitch.remove(), 200);
    }, 800);
  }


  // CSS custom properties on root
  document.documentElement.style.setProperty('--surface-lowest', station.colors.surfaceLowest);
  document.documentElement.style.setProperty('--surface-low', station.colors.surfaceLow);

  // Badge and stat labels
  DOM.signalBadgeText.textContent = `SIGNAL: ${station.freq.toFixed(1)} FM`;
  DOM.statLength.textContent = station.duration1;
  DOM.statGenre.textContent = station.genre;
  DOM.statLocation.textContent = station.location;
  if (DOM.epBadge) DOM.epBadge.textContent = `EP ${station.genre} LIVE`;

  // Optional monitor elements (null-guarded — no shim divs required)
  if (DOM.monitorTitle) DOM.monitorTitle.textContent = station.genre;
  if (DOM.monitorDuration) DOM.monitorDuration.textContent = station.duration1;
  if (DOM.monitorFreq) DOM.monitorFreq.textContent = `${station.freq.toFixed(1)} FM`;

  // Center column episode title
  const customTitle = document.getElementById('ep-title-custom');
  if (customTitle) {
    const cleanTitle = station.title.includes(':')
      ? station.title.split(':').slice(1).join(':').trim()
      : station.title.split(/[\u2013\u2014-]/).slice(1).join('-').trim();
    customTitle.textContent = `EP ${station.epNum} - ${station.genre}: ${cleanTitle}`;
  }

  // Animate physical cassette load sequence
  animateCassetteLoading(station);
  announceToScreenReader(`Tuned to ${station.freq.toFixed(1)} FM. Now skinning ${station.genre} theme. ${station.title}.`);

  renderMagazineCover(station);
  syncMiniPlayerLabels(station);

  // Feature 2: Live dynamic ticker
  updateTickerForStation(station);

  // Hash-based deep linking — update hash without triggering double hashchange
  const newHash = `#/ep/${station.epNum}`;
  if (window.location.hash !== newHash) {
    if (isDragging) {
      window.history.replaceState(null, '', newHash);
    } else {
      window.history.pushState(null, '', newHash);
    }
  }

  // Save active station to localStorage
  localStorage.setItem('bbfm_activeStation', station.epNum);

  if (typeof updateTubeMapActiveState === 'function') {
    updateTubeMapActiveState(station.genre);
  }

  // Controls panels timing
  if (DOM.timeDisplays[1]) DOM.timeDisplays[1].textContent = `00:00 / ${station.duration1}`;
  if (DOM.timeDisplays[2]) DOM.timeDisplays[2].textContent = `00:00 / ${station.duration2}`;
  if (DOM.fills[1]) DOM.fills[1].style.width = '0%';
  if (DOM.fills[2]) DOM.fills[2].style.width = '0%';

  const hasPart3 = !!(station.duration3 && station.trackUrl3);
  const part3Panel = document.getElementById('controls-part3');
  if (part3Panel) part3Panel.style.display = hasPart3 ? 'flex' : 'none';
  if (hasPart3 && DOM.timeDisplays[3]) DOM.timeDisplays[3].textContent = `00:00 / ${station.duration3}`;
  if (DOM.fills[3]) DOM.fills[3].style.width = '0%';

  const part3Btn = document.getElementById('tape-part-btn-3');
  if (part3Btn) {
    part3Btn.style.display = hasPart3 ? 'block' : 'none';
  }
  currentPart = partNum;
  updatePartSelectorUI(partNum);
  localStorage.setItem('bbfm_currentPart', partNum);
}

// ── Magazine cover renderer ───────────────────────────────────────────────────
function buildMagazineFallbackHTML(station, imgUrl) {
  const color = station.colors.neonPink;
  const rgb = station.colors.rgb;
  return `
    <div class="magazine-dynamic-fallback" style="--genre-color: ${color}">
      <div class="mag-header">
        <span class="mag-brand">${station.genre} CULTURE MAGAZINE</span>
        <span class="mag-issue">ISSUE ${station.epNum}</span>
      </div>
      <div class="mag-title-main">${station.genre}</div>
      <div class="mag-artwork-wrap">
        <div class="mag-artwork-gradient" style="background: radial-gradient(circle, rgba(${rgb}, 0.5) 0%, #000 100%)">
          <img src="${imgUrl}" class="mag-artwork-img" alt="${station.genre} artwork" width="600" height="400">
        </div>
      </div>
      <div class="mag-content-list">
        <div class="mag-section-title">ORIGINAL VIBES</div>
        <div class="mag-section-desc">THE ROOTS OF ${station.genre} MUSIC</div>
        <div class="mag-interviews">INTERVIEWS: ${station.tracks1[0]?.title.split('–')[0].trim() || 'UNDERGROUND COLLECTIVE'}</div>
        <div class="mag-club-scene">CLUB SCENE: THEN &amp; NOW</div>
      </div>
      <div class="mag-barcode-wrap">
        <div class="mag-barcode"></div>
        <div class="mag-barcode-num">9 771234 567890</div>
      </div>
    </div>`;
}

function renderMagazineCover(station) {
  const mount = document.getElementById('magazine-cover-mount');
  if (!mount) return;
  if (station.cardImg) {
    // Feature 8: Skeleton loading state
    mount.innerHTML = `<div class="img-skeleton"><img src="${station.cardImg}" alt="${station.genre} Magazine Cover" class="magazine-img" loading="lazy" width="1089" height="1444"></div>`;
    const img = mount.querySelector('img');
    if (img) {
      img.addEventListener('load', () => img.closest('.img-skeleton')?.classList.add('loaded'));
      if (img.complete) img.closest('.img-skeleton')?.classList.add('loaded');
    }
  } else {
    mount.innerHTML = buildMagazineFallbackHTML(
      station,
      genreFallbackImg(station.genre, GENRE_FALLBACK_IMAGES)
    );
  }
}

// ── Playback ──────────────────────────────────────────────────────────────────
function playPart(partNum) {
  initAudio();
  if (audioCtx) audioCtx.resume();
  if (typeof window.stopBookletAudio === 'function') window.stopBookletAudio();

  if (!activeStation) {
    activeStation = getStationByGenre('JUNGLE') || STATIONS[0];
    currentFreq = activeStation.freq;
    renderTuningState();
  }

  const targetUrl = activeStation[`trackUrl${partNum}`];
  if (!targetUrl) return;

  const targetAbsUrl = new URL(targetUrl, location.href).href;
  if (currentPart !== partNum || audioEl.src !== targetAbsUrl) {
    resetPartProgressUI(currentPart);
    currentPart = partNum;
    updatePartSelectorUI(partNum);
    localStorage.setItem('bbfm_currentPart', partNum);
    audioEl.src = targetAbsUrl;
    audioEl.load();
    audioEl.play().then(() => updatePlayStateUI(true)).catch(e => console.warn(e));
  } else {
    if (audioEl.paused) {
      audioEl.play().then(() => updatePlayStateUI(true)).catch(e => console.warn(e));
    } else {
      audioEl.pause();
      updatePlayStateUI(false);
    }
  }
}

function togglePlay() {
  playPart(currentPart);
}

function updatePlayStateUI(isPlaying) {
  [1, 2, 3].forEach(i => {
    const btn = DOM.playBtns[i];
    if (!btn) return;
    const svg = btn.querySelector('svg');
    if (svg) svg.innerHTML = (isPlaying && currentPart === i) ? SVG_PAUSE : SVG_PLAY;
  });

  if (DOM.heroBayPlayBtn) {
    const svg = DOM.heroBayPlayBtn.querySelector('svg');
    if (svg) svg.innerHTML = isPlaying ? SVG_PAUSE : SVG_PLAY;
    const textNode = DOM.heroBayPlayBtn.childNodes[DOM.heroBayPlayBtn.childNodes.length - 1];
    if (textNode && textNode.nodeType === Node.TEXT_NODE) {
      textNode.textContent = isPlaying ? ' PAUSE TRANSMISSION' : ' LISTEN TO LATEST BROADCAST';
    }
  }

  DOM.vinylFrame?.classList.toggle('playing', isPlaying);
  if (DOM.recFlicker) DOM.recFlicker.style.animationPlayState = isPlaying ? 'running' : 'paused';

  // Spin spindles
  const rLeft = document.getElementById('reel-left');
  const rRight = document.getElementById('reel-right');
  if (rLeft) rLeft.classList.toggle('spinning', isPlaying);
  if (rRight) rRight.classList.toggle('spinning', isPlaying);

  // Update physical transport buttons pressed states
  const tPlay = document.getElementById('t-btn-play');
  const tPause = document.getElementById('t-btn-pause');
  if (tPlay) {
    tPlay.classList.toggle('active-pressed', isPlaying || (isAudioInitialized && !audioEl.paused));
  }
  if (tPause) {
    const isPaused = isAudioInitialized && audioEl.paused && audioEl.src !== '';
    tPause.classList.toggle('active-pressed', isPaused);
  }

  // Feature 1: Restore CSS idle bounce when paused
  const heroWave = document.getElementById('hero-wave');
  if (heroWave) {
    if (isPlaying) {
      heroWave.classList.add('active-visualizer');
    } else {
      heroWave.classList.remove('active-visualizer');
    }
  }
}

// ── RAF-based main progress loop ──────────────────────────────────────────────
let progressRafId = null;

function startProgressLoop() {
  if (progressRafId) return;
  const tick = () => {
    if (!audioEl || audioEl.paused) { progressRafId = null; return; }

    const elapsed = audioEl.currentTime;
    const elapsedSecRounded = Math.floor(elapsed);
    const durStr = (activeStation && activeStation[`duration${currentPart}`]) || '00:00';
    const durSecs = parseDuration(durStr);
    const dur = (durSecs !== null) ? durSecs : (audioEl.duration || 0);
    const pct = dur > 0 ? (elapsed / dur) * 100 : 0;

    if (Math.abs(pct - lastProgressPct) >= 0.25) {
      if (DOM.fills[currentPart]) DOM.fills[currentPart].style.width = pct + '%';
      const miniFill = document.getElementById('mini-progress-fill');
      const miniTimer = document.getElementById('mini-player-timer');
      if (miniFill) miniFill.style.width = pct + '%';
      if (miniTimer && typeof formatTime === 'function') miniTimer.textContent = `${formatTime(elapsed)} / ${formatTime(duration)}`;
      updateTapeReels(pct);
      lastProgressPct = pct;
    }

    if (elapsedSecRounded !== lastElapsedSecond) {
      if (DOM.timeDisplays[currentPart]) DOM.timeDisplays[currentPart].textContent = `${formatTime(elapsed)} / ${durStr}`;
      lastElapsedSecond = elapsedSecRounded;
    }

    progressRafId = requestAnimationFrame(tick);
  };
  progressRafId = requestAnimationFrame(tick);
}

function stopProgressLoop() {
  if (progressRafId) { cancelAnimationFrame(progressRafId); progressRafId = null; }
}

// ── Visualizer ────────────────────────────────────────────────────────────────
let miniBarSets = [];
let bufferLength = 0;
let dataArray = null;

function startVisualizer() {
  document.getElementById('hero-wave')?.classList.add('active-visualizer');
  miniBarSets = [
    document.querySelectorAll('#mini-wave-1 .mini-bar'),
    document.querySelectorAll('#mini-wave-2 .mini-bar'),
    document.querySelectorAll('#mini-wave-3 .mini-bar'),
  ];
  bufferLength = analyserNode.frequencyBinCount;
  dataArray = new Uint8Array(bufferLength);
  startVisualizerLoop();
}

function startVisualizerLoop() {
  if (isVisualizerRunning || !isAudioInitialized) return;
  isVisualizerRunning = true;
  requestAnimationFrame(drawVisualizer);
}

function drawVisualizer() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    decayBars(DOM.heroBars);
    decayBars(DOM.monitorBars);
    miniBarSets.forEach(decayBars);
    decayVUMeter(DOM.vuSegmentsLeft);
    decayVUMeter(DOM.vuSegmentsRight);
    const miniBars = document.querySelectorAll('#mini-wave .wave-bar');
    if (miniBars.length > 0) decayBars(miniBars);
    isVisualizerRunning = false;
    return;
  }

  analyserNode.getByteFrequencyData(dataArray);
  const playing = audioEl && !audioEl.paused;
  const staticVol = staticGain ? staticGain.gain.value : 0;

  const segmentsLeft = DOM.vuSegmentsLeft;
  const segmentsRight = DOM.vuSegmentsRight;

  if (!playing && staticVol === 0) {
    const stillDecaying = [
      decayBars(DOM.heroBars),
      decayBars(DOM.monitorBars),
      ...miniBarSets.map(decayBars),
    ].some(Boolean);

    decayVUMeter(segmentsLeft);
    decayVUMeter(segmentsRight);

    if (!stillDecaying) { isVisualizerRunning = false; return; }
  } else {
    updateBars(DOM.heroBars, dataArray, 0, 8);
    updateBars(DOM.monitorBars, dataArray, 4, 12);
    const activeMini = miniBarSets[currentPart - 1];
    if (activeMini) updateBars(activeMini, dataArray, 8, 16);

    // Calculate dynamic channel Left and Right VU levels
    let sumL = 0;
    for (let i = 0; i < 8; i++) sumL += dataArray[i] || 0;
    const avgL = sumL / 8;

    let sumR = 0;
    for (let i = 4; i < 12; i++) sumR += dataArray[i] || 0;
    const avgR = sumR / 8;

    updateVUMeter(segmentsLeft, avgL);
    updateVUMeter(segmentsRight, avgR);
  }

  requestAnimationFrame(drawVisualizer);
}

function updateVUMeter(segments, average) {
  if (!segments || !segments.length) return;
  const numSegments = segments.length;
  // Convert 0-255 average to active segments (0-10) with some sensitivity headroom
  const activeCount = Math.min(numSegments, Math.floor((average / 230) * numSegments));

  segments.forEach((seg, idx) => {
    const isLit = (numSegments - 1 - idx) < activeCount;
    seg.classList.toggle('active', isLit);
  });
}

function decayVUMeter(segments) {
  if (!segments || !segments.length) return;
  segments.forEach(seg => seg.classList.remove('active'));
}

function updateBars(bars, dataArr, startBin, endBin) {
  if (!bars || !bars.length) return;
  const binsPerBar = Math.max(1, Math.floor((endBin - startBin) / bars.length));
  bars.forEach((bar, idx) => {
    let sum = 0;
    const binStart = startBin + idx * binsPerBar;
    for (let i = 0; i < binsPerBar; i++) sum += dataArr[binStart + i] || 0;
    bar.style.height = (5 + (sum / binsPerBar / 255) * 93) + '%';
  });
}

function decayBars(bars) {
  if (!bars || !bars.length) return false;
  let active = false;
  bars.forEach(bar => {
    const cur = parseFloat(bar.style.height) || 5;
    if (cur > 5) { bar.style.height = Math.max(5, cur - 1.5) + '%'; active = true; }
  });
  return active;
}

// ── Tuner drag (mouse + touch) ────────────────────────────────────────────────
function updateNeedlePosition(clientX) {
  window.targetStationLock = null;
  const rect = DOM.tunerDisplay.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  currentFreq = Math.round(percentToFreq(pct) * 10) / 10;
  renderTuningState();
}

// ── Volume knob ───────────────────────────────────────────────────────────────
let isAdjustingVolume = false;
let volumeStartY = 0;
let volumeRotation = 45;

function applyKnobDelta(dy) {
  volumeRotation = Math.max(-135, Math.min(135, volumeRotation + dy * 2.5));
  DOM.knobLine.style.transform = `rotate(${volumeRotation}deg)`;
  volumeFactor = (volumeRotation + 135) / 270;

  if (isAudioInitialized && activeStation) {
    const diff = Math.abs(currentFreq - activeStation.freq);
    const ratio = diff / SIGNAL_FADE_THRESH;
    const vol = diff < SIGNAL_FADE_THRESH ? Math.max(0, 1 - ratio) : 0;
    musicGain.gain.setTargetAtTime(vol * volumeFactor, audioCtx.currentTime, 0.05);
    startVisualizerLoop();
  }
}

// Booklet logic extracted to magazine.js

// ── Event wiring ──────────────────────────────────────────────────────────────
function wireEvents() {
  // Tuner drag — mouse
  DOM.tunerDisplay.addEventListener('mousedown', e => {
    isDragging = true;
    initAudio();
    if (audioCtx) audioCtx.resume();
    updateNeedlePosition(e.clientX);
  });
  window.addEventListener('mousemove', e => { if (isDragging) updateNeedlePosition(e.clientX); });
  window.addEventListener('mouseup', () => { isDragging = false; });

  // Tuner drag — touch
  DOM.tunerDisplay.addEventListener('touchstart', e => {
    isDragging = true;
    initAudio();
    if (audioCtx) audioCtx.resume();
    updateNeedlePosition(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', e => { if (isDragging) updateNeedlePosition(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('touchend', () => { isDragging = false; });

  // Volume knob — mouse
  DOM.gainKnob.addEventListener('mousedown', e => {
    isAdjustingVolume = true;
    volumeStartY = e.clientY;
    initAudio();
    if (audioCtx) audioCtx.resume();
  });
  window.addEventListener('mousemove', e => {
    if (!isAdjustingVolume) return;
    const dy = volumeStartY - e.clientY;
    volumeStartY = e.clientY;
    applyKnobDelta(dy);
  });
  window.addEventListener('mouseup', () => { isAdjustingVolume = false; });

  // Volume knob — touch
  DOM.gainKnob.addEventListener('touchstart', e => {
    isAdjustingVolume = true;
    volumeStartY = e.touches[0].clientY;
    initAudio();
    if (audioCtx) audioCtx.resume();
  }, { passive: true });
  window.addEventListener('touchmove', e => {
    if (!isAdjustingVolume) return;
    const dy = volumeStartY - e.touches[0].clientY;
    volumeStartY = e.touches[0].clientY;
    applyKnobDelta(dy);
  }, { passive: true });
  window.addEventListener('touchend', () => { isAdjustingVolume = false; });

  // Part play buttons (1-indexed object)
  [1, 2, 3].forEach(i => {
    DOM.playBtns[i]?.addEventListener('click', () => playPart(i));
  });
  DOM.heroBayPlayBtn?.addEventListener('click', togglePlay);

  // Tape Parts Selector Buttons
  document.querySelectorAll('.tape-part-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const partNum = parseInt(btn.getAttribute('data-part'), 10);
      playPart(partNum);
    });
  });

  // Tape Pitch Slider
  const pitchSlider = document.getElementById('pitch-slider');
  const pitchValueDisplay = document.getElementById('pitch-value-display');
  if (pitchSlider) {
    pitchSlider.addEventListener('input', () => {
      const val = parseFloat(pitchSlider.value);
      if (pitchValueDisplay) {
        pitchValueDisplay.textContent = val.toFixed(2) + 'x';
      }
      if (audioEl) {
        audioEl.playbackRate = val;
        // Dynamically adjust the spin duration of the cassette spindles
        const baseDur = 3.5; // base spin duration at 1.00x
        const newDur = baseDur / val;
        document.getElementById('reel-left')?.style.setProperty('--spindle-spin-dur', newDur + 's');
        document.getElementById('reel-right')?.style.setProperty('--spindle-spin-dur', newDur + 's');
      }
    });
  }

  // Mechanical Cassette Deck Transport Controls
  document.getElementById('t-btn-rew')?.addEventListener('click', () => {
    if (!audioEl || !isAudioInitialized) return;
    audioEl.currentTime = Math.max(0, audioEl.currentTime - 30);
  });

  document.getElementById('t-btn-ffw')?.addEventListener('click', () => {
    if (!audioEl || !isAudioInitialized) return;
    audioEl.currentTime = Math.min(audioEl.duration || Infinity, audioEl.currentTime + 30);
  });

  document.getElementById('t-btn-play')?.addEventListener('click', () => {
    initAudio();
    if (audioCtx) audioCtx.resume();
    if (audioEl.paused) {
      audioEl.play().then(() => updatePlayStateUI(true)).catch(e => console.warn(e));
    }
  });

  document.getElementById('t-btn-pause')?.addEventListener('click', () => {
    if (!audioEl || !isAudioInitialized) return;
    if (!audioEl.paused) {
      audioEl.pause();
      updatePlayStateUI(false);
    }
  });

  document.getElementById('t-btn-stop')?.addEventListener('click', () => {
    if (!audioEl || !isAudioInitialized) return;
    audioEl.pause();
    audioEl.currentTime = 0;
    resetPartProgressUI(currentPart);
    updatePlayStateUI(false);
  });
  document.getElementById('t-btn-eject')?.addEventListener('click', () => {
    if (audioEl && isAudioInitialized) {
      audioEl.pause();
      updatePlayStateUI(false);
    }
    const door = document.getElementById('tape-door-lid');
    const tapeWrap = document.getElementById('cassette-tape-wrap');
    if (door && tapeWrap) {
      door.classList.add('open');
      tapeWrap.classList.remove('slide-in');
      tapeWrap.classList.add('slide-out');
    }
  });

  // EQ Knobs vertical drag logic
  ['bass', 'mid', 'treble'].forEach(param => {
    const knob = document.getElementById(`knob-${param}`);
    if (!knob) return;

    let isDraggingKnob = false;
    let startY = 0;
    let currentAngle = 0; // starts at 0 (center)

    knob.addEventListener('mousedown', e => {
      isDraggingKnob = true;
      startY = e.clientY;
      initAudio();
      if (audioCtx) audioCtx.resume();
    });

    window.addEventListener('mousemove', e => {
      if (!isDraggingKnob) return;
      const dy = startY - e.clientY; // upward drag increases value
      startY = e.clientY;

      // Update angle (approx 1.5 deg per pixel drag)
      currentAngle = Math.max(-135, Math.min(135, currentAngle + dy * 1.5));
      knob.style.transform = `rotate(${currentAngle}deg)`;

      // Map angle (-135 to 135) to Gain (-12 to 12 dB)
      const gainVal = (currentAngle / 135) * 12;

      // Update filter node gain
      if (param === 'bass' && bassFilter) bassFilter.gain.value = gainVal;
      if (param === 'mid' && midFilter) midFilter.gain.value = gainVal;
      if (param === 'treble' && trebleFilter) trebleFilter.gain.value = gainVal;
    });

    window.addEventListener('mouseup', () => {
      isDraggingKnob = false;
    });

    // Mobile touch support
    knob.addEventListener('touchstart', e => {
      isDraggingKnob = true;
      startY = e.touches[0].clientY;
      initAudio();
      if (audioCtx) audioCtx.resume();
    }, { passive: true });

    window.addEventListener('touchmove', e => {
      if (!isDraggingKnob) return;
      const dy = startY - e.touches[0].clientY;
      startY = e.touches[0].clientY;

      currentAngle = Math.max(-135, Math.min(135, currentAngle + dy * 1.5));
      knob.style.transform = `rotate(${currentAngle}deg)`;

      const gainVal = (currentAngle / 135) * 12;
      if (param === 'bass' && bassFilter) bassFilter.gain.value = gainVal;
      if (param === 'mid' && midFilter) midFilter.gain.value = gainVal;
      if (param === 'treble' && trebleFilter) trebleFilter.gain.value = gainVal;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDraggingKnob = false;
    });
  });

  // Band / mode toggles
  document.getElementById('band-group')?.querySelectorAll('.btn-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      if (audioCtx) audioCtx.resume();
      document.getElementById('band-group').querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active-green'));
      btn.classList.add('active-green');
      currentBand = btn.textContent.trim();
      renderTuningState();
    });
  });

  document.getElementById('mode-group')?.querySelectorAll('.btn-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('mode-group').querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active-pink'));
      btn.classList.add('active-pink');
    });
  });

  // Magazine click handlers moved to lazy-loaded magazine.js

  let resizeTimeout = null;
  window.addEventListener('resize', () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (typeof drawTubeLines === 'function') drawTubeLines();
    }, 100);
  });

  const navHamburger = document.getElementById('nav-hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerAboutLink = document.getElementById('drawer-about-link');

  if (navHamburger && mobileDrawer) {
    navHamburger.addEventListener('click', () => {
      const isExpanded = navHamburger.getAttribute('aria-expanded') === 'true';
      navHamburger.setAttribute('aria-expanded', !isExpanded);
      mobileDrawer.setAttribute('aria-hidden', isExpanded);
    });

    // Auto collapse menu drawer panel frame layer when link trigger maps anchor target location
    document.querySelectorAll('.mobile-drawer-link').forEach(link => {
      link.addEventListener('click', () => {
        navHamburger.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Cleanup on page unload to prevent AudioContext / static node leaks
  window.addEventListener('beforeunload', teardownAudio);
}

// ── Tube Map / Timeline ───────────────────────────────────────────────────────
const GENRES_METADATA = [
  {
    id: 'jungle', name: 'Jungle', era: '1991–1995', color: '#39FF14',
    x: 80, y: 100, genreKey: 'JUNGLE',
    location: 'Amen Park',
    description: "At Black Buddha HQ Charing Cross, the story begins with Jungle, the sound that erupted from London's early- 1990s rave underground. " +
      "Built on chopped breakbeats, heavy basslines, reggae influences, and multicultural energy, Jungle reflected the fast-moving pulse of the capital. " +
      "Positioned in the heart of the city, Charing Cross symbolizes the genre's role as the meeting point of Britain's emerging rave cultures.",
    artists: ['Goldie', 'Shy FX', 'LTJ Bukem', 'DJ Hype'],
  },
  {
    id: 'dnb', name: 'Drum & Bass', era: '1996–2005', color: '#0066FF',
    x: 200, y: 70, genreKey: 'DRUM & BASS',
    location: 'Sub Pressure',
    description: "Moving east to Black Buddha HQ Hoxton, Jungle evolves into the sleek, futuristic sound of Drum & Bass. " +
      "Hoxton's creative and club-focused atmosphere mirrors the genre's refinement, where rolling rhythms, technical production, and deep sub-bass became the new standard. " +
      "The area's influential clubs and record shops helped establish Drum & Bass as a global electronic movement.",
    artists: ['Goldie', 'LTJ Bukem', 'Roni Size', 'J Majik', 'Dillinja'],
  },
  {
    id: 'ukgarage', name: 'UK Garage', era: '1996–2002', color: '#D4AF37',
    x: 320, y: 130, genreKey: 'UK GARAGE',
    location: 'Champagne Square',
    description: "At Black Buddha HQ Soho, UK Garage captures the glamorous and stylish side of late-1990s London nightlife. " +
      "Characterized by shuffling rhythms, soulful vocals, and champagne-fuelled club culture, Garage thrived in the city's fashionable West End. " +
      "Soho represents the genre's crossover moment, when underground sounds entered mainstream British culture.",
    artists: ['Craig David', 'MJ Cole', 'Artful Dodger', 'So Solid Crew'],
  },
  {
    id: 'grime', name: 'Grime', era: '2002–2010', color: '#ffff00',
    x: 440, y: 130, genreKey: 'GRIME',
    location: 'Eskimo Central',
    description: "Black Buddha HQ Bow E3 marks the birthplace of Grime, a genre forged in East London's tower blocks, pirate radio stations, and youth clubs. " +
      "Built around icy synths, 140 BPM rhythms, and sharp lyricism, Grime reflected the realities and ambitions of a new generation. " +
      "Bow remains one of the most important locations in British music history due to its role in shaping the scene's pioneers.",
    artists: ['Wiley', 'Dizzee Rascal', 'Skepta', 'JME', 'Tinchy Stryder'],
  },
  {
    id: 'dubstep', name: 'Dubstep', era: '2001–2011', color: '#2b21de',
    x: 560, y: 100, genreKey: 'DUBSTEP',
    location: 'Croydon South',
    description: "At Black Buddha HQ Croydon, Dubstep emerges from South London's experimental underground. " +
      "Combining the darkness of dub, the weight of bass culture, and sparse electronic production, the genre created a completely new sonic language. " +
      "Croydon became legendary as the home of producers who transformed local innovation into a worldwide movement.",
    artists: ['Benga', 'Skream', 'Burial', 'Digital Mystikz', 'Kode9'],
  },
  {
    id: 'bassline', name: 'Bassline', era: '2003–2008', color: '#FF2DAA',
    x: 680, y: 70, genreKey: 'BASSLINE',
    location: 'Sheffield Exchange',
    description: "Black Buddha HQ Sheffield celebrates Bassline's rise in northern England. " +
      "Developed through clubs such as Niche, the genre amplified the speed garage formula with energetic basslines, catchy hooks, and an unmistakably regional identity. " +
      "Sheffield's independent spirit helped Bassline thrive outside London's cultural orbit while building a devoted national following.",
    artists: ['DJ Q', 'T2', 'Virus Syndicate', 'Chunky'],
  },
  {
    id: 'ukfunky', name: 'UK Funky', era: '2006–2012', color: '#FF6B1A',
    x: 800, y: 130, genreKey: 'UK FUNKY',
    location: 'Tribal Square',
    description: "At Black Buddha HQ Stratford, UK Funky represents a vibrant fusion of house music, Afro-Caribbean rhythms, and London's multicultural dance floors. " +
      "The genre brought warmth, percussion, and movement back to UK club culture during the late 2000s. " +
      "Stratford's diverse communities reflect the cross-cultural influences that gave UK Funky its distinctive sound.",
    artists: ["Donae'o", 'Crazy Cousinz', 'Roska', 'Lil Silva', 'Kyla'],
  },
  {
    id: 'roadrap', name: 'Road Rap', era: '2007–2016', color: '#c8d5d6',
    x: 920, y: 130, genreKey: 'ROAD RAP',
    location: 'Roadman Junction',
    description: "Black Buddha HQ Brixton explores UK Road Rap, the soundtrack of South London's streets and estates. " +
      "Inspired by both American hip-hop and local realities, the genre focused on authentic storytelling, ambition, and survival. " +
      "Brixton's long history of Black British culture and musical innovation makes it a fitting home for Road Rap's rise.",
    artists: ['Giggs', 'Blade Brown', 'Potter Payper', 'Casisdead', 'Nines'],
  },
  {
    id: 'ukdrill', name: 'UK Drill', era: '2014–2023', color: '#B3001B',
    x: 1040, y: 100, genreKey: 'UK DRILL',
    location: 'Brixton Central',
    description: "At Black Buddha HQ Kennington, UK Drill pushes the intensity of Road Rap into darker and more minimalist territory. " +
      "Defined by sliding basslines, sharp percussion, and uncompromising lyricism, the genre became one of Britain's most influential modern exports. " +
      "Kennington played a pivotal role in the development of the sound and remains closely associated with its earliest wave.",
    artists: ['67', 'Harlem Spartans', 'Loski', 'MizOrMac', 'Unknown T'],
  },
  {
    id: 'afroswing', name: 'Afroswing', era: '2015–2023', color: '#00C2B2',
    x: 1160, y: 100, genreKey: 'AFROSWING',
    location: 'Summer Heights',
    description: "The journey concludes at Black Buddha HQ Peckham, where Afroswing reflects London's global future. " +
      "Blending Afrobeats, rap, dancehall, R&B, and contemporary British influences, the genre celebrates connection between African and UK cultures. " +
      "Peckham's strong African diaspora communities helped make it one of the key centres of Afroswing's emergence and success.",
    artists: ['J Hus', 'Kojo Funds', "Not3s", 'Dave', 'MoStack'],
  },
];

// Pre-calculate rgb strings for GENRES_METADATA using the shared hexToRgb()
GENRES_METADATA.forEach(g => { g.rgb = hexToRgb(g.color); });

let activeGenreId = null;
const timelineNodeEls = [];

function drawTubeLines() {
  const svg = document.getElementById('tube-lines-svg-el');
  if (!svg) return;
  svg.innerHTML = '';

  // Background track
  let pathD = '';
  GENRES_METADATA.forEach((genre, idx) => {
    if (idx === 0) { pathD = `M ${genre.x} ${genre.y}`; return; }
    const prev = GENRES_METADATA[idx - 1];
    const midX = prev.x + (genre.x - prev.x) / 2;
    pathD += ` Q ${midX} ${genre.y} ${genre.x} ${genre.y}`;
  });

  const glowLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  glowLine.setAttribute('d', pathD);
  glowLine.setAttribute('fill', 'none');
  glowLine.setAttribute('stroke', '#1a202c');
  glowLine.setAttribute('stroke-width', '8');
  glowLine.setAttribute('stroke-linecap', 'round');
  svg.appendChild(glowLine);

  // Coloured segments
  for (let i = 0; i < GENRES_METADATA.length - 1; i++) {
    const start = GENRES_METADATA[i];
    const end = GENRES_METADATA[i + 1];
    const midX = start.x + (end.x - start.x) / 2;
    const seg = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    seg.setAttribute('d', `M ${start.x} ${start.y} Q ${midX} ${end.y} ${end.x} ${end.y}`);
    seg.setAttribute('fill', 'none');
    seg.setAttribute('stroke', start.color);
    seg.setAttribute('stroke-width', '5');
    seg.setAttribute('stroke-linecap', 'round');
    svg.appendChild(seg);
  }
}

function initTimelineNodes() {
  const container = document.getElementById('tube-stations-mount');
  if (!container) return;
  container.innerHTML = '';
  timelineNodeEls.length = 0;

  GENRES_METADATA.forEach(genre => {
    const btn = document.createElement('button');
    btn.className = 'genre-node-btn';
    btn.setAttribute('aria-label', `View timeline details for ${genre.name} era ${genre.era}`);
    btn.style.left = `${genre.x}px`;
    btn.style.top = `${genre.y}px`;

    btn.style.setProperty('--genre-color', genre.color);
    btn.style.setProperty('--genre-color-alpha', `rgba(${genre.rgb}, 0.4)`);
    btn.style.setProperty('--genre-color-alpha-light', `rgba(${genre.rgb}, 0.1)`);
    btn.style.setProperty('--genre-color-alpha-heavy', `rgba(${genre.rgb}, 0.2)`);
    btn.style.setProperty('--genre-color-alpha-glow', `rgba(${genre.rgb}, 0.15)`);
    btn.style.setProperty('--genre-color-sticker', `rgba(${genre.rgb}, 0.85)`);

    btn.innerHTML = `
      <div class="genre-node-circle" style="border-color:${genre.color};box-shadow:0 0 10px rgba(${genre.rgb}, 0.45);"></div>
      <div class="genre-node-label">
        <span class="genre-node-name">${genre.name}</span>
        <span class="genre-node-era">${genre.era}</span>
      </div>`;

    btn.addEventListener('click', () => handleGenreSelect(genre.id));
    container.appendChild(btn);
    timelineNodeEls.push({ el: btn, genre });
  });
}

function renderTimelineNodes() {
  timelineNodeEls.forEach(item => {
    item.el.classList.toggle('active', activeGenreId === item.genre.id);
    item.el.classList.toggle('dimmed', activeGenreId !== null && activeGenreId !== item.genre.id);
  });
}

function handleGenreSelect(id) {
  const clearBtn = document.getElementById('clear-signal-footer');

  if (activeGenreId === id) {
    activeGenreId = null;
    if (clearBtn) clearBtn.style.display = 'none';
  } else {
    activeGenreId = id;
    if (clearBtn) clearBtn.style.display = 'block';
    const g = GENRES_METADATA.find(x => x.id === id);
    const station = STATIONS.find(s => s.genre === g.genreKey);
    if (station) {
      initAudio();
      if (audioCtx) audioCtx.resume();
      animateTunerTo(station.freq);
    }
  }

  renderTimelineNodes();
  renderInfoPanel();
  updateRadarStatus();
}

function updateRadarStatus() {
  const pulseDot = document.getElementById('radar-pulse');
  const statusText = document.getElementById('radar-status-text');
  if (!pulseDot || !statusText) return;

  if (activeGenreId) {
    const genre = GENRES_METADATA.find(g => g.id === activeGenreId);
    pulseDot.style.background = genre.color;
    pulseDot.style.boxShadow = `0 0 10px ${genre.color}`;
    statusText.textContent = `${genre.name} LINE ACTIVE`;
    statusText.style.color = genre.color;
  } else {
    pulseDot.style.background = '#ff0055';
    pulseDot.style.boxShadow = '0 0 6px #ff0055';
    statusText.textContent = '1992 → PRESENT';
    statusText.style.color = '';
  }
}

function renderInfoPanel() {
  const mount = document.getElementById('info-panel-mount');
  if (!mount) return;
  mount.innerHTML = '';
  if (!activeGenreId) return;

  const genre = GENRES_METADATA.find(g => g.id === activeGenreId);

  const panel = document.createElement('div');
  panel.className = 'info-panel-container';
  panel.style.setProperty('--genre-color', genre.color);
  panel.style.setProperty('--genre-color-alpha', `rgba(${genre.rgb}, 0.4)`);
  panel.style.setProperty('--genre-color-alpha-heavy', `rgba(${genre.rgb}, 0.2)`);
  panel.style.setProperty('--genre-color-alpha-light', `rgba(${genre.rgb}, 0.1)`);
  panel.style.setProperty('--genre-color-alpha-glow', `rgba(${genre.rgb}, 0.08)`);
  panel.style.setProperty('--genre-color-sticker', `rgba(${genre.rgb}, 0.8)`);

  const tagsHtml = genre.artists.map(a => `<span class="artist-badge">${a}</span>`).join('');

  panel.innerHTML = `
    <div class="info-panel-glow"></div>
    <div class="info-panel-body">
      <div class="info-panel-header">
        <div>
          <div class="info-status-row">
            <div class="info-status-dot"></div>
            <span class="info-status-text">ROUTE CONNECTED</span>
          </div>
          <h3 class="info-panel-title">${genre.name} Station</h3>
          <div style="font-family: monospace;font-size:11px;color:var(--genre-color);margin-top:4px;font-weight:700;letter-spacing:0.05em;">LOCATION: ${genre.location.toUpperCase()}</div>
          <span class="info-panel-era">${genre.era} Era</span>
        </div>
        <button class="info-close-btn" id="info-close-trigger">✕ DISCONNECT</button>
      </div>
      <p class="info-description">${genre.description}</p>
      <div class="info-metadata-row">
        <div>
          <span style="font-family: monospace;font-size:10px;color:#a0aec0;display:block;margin-bottom:8px;text-transform:uppercase;">GENRE ARCHITECTS</span>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">${tagsHtml}</div>
        </div>
      </div>
    </div>`;

  panel.querySelector('#info-close-trigger').addEventListener('click', () => handleGenreSelect(genre.id));
  mount.appendChild(panel);
}

/** Called by updateUIForStation to keep tube map in sync when radio tunes */
function updateTubeMapActiveState(genreName) {
  const match = GENRES_METADATA.find(g => g.genreKey === genreName.toUpperCase());
  activeGenreId = match ? match.id : null;
  renderTimelineNodes();
  renderInfoPanel();
  updateRadarStatus();
}

// ── CRT Glitch Engine ─────────────────────────────────────────────────────────
function initCrtGlitchEngine() {
  const mount = document.getElementById('magazine-cover-mount');
  if (!mount) return;

  // Set up periodic random glitches
  setInterval(() => {
    // 30% chance to trigger glitch every 3 seconds
    if (Math.random() < 0.3) {
      mount.classList.add('crt-monitor-glitch');
      setTimeout(() => {
        mount.classList.remove('crt-monitor-glitch');
      }, 250 + Math.random() * 200); // glitch duration between 250ms and 450ms
    }
  }, 3000);
}

// ── Boot sequence ─────────────────────────────────────────────────────────────

// ── Broadcast Schedule Countdown & Signup Engine ─────────────────────────────
function initScheduleEngine() {
  const shows = [
    { day: 1, hour: 20, minute: 0, label: "EP 01 - Jungle Archives" },
    { day: 3, hour: 19, minute: 0, label: "EP 03 - UK Garage Special" },
    { day: 5, hour: 21, minute: 0, label: "EP 04 - Grime Eskimo Hour" },
    { day: 6, hour: 22, minute: 0, label: "EP 09 - Live Pirate Radio Clash" },
    { day: 0, hour: 18, minute: 0, label: "EP 05 - Dubstep Roots Session" }
  ];

  function updateTimer() {
    const now = new Date();

    // Update system clock (BST / London time)
    const clockEl = document.getElementById('schedule-sys-time');
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString('en-GB', { timeZone: 'Europe/London' });
    }

    // Find the next show date
    let nextShow = null;
    let minDiff = Infinity;

    shows.forEach(show => {
      // Create local date reflecting London timezone
      const options = { timeZone: 'Europe/London', year: 'numeric', month: 'numeric', day: 'numeric' };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      const parts = formatter.formatToParts(now);
      const londonYear = parseInt(parts.find(p => p.type === 'year').value, 10);
      const londonMonth = parseInt(parts.find(p => p.type === 'month').value, 10) - 1;
      const londonDay = parseInt(parts.find(p => p.type === 'day').value, 10);

      let targetDate = new Date(londonYear, londonMonth, londonDay, show.hour, show.minute, 0, 0);

      const currentDay = now.getDay();
      let dayDiff = show.day - currentDay;
      if (dayDiff < 0 || (dayDiff === 0 && now >= targetDate)) {
        dayDiff += 7;
      }
      targetDate.setDate(targetDate.getDate() + dayDiff);

      const diff = targetDate - now;
      if (diff < minDiff) {
        minDiff = diff;
        nextShow = { date: targetDate, label: show.label, day: show.day };
      }
    });

    // Highlight active day in schedule table
    document.querySelectorAll('.schedule-row[data-day]').forEach(row => {
      const rowDay = parseInt(row.getAttribute('data-day'), 10);
      if (nextShow && rowDay === nextShow.day) {
        row.style.background = 'rgba(var(--theme-primary-rgb), 0.08)';
        row.style.boxShadow = 'inset 3px 0 0 var(--theme-primary)';
      } else {
        row.style.background = '';
        row.style.boxShadow = '';
      }
    });

    // Render countdown and show labels
    const countdownEl = document.getElementById('schedule-countdown-timer');
    const showLabelEl = document.getElementById('schedule-next-show-name');
    if (showLabelEl && nextShow) showLabelEl.textContent = nextShow.label;

    if (countdownEl && nextShow) {
      const diffMs = nextShow.date - now;
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      countdownEl.innerHTML = `
        <span class="countdown-part">${String(hours).padStart(2, '0')}<small>H</small></span> : 
        <span class="countdown-part">${String(minutes).padStart(2, '0')}<small>M</small></span> : 
        <span class="countdown-part">${String(seconds).padStart(2, '0')}<small>S</small></span>
      `;
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Mock signup form submit with audio signals
window.handleSignalSignup = function () {
  const emailInput = document.getElementById('signup-email-input');
  const responseMsg = document.getElementById('signup-response-msg');
  if (!emailInput || !responseMsg) return;

  const email = emailInput.value.trim();
  responseMsg.className = 'signup-response';
  responseMsg.textContent = 'CONNECTING TO DIRECTORY...';

  // Play dial-up tick chirp
  if (window.audioCtx && window.audioCtx.state === 'running') {
    try {
      const osc = window.audioCtx.createOscillator();
      const gain = window.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(window.audioCtx.destination);
      osc.frequency.setValueAtTime(800, window.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, window.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, window.audioCtx.currentTime + 0.1);
      osc.start();
      osc.stop(window.audioCtx.currentTime + 0.15);
    } catch (e) { }
  }

  setTimeout(() => {
    responseMsg.className = 'signup-response success';
    responseMsg.innerHTML = `[ SIGNAL LINK ESTABLISHED: ${email.toUpperCase()} ]`;
    emailInput.value = '';

    // Play confirmation double chirp
    if (window.audioCtx && window.audioCtx.state === 'running') {
      try {
        const now = window.audioCtx.currentTime;
        const osc1 = window.audioCtx.createOscillator();
        const gain1 = window.audioCtx.createGain();
        osc1.connect(gain1);
        gain1.connect(window.audioCtx.destination);
        osc1.frequency.setValueAtTime(600, now);
        osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
        gain1.gain.setValueAtTime(0.04, now);
        gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
        osc1.start(now);
        osc1.stop(now + 0.16);
      } catch (e) { }
    }
  }, 1200);
};


// ── Sticky Persistent Bottom Mini-Player Engine ──────────────────────────────
let isMainPlayerVisible = true;

function updateMiniPlayerVisibility() {
  const miniPlayer = document.getElementById('persistent-player');
  if (!miniPlayer) return;
  const isPlaying = audioEl && !audioEl.paused;

  if (!isMainPlayerVisible && isPlaying) {
    miniPlayer.style.transform = 'translateY(0)';
  } else {
    miniPlayer.style.transform = 'translateY(100%)';
  }
}

function initMiniPlayerEngine() {
  const miniPlayBtn = document.getElementById('mini-btn-play-pause');
  const miniPrevBtn = document.getElementById('mini-btn-prev');
  const miniNextBtn = document.getElementById('mini-btn-next');
  const miniTrack = document.getElementById('mini-progress-track');

  // Play / Pause toggle
  miniPlayBtn?.addEventListener('click', () => {
    togglePlay();
  });

  // Prev / Next station tuning
  miniPrevBtn?.addEventListener('click', () => {
    if (!activeStation) return;
    const idx = STATIONS.findIndex(s => s.freq === activeStation.freq);
    if (idx !== -1) {
      const prevIdx = (idx - 1 + STATIONS.length) % STATIONS.length;
      animateTunerTo(STATIONS[prevIdx].freq);
    }
  });

  miniNextBtn?.addEventListener('click', () => {
    if (!activeStation) return;
    const idx = STATIONS.findIndex(s => s.freq === activeStation.freq);
    if (idx !== -1) {
      const nextIdx = (idx + 1) % STATIONS.length;
      animateTunerTo(STATIONS[nextIdx].freq);
    }
  });

  // Seek track logic
  miniTrack?.addEventListener('click', (e) => {
    if (!audioEl || !isAudioInitialized) return;
    const rect = miniTrack.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audioEl.currentTime = pct * audioEl.duration;
  });

  // Set up IntersectionObserver on main player deck
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isMainPlayerVisible = entry.isIntersecting;
      updateMiniPlayerVisibility();
    });
  }, { threshold: 0.1 });

  const playerDeck = document.querySelector('.cassette-player');
  if (playerDeck) observer.observe(playerDeck);
}

// Sync labels inside updateUIForStation
function syncMiniPlayerLabels(station) {
  const miniEp = document.getElementById('mini-player-ep');
  const miniGenre = document.getElementById('mini-player-genre');
  const miniTitle = document.getElementById('mini-player-title');
  if (miniEp) miniEp.textContent = `EP ${station.epNum}`;
  if (miniGenre) miniGenre.textContent = station.genre;
  if (miniTitle) {
    const cleanTitle = station.title.includes(':')
      ? station.title.split(':').slice(1).join(':').trim()
      : station.title.split(/[–—-]/).slice(1).join('-').trim();
    miniTitle.textContent = cleanTitle;
  }
}


// ── Accessibility Helper: Announce updates to screen readers ─────────────────
function announceToScreenReader(text) {
  const announcer = document.getElementById('a11y-announcer');
  if (announcer) {
    announcer.textContent = text;
  }
}

// Keypress listener for frequencies lists click simulations
function initA11yKeyboardSupport() {
  document.querySelectorAll('.freq-row[role="button"]').forEach(row => {
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        row.click();
      }
    });
  });
}

(function init() {
  precalculateColors();
  buildTicker();
  initCrtGlitchEngine();
  initScheduleEngine();
  initMiniPlayerEngine();
  initA11yKeyboardSupport();

  // Build dynamic DOM first, then cache refs to it
  buildControlsPanels();
  buildArchiveCards();
  cacheDOMRefs();

  setupTunerUI();
  wireEvents();

  // Tube map
  initTimelineNodes();
  drawTubeLines();

  // Get active station and tape part from Hash -> localStorage -> old searchParams -> default
  function getStationFromHash() {
    const hash = window.location.hash;
    const match = hash.match(/^#\/ep\/(\d+)/);
    if (match) {
      const epNum = match[1];
      return STATIONS.find(s => s.epNum === epNum);
    }
    return null;
  }

  let defaultStation = getStationFromHash();
  let defaultPart = 1;

  if (!defaultStation) {
    const savedEp = localStorage.getItem('bbfm_activeStation');
    if (savedEp) {
      defaultStation = STATIONS.find(s => s.epNum === savedEp);
    }
    const savedPart = localStorage.getItem('bbfm_currentPart');
    if (savedPart) {
      defaultPart = parseInt(savedPart, 10);
      if (isNaN(defaultPart) || defaultPart < 1 || defaultPart > 3) {
        defaultPart = 1;
      }
    }
  }

  if (!defaultStation) {
    const urlParams = new URLSearchParams(window.location.search);
    const stationParam = urlParams.get('station');
    if (stationParam) {
      const targetFreq = parseFloat(stationParam);
      defaultStation = STATIONS.find(s => Math.abs(s.freq - targetFreq) < 0.05);
    }
  }

  if (!defaultStation) {
    defaultStation = getStationByGenre('JUNGLE') || STATIONS[0];
  }

  const maxParts = defaultStation.trackUrl3 ? 3 : 2;
  if (defaultPart > maxParts) {
    defaultPart = 1;
  }

  // Restore volumeFactor from localStorage
  const savedVolume = localStorage.getItem('bbfm_volumeFactor');
  if (savedVolume !== null) {
    volumeFactor = parseFloat(savedVolume);
    if (isNaN(volumeFactor) || volumeFactor < 0 || volumeFactor > 1) {
      volumeFactor = 0.8;
    }
  }
  volumeRotation = volumeFactor * 270 - 135;
  if (DOM.knobLine) {
    DOM.knobLine.style.transform = `rotate(${volumeRotation}deg)`;
  }

  activeStation = defaultStation;
  lastActiveStation = defaultStation;
  currentFreq = defaultStation.freq;
  currentPart = defaultPart;
  updateUIForStation(defaultStation, defaultPart);

  DOM.tunerNeedle.style.left = freqToPercent(defaultStation.freq) + '%';
  document.querySelectorAll('.tuner-station-mark').forEach(mark => {
    if (parseFloat(mark.getAttribute('data-freq')) === defaultStation.freq) {
      mark.classList.add('active');
    }
  });

  // Clear signal footer button
  document.getElementById('clear-signal-footer')?.addEventListener('click', () => {
    if (activeGenreId) handleGenreSelect(activeGenreId);
  });

  // Scroll-aware Header & Ticker logic
  window.addEventListener('scroll', () => {
    const ticker = document.querySelector('.ticker-wrap');
    const header = document.querySelector('header');
    if (window.scrollY > 40) {
      ticker?.classList.add('scrolled');
      header?.classList.add('scrolled');
    } else {
      ticker?.classList.remove('scrolled');
      header?.classList.remove('scrolled');
    }
  });

  // Wire hashchange event to tune stations and play automatically on back/forward
  window.addEventListener('hashchange', () => {
    const station = getStationFromHash();
    if (station) {
      if (!activeStation || activeStation.freq !== station.freq) {
        initAudio();
        if (audioCtx) audioCtx.resume();
        animateTunerTo(station.freq);
        setTimeout(() => {
          const targetUrl = station[`trackUrl${currentPart}`];
          const targetAbsUrl = targetUrl ? new URL(targetUrl, location.href).href : '';
          if (audioEl.src !== targetAbsUrl || audioEl.paused) {
            playPart(currentPart);
          }
        }, 50);
      }
    }
  });

  // Lazy-load magazine.js using IntersectionObserver when scrolling near the Magazine Zone
  const magObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        const script = document.createElement('script');
        script.src = 'magazine.js';
        script.defer = true;
        script.onerror = () => {
          console.error("SIGNAL INTERRUPTED: Failed to load magazine.js");
          const container = document.querySelector('.magazine-zone');
          if (container) {
            const warning = document.createElement('div');
            warning.className = 'signal-interrupted-warning';
            warning.style.cssText = 'background: rgba(255, 0, 0, 0.2); border: 2px dashed #ff3333; color: #ff3333; font-family: monospace; font-size: 11px; padding: 12px; margin: 20px auto; text-align: center; font-weight: bold; text-shadow: 0 0 5px rgba(255, 0, 0, 0.5); max-width: 600px; border-radius: 4px;';
            warning.innerHTML = '[ WARNING: SIGNAL INTERRUPTED - MAGAZINE ARCHIVE OFFLINE ]';
            container.prepend(warning);
          }
        };
        document.body.appendChild(script);
      }
    });
  }, { rootMargin: '200px' });

  const magZone = document.querySelector('.magazine-zone');
  if (magZone) magObserver.observe(magZone);

  // Magazine/Booklet keyboard shortcuts delegated to window globals in magazine.js
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (typeof window.isMagazineModalOpen === 'function' && window.isMagazineModalOpen()) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (typeof window.closeBookletModal === 'function') window.closeBookletModal();
      } else if (e.code === 'ArrowRight' || e.code === 'ArrowDown') {
        e.preventDefault();
        if (typeof window.nextBookletSpread === 'function') window.nextBookletSpread();
      } else if (e.code === 'ArrowLeft' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (typeof window.prevBookletSpread === 'function') window.prevBookletSpread();
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (typeof window.toggleBookletAudio === 'function') window.toggleBookletAudio();
      }
    }
  });

  // Feature 4: JS-driven glitch page transitions (works on file:// and http://)
  // Create the transition overlay element
  const transOverlay = document.createElement('div');
  transOverlay.className = 'page-transition-overlay';
  document.body.appendChild(transOverlay);

  // Play glitch-in animation on page load
  document.body.classList.add('glitch-entering');
  document.body.addEventListener('animationend', function handler(e) {
    if (e.animationName === 'glitch-in') {
      document.body.classList.remove('glitch-entering');
      document.body.removeEventListener('animationend', handler);
    }
  });

  // Intercept internal navigation links
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only intercept local page navigations (not anchors, not external)
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;

    link.addEventListener('click', e => {
      e.preventDefault();
      const target = link.href;

      // Trigger glitch-out on the whole page
      document.body.style.animation = 'glitch-out 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
      transOverlay.style.opacity = '1';
      transOverlay.style.background = '#000';

      setTimeout(() => {
        window.location.href = target;
      }, 280);
    });
  });

  // Trigger autoplay if user clicked enter before player.js loaded
  if (window.shouldAutoPlayOnLoad) {
    enterStation();
  }
})();

function enterStation() {
  const splash = document.getElementById('splash-screen');

  if (splash) {
    splash.classList.add('fade-out');
    document.body.classList.remove('splash-active');
    setTimeout(() => {
      splash.remove();
    }, 800);
  } else {
    document.body.classList.remove('splash-active');
  }

  initAudio();
  if (audioCtx) {
    audioCtx.resume();
    try {
      const t = audioCtx.currentTime;
      // Play a cool cyberpunk power-up synth beep/static burst
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, t);
      osc.frequency.exponentialRampToValueAtTime(10, t + 0.4);

      gainNode.gain.setValueAtTime(0.15, t);
      gainNode.gain.exponentialRampToValueAtTime(0.01, t + 0.4);

      osc.start();
      osc.stop(t + 0.4);

      if (staticGain) {
        staticGain.gain.setValueAtTime(0.4, t);
        staticGain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
      }
    } catch (e) {
      console.warn("Failed to play custom glitch sound:", e);
    }
  }

  playPart(currentPart);
}

// Expose key variables and functions to window
window.playPart = playPart;
window.initAudio = initAudio;
window.enterStation = enterStation;
Object.defineProperty(window, 'currentPart', {
  get: function () { return currentPart; },
  set: function (val) { currentPart = val; },
  configurable: true,
  enumerable: true
});

