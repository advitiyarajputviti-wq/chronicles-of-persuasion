/* ============================================================================
   CHRONICLES OF PERSUASION V2 — Museum Editorial Infographic Dataset
   Authentic Wikimedia Commons archival plates & real recorded audio (.ogg).
   Harmonized 60-30-10 120° triadic palettes on warm archival gallery paper.
   ============================================================================ */

window.MEDIA_DATA = {
  meta: {
    title: "Chronicles of Persuasion",
    subtitle: "How Media Evolved, Weaponized Attention & Rewired the Human Mind (1440–2026)"
  },

  mediaCategories: [
    { key: "print",  label: "Print & Pamphlets",   color: "#A63D33" },
    { key: "press",  label: "Newspapers & Wire",   color: "#C29548" },
    { key: "poster", label: "Posters & Cinema",    color: "#B03830" },
    { key: "radio",  label: "Broadcast Radio",     color: "#225A6D" },
    { key: "tv",     label: "Network TV",          color: "#2B4359" },
    { key: "cable",  label: "Cable, MTV & VHS",    color: "#AD3B68" },
    { key: "web",    label: "Web & Search",        color: "#275196" },
    { key: "social", label: "Mobile, Social & AI", color: "#483D82" }
  ],

  eras: [
    /* ----------------------------------------------------------------------
       ERA 1: 1440–1799 — RENAISSANCE PRINTING PRESS
       ---------------------------------------------------------------------- */
    {
      id: 1,
      years: "1440–1799",
      shortName: "Printing Press",
      title: "Movable Type & the First Pamphlet Wars",
      thesis: "Oak screw presses broke the oral monopoly of kings and priests, turning single printed sheets into Europe’s first scalable weapon for religion and revolution.",
      dominant: {
        pct: 58,
        name: "Print & Woodblock Broadsides",
        reason: "Cut book reproduction time by 99%, letting dissenters print thousands of vernacular tracts faster than censors could burn them."
      },
      mediaShare: [
        { label: "Print & Pamphlets", pct: 58 },
        { label: "Oral Criers & Pulpits", pct: 24 },
        { label: "Broadsides", pct: 12 },
        { label: "Early Gazettes", pct: 6 }
      ],
      tools: [
        { year: "c. 1440", name: "Gutenberg Screw Press", role: "Bulk Engine", desc: "Wooden wine-press screw pressed inked metal type onto rag paper at ~250 sheets per hour." },
        { year: "c. 1450", name: "Movable Alloy Type", role: "Reusable Text", desc: "Cast lead-tin-antimony letters rearranged in hours instead of carving new wooden planks." },
        { year: "1500s",   name: "Relief Woodblocks", role: "Visual Hook", desc: "Carved caricatures printed beside text so illiterate citizens grasped slogans in seconds." },
        { year: "1605–1776", name: "Pamphlets & Broadsheets", role: "Viral Loop", desc: "Cheap folded tracts spread through taverns, coffeehouses, and mail coaches." }
      ],
      propaganda: {
        stage: "Birth of Printed Ideology (word coined 1622)",
        tactics: [
          "Vernacular ink bypassed Latin elites to address merchants and peasants directly.",
          "Grotesque woodcut caricatures communicated political sides to non-readers.",
          "Punchy 3-word emblems like “JOIN, OR DIE.” condensed complex coalitions into threat."
        ]
      },
      campaign: {
        name: "Franklin’s “Join, or Die” & Paine’s Common Sense",
        year: "1754 / 1776",
        tagline: "JOIN, OR DIE.",
        secondary: "“These are the times that try men’s souls.” — Thomas Paine, 1776",
        thenText: "Benjamin Franklin’s 1754 severed-snake woodcut rallied fragmented colonies; Thomas Paine’s plain-spoken pamphlet sold ~120,000 copies in three months—about 15 million modern equivalents.",
        todayText: "Every political meme, protest placard, and viral manifesto still runs on this exact recipe: strip a complex debate to one visceral metaphor, attach a 2–4 word ultimatum, and circulate it peer-to-peer."
      },
      patrons: {
        growth: {
          name: "Johann Fust & Elector Frederick III",
          role: "Capital Financer & Sovereign Protector",
          desc: "Fust bankrolled Gutenberg’s early press to commercialize printing; Frederick III shielded Martin Luther and Wittenberg’s booming print shops."
        },
        beneficiary: {
          name: "Protestant Princes & Publishing Dynasties",
          role: "Political & Commercial Winners",
          desc: "Northern princes seized church lands backed by pamphlets, while dynasties like Plantin-Moretus built continental empires printing Bibles and decrees."
        }
      },
      psychology: {
        before: "Fluid oral memory; authority rested in stained glass, chants, priests, and local elders.",
        after: "Silent private reading, linear cause-and-effect thought, and fierce awe of fixed printed words.",
        mechanisms: [
          { term: "Print Authority Bias", desc: "Rare permanent ink made printed statements feel sacred, objective, and indisputable." },
          { term: "Silent Interiority", desc: "Private reading nurtured inner conscience, enabling ordinary people to dissent from kings." },
          { term: "Imagined Communities", desc: "Millions reading identical tracts the same week began picturing themselves as one unified nation." }
        ]
      },
      artStyle: {
        movement: "Northern Renaissance Woodcut & Copperplate Engraving",
        artists: [
          { name: "Jost Amman", years: "1539–1591", note: "Chronicled craftsmen and print workshops with crisp, instructive linework (Ständebuch, 1568)." },
          { name: "Albrecht Dürer", years: "1471–1528", note: "Elevated woodcut cross-hatching into fine art of dazzling psychological realism." },
          { name: "Lucas Cranach the Elder", years: "1472–1553", note: "Ran Wittenberg’s print workshop producing the Reformation’s sharpest broadside satires." }
        ]
      },
      plate: {
        src: "assets/plates/era1_amman_1568.png",
        orientation: "portrait",
        title: "Der Buchdrucker (The Printer)",
        artist: "Jost Amman, 1568",
        credit: "Wikimedia Commons · Public Domain",
        secondary: {
          src: "assets/plates/era1_join_or_die.jpg",
          title: "Join, or Die — Benjamin Franklin, Pennsylvania Gazette (1754)",
          credit: "Public Domain"
        }
      },
      triad: {
        name: "Renaissance Scriptorium Triad",
        canvas: "#F6F1E6",
        anchor: "#2B4359",
        anchorName: "Prussian Slate",
        accent: "#A63D33",
        accentName: "Venetian Terracotta",
        support: "#B89042",
        supportName: "Antique Ochre",
        ink: "#1E242B",
        muted: "#56606B",
        surface: "#EFE8D9",
        line: "#D7CCB7",
        anchorText: "#F8F4EC",
        accentText: "#FFFFFF",
        supportText: "#1E242B",
        note: "60% Warm Vellum · 30% Prussian Slate · 10% Terracotta & Ochre"
      },
      audio: {
        src: "assets/audio/era1_press.ogg",
        title: "Heidelberg Platen Printing Press",
        credit: "Recorded at Finnish Labour Museum Werstas · CC BY 4.0",
        hint: "Authentic mechanical clank, ink roll, and rhythmic iron platen slam."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 2: 1800–1913 — PENNY PRESS, TELEGRAPH & ART NOUVEAU LITHOGRAPHY
       ---------------------------------------------------------------------- */
    {
      id: 2,
      years: "1800–1913",
      shortName: "Penny Press",
      title: "Steam Presses, Telegraph Wires & Lithograph Posters",
      thesis: "Steam-driven rotary presses slashed newspaper prices to one penny, shifting profits from subscriber loyalty to advertiser dollars—and birthing modern hype.",
      dominant: {
        pct: 48,
        name: "Penny Press Dailies & Chromolithography",
        reason: "Rotary cylinders printed 10,000+ sheets an hour while copper telegraph wires turned distant wars into same-morning banner headlines."
      },
      mediaShare: [
        { label: "Newspapers & Wire", pct: 48 },
        { label: "Litho Posters", pct: 24 },
        { label: "Books & Magazines", pct: 20 },
        { label: "Early Film / Audio", pct: 8 }
      ],
      tools: [
        { year: "1843", name: "Hoe Steam Rotary Press", role: "Paper Waterfall", desc: "Curved type on spinning cylinders fed continuous paper rolls past 1M daily copies per city." },
        { year: "1844", name: "Electric Telegraph & Morse", role: "Instant Wire", desc: "Dots and dashes compressed continental news delivery from six weeks to six seconds." },
        { year: "1886", name: "Linotype Machine", role: "Hot-Metal Speed", desc: "One operator typed molten lead lines directly, enabling hourly EXTRA! editions." },
        { year: "1860s–90s", name: "Color Stone Lithography", role: "Street Spectacle", desc: "Oiled limestone plates flooded grey Victorian streets with vivid commercial art posters." }
      ],
      propaganda: {
        stage: "Ad-Subsidized Attention & Yellow Journalism",
        tactics: [
          "Scare-headline drama (“EXTRA!”) engineered impulse newsstand sales.",
          "Fine-art hijacking attached soap and cigarettes to glamorous salon paintings.",
          "Relentless slogan repetition replaced generic product nouns with trademarks."
        ]
      },
      campaign: {
        name: "Pears’ Soap “Bubbles” & Hearst’s War Headlines",
        year: "1886 / 1898",
        tagline: "Good Morning! Have you used Pears’ Soap?",
        secondary: "“Remember the Maine, to Hell with Spain!” — NY Journal, 1898",
        thenText: "Thomas Barratt turned a Royal Academy painting into a global soap billboard while Pulitzer and Hearst turned the USS Maine explosion into furious circulation wars.",
        todayText: "Clickbait is simply digital Yellow Journalism—hyper-emotional headlines funded by third-party ad impressions rather than honest subscriptions. Prestige branding still sells feeling over ingredients."
      },
      patrons: {
        growth: {
          name: "Benjamin Day, Thomas Barratt & Western Union",
          role: "Model & Wire Architects",
          desc: "Day proved penny-paper ad funding beat elite subscriptions; Barratt invested £100k/year proving ads build empires; Western Union laid global copper wires."
        },
        beneficiary: {
          name: "Consumer Trusts & Press Barons (Hearst, Pulitzer)",
          role: "Brand & Political Winners",
          desc: "Pears, P&G, and Coca-Cola swallowed local rivals nationwide while press barons amassed fortunes capable of nudging senators and wars."
        }
      },
      psychology: {
        before: "Slow seasonal rhythm; news arrived weeks late by letter; everyday goods were unbranded.",
        after: "Real-time daily urgency; craving for shock headlines; identity tied to branded trademarks.",
        mechanisms: [
          { term: "Mere-Exposure Familiarity", desc: "Seeing a trademark forty times daily trained brains to confuse repetition with quality." },
          { term: "Telegraphic Compression", desc: "Per-word telegraph fees forged crisp inverted-pyramid urgency built for restless scanning." },
          { term: "Outrage Contagion", desc: "Press barons learned fear and indignation outsold quiet competence 5-to-1." }
        ]
      },
      artStyle: {
        movement: "Belle Époque Chromolithograph & Art Nouveau Poster Art",
        artists: [
          { name: "Alphonse Mucha", years: "1860–1939", note: "Elevated commercial posters (JOB, Gismonda) into ornate golden-ratio icons of decorative elegance." },
          { name: "Jules Chéret", years: "1836–1932", note: "“Father of the modern poster,” revolutionizing Parisian street lithography with luminous curving figures." },
          { name: "Thomas Nast", years: "1840–1902", note: "Toppled Tammany Hall with incisive line cartoons and created the GOP elephant & Democratic donkey." }
        ]
      },
      plate: {
        src: "assets/plates/era2_mucha_1896.jpg",
        orientation: "portrait",
        title: "JOB — Cigarette Papers Chromolithograph",
        artist: "Alphonse Mucha, 1896",
        credit: "Wikimedia Commons · CC BY-SA 4.0"
      },
      triad: {
        name: "Belle Époque Lithograph Triad",
        canvas: "#F7F2E8",
        anchor: "#23525B",
        anchorName: "Peacock Petrol",
        accent: "#A84452",
        accentName: "Litho Rose",
        support: "#C29548",
        supportName: "Champagne Gold",
        ink: "#1E2426",
        muted: "#586366",
        surface: "#EFE9DC",
        line: "#D7CFBC",
        anchorText: "#F8F4EC",
        accentText: "#FFFFFF",
        supportText: "#1E2426",
        note: "60% Warm Cream · 30% Peacock Petrol · 10% Litho Rose & Gold"
      },
      audio: {
        src: "assets/audio/era2_morse.ogg",
        title: "Telegraph Morse Code Signal (SOS)",
        credit: "Wikimedia Commons · Public Domain",
        hint: "Crisp authentic dots-and-dashes pulsing across the copper telegraph era."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 3: 1914–1929 — AMERICAN PR, WAR POSTERS & SILENT CINEMA
       ---------------------------------------------------------------------- */
    {
      id: 3,
      years: "1914–1929",
      shortName: "Posters & PR",
      title: "Wartime Posters, Silent Film & Freudian Public Relations",
      thesis: "World War I industrialized psychological persuasion; peacetime immediately turned those exact recruitment manuals into American corporate Public Relations.",
      dominant: {
        pct: 44,
        name: "Mass Recruitment Posters & Silent Cinema",
        reason: "Posters saturated train stations and factories 24/7 while darkened movie halls synchronized millions of hearts without requiring literacy."
      },
      mediaShare: [
        { label: "Posters & Cinema", pct: 44 },
        { label: "Newspapers & Wire", pct: 34 },
        { label: "Print Magazines", pct: 16 },
        { label: "Early Radio", pct: 6 }
      ],
      tools: [
        { year: "1904–1918", name: "Offset Color Lithography", role: "Mass Wallpaper", desc: "Produced millions of heroic posters fast; the U.S. issued 1,400+ distinct WWI designs." },
        { year: "1895–1927", name: "35mm Silent Cinema", role: "Dream Machine", desc: "Darkened theaters paired rapid visual editing with live piano emotion bypassing skepticism." },
        { year: "1917", name: "Four-Minute Men Speakers", role: "Live Intermissions", desc: "75,000 volunteers delivered scripted patriotic speeches between silent film reel changes." },
        { year: "1920s", name: "Staged PR Pseudo-Events", role: "Hidden News Ads", desc: "Edward Bernays staged glamorous parades so journalists covered paid promotions as news." }
      ],
      propaganda: {
        stage: "Engineering Consent: Creel Committee → Edward Bernays",
        tactics: [
          "Direct-gaze pointing posters hijacked social guilt—every passerby felt singled out.",
          "Freudian symbolism linked cigarettes to independence (“Torches of Freedom”).",
          "Third-party doctor surveys disguised sales pitches as neutral public health advice."
        ]
      },
      campaign: {
        name: "Flagg’s “I Want You” & Bernays’ “Torches of Freedom”",
        year: "1917 / 1929",
        tagline: "I WANT YOU FOR U.S. ARMY",
        secondary: "“Torches of Freedom — Reach for a Lucky Instead of a Sweet.” (1929)",
        thenText: "Four million Uncle Sam posters rallied WWI recruits via personal eye contact. Twelve years later, Bernays had debutantes smoke Lucky Strikes in NYC’s Easter Parade—shattering the taboo against women smoking.",
        todayText: "Purpose-marketing, influencer seeding, and crisis PR all descend from 1929. Whenever a product ties itself to “freedom,” “empowerment,” or “rebellion,” it uses Bernays’ blueprint to bypass your rational mind."
      },
      patrons: {
        growth: {
          name: "U.S. Creel Committee & American Tobacco Co.",
          role: "State Mobilizers & PR Budgets",
          desc: "Wartime ministries funded armies of illustrators; afterward George Washington Hill poured huge budgets into Bernays’ psychological stunts."
        },
        beneficiary: {
          name: "Wartime Nation-States & Big Tobacco / PR",
          role: "State & Corporate Winners",
          desc: "States enlisted millions and sold billions in war bonds; Big Tobacco unlocked half the population (women) as lifelong customers."
        }
      },
      psychology: {
        before: "Enlightenment assumption that voters and shoppers decide using calm logic and price.",
        after: "Realization that mass behavior is steered by unconscious pride, shame, fear, and tribal symbols.",
        mechanisms: [
          { term: "Watching-Eyes Accountability", desc: "A direct gaze and pointing finger raise alertness even when viewers know it is ink on paper." },
          { term: "Emotional Conditioning", desc: "Pairing tobacco with Parisian independence transferred deep desires straight onto goods." },
          { term: "Invisible Third-Person PR", desc: "Hiding persuasion inside “news” made audiences believe manufactured ideas were their own." }
        ]
      },
      artStyle: {
        movement: "American Golden Age Recruitment Poster & Constructivism",
        artists: [
          { name: "James Montgomery Flagg", years: "1877–1960", note: "Painted 46 wartime posters, using his own face as Uncle Sam to forge history’s iconic call-to-action." },
          { name: "Alexander Rodchenko", years: "1891–1956", note: "Pioneered diagonal photomontage and stark geometric wedges for revolutionary posters." },
          { name: "Howard Chandler Christy", years: "1872–1952", note: "Defined patriotic American Liberty Bond posters pairing romantic allure with civic duty." }
        ]
      },
      plate: {
        src: "assets/plates/era3_flagg_1917.jpg",
        orientation: "portrait",
        title: "I Want You for U.S. Army",
        artist: "James Montgomery Flagg, 1917",
        credit: "Library of Congress / Wikimedia Commons · Public Domain"
      },
      triad: {
        name: "Archival Recruitment Poster Triad",
        canvas: "#F5F0E3",
        anchor: "#223B61",
        anchorName: "Archival Navy",
        accent: "#B03830",
        accentName: "Madder Poster Red",
        support: "#C29740",
        supportName: "Ochre Buff",
        ink: "#1B212A",
        muted: "#535C6A",
        surface: "#ECE6D6",
        line: "#D3CBB6",
        anchorText: "#F8F5EE",
        accentText: "#FFFFFF",
        supportText: "#1B212A",
        note: "60% Poster Cream · 30% Archival Navy · 10% Madder Red & Buff"
      },
      audio: {
        src: "assets/audio/era3_projector.ogg",
        title: "Mechanical Vintage Film Projector",
        credit: "Finnish Labour Museum Werstas · CC BY 4.0",
        hint: "Authentic steady sprocket flutter of classic mechanical reel projection."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 4: 1930–1949 — GOLDEN AGE OF AM NETWORK RADIO
       ---------------------------------------------------------------------- */
    {
      id: 4,
      years: "1930–1949",
      shortName: "Golden Radio",
      title: "The Intimate Voice: AM Radio & Fireside Broadcasts",
      thesis: "For the first time in history, one single voice entered forty million private living rooms simultaneously—whispering straight inside the listener’s imagination.",
      dominant: {
        pct: 49,
        name: "AM Network Broadcast Radio",
        reason: "By 1940 over 80% of U.S. homes gathered around a wooden radio hearth every night, crossing continents instantly and free of charge."
      },
      mediaShare: [
        { label: "Broadcast Radio", pct: 49 },
        { label: "Newspapers", pct: 26 },
        { label: "Cinema / Newsreels", pct: 18 },
        { label: "Magazines & Posters", pct: 7 }
      ],
      tools: [
        { year: "1930–45", name: "Vacuum-Tube AM Console", role: "Living-Room Hearth", desc: "Warm glowing glass tubes turned faint airwaves into lifelike voices beside the sofa." },
        { year: "1931",    name: "RCA Ribbon Microphone", role: "Vocal Intimacy", desc: "Captured warm conversational bass so leaders sounded like calm family friends." },
        { year: "1927–40", name: "NBC / CBS Telephone Spines", role: "Live Sync", desc: "Leased phone lines linked hundreds of local stations to one studio in real time." },
        { year: "1932–49", name: "Sponsored Soap Operas", role: "Daily Habit", desc: "Detergent giants wrote cliffhanger dramas wrapped around mid-show brand plugs." }
      ],
      propaganda: {
        stage: "Acoustic Intimacy & Simultaneous Synchronization",
        tactics: [
          "“My friends” conversational framing bypassed congresses and skeptical newspapers.",
          "Three-note broadcast chimes and sing-along jingles locked brands into memory.",
          "Scarcity myth-making converted controlled gems into mandatory eternal love."
        ]
      },
      campaign: {
        name: "FDR’s Fireside Chats & De Beers “A Diamond Is Forever”",
        year: "1933 / 1947",
        tagline: "A Diamond Is Forever.",
        secondary: "“The only thing we have to fear is fear itself.” — FDR, 1933",
        thenText: "Sixty million listened in hushed kitchens as FDR calmed banking panic in 1933. In 1947, De Beers’ radio, print, and movie campaign invented the modern diamond engagement ring rule.",
        todayText: "Over 80% of engagements still obey De Beers’ manufactured tradition 80 years later—while FDR’s intimate fireside style directly birthed modern podcasts and parasocial audio creators."
      },
      patrons: {
        growth: {
          name: "David Sarnoff (NBC), William Paley (CBS) & P&G",
          role: "Network & Ad Underwriters",
          desc: "Sarnoff and Paley built national broadcast infrastructure; Procter & Gamble funded daily serialized entertainment purely through ad budgets."
        },
        beneficiary: {
          name: "National Leaders & Household Monopolies",
          role: "Governance & Retail Winners",
          desc: "Charismatic leaders gained an unfiltered direct line to millions; De Beers, P&G, and General Mills cemented multi-generational rituals."
        }
      },
      psychology: {
        before: "Silent individualized reading; distant national leaders seen only as stiff photographs.",
        after: "One-way “parasocial” bonds with warm disembodied voices painting images inside the mind.",
        mechanisms: [
          { term: "Parasocial Trust Illusion", desc: "A calm voice in your kitchen triggers oxytocin bonding reserved for close friends." },
          { term: "Theater of the Mind", desc: "Because radio omits pictures, listeners hallucinate vivid personal scenes—boosting recall." },
          { term: "Collective Synchronization", desc: "Knowing 50 million neighbors listened simultaneously fused shared national unity—and panic." }
        ]
      },
      artStyle: {
        movement: "WPA Federal Art Project & Art Deco Streamline Moderne",
        artists: [
          { name: "A.M. Cassandre", years: "1901–1968", note: "Airbrushed monumental geometric posters portraying radio waves and machines as icons of progress." },
          { name: "Tamara de Lempicka", years: "1898–1980", note: "Captured sleek sculpted metallic interwar elegance and nocturnal broadcast poise." },
          { name: "WPA Poster Artists", years: "1935–1943", note: "Screenprinted bold crisp graphic civic posters promoting radio education, health, and unity." }
        ]
      },
      plate: {
        src: "assets/plates/era4_wpa_radio.jpg",
        orientation: "portrait",
        title: "WPA Federal Art Project Radio Presentation Poster",
        artist: "Works Progress Administration, 1930s",
        credit: "Library of Congress / Wikimedia Commons · Public Domain"
      },
      triad: {
        name: "Art Deco Vacuum-Tube Triad",
        canvas: "#F4EFE6",
        anchor: "#1F3E4E",
        anchorName: "Deco Deep Teal",
        accent: "#AE5040",
        accentName: "Burnished Rust",
        support: "#BF9449",
        supportName: "Brushed Brass",
        ink: "#1B2226",
        muted: "#566168",
        surface: "#EAE4D8",
        line: "#CFC7B6",
        anchorText: "#F8F4EC",
        accentText: "#FFFFFF",
        supportText: "#1B2226",
        note: "60% Parchment · 30% Deco Deep Teal · 10% Rust & Brass"
      },
      audio: {
        src: "assets/audio/era4_fdr_radio.ogg",
        title: "FDR: “Nothing to Fear but Fear Itself”",
        credit: "National Archives / Wikimedia Commons · Public Domain (1933)",
        hint: "Actual historic 1933 radio broadcast excerpt demonstrating intimate authority."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 5: 1950–1979 — NETWORK BROADCAST TV & MADISON AVENUE
       ---------------------------------------------------------------------- */
    {
      id: 5,
      years: "1950–1979",
      shortName: "Broadcast TV",
      title: "The Glowing Hearth: Network TV & Visual Charisma",
      thesis: "Three networks merged moving images with live sound inside 90% of living rooms—replacing written argument with instant facial charisma and 30-second shocks.",
      dominant: {
        pct: 52,
        name: "VHF Network Broadcast Television",
        reason: "CBS, NBC, and ABC commanded up to 90% of prime-time viewers—creating the most concentrated monoculture bottleneck in history."
      },
      mediaShare: [
        { label: "Network TV", pct: 52 },
        { label: "Radio", pct: 20 },
        { label: "Newspapers", pct: 18 },
        { label: "Magazines & Film", pct: 10 }
      ],
      tools: [
        { year: "1950–75", name: "CRT Console Television", role: "Suburban Magnet", desc: "Cathode-ray phosphor tubes held family attention 4–6 hours every single evening." },
        { year: "1956",    name: "Ampex Videotape", role: "Edited Control", desc: "Let agencies splice, polish, and replay political and commercial spots safely." },
        { year: "1950",    name: "Nielsen Audimeter", role: "Attention Pricing", desc: "Tracked home channel switches minute-by-minute to price every second of human focus." },
        { year: "1962–69", name: "Telstar Live Satellite", role: "Planetary Events", desc: "Beamed Vietnam footage and Apollo 11 live into one global dinner table." }
      ],
      propaganda: {
        stage: "Image Over Argument: Attack Ads & Creative Minimalism",
        tactics: [
          "1960 JFK–Nixon debate proved calm camera presence beats transcripts.",
          "Nuclear fear spot (“Daisy Girl”, 1964) pioneered the modern negative attack ad.",
          "Honest white-space wit (VW “Think Small”) disarmed skeptical postwar consumers."
        ]
      },
      campaign: {
        name: "VW “Think Small”, Marlboro Man & LBJ “Daisy Girl”",
        year: "1959 / 1964",
        tagline: "Think Small.",
        secondary: "“Come to where the flavor is. Come to Marlboro Country.”",
        thenText: "DDB broke bloated 1950s brag-ads by admitting the VW Beetle looked tiny, while Tony Schwartz’s 60-second nuclear-countdown spot terrified voters into handing LBJ a landslide.",
        todayText: "Modern attack ads copy “Daisy Girl” emotional dread, Apple’s clean white minimalism descends from “Think Small,” and every politician or creator chases Kennedy’s magnetic lens presence."
      },
      patrons: {
        growth: {
          name: "CBS / NBC / ABC & Auto / Tobacco Giants",
          role: "Broadcast Oligopoly",
          desc: "GM, Ford, P&G, and Philip Morris bankrolled glossy prime-time drama and news—concentrating cultural gatekeeping in three Manhattan rooms."
        },
        beneficiary: {
          name: "Madison Avenue & Telegenic Politicians",
          role: "Consumer & Electoral Winners",
          desc: "Marlboro surged to #1 globally; ad agencies scripted suburban aspiration while camera-friendly leaders eclipsed policy wonks."
        }
      },
      psychology: {
        before: "Arguments weighed via speeches and paragraphs; leaders judged largely by written record.",
        after: "Sub-second facial halo judgments; worldviews shaped by sitcom norms and 30-second drama.",
        mechanisms: [
          { term: "Cultivation Theory", desc: "Heavy viewers absorb TV crime and wealth ratios as statistical real-world reality." },
          { term: "Visual Halo Bias", desc: "Brains judge warmth and strength in <200ms from lighting, posture, and sweat." },
          { term: "Passive Evening Trance", desc: "Relaxed sofa viewing lowers skeptical defenses against humorous lifestyle ads." }
        ]
      },
      artStyle: {
        movement: "Documentary Photojournalism & Mid-Century Swiss Modernism",
        artists: [
          { name: "Saul Bass", years: "1920–1996", note: "Turned film titles and logos into sharp geometric stories built for small CRT tubes." },
          { name: "Paul Rand", years: "1914–1996", note: "Defined crisp iconic broadcast marks (ABC, IBM, UPS) grounded in modernist balance." },
          { name: "Norman Rockwell", years: "1894–1978", note: "Painted idealized suburban Americana that Madison Avenue sold for decades." }
        ]
      },
      plate: {
        src: "assets/plates/era5_kennedy_nixon_1960.jpg",
        orientation: "landscape",
        title: "First Televised U.S. Presidential Debate — JFK vs. Nixon",
        artist: "CBS News Broadcast Photograph, Sept 26, 1960",
        credit: "Wikimedia Commons · Public Domain"
      },
      triad: {
        name: "Mid-Century Swiss Triad",
        canvas: "#F7F5F0",
        anchor: "#225A6D",
        anchorName: "Mid-Century Teal",
        accent: "#C2513A",
        accentName: "Persimmon",
        support: "#C2983B",
        supportName: "Warm Mustard",
        ink: "#1B2024",
        muted: "#576168",
        surface: "#ECEAE3",
        line: "#D2CFC4",
        anchorText: "#F8F7F4",
        accentText: "#FFFFFF",
        supportText: "#1B2024",
        note: "60% Warm Newsprint · 30% Mid-Century Teal · 10% Persimmon & Mustard"
      },
      audio: {
        src: "assets/audio/era5_apollo_tv.ogg",
        title: "Apollo 11 Live TV Broadcast — “One Small Step”",
        credit: "NASA / Wikimedia Commons · Public Domain (1969)",
        hint: "650 million humans watched and heard this single live broadcast simultaneously."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 6: 1980–1994 — CABLE TV, MTV, VHS & 24-HOUR NEWS
       ---------------------------------------------------------------------- */
    {
      id: 6,
      years: "1980–1994",
      shortName: "Cable & VHS",
      title: "Fragmentation: Cable, MTV, VHS & 24-Hour Crisis",
      thesis: "Three calm networks shattered into fifty niche channels, rewiring youth attention around jump-cuts, tribal lifestyle badges, and nonstop breaking news.",
      dominant: {
        pct: 46,
        name: "Cable TV, MTV & Home VHS Cassettes",
        reason: "Coaxial cable segmented audiences into tribes while the VCR let viewers pause, tape, and zap commercials for the very first time."
      },
      mediaShare: [
        { label: "Cable, MTV & VHS", pct: 46 },
        { label: "Broadcast TV", pct: 30 },
        { label: "Radio & Cassettes", pct: 12 },
        { label: "Print & Early PCs", pct: 12 }
      ],
      tools: [
        { year: "1980s",   name: "Wireless Remote Control", role: "Ad Zapper", desc: "Let viewers escape commercials in 0.3 seconds, forcing explosive first-frame hooks." },
        { year: "1977–94", name: "VHS Cassette & VCR", role: "Time Shifting", desc: "Freed video from network schedules, birthing Blockbuster rentals and home camcorders." },
        { year: "1979–91", name: "Satellite Dish (CNN)", role: "24/7 News", desc: "Beamed live Gulf War tracers around the clock straight into living rooms." },
        { year: "1981–92", name: "MTV Jump-Cut Editing", role: "Visual Pulse", desc: "Compressed calm cinema shots into rapid 0.8-second strobe rhythm." }
      ],
      propaganda: {
        stage: "Lifestyle Tribe Mythmaking & 24-Hour Spin",
        tactics: [
          "Apple’s “1984” Super Bowl film turned buying a PC into smashing Big Brother.",
          "Nike’s “Just Do It” (1988) sold inner grit and belonging rather than shoe rubber.",
          "24-hour news filled dead air with 8-second partisan zingers and breaking tickers."
        ]
      },
      campaign: {
        name: "Apple “1984” & Nike “Just Do It”",
        year: "1984 / 1988",
        tagline: "JUST DO IT.",
        secondary: "“You’ll see why 1984 won’t be like ‘1984’.” — Apple, 1984",
        thenText: "Apple’s one-time Super Bowl spot generated $45M in free press. Nike expanded from hardcore runners to universal human determination, growing sales from $877M (1988) to $9.2B (1998).",
        todayText: "Every modern tech launch keynote copies Apple “1984,” every brand manifesto sells Nike-style personal identity, and cable tickers trained us to treat politics as a 24/7 gladiatorial sport."
      },
      patrons: {
        growth: {
          name: "Ted Turner (CNN), Rupert Murdoch & Warner-Amex",
          role: "Cable Disruptors",
          desc: "Bet personal fortunes on satellite uplinks, 24-hour news, and music-video cable subscriptions traditional networks mocked."
        },
        beneficiary: {
          name: "Lifestyle Brands, Cable Networks & Spin Doctors",
          role: "Tribal & Media Winners",
          desc: "Nike and Apple turned hardware into youth badges; cable networks collected dual subscriber + ad revenue; conflict became a billion-dollar industry."
        }
      },
      psychology: {
        before: "Patient monoculture viewing; one shared narrative; evening news ended cleanly in 30 minutes.",
        after: "Restless channel-zappers tuned for rapid cuts, tribal brands, and low-grade crisis alert.",
        mechanisms: [
          { term: "Orienting Reflex Hijack", desc: "Fast zooms and strobe cuts repeatedly trip the brain’s involuntary movement-detection alarm." },
          { term: "Tribal Identity Badges", desc: "Fragmented channels turned sneakers, consoles, and music videos into public uniforms." },
          { term: "Chronic Ticker Anxiety", desc: "Nonstop breaking-news graphics kept nervous systems humming in mild alert mode." }
        ]
      },
      artStyle: {
        movement: "1980s Editorial Product Photography, Pop Art & Memphis",
        artists: [
          { name: "Andy Warhol", years: "1928–1987", note: "Turned mass consumer packaging and MTV promos into iconic repeating pop silkscreens." },
          { name: "Keith Haring", years: "1958–1990", note: "Brought bold kinetic subway-line urgency to pop activism and youth culture." },
          { name: "Paula Scher", years: "1948–Present", note: "Shattered sober Swiss grids with loud, stacked theatrical music-era typography." }
        ]
      },
      plate: {
        src: "assets/plates/era6_vhs_1980s.jpg",
        orientation: "landscape",
        title: "TDK HS VHS Video Cassette Artifact",
        artist: "Archival Object Photograph",
        credit: "Wikimedia Commons · CC BY 4.0"
      },
      triad: {
        name: "Editorial Cable Triad",
        canvas: "#F5F4F7",
        anchor: "#1F6882",
        anchorName: "Editorial Cerulean",
        accent: "#AD3B68",
        accentName: "Muted Berry",
        support: "#C99A2E",
        supportName: "Warm Marigold",
        ink: "#1E1C24",
        muted: "#5A5566",
        surface: "#EAE8EE",
        line: "#CFCBD6",
        anchorText: "#F8FAFB",
        accentText: "#FFFFFF",
        supportText: "#1E1C24",
        note: "60% Cool Alabaster · 30% Cerulean · 10% Berry & Marigold"
      },
      audio: {
        src: "assets/audio/era6_synth_80s.ogg",
        title: "1980s Analog UK Synth Groove",
        credit: "Bauchamp · Wikimedia Commons · CC0",
        hint: "Authentic warm analog synthesizer texture defining the MTV cable decade."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 7: 1995–2008 — DESKTOP INTERNET, SEARCH & WEB 2.0
       ---------------------------------------------------------------------- */
    {
      id: 7,
      years: "1995–2008",
      shortName: "Web & Search",
      title: "Click, Search & Share: The Desktop Web & Web 2.0",
      thesis: "Media ceased to be a one-way megaphone: audiences clicked hyperlinks, confessed private queries to search bars, and turned clicks into real-time ad auctions.",
      dominant: {
        pct: 40,
        name: "Desktop Web, Search & Participatory Platforms",
        reason: "Browsers made global publishing practically free while Google AdWords turned every curious search query into an exact commercial intent signal."
      },
      mediaShare: [
        { label: "Web & Search", pct: 40 },
        { label: "Cable & Broadcast TV", pct: 34 },
        { label: "Print & Outdoors", pct: 14 },
        { label: "Radio & MP3", pct: 12 }
      ],
      tools: [
        { year: "1995–03", name: "56k Modem & Web Browser", role: "Cyberspace Portal", desc: "Audible squawks over phone lines linked billions of static pages via blue hyperlinks." },
        { year: "1998–02", name: "Google PageRank & AdWords", role: "Intent Auction", desc: "Sold real-time keyword ads precisely when users typed worries, plans, or desires." },
        { year: "2003–07", name: "Blogs, Forums & YouTube", role: "Two-Way Web", desc: "Turned passive audiences into publishers uploading video, opinions, and remixes." },
        { year: "1994–08", name: "Banner Ads & Cookies", role: "Click Surveillance", desc: "Trailed users silently across websites to measure and A/B-test every headline." }
      ],
      propaganda: {
        stage: "Clickable Intent & Grassroots Viral Remixing",
        tactics: [
          "AT&T’s first banner dared curiosity (“Have you ever clicked HERE? You will.”) — 44% obeyed.",
          "Dove’s “Evolution” earned millions of unpaid YouTube shares by critiquing ad fakery.",
          "Obama 2008 A/B-tested email hooks and invited supporters to remix his HOPE poster."
        ]
      },
      campaign: {
        name: "AT&T First Banner, Dove “Evolution” & Obama “HOPE”",
        year: "1994 / 2006 / 2008",
        tagline: "Have you ever clicked your mouse right HERE? You will.",
        secondary: "“YES WE CAN · HOPE” — 2008 Digital Grassroots Campaign",
        thenText: "Media flipped from lecturing to inviting clicks. Obama’s digital team built 13M email subscribers and raised $500M+ online—fueling voter participation through shareable art and video.",
        todayText: "Every “free” search, map, and email service runs on the tracking-cookie ad auction born here—alongside A/B-tested headlines, comment culture, and meme-remix political organizing."
      },
      patrons: {
        growth: {
          name: "DARPA/NSF Backbone, Silicon Valley VC & Google",
          role: "Public Rail & Private Capital",
          desc: "Taxpayer research built TCP/IP; Sequoia and Kleiner Perkins funded hyper-growth platforms capturing users first and ad profits second."
        },
        beneficiary: {
          name: "Search Giants (Google, Amazon) & Digital Insurgents",
          role: "Auction & Outsider Winners",
          desc: "Google turned private intent into history’s richest ad machine while print classifieds collapsed 60%+ and agile outsiders beat TV incumbents."
        }
      },
      psychology: {
        before: "Linear single-source reading; scarce broadcast editorial gates; passive audiences.",
        after: "Non-linear tab jumping, F-pattern skimming, digital amnesia, and active remix loyalty.",
        mechanisms: [
          { term: "The Google Effect", desc: "Brains stopped memorizing raw facts and started remembering *where* to search for them." },
          { term: "Hyperlink Micro-Gambles", desc: "Every glowing blue link offered a tiny reward gamble, fragmenting deep reading focus." },
          { term: "Confessional Search Honesty", desc: "People type private fears into blank search bars they never admit to pollsters or friends." }
        ]
      },
      artStyle: {
        movement: "Early Computing Documentary, Pixel UI & Screenprint Posters",
        artists: [
          { name: "Susan Kare", years: "1954–Present", note: "Translated cold computing commands into warm human pixel icons (arrow, folder, smile)." },
          { name: "Shepard Fairey", years: "1970–Present", note: "Turned Obama’s 2008 HOPE screenprint into the Web 2.0 era’s defining remixable icon." },
          { name: "David Carson", years: "1955–Present", note: "Broke grid rules with layered collage foreshadowing chaotic early web aesthetics." }
        ]
      },
      plate: {
        src: "assets/plates/era7_first_web_server.jpg",
        orientation: "landscape",
        title: "World’s First Web Server — Tim Berners-Lee’s CERN NeXTcube",
        artist: "CERN Historic Artifact Photograph",
        credit: "Wikimedia Commons · CC BY-SA 3.0"
      },
      triad: {
        name: "Archival Web Triad",
        canvas: "#F4F6F9",
        anchor: "#275196",
        anchorName: "Classic Cobalt",
        accent: "#99335A",
        accentName: "Editorial Plum",
        support: "#4C7A3A",
        supportName: "Archival Sage",
        ink: "#1A212C",
        muted: "#535E6E",
        surface: "#E8EDF3",
        line: "#CCD4DF",
        anchorText: "#F8FAFD",
        accentText: "#FFFFFF",
        supportText: "#FFFFFF",
        note: "60% Cool Paper · 30% Classic Cobalt · 10% Plum & Sage"
      },
      audio: {
        src: "assets/audio/era7_modem_56k.ogg",
        title: "Authentic 56k Dial-Up Modem Handshake",
        credit: "Wikimedia Commons · Public Domain",
        hint: "The unmistakable analog negotiation screech that connected a generation online."
      }
    },

    /* ----------------------------------------------------------------------
       ERA 8: 2009–2026 — SMARTPHONES, ALGORITHMIC FEEDS & AI
       ---------------------------------------------------------------------- */
    {
      id: 8,
      years: "2009–2026",
      shortName: "Feeds & AI",
      title: "The Pocket Mirror: Algorithmic Feeds & Synthetic AI",
      thesis: "Media moved into the palm—now ranked privately for each individual by predictive neural networks, while generative AI removes the cost of forging consensus reality.",
      dominant: {
        pct: 68,
        name: "Smartphones, Algorithmic Feeds & Generative AI",
        reason: "Combining 5G screens, GPS, cameras, and deep-learning rankers eliminated the shared front page—giving eight billion humans bespoke reality tunnels."
      },
      mediaShare: [
        { label: "Mobile, Social & AI", pct: 68 },
        { label: "Streaming Video / CTV", pct: 18 },
        { label: "Desktop Web & Search", pct: 10 },
        { label: "Legacy TV / Print", pct: 4 }
      ],
      tools: [
        { year: "2007–Now", name: "Infinite Scroll Smartphone", role: "Frictionless Slot", desc: "Removed natural stopping cues so pull-to-refresh acts like a pocket slot machine." },
        { year: "2012–26",  name: "Neural Recommendation Graph", role: "Invisible Editor", desc: "Weighs millisecond pauses and rewatches to serve the next maximally addictive frame." },
        { year: "2013–Now", name: "Psychographic Data Brokers", role: "Dark Targeting", desc: "Maps personality clusters to deliver tailored “dark ads” invisible to public debate." },
        { year: "2022–26",  name: "Generative AI & Deepfakes", role: "Zero-Cost Media", desc: "Synthesizes convincing text, cloned voices, and video instantly—straining public trust." }
      ],
      propaganda: {
        stage: "Invisible Micro-Reality & Synthetic Persuasion",
        tactics: [
          "Cambridge Analytica targeted hidden voter slices using psychographic dark posts.",
          "Spotify Wrapped turned user telemetry into voluntary viral billboards every December.",
          "“Don’t make ads, make TikToks” disguises paid pitches inside raw creator selfies."
        ]
      },
      campaign: {
        name: "Cambridge Analytica, Ice Bucket & Spotify Wrapped",
        year: "2014–2026",
        tagline: "Don’t make ads. Make TikToks.",
        secondary: "“Move Fast and Break Things.” — Early Platform Ethos",
        thenText: "This era revealed utopian and dystopian extremes: peer-nominated charity ($115M+ ALS Ice Bucket), joyful identity telemetry (Wrapped), and covert voter microtargeting.",
        todayText: "You are living inside this campaign now. Elections hinge on micro-clips, creator trust eclipses legacy anchors, neighbors inhabit incompatible feeds, and AI forces everyone to ask: “Is this real?”"
      },
      patrons: {
        growth: {
          name: "Big Tech Platforms & AI Compute Capital",
          role: "Distribution & GPU Barons",
          desc: "Apple, Android, Meta, Alphabet, ByteDance, and NVIDIA placed glowing screens in 5B+ pockets backed by trillion-dollar GPU clusters."
        },
        beneficiary: {
          name: "Attention Duopoly (>70% Ads) & Microtargeting",
          role: "Data & Creator Winners",
          desc: "Platforms captured over 70% of global ad spend—hollowing local press while powering precision political operatives and creator empires."
        }
      },
      psychology: {
        before: "Shared public square with natural magazine/TV endpoints and clear ad boundaries.",
        after: "Solo algorithmic tunnels, compulsive slot-machine checking, comparison, and AI skepticism.",
        mechanisms: [
          { term: "Variable-Ratio Dopamine", desc: "Unpredictable next-swipe rewards spike anticipation dopamine, locking thumbs in loops." },
          { term: "Outrage Contagion", desc: "Moral anger keeps dwell time high—so ranking models systematically amplify conflict." },
          { term: "Epistemic Exhaustion", desc: "When AI can fake any voice or photo, people lose trust even in real documentary proof." }
        ]
      },
      artStyle: {
        movement: "Documentary Street Photography & Contemporary Minimalism",
        artists: [
          { name: "Refik Anadol", years: "1985–Present", note: "Visualizes vast machine-learning datasets as luminous fluid architectural sculptures." },
          { name: "Beeple", years: "1981–Present", note: "Satirizes hyper-saturated screen culture and billionaire tech anxiety in daily digital art." },
          { name: "Documentary Photojournalists", years: "Contemporary", note: "Capture the eerie glowing solitude of crowds illuminated by pocket screens." }
        ]
      },
      plate: {
        src: "assets/plates/era8_phones_crowd.jpg",
        orientation: "landscape",
        title: "Crowd Illuminated by Smartphone Screens",
        artist: "Contemporary Documentary Photograph",
        credit: "Wikimedia Commons · CC BY 2.0"
      },
      triad: {
        name: "Contemporary Editorial Triad",
        canvas: "#F4F5F8",
        anchor: "#483D82",
        anchorName: "Deep Iris Slate",
        accent: "#BD5B2C",
        accentName: "Burnt Sienna",
        support: "#2C7A5B",
        supportName: "Mineral Emerald",
        ink: "#1B1E28",
        muted: "#575D6E",
        surface: "#E8EAF1",
        line: "#CCD0DD",
        anchorText: "#F8F8FC",
        accentText: "#FFFFFF",
        supportText: "#FFFFFF",
        note: "60% Archival Slate · 30% Deep Iris · 10% Sienna & Emerald"
      },
      audio: {
        src: "assets/audio/era8_chime.ogg",
        title: "Modern Electronic Notification Chime",
        credit: "Wikimedia Commons · Free Art License",
        hint: "The clean crisp chime engineered to trigger an instant Pavlovian glance."
      }
    }
  ],

  dominanceTimeline: [
    { eraId: 1, years: "1440–1799", label: "Printing Press", ruler: "Print & Pamphlets (64%)", shares: { print: 64, press: 12, poster: 24, radio: 0, tv: 0, cable: 0, web: 0, social: 0 } },
    { eraId: 2, years: "1800–1913", label: "Penny Press",    ruler: "Newspapers & Wire (48%)", shares: { print: 20, press: 48, poster: 24, radio: 0, tv: 0, cable: 0, web: 0, social: 8 } },
    { eraId: 3, years: "1914–1929", label: "Posters & PR",   ruler: "Posters & Cinema (44%)",  shares: { print: 16, press: 34, poster: 44, radio: 6, tv: 0, cable: 0, web: 0, social: 0 } },
    { eraId: 4, years: "1930–1949", label: "Golden Radio",   ruler: "Broadcast Radio (49%)",   shares: { print: 7, press: 26, poster: 18, radio: 49, tv: 0, cable: 0, web: 0, social: 0 } },
    { eraId: 5, years: "1950–1979", label: "Broadcast TV",   ruler: "Network TV (52%)",        shares: { print: 6, press: 18, poster: 4, radio: 20, tv: 52, cable: 0, web: 0, social: 0 } },
    { eraId: 6, years: "1980–1994", label: "Cable & VHS",    ruler: "Cable, MTV & VHS (46%)",  shares: { print: 5, press: 10, poster: 2, radio: 12, tv: 25, cable: 46, web: 0, social: 0 } },
    { eraId: 7, years: "1995–2008", label: "Web & Search",   ruler: "Web & Search (40%)",      shares: { print: 3, press: 6, poster: 2, radio: 9, tv: 18, cable: 16, web: 40, social: 6 } },
    { eraId: 8, years: "2009–2026", label: "Feeds & AI",     ruler: "Mobile, Social & AI (68%)", shares: { print: 1, press: 2, poster: 1, radio: 2, tv: 6, cable: 10, web: 10, social: 68 } }
  ],

  persuasionEvolution: [
    { step: "01", eraId: 1, years: "1517–1776", title: "Ideological Pamphleteering",       shift: "Monopoly Pulpits → Decentralized Ink",           summary: "The word “propaganda” was coined in 1622. Vernacular woodcuts and cheap tracts turned abstract theology and revolution into street emotion." },
    { step: "02", eraId: 2, years: "1833–1898", title: "Ad-Subsidized Outrage",            shift: "Subscriber Loyalty → Eyeballs Sold to Brands",   summary: "Penny papers shifted revenue from readers to advertisers—aligning profits with screaming headlines, sensationalism, and fine-art product stunts." },
    { step: "03", eraId: 3, years: "1914–1929", title: "Wartime Posters & Freudian PR",    shift: "Loud Claims → Unconscious Manipulation",         summary: "WWI proved posters mobilize nations overnight. Edward Bernays rebranded propaganda as “PR,” attaching commodities to deep desires like freedom." },
    { step: "04", eraId: 4, years: "1933–1964", title: "Broadcast Intimacy & Attack Ads",  shift: "Written Logic → Vocal Trust & Visual Shock",     summary: "Radio brought calm voices straight into kitchens; TV replaced policy essays with charisma, myth-making (De Beers), and nuclear-countdown ads." },
    { step: "05", eraId: 6, years: "1980–2008", title: "Lifestyle Tribes & Viral Remix",   shift: "Consumers → Branded Tribes & Participatory Ads", summary: "Cable shattered monoculture into identity slogans (Nike, Apple), nonstop news spin, A/B-tested emails, and remixable digital posters (Obama HOPE)." },
    { step: "06", eraId: 8, years: "2012–2026", title: "Algorithmic & Synthetic Reality",  shift: "Public Ads → Invisible Individual Nudging",      summary: "Neural feeds serve private dark ads tuned to each user’s fears while generative AI collapses the cost of forging photorealistic consensus reality." }
  ]
};
