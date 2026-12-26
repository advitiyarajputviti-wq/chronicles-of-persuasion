/* ============================================================================
   CHRONICLES OF PERSUASION — Historical, Psychological & Aesthetic Dataset
   Zero-build global dataset (window.MEDIA_DATA) compatible with file:// & HTTP.
   Covers 8 Eras (1440–2026), Media Tools, Propaganda Evolution, Patrons,
   Human Brain Psychology, Art Styles, Famous Artists, Triadic Palettes & Audio.
   ============================================================================ */

window.MEDIA_DATA = {
  meta: {
    title: "Chronicles of Persuasion",
    subtitle: "The Evolution of Media, Propaganda, Marketing & the Human Mind (1440–2026)",
    version: "1.0"
  },

  mediaCategories: [
    { key: "print", label: "Print & Pamphlets", color: "#B83227" },
    { key: "press", label: "Newspapers & Wire", color: "#DF9E28" },
    { key: "poster", label: "Posters & Cinema", color: "#D12B2B" },
    { key: "radio", label: "Broadcast Radio", color: "#DDA234" },
    { key: "tv", label: "Network TV", color: "#1B6B93" },
    { key: "cable", label: "Cable, MTV & VHS", color: "#E8297A" },
    { key: "web", label: "Desktop Web & Search", color: "#1E64D8" },
    { key: "social", label: "Mobile, Social & AI", color: "#7C3AED" }
  ],

  eras: [
    /* ----------------------------------------------------------------------
       ERA 1: 1440–1799 — MOVABLE-TYPE PRINT & WOODBLOCK BROADSIDES
       ---------------------------------------------------------------------- */
    {
      id: 1,
      slug: "print-press",
      years: "1440–1799",
      shortName: "Printing Press",
      title: "The Ink Revolution: Print, Broadsides & Ideological Pamphlets",
      subtitle: "How carved woodblocks and movable metal type broke the oral monopoly of kings and priests—birthing the first mass propaganda wars.",
      campaignCategory: "political",
      dominantMedium: {
        name: "Movable-Type Print & Woodblock Broadsides",
        why: "Before mechanical ink presses, copying one book by hand took monks up to a year. Gutenberg's press cut reproduction time by 99%, turning a single sheet (broadside) or folded pamphlet into Europe's first scalable weapon for religion, revolution, and early royal messaging."
      },
      mediaShare: [
        { label: "Print & Pamphlets", pct: 58 },
        { label: "Oral Criers & Pulpits", pct: 24 },
        { label: "Posters / Broadsides", pct: 12 },
        { label: "Early Gazettes", pct: 6 }
      ],
      tools: [
        {
          name: "Gutenberg Wooden Screw Press",
          year: "c. 1440",
          role: "Bulk Impression Engine",
          mechanism: "Adapted from Rhenish wine and olive presses; a heavy threaded wooden screw drove a flat platen down onto inked lead-tin-antimony type locked in a wooden chase, printing ~250 sheets per hour."
        },
        {
          name: "Hand-Molded Movable Alloy Type",
          year: "c. 1450",
          role: "Modular Language Matrix",
          mechanism: "Reusable letter matrices cast from lead, tin, and antimony allowed typesetters to rearrange entire pamphlets in hours rather than carving fresh wooden planks for every page."
        },
        {
          name: "Relief Woodblock Matrices",
          year: "1400s–1600s",
          role: "Visual Propaganda Engine",
          mechanism: "Since ~80% of early Europeans could not read, master carvers cut stark caricatures (like Lucas Cranach's papal satires) into pearwood blocks locked beside type so illiterate citizens absorbed the message instantly."
        },
        {
          name: "Oil-Based Lampblack Ink & Leather Balls",
          year: "c. 1452",
          role: "High-Contrast Adhesion",
          mechanism: "Linseed oil varnish mixed with soot clung evenly to metal type—unlike watery medieval quill ink—yielding razor-sharp black text legible even by candlelight."
        },
        {
          name: "Pamphlet Broadsheets & Coffeehouse Gazettes",
          year: "1605–1776",
          role: "Distribution & Viral Loop",
          mechanism: "Cheap single-sheet ballads, political cartoons, and folded tracts circulated through taverns, fairs, and postal coaches, multiplying reach when read aloud to crowds."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Birth of Printed Ideology & 'Propaganda'",
        summary: "The very word 'propaganda' was coined in 1622 when Pope Gregory XV founded the Sacra Congregatio de Propaganda Fide ('Congregation for Propagating the Faith') to counter Protestant pamphlets. Print transformed disputes from quiet Latin debates between elites into emotional, vernacular mass campaigns.",
        tactics: [
          "Vernacular Weaponization: Writing in German, English, and French instead of Latin bypassed priestly gatekeepers and addressed ordinary merchants and peasants directly.",
          "Visual Caricature Broadsides: Pairing punchy slogans with grotesque or heroic woodcuts let illiterate audiences grasp political allegiance in three seconds.",
          "Symbolic Call-to-Arms Icons: Benjamin Franklin's severed snake ('Join, or Die') condensed complex colonial federalism into one unforgettable visual threat.",
          "Pamphlet Blitzes: Thomas Paine's Common Sense sold ~120,000 copies in three months to a colony of 2.5 million—a viral penetration equivalent to ~15 million modern copies."
        ]
      },
      famousMedia: {
        title: "Martin Luther's 95 Theses & Cranach Broadsides",
        year: "1517–1521",
        creator: "Martin Luther & Lucas Cranach the Elder",
        description: "Originally written as an academic Latin disputation, printers immediately translated Luther's theses into German and distributed them across Germany within two weeks. Paired with Cranach's Passional Christi und Antichristi woodcuts, print triggered the Reformation and permanently fractured monopoly control over truth."
      },
      famousCampaign: {
        name: "Franklin's 'Join, or Die' & Paine's 'Common Sense'",
        year: "1754 / 1776",
        organization: "Pennsylvania Gazette / American Revolutionary Press",
        tagline: "JOIN, OR DIE.",
        secondaryTagline: "These are the times that try men's souls.",
        story: "In May 1754, Benjamin Franklin published the first major American political cartoon—a woodcut snake sliced into eight labeled segments representing disunited colonies, captioned 'JOIN, OR DIE.' Two decades later, Thomas Paine turned revolutionary theory into tavern-ready prose in Common Sense (1776) and The American Crisis, read aloud to George Washington's freezing troops before crossing the Delaware.",
        modernImpact: "Every modern political meme, protest placard, editorial cartoon, and viral manifesto inherits the exact blueprint forged here: strip a complex geopolitical debate down to one visceral metaphor, print it in plain everyday language, attach a two-to-four-word ultimatum, and spread it horizontally through peer spaces (then coffeehouses; now group chats). Even the modern concept of 'public opinion' and freedom of the press was invented by this era."
      },
      patrons: {
        growthPatron: {
          name: "Johann Fust & Elector Frederick III of Saxony",
          period: "1450–1525",
          role: "Capital Financer & Sovereign Protector",
          howTheyScaledIt: "Goldsmith Johann Fust bankrolled Gutenberg's costly movable-type experiments (before foreclosing in 1455 to seize the press and commercialize printing across Europe). Decades later, Elector Frederick III ('the Wise') shielded Luther and protected Wittenberg's booming print shops—proving ink could defeat an empire when backed by princely patronage."
        },
        beneficiaryPatron: {
          name: "Protestant Princes, Publishing Dynasties & Emerging Nation-States",
          sector: "Political Sovereignty & Commercial Publishing",
          howTheyProfited: "Northern European princes seized vast tax-free church lands under the banner of Reformation pamphlets. Publishing dynasties like Antwerp's Plantin-Moretus built continental empires printing Bibles, atlases, and decrees, while Enlightenment states harnessed print bureaucracy to forge unified national identities."
        }
      },
      psychology: {
        headline: "From Fluid Oral Memory to Linear Print Authority",
        brainShift: "Human brains shifted from acoustic, communal storytelling—where memory changed every generation—to silent, private, sequential visual decoding. Reading lines left-to-right trained populations in linear cause-and-effect reasoning, delayed emotional reaction, and fierce individualism. Seeing words fixed in crisp black ink created an unprecedented psychological awe: if it was printed, it felt eternal, objective, and sacred.",
        beforeVsAfter: {
          before: "Collective oral memory, sensory authority (stained glass, chants, rituals), trust placed in local elders and priests.",
          after: "Private internal monologue, linear analytical literacy, radical skepticism of intermediaries, and fierce loyalty to printed manifestos."
        },
        mechanisms: [
          {
            term: "Print Authority Bias",
            explanation: "The rarity and permanence of metal-type ink endowed printed statements with near-divine credibility—the ancestor of 'I saw it published in a book/paper.'"
          },
          {
            term: "Silent Interiority & Individualism",
            explanation: "Reading alone strengthened the private inner voice, enabling citizens to imagine dissenting from kings and inventing private conscience."
          },
          {
            term: "Imagined Communities",
            explanation: "As historian Benedict Anderson showed, millions reading the same vernacular pamphlet on the same week began mentally picturing themselves as one 'nation'—even though they would never meet."
          },
          {
            term: "Visceral Woodcut Anchoring",
            explanation: "Grotesque caricatures bypassed slow rational debate, pairing political rivals with visceral disgust or righteous fear before a reader finished the first paragraph."
          }
        ]
      },
      artStyle: {
        movement: "Northern Renaissance Woodcut & Copperplate Engraving",
        famousArtists: [
          {
            name: "Albrecht Dürer",
            lifespan: "1471–1528",
            contribution: "Elevated the humble woodcut and copper engraving into fine art of dazzling psychological realism, turning mass-printed sheets into collectible European icons."
          },
          {
            name: "Lucas Cranach the Elder",
            lifespan: "1472–1553",
            contribution: "The Reformation's visual propaganda director—ran a massive Wittenberg print workshop turning Luther's theology into unmistakable, biting broadside caricatures."
          },
          {
            name: "William Hogarth",
            lifespan: "1697–1764",
            contribution: "Pioneered sequential narrative engravings (A Rake's Progress) that functioned like 18th-century graphic novels exposing urban corruption and vice."
          }
        ],
        visualGrammar: "Tight parallel cross-hatching mimicked sculptural authority, heavy black borders framed truth like stained glass or tombstones, and crisp red 'rubric' initials instantly directed the eye to commands and moral turning points.",
        artworkPath: "assets/era1_print.png",
        artworkCaption: "Northern Renaissance woodcut & engraving aesthetic — oak screw press, movable lead type, broadsheet sheets in Prussian Blue, Rubric Vermilion & Gilded Ochre."
      },
      triad: {
        name: "Renaissance Scriptorium Triad",
        angleNote: "Primary pigment triad spaced ~120° across traditional artist color wheels (Blue · Red · Gold-Ochre).",
        c1: { hex: "#1A3A5C", name: "Prussian Ink Blue", role: "Authority & Knowledge", textOn: "#F6F1E4" },
        c2: { hex: "#B83227", name: "Rubric Vermilion", role: "Urgency & Reformation", textOn: "#FFFFFF" },
        c3: { hex: "#C98E1D", name: "Gilded Ochre", role: "Illuminated Prestige", textOn: "#12151C" },
        bgTint: "#F5EEE0",
        surfaceDark: "#161B26"
      },
      audio: {
        label: "Gutenberg Press & Crier Bell",
        nostalgicCue: "Oak screw creak → iron platen thump → parchment rustle → bronze bell",
        description: "Synthesizes the heavy physical rhythm of a 15th-century wooden screw press: straining oak threads, the visceral ink-platen slam, fresh rag-paper snap, and the street town-crier's metallic bell announcing a new broadside.",
        durationSec: 3.4,
        machineName: "Oak Screw Press (c. 1450)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 2: 1800–1913 — PENNY PRESS, TELEGRAPH & CHROMOLITHOGRAPHY
       ---------------------------------------------------------------------- */
    {
      id: 2,
      slug: "penny-press",
      years: "1800–1913",
      shortName: "Penny Press & Wire",
      title: "Steam, Telegraph & the Birth of Consumer Desire",
      subtitle: "Steam-driven rotary presses slashed newspaper prices to a single penny, trading reader loyalty for advertiser dollars—and inventing modern hype.",
      campaignCategory: "commercial",
      dominantMedium: {
        name: "Penny Press Newspapers, Telegraph Wire & Chromolitho Posters",
        why: "Steam rotary presses could print 10,000+ double-sided sheets per hour, while telegraph wires turned distant wars into same-morning headlines. Newspapers stopped charging wealthy elites six cents and started selling attention to industrial advertisers for one cent."
      },
      mediaShare: [
        { label: "Newspapers & Wire", pct: 48 },
        { label: "Posters / Chromolitho", pct: 24 },
        { label: "Print Books & Mags", pct: 20 },
        { label: "Early Phonograph / Film", pct: 8 }
      ],
      tools: [
        {
          name: "Hoe Steam Rotary Press",
          year: "1843–1865",
          role: "Industrial Paper Waterfall",
          mechanism: "Mounted curved type plates onto spinning steam-powered cylinders fed by continuous paper rolls, cranking daily circulation past 1,000,000 copies per city."
        },
        {
          name: "Electrical Telegraph & Morse Key",
          year: "1837–1844",
          role: "First Instant Network",
          mechanism: "Decoupled communication from horse and ship speed. Dots and dashes tapped over copper wires compressed cross-continental news from six weeks to six seconds."
        },
        {
          name: "Linotype Hot-Metal Machine",
          year: "1886",
          role: "Keyboard Speed Typesetting",
          mechanism: "Thomas Edison called it 'the eighth wonder of the world': one operator typed lead lines of prose directly from a keyboard, letting papers publish fresh 'EXTRA!' editions hourly."
        },
        {
          name: "Color Chromolithography Stone",
          year: "1860s–1890s",
          role: "Street Spectacle Billboards",
          mechanism: "Porous limestone plates soaked in oil-based cyan, carmine, and yellow inks flooded grey Victorian streets with luminous theatrical and soap posters."
        },
        {
          name: "Halftone Photo-Engraving",
          year: "1880s",
          role: "Documentary Illusion",
          mechanism: "Converted photographs into tiny ink dots printable beside headlines, giving newspapers the shocking emotional punch of 'photographic proof.'"
        }
      ],
      propagandaEvolution: {
        stageTitle: "The Ad-Subsidized Attention Model & Yellow Journalism",
        summary: "When Benjamin Day dropped the New York Sun to one penny in 1833, revenue shifted from subscribers to advertisers. Readers became the product. Circulation wars between Joseph Pulitzer and William Randolph Hearst perfected sensationalism, fabricated scoops, and manufactured outrage—directly fueling the 1898 Spanish-American War.",
        tactics: [
          "Scare-Headline Emotionalism: Giant banner ink ('EXTRA!'), crime gossip, and melodrama engineered impulse purchases at corner newsstands.",
          "Fine-Art Brand Hijacking: Pears' Soap executive Thomas J. Barratt bought a prestigious Royal Academy painting (Bubbles) and stamped a soap bar inside it—borrowing high-culture credibility for a commodity.",
          "Synthetic Media Stunts: Papers invented stories to sell editions—from the 1835 'Great Moon Hoax' to Hearst dispatching illustrator Frederic Remington to Cuba.",
          "Trademarks & Jingle Repetition: Soap, patent-medicine, and soda makers hammered identical catchphrases into city life until brand names replaced generic nouns."
        ]
      },
      famousMedia: {
        title: "Pulitzer vs. Hearst 'Yellow Journalism' War",
        year: "1895–1898",
        creator: "Joseph Pulitzer (NY World) & William Randolph Hearst (NY Journal)",
        description: "Locked in a furious circulation battle—even stealing each other's 'Yellow Kid' comic strip artist—both press barons turned the sinking of the USS Maine into screaming front-page outrage, proving mass dailies could push a democratic superpower straight into war."
      },
      famousCampaign: {
        name: "Pears' Soap ('Bubbles') & Hearst's War Headlines",
        year: "1886 / 1898",
        organization: "A & F Pears Ltd. / New York Journal",
        tagline: "Good Morning! Have you used Pears' Soap?",
        secondaryTagline: "Remember the Maine, to Hell with Spain!",
        story: "Thomas J. Barratt—called 'the father of modern advertising'—plastered every London omnibus, wall, and paper with 'Good Morning! Have you used Pears' Soap?' and turned John Everett Millais' innocent painting Bubbles into a global billboard icon. Meanwhile in 1898, Hearst's headlines weaponized sensational outrage to drive Journal circulation past a million copies a day.",
        modernImpact: "Two pillars of modern life were locked in here. First, 'clickbait' is simply digital Yellow Journalism: hyper-emotional headlines paid for by third-party ad auctions rather than reader subscriptions. Second, Pears' strategy of associating everyday products with virtue, status, and art—rather than listing ingredients—remains the operating code of Apple, Nike, and luxury fashion branding today."
      },
      patrons: {
        growthPatron: {
          name: "Benjamin Day, Thomas J. Barratt & Western Union / AP",
          period: "1833–1895",
          role: "Business Model & Infrastructure Architects",
          howTheyScaledIt: "Day proved pennies + mass ads beat pricey elite subscriptions; Barratt invested unprecedented budgets (~£100k/yr) proving advertising multiplied retail margins; Western Union and the Associated Press laid continental copper wires and transatlantic cables enabling real-time global copy."
        },
        beneficiaryPatron: {
          name: "Industrial Consumer Trusts & Press Barons (Hearst, Pulitzer)",
          sector: "Packaged Goods & Political Kingmaking",
          howTheyProfited: "Industrial giants (Pears, Procter & Gamble, Heinz, Coca-Cola) used national newspaper ads to swallow local rivals and sell branded habits nationwide. Press barons amassed colossal personal fortunes and could make—or destroy—governors, senators, and war declarations."
        }
      },
      psychology: {
        headline: "Sensory Acceleration, FOMO & Manufactured Outrage",
        brainShift: "For the first time in evolution, ordinary people woke up knowing events occurring 3,000 miles away before breakfast. Telegraph brevity trained minds to crave choppy, punchy, sensational snippets—'just the headline.' Industrial urban crowds experienced relentless visual clutter, prompting brains to filter reality via bold slogans, comic icons, and bright brand trademarks.",
        beforeVsAfter: {
          before: "Slow seasonal rhythm; news arrived weeks late via personal letters and parish announcements; goods were unbranded commodities.",
          after: "Real-time daily urgency; addiction to 'breaking' crime and war headlines; personal identity tied to branded household soaps and tonics."
        },
        mechanisms: [
          {
            term: "Mere-Exposure Brand Familiarity",
            explanation: "Seeing 'Pears' Soap' forty times on a daily commute trained the subconscious to mistake familiarity for quality and safety—creating effortless retail preference."
          },
          {
            term: "Telegraphic Attention Compression",
            explanation: "Paying per telegraph word forced journalists into inverted-pyramid urgency, conditioning readers to chase dopamine hits from bold top-line shocks rather than nuanced essays."
          },
          {
            term: "Moral Panic & Outrage Contagion",
            explanation: "Yellow Journalism discovered that anger, fear, and indignation outsell quiet competence 5-to-1—activating tribal amygdala circuits across millions simultaneously."
          },
          {
            term: "Aspirational Halo Borrowing",
            explanation: "Gluing a commodity bar of soap onto fine Royal Academy art induced viewers to transfer feelings of innocence, purity, and class directly onto the purchase."
          }
        ]
      },
      artStyle: {
        movement: "Belle Époque Chromolithograph & Art Nouveau Poster Art",
        famousArtists: [
          {
            name: "Jules Chéret",
            lifespan: "1836–1932",
            contribution: "Known as the 'father of the modern poster,' he revolutionized street lithography with joyous, swirling high-contrast female figures ('Chérettes') radiating kinetic energy."
          },
          {
            name: "Alphonse Mucha",
            lifespan: "1860–1939",
            contribution: "Turned theatrical bills, biscuit tins, and cigarette papers into sacred golden-ratio icons framed by hypnotic whiplash botanical halos—the pinnacle of aesthetic branding."
          },
          {
            name: "Thomas Nast",
            lifespan: "1840–1902",
            contribution: "Used biting Victorian line-engraving cartoons to topple New York's corrupt Tweed Ring and permanently invented the GOP elephant, Democratic donkey, and modern Santa Claus."
          }
        ],
        visualGrammar: "Sweeping S-curve lines guided busy commuters' eyes straight from decorative halos down to the bold brand name, while vivid flat planes of teal, carmine, and gaslight gold sliced through coal-smoke city fog.",
        artworkPath: "assets/era2_penny_press.png",
        artworkCaption: "Belle Époque chromolithograph & Art Nouveau poster — Victorian newsstand, spinning rotary cylinders & sparking telegraph wires in Teal, Carmine & Gaslight Amber."
      },
      triad: {
        name: "Gaslight Lithograph Triad",
        angleNote: "Balanced industrial-era triad spaced ~120° (Teal-Blue · Poster Carmine · Amber Gold).",
        c1: { hex: "#175E73", name: "Victorian Teal", role: "Steam & Telegraph Precision", textOn: "#FFFFFF" },
        c2: { hex: "#C73545", name: "Poster Carmine", role: "Extra! Urgency & Spectacle", textOn: "#FFFFFF" },
        c3: { hex: "#DF9E28", name: "Gaslight Amber", role: "Boulevard Glamour & Warmth", textOn: "#12151C" },
        bgTint: "#F7F2E6",
        surfaceDark: "#111A21"
      },
      audio: {
        label: "Morse Telegraph & Rotary Press",
        nostalgicCue: "Brass Morse sounder ('MEDIA') + rhythmic steam-press roller pulse",
        description: "Re-creates an authentic late-1800s newsroom wire tapping out M-E-D-I-A in crisp dual-transient Morse clicks over the low metallic churn of a steam rotary newspaper cylinder.",
        durationSec: 3.6,
        machineName: "Brass Morse Key & Hoe Press (1886)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 3: 1914–1929 — STATE PROPAGANDA POSTERS, PR & SILENT CINEMA
       ---------------------------------------------------------------------- */
    {
      id: 3,
      slug: "total-propaganda",
      years: "1914–1929",
      shortName: "Posters & PR",
      title: "The Science of Consent: War Posters, Silent Film & Freudian PR",
      subtitle: "World War I industrialized psychological warfare; peace turned those exact mind-control manuals inward into modern public relations.",
      campaignCategory: "political",
      dominantMedium: {
        name: "Mass Lithograph Posters, Newsreels & Silent Cinema",
        why: "Before radio reached every home, posters blanketed train stations, factories, and schoolrooms 24/7 while flickering silent movies gathered millions into dark hypnotic rooms where emotion bypassed language barriers completely."
      },
      mediaShare: [
        { label: "Posters & Cinema", pct: 44 },
        { label: "Newspapers & Wire", pct: 34 },
        { label: "Print Magazines", pct: 16 },
        { label: "Early Radio (1920s)", pct: 6 }
      ],
      tools: [
        {
          name: "35mm Hand-Cranked Cinema Camera & Projector",
          year: "1895–1927",
          role: "Collective Dream Machine",
          mechanism: "Flashed 16–18 photographic frames per second through a rotating shutter onto a silver screen, syncing visual spectacle with live piano/orchestra swells in darkened theaters."
        },
        {
          name: "Offset Color Poster Lithography",
          year: "1904–1918",
          role: "Ubiquitous Public Wallpapers",
          mechanism: "Printed tens of millions of heroic, high-contrast posters in days; the U.S. Division of Pictorial Publicity produced over 1,400 distinct designs for WWI."
        },
        {
          name: "Four-Minute Men Speakers Bureau",
          year: "1917–1918",
          role: "Live Intermission Persuasion",
          mechanism: "75,000 trained civilian volunteers marched in front of silent-film reel changes to deliver tight, scripted 4-minute patriotic speeches to 314 million moviegoers."
        },
        {
          name: "Press Releases & Staged 'Pseudo-Events'",
          year: "1920s",
          role: "Invisible News Engineering",
          mechanism: "Pioneered by Ivy Lee and Edward Bernays: organizations staged glamorous parades, celebrity endorsements, and 'independent' panels so journalists covered ads as news."
        },
        {
          name: "Rotogravure Picture Magazines",
          year: "1914–1929",
          role: "Glossy Visual Desire",
          mechanism: "Rich sepia photographic supplements turned Hollywood stars, fashions, and war heroes into intimate household icons."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Industrializing Emotion: Creel Committee → Edward Bernays",
        summary: "When Britain's Wellington House and America's Committee on Public Information (CPI) proved posters could mobilize entire populations for war, Edward Bernays—Sigmund Freud's nephew—rebranded 'propaganda' (which sounded sinister after WWI) as 'Public Relations.' In his 1928 book Propaganda, he wrote: 'The conscious and intelligent manipulation of the organized habits and opinions of the masses is an important element in democratic society.'",
        tactics: [
          "Direct-Gaze Guilt Induction: Uncle Sam and Lord Kitchener pointed directly through the poster frame so every passing man felt personally singled out and shamed.",
          "Freudian Symbolic Linking: Bernays hired debutantes to smoke Lucky Strikes in the 1929 Easter Parade, rebranding cigarettes from taboo vices into 'Torches of Freedom'—feminist rebellion.",
          "Third-Party Authority Endorsements: Instead of yelling 'Buy Bacon!', Bernays paid a physician to survey 5,000 doctors confirming a 'hearty breakfast' was healthier—skyrocketing bacon sales.",
          "Emotional Montage (Cinema): Soviet pioneer Sergei Eisenstein cut contrasting images together (striking workers vs. slaughtered cattle) to manufacture visceral outrage subconsciously."
        ]
      },
      famousMedia: {
        title: "James Montgomery Flagg's 'I Want You' & Eisenstein's Film Montage",
        year: "1917 / 1925",
        creator: "James Montgomery Flagg (after Alfred Leete) & Sergei Eisenstein",
        description: "Over four million copies of Flagg's piercing Uncle Sam poster printed between 1917 and 1918—using Flagg's own face as the model—cemented the single most recognizable recruitment image in history. Meanwhile, Soviet silent cinema weaponized rapid editing to turn moving shadows into revolutionary doctrine."
      },
      famousCampaign: {
        name: "WWI 'I Want You' & Bernays' 'Torches of Freedom'",
        year: "1917 / 1929",
        organization: "U.S. Committee on Public Information / American Tobacco Co.",
        tagline: "I WANT YOU FOR U.S. ARMY",
        secondaryTagline: "Torches of Freedom — Reach for a Lucky Instead of a Sweet.",
        story: "First in 1917, the U.S. government fused art schools, advertising agencies, and cinemas to sell war like a national crusade—making draft-dodging feel like a personal betrayal of Uncle Sam. Twelve years later, George Washington Hill hired Edward Bernays to shatter the taboo against women smoking in public. Staging marching women lighting Lucky Strikes as 'Torches of Freedom' on Easter Sunday 1929 doubled American Tobacco's market share in months.",
        modernImpact: "Modern lifestyle advertising, celebrity influencer seeding, 'pinkwashing/purpose-marketing,' and government crisis messaging ALL descend directly from Edward Bernays. Whenever a soda, sneaker, or tech brand ties its product to 'freedom,' 'rebellion,' 'empowerment,' or 'self-care' instead of mentioning how the product actually works, you are experiencing a 1929 'Torches of Freedom' play engineered to bypass your rational cortex."
      },
      patrons: {
        growthPatron: {
          name: "U.S. Creel Committee (CPI), Wellington House & George Washington Hill",
          period: "1914–1929",
          role: "State Mobilizers & Corporate PR Budgets",
          howTheyScaledIt: "Wartime ministries handed illustrators, filmmakers, and ad-men unlimited national budgets and zero skepticism to perfect mass persuasion. Afterward, corporate titans like American Tobacco's George Washington Hill poured fortunes into Bernays' psychological stunts, inventing the permanent PR industry."
        },
        beneficiaryPatron: {
          name: "Wartime Nation-States, Big Tobacco & Corporate PR Empires",
          sector: "State Power & Habit-Forming Consumer Industries",
          howTheyProfited: "States mobilized millions of soldiers and sold billions in Liberty Bonds with astonishing compliance. Big Tobacco unlocked half the population (women) as new customers, while giant industrial corporations learned to preempt strikes, regulations, and taxes by quietly shaping public sentiment."
        }
      },
      psychology: {
        headline: "Subconscious Suggestion & the Gaze of Collective Duty",
        brainShift: "People in this era learned that public posters and darkened movie halls were emotional command centers. Discovering Freud's unconscious mind shattered the Enlightenment fantasy of the 'rational voter': advertisers stopped arguing logic and started targeting insecurity, pride, guilt, belonging, and repressed desire.",
        beforeVsAfter: {
          before: "Assumed people bought products or supported wars based on conscious facts, price, and civic debate.",
          after: "Pioneers discovered mass behavior is driven by irrational tribal symbols, shame, envy, and unconscious emotional triggers."
        },
        mechanisms: [
          {
            term: "The Mona Lisa / Watching-Eyes Effect",
            explanation: "A forward-pointing finger and locked direct gaze hijack ancient social-brain wiring: even knowing it is ink on paper, heart rate rises and bystanders feel watched and morally accountable."
          },
          {
            term: "Classical Emotional Conditioning",
            explanation: "By pairing cigarettes with Parisian independence or war bonds with heroic motherhood, advertisers transferred deep biological desires straight onto commercial goods."
          },
          {
            term: "Social Proof & Bandwagon Fear",
            explanation: "Packed cinema theaters laughing, crying, or cheering together synchronized crowd physiology, crushing isolated skepticism into conformist momentum."
          },
          {
            term: "Third-Person Effect & Invisible PR",
            explanation: "Audiences rejected blunt posters once they recognized them, so Bernays hid persuasion inside 'news stories' and doctor endorsements—making people think the idea was their own."
          }
        ]
      },
      artStyle: {
        movement: "Russian Constructivism & Classic Wartime Recruitment Poster Art",
        famousArtists: [
          {
            name: "James Montgomery Flagg",
            lifespan: "1877–1960",
            contribution: "Painted 46 iconic wartime posters including 'I Want You,' distilling dramatic chiaroscuro portraiture and direct eye contact into unmistakable civic urgency."
          },
          {
            name: "Alexander Rodchenko",
            lifespan: "1891–1956",
            contribution: "Replaced soft decorative painting with slashing Constructivist diagonals, bold photomontage, geometric megaphone wedges, and stark crimson-black-yellow graphics."
          },
          {
            name: "El Lissitzky",
            lifespan: "1890–1941",
            contribution: "Engineered iconic abstract propaganda ('Beat the Whites with the Red Wedge'), proving pure color triangles could read like violent military battles in the brain."
          }
        ],
        visualGrammar: "Dynamic 45° diagonal shafts force instant eye movement and create artificial urgency; monumental silhouettes dwarf the viewer; stark flat planes of agitprop crimson, cobalt blue, and straw yellow eliminate ambiguity and demand action.",
        artworkPath: "assets/era3_propaganda.png",
        artworkCaption: "Constructivist & recruitment poster aesthetic — brass megaphone, 35mm silent projector & diagonal light shafts in Cobalt Blue, Agitprop Crimson & Poster Yellow."
      },
      triad: {
        name: "Constructivist Agitprop Triad",
        angleNote: "Pure high-voltage primary triad at 120° separation (Cobalt Blue · Agitprop Crimson · Poster Yellow).",
        c1: { hex: "#1B3F8B", name: "Cobalt Steel Blue", role: "Duty & Collective Resolve", textOn: "#FFFFFF" },
        c2: { hex: "#D12B2B", name: "Agitprop Crimson", role: "Revolution & Urgency", textOn: "#FFFFFF" },
        c3: { hex: "#E8B923", name: "Manifesto Yellow", role: "Attention Beam & Action", textOn: "#11151F" },
        bgTint: "#EFECE4",
        surfaceDark: "#12151F"
      },
      audio: {
        label: "35mm Projector & Silent Ragtime",
        nostalgicCue: "18fps sprocket clatter + detuned upright ragtime piano flourish",
        description: "Captures the unmistakable magic of a 1920s silent nickelodeon: fluttering celluloid sprocket ticks spinning past an arc lamp alongside a warm, slightly detuned honky-tonk piano motif.",
        durationSec: 3.5,
        machineName: "Hand-Cranked 35mm Projector (1925)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 4: 1930–1949 — GOLDEN AGE OF AM NETWORK RADIO
       ---------------------------------------------------------------------- */
    {
      id: 4,
      slug: "golden-radio",
      years: "1930–1949",
      shortName: "Golden Radio",
      title: "The Intimate Voice: AM Radio, Fireside Chats & Sound Warfare",
      subtitle: "For the first time in history, one single voice entered forty million private living rooms simultaneously—whispering directly inside the skull.",
      campaignCategory: "commercial",
      dominantMedium: {
        name: "AM Network Broadcast Radio",
        why: "By 1940, over 80% of American households owned a wooden radio console placed like a glowing hearth at the center of the parlor. Radio jumped literacy barriers, spanned continents at the speed of light, and reached listeners free of charge every evening."
      },
      mediaShare: [
        { label: "Broadcast Radio", pct: 49 },
        { label: "Newspapers", pct: 26 },
        { label: "Cinema / Newsreels", pct: 18 },
        { label: "Magazines & Posters", pct: 7 }
      ],
      tools: [
        {
          name: "Cathedral Vacuum-Tube AM Receiver",
          year: "1930–1945",
          role: "Living-Room Altar",
          mechanism: "Glowing glass vacuum tubes amplified weak electromagnetic waves from steel broadcast towers into warm analog voices radiating across family sofas."
        },
        {
          name: "RCA 44-BX Chrome Ribbon Microphone",
          year: "1931",
          role: "Warmth & Authority Sculptor",
          mechanism: "Ultra-sensitive aluminum ribbon transducer captured breathy intimate vocal warmth—making FDR sound like a reassuring grandfather and dictators sound thunderous."
        },
        {
          name: "Coaxial & Telephone Network Chains (NBC/CBS)",
          year: "1927–1940",
          role: "Real-Time National Spine",
          mechanism: "Leased long-distance telephone lines tied hundreds of local stations to one Manhattan studio, synchronizing an entire nation to the exact second."
        },
        {
          name: "Shortwave Transatlantic Transmitters",
          year: "1933–1945",
          role: "Borderless War Broadcasts",
          mechanism: "Bounced radio waves off Earth's ionosphere so the BBC, Voice of America, and Nazi Volksempfänger propagandists waged continuous invisible air wars."
        },
        {
          name: "Daytime Serial 'Soap Opera' Sponsorships",
          year: "1932–1949",
          role: "Habit-Forming Ad Engine",
          mechanism: "Detergent giants like Procter & Gamble wrote cliffhanger emotional dramas directly around mid-show brand plugs to lock homemaker attention daily."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Acoustic Intimacy & Total Emotional Synchronization",
        summary: "Radio destroyed the defensive wall of public crowds: politicians and advertisers now spoke inside a family's darkened home. On one side of the Atlantic, FDR calmed panicked bank-run depositors with conversational warmth; on the other, Joseph Goebbels distributed subsidized Volksempfänger ('People's Receivers') capable only of tuning state stations.",
        tactics: [
          "Intimate 'Fireside' Framing: FDR opened with 'My friends' and spoke slowly at ~100 words/min using kitchen-table metaphors, bypassing Congress straight into citizens' hearts.",
          "Repetition Chimes & Musical Mnemonics: Three-note chimes (NBC) and catchy sing-along jingles ('Pepsi-Cola hits the spot!') wired brands directly into auditory long-term memory.",
          "Scarcity Myth-Making (De Beers): N.W. Ayer crafted 'A Diamond Is Forever' in 1947 via radio, print, and movie tie-ins—turning an abundant controlled stone into mandatory eternal love.",
          "Authoritative Breaking-News Framing: Orson Welles' 1938 War of the Worlds borrowed news-bulletin cadences so realistically it demonstrated instant acoustic believability."
        ]
      },
      famousMedia: {
        title: "FDR's Fireside Chats & Welles' 'War of the Worlds'",
        year: "1933 / 1938",
        creator: "Franklin D. Roosevelt & Orson Welles (Mercury Theatre)",
        description: "More than 60 million listeners gathered in hushed silence during FDR's first banking-crisis chat, restoring national trust almost overnight. Five years later, Orson Welles' realistic fake Martian invasion bulletin proved how effortlessly radio news framing could hijack adrenaline."
      },
      famousCampaign: {
        name: "De Beers' 'A Diamond Is Forever' & Fireside Trust Model",
        year: "1947 / 1933",
        organization: "De Beers Consolidated Mines / N.W. Ayer & Son",
        tagline: "A Diamond Is Forever.",
        secondaryTagline: "The only thing we have to fear is fear itself.",
        story: "Before 1938, engagement rings rarely contained diamonds. Facing collapsing Great Depression diamond prices, De Beers hired N.W. Ayer to engineer an unbreakable social rule. By weaving diamonds into Hollywood scripts, radio advice shows, and romantic taglines—culminating in Frances Gerety's 1947 line 'A Diamond Is Forever'—sales exploded over 55% in four years and reselling rings became socially taboo.",
        modernImpact: "Over 80% of modern engagements still obey De Beers' invented 'two months' salary' & 'forever' rule—a stunning example of manufactured cultural folklore surviving 80 years! Meanwhile, FDR's conversational Fireside Chat directly birthed modern presidential addresses, intimate 3-hour podcasts, and parasocial voice influencers who speak directly into your earbuds."
      },
      patrons: {
        growthPatron: {
          name: "David Sarnoff (RCA/NBC), William S. Paley (CBS) & Procter & Gamble",
          period: "1926–1949",
          role: "Network Architects & Commercial Underwriters",
          howTheyScaledIt: "Sarnoff pushed the radical 'music box' vision into mass manufacturing while Paley locked in superstar entertainers. Procter & Gamble bankrolled dozens of serialized dramas ('soap operas'), financing free coast-to-coast entertainment entirely through household ad budgets."
        },
        beneficiaryPatron: {
          name: "National Political Leaders & Household Consumer Monopolies",
          sector: "Executive Governance & Branded Oligopolies",
          howTheyProfited: "Strong charismatic leaders (from FDR and Churchill to authoritarian dictators) gained an unfiltered direct line into 40+ million homes. Monopolies like De Beers, P&G, and General Mills cemented generational brand rituals that still dominate grocery aisles."
        }
      },
      psychology: {
        headline: "Parasocial Intimacy & Collective Acoustic Effervescence",
        brainShift: "Unlike silent print, human speech bypasses analytical distance and triggers ancient hearth-fire bonding circuits. Because radio supplied sound with zero pictures, listeners' visual cortexes had to paint every battlefield, monster, and hero inside their own imagination—making radio memories intensely vivid, personal, and emotionally unforgettable.",
        beforeVsAfter: {
          before: "Visual news read silently at individual paces; national leaders were distant silent photographs or statues.",
          after: "Simultaneous national heartbeat; listeners formed deep one-way emotional bonds ('parasocial relationships') with disembodied voices."
        },
        mechanisms: [
          {
            term: "Parasocial Bonding Illusion",
            explanation: "A warm voice speaking calmly in your kitchen triggers oxytocin and trust circuits normally reserved for close family friends sitting beside you."
          },
          {
            term: "Theater of the Mind (Co-Creation)",
            explanation: "Because listeners mentally hallucinate the images to match sound effects, they feel personally invested in stories—producing stronger memory traces than passive visuals."
          },
          {
            term: "Collective Effervescence & Simultaneous Synchronization",
            explanation: "Knowing 50 million neighbors were laughing at Jack Benny or holding their breath at D-Day bulletins generated electric national unity—and terrifying susceptibility to mass panic."
          },
          {
            term: "Musical Earworm Encoding",
            explanation: "Short melodic jingles exploit the brain's phonological loop, bypassing rational ad resistance so consumers hum brand slogans years after stopping use."
          }
        ]
      },
      artStyle: {
        movement: "Art Deco & Streamline Moderne Poster Architecture",
        famousArtists: [
          {
            name: "A.M. Cassandre",
            lifespan: "1901–1968",
            contribution: "Master of monumental airbrushed geometry, dramatic upward worm's-eye angles, and sleek glowing speed lines capturing radio waves, trains, and ocean liners as gods of progress."
          },
          {
            name: "Tamara de Lempicka",
            lifespan: "1898–1980",
            contribution: "Defined interwar glamour with sculpted metallic light, crisp faceted curves, and nocturnal urban luxury—visualizing the exact poise of broadcast elegance."
          },
          {
            name: "Edward McKnight Kauffer",
            lifespan: "1890–1954",
            contribution: "Fused Cubist abstraction with crisp Art Deco poster geometry for London Underground and BBC radio modernity campaigns."
          }
        ],
        visualGrammar: "Stepped symmetrical towers, sunburst concentric arcs visualizing invisible radio waves, glowing vacuum-tube amber against deep nocturnal sapphire, projecting futuristic technological trust and metropolitan glamour.",
        artworkPath: "assets/era4_radio.png",
        artworkCaption: "Art Deco & Streamline Moderne poster — glowing cathedral radio & chrome ribbon microphone radiating concentric waves across Midnight Sapphire, Burgundy-Coral & Brass Gold."
      },
      triad: {
        name: "Art Deco Vacuum-Tube Triad",
        angleNote: "Rich nocturnal triad spaced ~120° (Midnight Sapphire · Bakelite Coral · Brass Dial Gold).",
        c1: { hex: "#183D5D", name: "Midnight Sapphire", role: "Nocturnal Ether & Trust", textOn: "#FFFFFF" },
        c2: { hex: "#C9423B", name: "Bakelite Burgundy", role: "Urgent Broadcast Signal", textOn: "#FFFFFF" },
        c3: { hex: "#DDA234", name: "Brass Dial Gold", role: "Vacuum-Tube Warmth", textOn: "#12151C" },
        bgTint: "#F3EFE7",
        surfaceDark: "#0F1722"
      },
      audio: {
        label: "AM Tuning Dial & Network Chimes",
        nostalgicCue: "Static sweep → heterodyne whistle → warm G–E–C broadcast chime",
        description: "Re-creates spinning an old bakelite AM radio knob across midnight static and whistling carriers until it locks warmly onto the iconic 3-note network chime over soft tube warmth.",
        durationSec: 3.7,
        machineName: "Cathedral AM Tube Radio (1938)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 5: 1950–1979 — NETWORK BROADCAST TV & MADISON AVENUE
       ---------------------------------------------------------------------- */
    {
      id: 5,
      slug: "broadcast-tv",
      years: "1950–1979",
      shortName: "Broadcast TV",
      title: "The Glowing Hearth: Network Television & Madison Avenue",
      subtitle: "Sound fused with moving light inside every living room—ending the age of verbal debate and replacing it with instant visual charisma.",
      campaignCategory: "commercial",
      dominantMedium: {
        name: "VHF Network Broadcast Television (Big Three)",
        why: "In 1950 only 9% of U.S. homes had a TV; by 1960 it was 90%. Just three networks (CBS, NBC, ABC) commanded up to 90% of prime-time viewers—creating the most concentrated monoculture bottleneck in human history."
      },
      mediaShare: [
        { label: "Network TV", pct: 52 },
        { label: "Radio", pct: 20 },
        { label: "Newspapers", pct: 18 },
        { label: "Magazines & Cinema", pct: 10 }
      ],
      tools: [
        {
          name: "Walnut CRT Console Television & Rabbit-Ears",
          year: "1950–1975",
          role: "Suburban Attention Magnet",
          mechanism: "A cathode-ray electron beam swept glowing phosphor dots 525 lines at a time inside a heavy glass vacuum tube, captivating families for 4–6 hours every single evening."
        },
        {
          name: "Ampex 2-Inch Quadruplex Videotape",
          year: "1956",
          role: "Instant Replay & Cut Editing",
          mechanism: "Allowed networks and agencies to tape, slice, replay, and pre-polish commercials and political speeches rather than airing risky live broadcasts."
        },
        {
          name: "Madison Avenue 30/60-Second TV Spot",
          year: "1954–1979",
          role: "Emotion-Packed Micro-Cinema",
          mechanism: "Compressed Hollywood cinematography, jingles, and character psychology into a single minute priced at hundreds of thousands of dollars per airing."
        },
        {
          name: "Nielsen Audimeter Ratings Box",
          year: "1950",
          role: "First Quantitative Surveillance",
          mechanism: "Wired boxes inside sample homes logged channel switches to the minute—turning every second of human attention into auctioned advertising inventory."
        },
        {
          name: "Color Phosphor Tubes & Telstar Satellite",
          year: "1962–1972",
          role: "Live Planetary Spectacle",
          mechanism: "Turned global tragedies and triumphs—JFK's funeral, Vietnam War footage, and the 1969 Apollo 11 moonwalk—into shared simultaneous visual trauma and awe."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Image Over Argument: Political Attack Ads & Creative Revolution",
        summary: "When John F. Kennedy looked tan and calm on TV while Richard Nixon sweated nervously during the 1960 debate, radio listeners thought Nixon won—while TV viewers crowned JFK. Marshal McLuhan summarized the tectonic shift: 'The medium is the message.' Image now crushed policy.",
        tactics: [
          "Fear-Apocalypse Attack Ads ('Daisy Girl'): Aired just once in 1964, LBJ's spot showed a little girl plucking petals before counting down into a nuclear mushroom cloud—never naming opponent Barry Goldwater, yet branding him recklessly dangerous forever.",
          "Honest Self-Deprecation ('Think Small'): DDB broke bloated 1950s brag-ads by showing a tiny photo of a VW Beetle in vast white space—flattering skeptical suburbanites' intelligence.",
          "Mythic Archetype Pivots (Marlboro Man): Leo Burnett reinvented a failing 'ladies' filtered cigarette overnight by placing weathered lone cowboys on horseback—selling rugged autonomy rather than tar.",
          "Living-Room War Coverage: Uncensored nightly Vietnam footage brought body bags straight to the dinner table, proving TV visuals could flip national war support faster than any pamphlet."
        ]
      },
      famousMedia: {
        title: "1960 JFK–Nixon Debate & 1969 Apollo 11 Moon Landing",
        year: "1960 / 1969",
        creator: "CBS / NBC / ABC Network Broadcasts",
        description: "The 1960 debate permanently transformed politics into visual casting, while 650 million humans watching Neil Armstrong step onto the Moon live in 1969 proved three broadcast networks could briefly fuse planet Earth into one single living room."
      },
      famousCampaign: {
        name: "VW 'Think Small' (1959), Marlboro Man & LBJ 'Daisy Girl' (1964)",
        year: "1959 / 1964",
        organization: "Doyle Dane Bernbach (DDB) / Leo Burnett / LBJ Campaign",
        tagline: "Think Small.",
        secondaryTagline: "Come to where the flavor is. Come to Marlboro Country.",
        story: "In 1959, American cars were giant chrome tail-finned yachts. Bill Bernbach's DDB team ran radically minimal ads admitting Volkswagen's Beetle looked like a tiny bug—revolutionizing creative advertising forever. Five years later, Tony Schwartz's 60-second 'Daisy Girl' TV ad weaponized sheer maternal terror so brutally it forced politicians into a permanent arms race of 30-second negative attack spots.",
        modernImpact: "Modern politics, consumer minimalism, and viral video structure remain trapped inside 1950s–60s television grammar. Every 30-second presidential attack ad uses 'Daisy Girl' contrast editing; Apple's clean white minimalism descends directly from DDB's 'Think Small'; and every TikTok/YouTube creator still chases the magnetic 'camera presence' first demanded of JFK."
      },
      patrons: {
        growthPatron: {
          name: "Big Three Networks (CBS/NBC/ABC) & Packaged-Goods/Auto/Tobacco Giants",
          period: "1950–1979",
          role: "Broadcast Oligopoly & Ad Underwriters",
          howTheyScaledIt: "GM, Ford, P&G, Philip Morris, and Coca-Cola funded glossy prime-time drama, sports, and evening news anchors—giving three Manhattan boardrooms total gatekeeping power over what 200 million citizens saw each night."
        },
        beneficiaryPatron: {
          name: "Madison Avenue Agencies, Suburban Conglomerates & Telegenic Politicians",
          sector: "Consumer Brands & Electoral Politics",
          howTheyProfited: "Marlboro surged from <1% share to #1 cigarette on Earth. Madison Avenue billed astronomical commissions scripting the suburban 'American Dream.' Politicians with movie-star warmth and huge ad war chests consistently eclipsed policy wonks."
        }
      },
      psychology: {
        headline: "Cultivation Theory, Visual Halo & the End of Linear Debate",
        brainShift: "Media theorist Neil Postman warned in Amusing Ourselves to Death that TV replaced slow typographic logic with instant emotional imagery. Watching 4+ hours daily lowered alpha brain-wave alertness into a receptive trance state while rewriting viewers' intuitive sense of what a 'normal' family, body, kitchen, and danger looked like.",
        beforeVsAfter: {
          before: "Arguments evaluated via spoken logic or written paragraphs; public figures judged primarily by speeches and deeds.",
          after: "Instant facial-microexpression judgment; worldviews shaped by polished sitcom archetypes, dramatic close-ups, and 30-second emotional shocks."
        },
        mechanisms: [
          {
            term: "Cultivation Theory & 'Mean World Syndrome'",
            explanation: "Heavy TV viewers consistently overestimate real-world crime, wealth, and divorce rates—mistaking dramatized studio scripts for statistical reality."
          },
          {
            term: "Visual Halo & Charisma Bias",
            explanation: "Brains decide warmth, strength, and trustworthiness in <200 milliseconds from eye contact, jawline, and lighting—overriding conflicting transcripts (JFK vs. Nixon)."
          },
          {
            term: "Low-Involvement Passive Trance",
            explanation: "Relaxed evening couch viewing reduces skeptical counter-arguing, letting humorous jingles and lifestyle imagery slip cleanly beneath conscious defense."
          },
          {
            term: "Social Script Modeling",
            explanation: "Sitcoms and commercials silently taught an entire postwar generation how to date, furnish rooms, resolve fights, and reward themselves through shopping."
          }
        ]
      },
      artStyle: {
        movement: "Mid-Century Modern Graphic Art & Saul Bass Cut-Paper Style",
        famousArtists: [
          {
            name: "Saul Bass",
            lifespan: "1920–1996",
            contribution: "Turned movie title sequences and corporate logos into razor-sharp kinetic geometric stories using jagged cut-paper silhouettes and explosive single-color accents."
          },
          {
            name: "Paul Rand",
            lifespan: "1914–1996",
            contribution: "Modernized corporate identity (IBM, ABC, UPS, Westinghouse), proving geometric playfulness and radical white space conveyed instant authority on tiny CRT screens."
          },
          {
            name: "Norman Rockwell",
            lifespan: "1894–1978",
            contribution: "Illustrated warm hyper-detailed suburban idealism for The Saturday Evening Post—setting the nostalgic golden standard Madison Avenue chased for decades."
          }
        ],
        visualGrammar: "Asymmetric modernist balance, punchy flat geometric cutouts legible on blurry low-res screens, generous breathing room ('Think Small'), and crisp triadic pops of cerulean, vermilion, and mustard.",
        artworkPath: "assets/era5_television.png",
        artworkCaption: "Mid-Century Modern cut-paper graphic art — walnut CRT television with rabbit ears projecting geometric forms in Cerulean Blue, Saul Bass Vermilion & Mustard Gold."
      },
      triad: {
        name: "Mid-Century Broadcast Triad",
        angleNote: "Iconic 1950s modernist triad spaced ~120° (Cerulean · Vermilion · Mustard Gold).",
        c1: { hex: "#1B6B93", name: "Cerulean Tube Blue", role: "Modern Optimism & Trust", textOn: "#FFFFFF" },
        c2: { hex: "#D94632", name: "Saul Bass Vermilion", role: "Dramatic Hook & Urgency", textOn: "#FFFFFF" },
        c3: { hex: "#E5A924", name: "Starburst Mustard", role: "Suburban Warmth & Pop", textOn: "#12151C" },
        bgTint: "#F7F3EA",
        surfaceDark: "#141A22"
      },
      audio: {
        label: "CRT Power-On & Rotary Dial",
        nostalgicCue: "Static degauss thump → VHF dial clunks → bright 1960s studio sting",
        description: "Captures firing up a heavy glass family TV: the hollow magnetic degauss thump, gentle phosphor tube shimmer, two crisp chunky rotary-channel clicks, and a brassy-marimba prime-time jingle.",
        durationSec: 3.5,
        machineName: "Walnut CRT Console TV (1964)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 6: 1980–1994 — CABLE TV, MTV, VHS & 24-HOUR NEWS
       ---------------------------------------------------------------------- */
    {
      id: 6,
      slug: "cable-mtv",
      years: "1980–1994",
      shortName: "Cable, MTV & VHS",
      title: "Fragmentation & Hype: Cable, MTV, VHS & 24-Hour Outrage",
      subtitle: "Three calm networks shattered into fifty neon channels, rewiring youth brains around jump-cuts, tribal identity, and round-the-clock crisis.",
      campaignCategory: "commercial",
      dominantMedium: {
        name: "Cable Television, Music Video Channels (MTV) & VHS Cassettes",
        why: "Coaxial cable and satellite relays smashed the Big Three monopoly—replacing one shared living room with segmented niche tribes (sports, news, kids, rock music). Meanwhile, the VCR gave viewers power to record, pause, and fast-forward ads for the first time."
      },
      mediaShare: [
        { label: "Cable, MTV & VHS", pct: 46 },
        { label: "Broadcast TV", pct: 30 },
        { label: "Radio & Cassettes", pct: 12 },
        { label: "Print & Early PCs", pct: 12 }
      ],
      tools: [
        {
          name: "Infrared Wireless Remote Control",
          year: "1980s",
          role: "Channel-Surfing Engine",
          mechanism: "Empowered restless couch viewers to 'zap' commercials in 0.3 seconds—forcing advertisers to front-load hyper-stimulating shocks in the very first frame."
        },
        {
          name: "VHS Video Cassette & Home VCR",
          year: "1977–1994",
          role: "Time-Shifting Liberation",
          mechanism: "Magnetic tape cassettes freed media from broadcast schedules, birthing movie-rental empires (Blockbuster), home camcorders, and political video leaks."
        },
        {
          name: "Geostationary C-Band Satellite Dish",
          year: "1979–1990",
          role: "24/7 Planetary News Spine",
          mechanism: "Let CNN beam live missiles over Baghdad during the 1991 Gulf War straight into diners and military command centers simultaneously."
        },
        {
          name: "MTV Rapid-Cut Nonlinear Music Editing",
          year: "1981–1992",
          role: "Visual Adrenaline Grammar",
          mechanism: "Replaced smooth 6-second cinema shots with dizzying 0.8-second strobe jump-cuts, neon typography, and attitude-drenched rock iconography."
        },
        {
          name: "Walkman & Boombox Portable Audio",
          year: "1979–1990",
          role: "Personal Soundtrack Bubble",
          mechanism: "Detached audio from the family sofa—letting teenagers curate a private identity soundtrack while walking city streets."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Tribal Lifestyle Mythmaking & Permanent Spin Cycle",
        summary: "Because viewers could now click away in half a second, advertising evolved from explaining product features into selling rebellion and belonging. Meanwhile, 24-hour CNN news needed endless conflict to fill dead air—giving birth to modern partisan spin doctors, soundbite wars, and manufactured 'breaking news' panic.",
        tactics: [
          "Super Bowl Event Mythology (Apple '1984'): Aired once in 1984, Ridley Scott's dystopian film framed buying a personal computer as smashing Big Brother—making a brand launch front-page news.",
          "Identity Tribe Commandments (Nike 'Just Do It'): Launched in 1988 with an 80-year-old jogger on the Golden Gate Bridge, Nike sold inner heroic transformation—tripling/10x-ing revenue over a decade without focusing on rubber soles.",
          "Demand-Side Rebellion ('I Want My MTV!'): Instead of begging cable operators, MTV made rock stars yell 'I want my MTV!'—turning teenagers into unpaid sales reps pressuring local carriers.",
          "24-Hour Soundbite & Rapid-Response Spin: Political war-rooms learned to distill complex policies into 8-second zingers timed specifically for cable news loops and talk-radio outrage."
        ]
      },
      famousMedia: {
        title: "MTV Launch (1981) & CNN Live 1991 Gulf War Coverage",
        year: "1981 / 1991",
        creator: "Warner-Amex Satellite Entertainment / Ted Turner's CNN",
        description: "MTV's first video ('Video Killed the Radio Star') fused youth culture and commercial advertising into one seamless neon stream. Ten years later, CNN's night-vision green tracers over Baghdad turned real warfare into live, addictive, around-the-clock television drama."
      },
      famousCampaign: {
        name: "Apple '1984', Nike 'Just Do It' & 'I Want My MTV!'",
        year: "1982–1988",
        organization: "Apple Computer / Nike (Wieden+Kennedy) / MTV",
        tagline: "JUST DO IT.",
        secondaryTagline: "You'll see why 1984 won't be like '1984'.",
        story: "In January 1984, Apple's Orwellian hammer-throw spot stunned 96 million Super Bowl viewers—generating $45 million in free publicity. Four years later, Nike's Wieden+Kennedy coined 'Just Do It' (inspired by an unlikely real quote), expanding sneakers from elite runners into everyday human grit and exploding Nike's sales from $877M (1988) to $9.2B (1998).",
        modernImpact: "Every brand manifesto today—from fitness apps to electric cars—runs on Nike's 'Just Do It' lifestyle blueprint: sell the aspirational identity of the person you wish you were. Apple's '1984' invented the hyped tech keynote launch event, and 24-hour cable news permanently conditioned audiences to interpret politics as an endless gladiatorial sport with breaking-news banners screaming 24/7."
      },
      patrons: {
        growthPatron: {
          name: "Ted Turner (CNN), Rupert Murdoch (Fox/Sky) & Warner-Amex (MTV)",
          period: "1980–1994",
          role: "Cable Disruptors & Satellite Mavericks",
          howTheyScaledIt: "Traditional executives mocked 24-hour news and music-video channels as absurd. Turner bet his fortune on satellite uplinks, Murdoch shattered UK/US broadcast norms with tabloid-pace drama, and Warner-Amex fused record labels with coaxial cable subscriptions."
        },
        beneficiaryPatron: {
          name: "Global Lifestyle Tribe Brands, Cable News Empires & Spin Doctors",
          sector: "Apparel/Tech Cults & Polarized Media",
          howTheyProfited: "Nike, Apple, Levi's, and Coca-Cola transformed physical goods into global youth badges with massive profit margins. Cable networks harvested dual revenue (monthly subscriber fees + nonstop ads), while political consultants turned conflict into a permanent billion-dollar industry."
        }
      },
      psychology: {
        headline: "Attention Fragmentation, Rapid-Cut Arousal & Tribal Identity",
        brainShift: "The remote control and MTV's strobe editing began compressing human visual attention spans years before TikTok existed. Viewers evolved from patient passive consumers into hyper-vigilant zappers scanning for instant emotional stimulation—while 24-hour news normalized low-grade chronic cortisol anxiety.",
        beforeVsAfter: {
          before: "Monoculture patience: families watched one shared slow narrative all evening; news ended cleanly after 30 minutes.",
          after: "Restless channel-surfing zappers conditioned for 0.8-second cuts, niche identity tribes, and relentless 24/7 crisis arousal."
        },
        mechanisms: [
          {
            term: "Orienting Response Hijacking",
            explanation: "MTV-style sudden zooms, flashes, and bass drops repeatedly trigger the brain's involuntary 'what just moved?!' survival reflex—locking eyes to the screen despite fatigue."
          },
          {
            term: "Tribal Identity Signaling",
            explanation: "Fragmented channels taught teenagers to declare 'I am an MTV kid / Nike runner / hip-hop fan'—turning consumer purchases into tribal uniforms."
          },
          {
            term: "Chronic 'Breaking News' Cortisol Loop",
            explanation: "Constant cable tickers and crisis graphics kept nervous systems humming in mild alert mode even when nothing urgent threatened the viewer's actual home."
          },
          {
            term: "Blurring of Art & Advertisement",
            explanation: "On MTV, a 4-minute music video literally *was* a commercial for an album—dismantling the psychological boundary between authentic culture and paid promotion."
          }
        ]
      },
      artStyle: {
        movement: "1980s Pop Art Silkscreen & Memphis Milano Postmodernism",
        famousArtists: [
          {
            name: "Andy Warhol",
            lifespan: "1928–1987",
            contribution: "Turned mass-market soup cans, MTV promos, and neon celebrity portraits into hypnotic silkscreen repetitions—celebrating and exposing consumer obsession simultaneously."
          },
          {
            name: "Keith Haring",
            lifespan: "1958–1990",
            contribution: "Injected bold black-ink subway graffiti energy, radiant kinetic lines, and neon accessibility into global pop activism, watches, and music culture."
          },
          {
            name: "Paula Scher",
            lifespan: "1948–Present",
            contribution: "Smashed sober Swiss grids with loud, stacked, vibrant theatrical typography across CBS Records, Swatch, and public poster culture."
          }
        ],
        visualGrammar: "Electric offset halftone dots, thick cartoon-noir ink outlines, playful geometric lightning zigzags, and unapologetic cyan-magenta-yellow neon triads engineered to scream off a crowded tube screen.",
        artworkPath: "assets/era6_cable_mtv.png",
        artworkCaption: "1980s Pop Art & Memphis Milano silkscreen — stacked cable monitors, VHS tapes & satellite dish in Electric Cyan, Hot Pop Magenta & Canary Yellow."
      },
      triad: {
        name: "Pop-Cable Neon Triad",
        angleNote: "Exact subtractive CMY-inspired pop triad at 120° (Electric Cyan · Hot Magenta · Canary Yellow).",
        c1: { hex: "#00B8D4", name: "Electric Cable Cyan", role: "Satellite Glow & Energy", textOn: "#0B1117" },
        c2: { hex: "#E8297A", name: "Hot Pop Magenta", role: "MTV Rebellion & Hype", textOn: "#FFFFFF" },
        c3: { hex: "#F5C518", name: "Arcade Canary Yellow", role: "Instant Attention Zap", textOn: "#11151F" },
        bgTint: "#F5F2FB",
        surfaceDark: "#12101A"
      },
      audio: {
        label: "VHS Tape Load & 80s Analog Synth",
        nostalgicCue: "Cassette motor whirr → metal clunk → lush detuned analog poly-synth chord",
        description: "Evokes sliding a thick plastic VHS tape into a VCR deck: soft DC motor hum, satisfying mechanical transport clunks, a brief news-teletype pulse, and a shimmering 1980s chorus synth chord.",
        durationSec: 3.6,
        machineName: "VHS Hi-Fi Deck & Analog Synth (1984)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 7: 1995–2008 — DESKTOP INTERNET, SEARCH & WEB 2.0
       ---------------------------------------------------------------------- */
    {
      id: 7,
      slug: "early-internet",
      years: "1995–2008",
      shortName: "Web & Search",
      title: "Click, Search & Share: The Desktop Web, Google & Web 2.0",
      subtitle: "Media ceased to be a one-way megaphone: audiences talked back, clicked hyperlinks, searched everything, and turned personal data into auctioned gold.",
      campaignCategory: "digital",
      dominantMedium: {
        name: "Desktop World Wide Web, Search Engines & Early Social Platforms",
        why: "Fiber-optic backbones, cheap PCs, and clickable browsers linked billions of pages instantly. For the first time in history, anyone could publish globally for pennies—while Google AdWords silently turned every curious search query into an exact commercial intention signal."
      },
      mediaShare: [
        { label: "Desktop Web & Search", pct: 40 },
        { label: "Cable & Broadcast TV", pct: 34 },
        { label: "Radio & MP3", pct: 12 },
        { label: "Print & Outdoors", pct: 14 }
      ],
      tools: [
        {
          name: "56k Dial-Up Modem & CRT PC Browser",
          year: "1995–2003",
          role: "Portal to Cyberspace",
          mechanism: "Converted digital web packets into audible squawks across existing copper phone lines, loading Netscape Navigator and early HTML frames with ecstatic anticipation."
        },
        {
          name: "Google PageRank & AdWords Auction",
          year: "1998–2002",
          role: "Intent Monetization Engine",
          mechanism: "Mapped the web's hyperlink authority and sold real-time keyword ads whenever users typed private worries, diseases, desires, or purchases."
        },
        {
          name: "Web 2.0 Blogs, Forums & YouTube",
          year: "2003–2007",
          role: "User-Generated Explosion",
          mechanism: "Shifted the internet from read-only brochures to participatory stages (MySpace, Blogger, Wikipedia, Facebook, YouTube) where consumers doubled as creators."
        },
        {
          name: "Hyperlink Banner Ads & Tracking Cookies",
          year: "1994–2008",
          role: "Measurable Click Surveillance",
          mechanism: "Started with AT&T's 1994 HotWired banner (shocking 44% click-through rate); invisible cookies soon trailed users across sites to quantify every eye movement."
        },
        {
          name: "Email Lists & Grassroots Micro-Donations",
          year: "2004–2008",
          role: "Peer-to-Peer Political Engine",
          mechanism: "Bypassed big-donor dinners and TV gatekeepers by harvesting millions of email addresses for instant A/B-tested fundraising and viral rally videos."
        }
      ],
      propagandaEvolution: {
        stageTitle: "From Broadcast Guesswork to Clickable Intent & Grassroots Virality",
        summary: "For 500 years, publishers guessed what people cared about. Search bars and tracking pixels turned media into a two-way confession booth. Advertisers and politicians began A/B-testing headlines, colors, and videos in real time—culminating in Barack Obama's 2008 digital campaign, which fused iconic street art with unprecedented data-driven email organizing.",
        tactics: [
          "The Clickable Dare (AT&T 1994): HotWired's first banner ad didn't explain telecom—it teased curiosity: 'Have you ever clicked your mouse right HERE? You will.' Nearly half of viewers obeyed.",
          "Authentic Viral 'Anti-Ads' (Dove Real Beauty 2004–06): Dove's 'Evolution' time-lapse showing Photoshop warping a normal woman's face earned millions of unpaid YouTube shares, outperforming paid TV spots.",
          "Iconic Remixable Activism (Obama 'HOPE' 2008): Shepard Fairey's screenprint poster and will.i.am's 'Yes We Can' YouTube song turned voters into voluntary digital distributors.",
          "Real-Time A/B Subject-Line Optimization: Campaigns tested 10 email variants on small slices before blasting the winning psychological hook to 13 million supporters."
        ]
      },
      famousMedia: {
        title: "First Web Banner Ad (1994), Apple 'Think Different' & Early YouTube",
        year: "1994–2006",
        creator: "AT&T / HotWired, TBWA\\Chiat\\Day & Chad Hurley / Steve Chen / Jawed Karim",
        description: "A 468×60 black-and-rainbow banner launched the digital ad economy in 1994, Apple's 1997 'Think Different' celebrated rebellious digital misfits, and YouTube (2005) gave every bedroom webcam the potential reach of CBS."
      },
      famousCampaign: {
        name: "AT&T First Banner (1994), Dove 'Real Beauty' & Obama 'HOPE' (2008)",
        year: "1994 / 2006 / 2008",
        organization: "AT&T / Unilever (Ogilvy) / Obama for America",
        tagline: "Have you ever clicked your mouse right HERE? You will.",
        secondaryTagline: "YES WE CAN · HOPE",
        story: "Across this pivotal transition, media shifted from top-down lectures to interactive invitations. Dove's 2006 'Evolution' clip went organically viral across blogs, proving outrage or empathy could fund free distribution. In 2008, Obama's digital team mobilized 13M email subscribers, raised $500M+ online largely in small donations, and let Shepard Fairey's 'HOPE' poster be freely remixed by citizens everywhere.",
        modernImpact: "Every free internet service you use today—search, maps, email, video—is paid for by the click-tracking ad auction born between AT&T's 1994 banner and Google AdWords. Even modern A/B testing, meme-remix political campaigns, crowdfunding movements, and the 'comment section' culture were permanently cemented during Web 2.0."
      },
      patrons: {
        growthPatron: {
          name: "Silicon Valley Venture Capital, DARPA/NSF Backbone & Google/AOL",
          period: "1993–2008",
          role: "Public Backbone & Private Capital Fuel",
          howTheyScaledIt: "Taxpayer-funded military/academic TCP/IP networks built the highway; then Silicon Valley VCs (Sequoia, Kleiner Perkins) poured billions into hyper-growth startups willing to lose money capturing users first and monetizing attention later."
        },
        beneficiaryPatron: {
          name: "Search & Ad-Auction Giants (Google, Amazon) & Digital Insurgent Campaigns",
          sector: "Surveillance Advertising & Outsider Politics",
          howTheyProfited: "Google transformed private curiosity into one of the most lucrative money machines in human history (AdWords). Traditional print newspapers lost over 60% of classified revenue to Craigslist and Google, while agile digital political campaigns toppled wealthier establishment rivals."
        }
      },
      psychology: {
        headline: "Hyperlink Skimming, Search-Box Honesty & the Participatory Illusion",
        brainShift: "Nicholas Carr documented how continuous hyperlinks disrupted deep 'cathedral' reading: brains began scanning pages in an 'F-pattern,' juggling open tabs while outsourcing raw memory to search bars (the 'Google Effect'). Simultaneously, typing private questions into a silent glowing box felt uniquely judgment-free—yielding raw psychological truth.",
        beforeVsAfter: {
          before: "Linear single-source reading; scarce broadcast distribution controlled by editors; passive reception.",
          after: "Non-linear tab jumping, F-pattern skimming, constant micro-decisions ('click or skip?'), and empowered 'prosumer' ego."
        },
        mechanisms: [
          {
            term: "The 'Google Effect' (Digital Amnesia)",
            explanation: "Brains stopped storing raw facts internally and shifted to remembering *where to search* for them—trading deep recall for rapid retrieval hubs."
          },
          {
            term: "Micro-Choice Fatigue & Hyperlink Reward",
            explanation: "Every glowing blue underlined link posed a tiny gamble ('will this next page be better?'), training restless dopamine-seeking clicks rather than calm linear reading."
          },
          {
            term: "Participatory Agency & Remix Bonding",
            explanation: "Letting users comment, share, vote, or remix posters dramatically boosted emotional commitment: people fiercely defend ideas they feel they helped publish."
          },
          {
            term: "Confessional Anonymity",
            explanation: "People confess fears, ailments, and prejudices to a blank search box that they would never tell a doctor, spouse, or pollster—feeding hyper-accurate persuasion models."
          }
        ]
      },
      artStyle: {
        movement: "Y2K Vector-Pop, Early UI Pixel Iconography & Street-Art Screenprint",
        famousArtists: [
          {
            name: "Shepard Fairey",
            lifespan: "1970–Present",
            contribution: "Fused punk street-poster screenprinting and bold geometric color blocks into Obama's 'HOPE'—the defining remixable viral poster of the Web 2.0 transition."
          },
          {
            name: "Susan Kare",
            lifespan: "1954–Present",
            contribution: "Translated intimidating computing commands into warm, friendly pixel icons (smiling computer, trash can, paint bucket, arrow cursor), humanizing digital screens for billions."
          },
          {
            name: "David Carson",
            lifespan: "1955–Present",
            contribution: "Broke rigid typography rules with layered grunge-digital collage (Ray Gun), previewing the chaotic overlapping aesthetic of early web zines and Flash culture."
          }
        ],
        visualGrammar: "Crisp beveled window frames, radiating vector sunbeams, pixelated cursor arrows promising instant agency, and unmistakable hyperlink blue paired with high-contrast digital crimson and matrix lime.",
        artworkPath: "assets/era7_internet.png",
        artworkCaption: "Y2K vector-pop & screenprint poster — glowing CRT desktop monitor, wireframe globe & pixel cursors in Hyperlink Blue, Dot-Com Crimson & Matrix Lime."
      },
      triad: {
        name: "Y2K Hyperlink Triad",
        angleNote: "Pure electric RGB-inspired digital triad spaced 120° (Hyperlink Blue · Dot-Com Rose · Matrix Lime).",
        c1: { hex: "#1E64D8", name: "Hyperlink Blue", role: "Click Invitation & Trust", textOn: "#FFFFFF" },
        c2: { hex: "#D81E64", name: "Dot-Com Rose", role: "Viral Alert & Banner Hook", textOn: "#FFFFFF" },
        c3: { hex: "#48A814", name: "Matrix Lime Green", role: "Connected / Live Terminal", textOn: "#0B1117" },
        bgTint: "#EEF2F7",
        surfaceDark: "#0E1420"
      },
      audio: {
        label: "56k Dial-Up Modem & OS Startup",
        nostalgicCue: "Dial tone → DTMF tones → carrier handshake warble → glassy OS chord",
        description: "The ultimate 1990s dopamine anthem: US dial tone, crisp touch-tone dialing, the unmistakable robot-negotiation handshake screech, resolving into a soothing glassy startup major-9th chord.",
        durationSec: 3.9,
        machineName: "56k US Robotics Modem (1998)"
      }
    },

    /* ----------------------------------------------------------------------
       ERA 8: 2009–2026 — SMARTPHONES, ALGORITHMIC FEEDS & AI SYNTHETIC MEDIA
       ---------------------------------------------------------------------- */
    {
      id: 8,
      slug: "algorithmic-ai",
      years: "2009–2026",
      shortName: "Feeds & AI",
      title: "The Pocket Mirror: Algorithmic Feeds, Microtargeting & AI Media",
      subtitle: "Media moved out of the living room and into the palm—now curated individually by predictive neural networks that know you better than you know yourself.",
      campaignCategory: "digital",
      dominantMedium: {
        name: "Smartphones, Short-Form Algorithmic Feeds & Generative AI",
        why: "Combining a 4G/5G supercomputer, HD camera, GPS, and neural recommendation engine in one pocket rectangle eradicated the last 'offline' space. Billions no longer view the same front page—each human lives inside a private, custom-ranked behavioral reality."
      },
      mediaShare: [
        { label: "Mobile, Social & AI", pct: 68 },
        { label: "Streaming Video / CTV", pct: 18 },
        { label: "Desktop Web & Search", pct: 10 },
        { label: "Legacy TV / Radio / Print", pct: 4 }
      ],
      tools: [
        {
          name: "Capacitive Smartphone & Infinite Scroll Feed",
          year: "2007–Present",
          role: "Frictionless Slot Machine",
          mechanism: "Invented by Aza Raskin (who later apologized), pull-to-refresh and bottomless vertical scrolling removed natural stopping cues, turning thumbs into perpetual dopamine levers."
        },
        {
          name: "Predictive Neural Recommendation Graphs",
          year: "2012–2026",
          role: "Invisible Editor-in-Chief",
          mechanism: "Deep-learning engines (TikTok's For You Page, YouTube, Meta Reels) weigh millisecond watch-time, pauses, rewatches, and micro-expressions to rank the next maximally addictive frame."
        },
        {
          name: "Behavioral & Psychographic Data Brokers",
          year: "2013–Present",
          role: "Precision Micro-Persuasion",
          mechanism: "Cross-referenced likes, purchases, location pings, and dwell times to sort citizens into emotional personality clusters served tailored 'dark posts' invisible to regulators or neighbors."
        },
        {
          name: "Creator Economy & Live Algorithmic Commerce",
          year: "2018–Present",
          role: "Decentralized Parasocial Studios",
          mechanism: "Ordinary humans filming vertically in bedrooms rivaled billion-dollar TV networks, seamlessly fusing entertainment, intimacy, and instant 1-tap checkout."
        },
        {
          name: "Generative AI (LLMs, Voice Cloning & Deepfakes)",
          year: "2022–2026",
          role: "Zero-Marginal-Cost Synthesis",
          mechanism: "Synthetic text, photorealistic imagery, cloned voices, and hyper-personalized bots collapse the ancient cost of creating believable propaganda—turning every pixel into a question mark."
        }
      ],
      propagandaEvolution: {
        stageTitle: "Invisible Micro-Reality & Synthetic Infinite Persuasion",
        summary: "For 550 years, propaganda had to fit on one shared poster, newspaper, or TV screen—so opponents could see it and rebut it. Algorithmic feeds shattered consensus reality into eight billion invisible 'dark ads' tailored precisely to each viewer's private fears, insecurities, and biases—now massively amplified by generative AI.",
        tactics: [
          "Psychographic 'Dark Post' Microtargeting: In 2016, firms like Cambridge Analytica paired personality modeling with thousands of micro-variant Facebook ads shown strictly to targeted undecided slices—invisible to public debate.",
          "Identity Gamification & Free Sharing (Spotify Wrapped): Packaging a user's own listening telemetry into shareable bright cards turned 100+ million customers into unpaid viral billboards every December.",
          "High-Arousal Outrage Engineering: Internal platform research repeatedly found content triggering moral outrage, fear, or envy drives dramatically higher dwell time and sharing than calm nuance.",
          "Native Creator Disguise ('Don't Make Ads, Make TikToks'): Ads deliberately copy shaky selfie lighting, trend sounds, and raw confessions so viewers' ad-blocker skepticism never wakes up."
        ]
      },
      famousMedia: {
        title: "TikTok 'For You' Graph & Generative AI Breakthroughs (2022–2026)",
        year: "2018–2026",
        creator: "ByteDance, Meta, Alphabet & Frontier AI Labs",
        description: "TikTok severed social media from who you *follow*, letting pure behavioral watch-time signals steer 15-second vertical streams. Generative AI then crossed the uncanny valley—allowing instant infinite creation of voices, videos, articles, and companion chatbots."
      },
      famousCampaign: {
        name: "Cambridge Analytica Microtargeting, Ice Bucket & Spotify Wrapped",
        year: "2014–2026",
        organization: "Global Attention Platforms / Spotify / Political Data Firms",
        tagline: "Don't make ads. Make TikToks.",
        secondaryTagline: "Move Fast and Break Things.",
        story: "This era revealed both the utopian and dystopian extremes of algorithmic media. The 2014 ALS Ice Bucket Challenge leveraged social-proof peer nominations to raise $115M+ in weeks; Spotify Wrapped turned surveillance telemetry into joyful annual identity badges; and Cambridge Analytica exposed how hidden personality targeting could nudge voters in secret without a single public poster ever going up.",
        modernImpact: "You are living inside this campaign right now. Elections are decided by hyper-personalized short clips and synthetic memes; kids aspire to be 'creators' instead of doctors; social reality itself feels polarized because neighbors literally inhabit incompatible algorithmic realities; and generative AI forces humanity into a historic crisis of epistemic trust—asking, for the first time since photography began, 'Is that even real?'"
      },
      patrons: {
        growthPatron: {
          name: "Big Tech Platforms (Meta, Alphabet, ByteDance, Apple) & AI Compute Capital",
          period: "2009–2026",
          role: "Global Distribution & Neural Compute Barons",
          howTheyScaledIt: "Hardware ecosystems (Apple/Android) placed glowing screens in 5+ billion pockets while cloud hyperscalers and chipmakers (NVIDIA) poured trillions into GPU data centers training engagement and generative AI models at planetary scale."
        },
        beneficiaryPatron: {
          name: "Attention-Economy Platforms, Microtargeting Operatives & Creator Empires",
          sector: "Digital Ad Duopoly (>70% Share) & Synthetic Influence",
          howTheyProfited: "Digital platforms absorbed over 70% of global advertising dollars—bankrupting thousands of local newspapers. Political operatives acquired surgical voter persuasion tools, and top creators built billion-dollar direct-to-consumer empires bypassing Hollywood and legacy studios."
        }
      },
      psychology: {
        headline: "Variable-Ratio Dopamine Loops, Outrage Contagion & Epistemic Drift",
        brainShift: "The human brain evolved for small stable tribes of ~150 people receiving calm, scarce feedback. Carrying a 24/7 global comparison engine in your pocket overclocks the mesolimbic dopamine reward pathway—shrinking sustained deep-focus stamina, elevating adolescent anxiety, fueling polarization, and blurring real human empathy with synthetic AI companionship.",
        beforeVsAfter: {
          before: "Shared public square with natural magazine/TV endpoints; clear visual boundary between reality, ads, and human voices.",
          after: "Bespoke solo reality tunnels, infinite pull-to-refresh slot-machine loops, chronic comparison, and AI-blurred trust."
        },
        mechanisms: [
          {
            term: "Variable-Ratio Reinforcement (Slot-Machine Effect)",
            explanation: "Because you never know if the *next* swipe brings comedy, shock, romance, or boredom, dopamine spikes *during the anticipation*, locking thumbs in compulsive checking loops."
          },
          {
            term: "Outrage Contagion & Moral Grandstanding",
            explanation: "Each moral-outrage word increases retweet rates dramatically. Platforms monetize righteous anger because furious humans never put the phone down."
          },
          {
            term: "Quantified Social Comparison",
            explanation: "Public like counts, view metrics, and filtered faces convert private self-worth into an around-the-clock stock market tickling ancient status-anxiety circuits."
          },
          {
            term: "Liar's Dividend & Epistemic Exhaustion",
            explanation: "When generative AI can fake any voice or photo, citizens stop trusting *even authentic evidence*—sliding from healthy skepticism into numb cynical exhaustion."
          }
        ]
      },
      artStyle: {
        movement: "Cybernetic Generative Data-Sculpture & Neo-Brutalist Digital UI",
        famousArtists: [
          {
            name: "Refik Anadol",
            lifespan: "1985–Present",
            contribution: "Transforms millions of invisible machine-learning data points into sweeping luminous architectural fluid sculptures—giving form to the living algorithmic mind."
          },
          {
            name: "Beeple (Mike Winkelmann)",
            lifespan: "1981–Present",
            contribution: "Captured the hyper-saturated, ironic, surreal collision of pop brands, billionaires, screens, and apocalyptic tech anxiety in daily viral digital renders."
          },
          {
            name: "Tobias Gremmler / Generative AI Collectives",
            lifespan: "Contemporary",
            contribution: "Explores motion-reactive particle bodies and fluid neural aesthetics where human gesture and code dissolve into one shimmering cybernetic medium."
          }
        ],
        visualGrammar: "Dark obsidian infinity voids letting glowing triadic light pierce the eye; floating glass cards, live pulsing status dots, fluid neural data streams converging on human silhouettes, and crisp telemetry monospace tags.",
        artworkPath: "assets/era8_algorithmic.png",
        artworkCaption: "Cybernetic generative data-sculpture — luminous smartphone monolith streaming neural light orbs in Electric Violet, Signal Emerald & Alert Orange."
      },
      triad: {
        name: "Cybernetic Neural Triad",
        angleNote: "Exact luminous futuristic triad spaced ~120° (Electric Violet · Signal Emerald · Alert Orange).",
        c1: { hex: "#7C3AED", name: "Electric Neural Violet", role: "AI Synthesis & Immersion", textOn: "#FFFFFF" },
        c2: { hex: "#10B981", name: "Signal Online Emerald", role: "Live Feed & Dopamine Ping", textOn: "#091310" },
        c3: { hex: "#F96316", name: "Alert Notification Orange", role: "Urgent Red-Dot Pull", textOn: "#11151F" },
        bgTint: "#0D111A",
        surfaceDark: "#0A0D16"
      },
      audio: {
        label: "Notification Ping & AI Pulse",
        nostalgicCue: "Glassy double-ping (B5 → E6) → liquid refresh pop → haptic ticks → AI pad",
        description: "Triggers the instant Pavlovian dopamine reflex of modern life: a crisp glossy notification chime, smooth pull-to-refresh bubble swoosh, three soft haptic scroll ticks, and an airy synthetic AI chord.",
        durationSec: 3.1,
        machineName: "Smartphone Neural Feed (2024)"
      }
    }
  ],

  /* ------------------------------------------------------------------------
     DOMINANCE TIMELINE MATRIX — Which Media Ruled Each Era (Sums to 100%)
     ------------------------------------------------------------------------ */
  dominanceTimeline: [
    {
      eraId: 1,
      years: "1440–1799",
      label: "Print Era",
      ruler: "Print & Pamphlets (64%)",
      shares: { print: 64, press: 12, poster: 24, radio: 0, tv: 0, cable: 0, web: 0, social: 0 }
    },
    {
      eraId: 2,
      years: "1800–1913",
      label: "Penny Press",
      ruler: "Newspapers & Wire (48%)",
      shares: { print: 20, press: 48, poster: 24, radio: 0, tv: 0, cable: 0, web: 0, social: 8 }
    },
    {
      eraId: 3,
      years: "1914–1929",
      label: "Posters & PR",
      ruler: "Posters & Cinema (44%)",
      shares: { print: 16, press: 34, poster: 44, radio: 6, tv: 0, cable: 0, web: 0, social: 0 }
    },
    {
      eraId: 4,
      years: "1930–1949",
      label: "Golden Radio",
      ruler: "Broadcast Radio (49%)",
      shares: { print: 7, press: 26, poster: 18, radio: 49, tv: 0, cable: 0, web: 0, social: 0 }
    },
    {
      eraId: 5,
      years: "1950–1979",
      label: "Broadcast TV",
      ruler: "Network TV (52%)",
      shares: { print: 6, press: 18, poster: 4, radio: 20, tv: 52, cable: 0, web: 0, social: 0 }
    },
    {
      eraId: 6,
      years: "1980–1994",
      label: "Cable & VHS",
      ruler: "Cable, MTV & VHS (46%)",
      shares: { print: 5, press: 10, poster: 2, radio: 12, tv: 25, cable: 46, web: 0, social: 0 }
    },
    {
      eraId: 7,
      years: "1995–2008",
      label: "Web & Search",
      ruler: "Desktop Web & Search (40%)",
      shares: { print: 3, press: 6, poster: 2, radio: 9, tv: 18, cable: 16, web: 40, social: 6 }
    },
    {
      eraId: 8,
      years: "2009–2026",
      label: "Feeds & AI",
      ruler: "Mobile, Social & AI (68%)",
      shares: { print: 1, press: 2, poster: 1, radio: 2, tv: 6, cable: 10, web: 10, social: 68 }
    }
  ],

  /* ------------------------------------------------------------------------
     PROPAGANDA, CAMPAIGNING & MARKETING ENGINE — 6 Inflection Points
     ------------------------------------------------------------------------ */
  persuasionEvolution: [
    {
      step: "01",
      years: "1517–1776",
      eraId: 1,
      title: "Theological & Revolutionary Pamphleteering",
      mode: "Ideological Propaganda",
      shift: "From Monopoly Pulpits → Decentralized Ink",
      summary: "Before ads existed, persuasion was about saving souls and overthrowing kings. Pope Gregory XV formally coined the word 'propaganda' in 1622. Vernacular woodcuts and cheap tracts turned abstract arguments into street fury.",
      keyLever: "Visual caricature + plain everyday language + peer tavern reading.",
      example: "Luther's 95 Theses (1517), Franklin's 'Join, or Die' (1754), Paine's 'Common Sense' (1776)."
    },
    {
      step: "02",
      years: "1833–1898",
      eraId: 2,
      title: "The Ad-Subsidized Press & Yellow Journalism",
      mode: "Commercial Hype & Circulation Wars",
      shift: "From Subscriber Loyalty → Selling Eyeballs to Brands",
      summary: "When newspapers dropped to a penny, advertisers began paying the bills. That permanently aligned media profits with emotional outrage, screaming headlines, and high-culture brand stunts (Pears' Soap).",
      keyLever: "Outrage headlines + repeated trademarks + borrowed fine-art prestige.",
      example: "Pears' Soap 'Bubbles' (1886) & Hearst/Pulitzer USS Maine War Headlines (1898)."
    },
    {
      step: "03",
      years: "1914–1929",
      eraId: 3,
      title: "Wartime Science & Freudian Public Relations",
      mode: "Psychological Engineering",
      shift: "From Loud Claims → Hidden Unconscious Manipulation",
      summary: "WWI proved governments could manufacture total national devotion overnight via posters and cinemas. Afterward, Edward Bernays rebranded propaganda as 'Public Relations'—linking commodities like cigarettes to deep Freudian desires for freedom and status.",
      keyLever: "Direct-gaze guilt + 'Torches of Freedom' symbolism + staged news events.",
      example: "WWI 'I Want You' (1917) & Lucky Strike Easter Parade Stunt (1929)."
    },
    {
      step: "04",
      years: "1933–1964",
      eraId: 5,
      title: "Broadcast Intimacy, Myths & Televised Attack Ads",
      mode: "Mass Monoculture Conditioning",
      shift: "From Written Logic → Vocal Warmth & 30-Second Visual Trauma",
      summary: "Radio brought reassuring leaders directly into kitchens; television replaced policy essays with jawlines, cowboys, and terrifying nuclear countdowns. Brands realized they didn't need facts—they needed an unforgettable feeling.",
      keyLever: "Parasocial voice + invented cultural rules (diamonds) + visceral fear spots.",
      example: "FDR Fireside Chats (1933), De Beers (1947), LBJ 'Daisy Girl' (1964)."
    },
    {
      step: "05",
      years: "1980–2008",
      eraId: 6,
      title: "Lifestyle Tribe Cults & 24-Hour Spin Rooms",
      mode: "Identity Branding & Clickable Persuasion",
      shift: "From Generic Consumers → Branded Tribes & Remixed Activism",
      summary: "As remotes and cable shattered the three networks, Nike and Apple sold rebellious self-identity while CNN/Fox monetized permanent conflict. Web 2.0 then weaponized email testing and viral remixing so fans spread ads for free.",
      keyLever: "Tribal slogans + jump-cut adrenaline + A/B tested viral sharing.",
      example: "Apple '1984' (1984), Nike 'Just Do It' (1988), Obama 'HOPE' (2008)."
    },
    {
      step: "06",
      years: "2012–2026",
      eraId: 8,
      title: "Psychographic Microtargeting & Synthetic AI Media",
      mode: "Automated Personalized Reality",
      shift: "From Shared Public Ads → Invisible Individual Manipulation",
      summary: "Today's persuasion engine watches every millisecond pause, scroll, and heartbeat. Neural ranking algorithms serve bespoke emotional nudges and invisible 'dark ads'—while generative AI eliminates the cost of forging photorealistic consensus reality.",
      keyLever: "Variable-ratio dopamine loops + dark psychographic profiling + AI deepfakes.",
      example: "Cambridge Analytica (2016), TikTok For You Engine, Generative AI Campaigns (2024–26)."
    }
  ]
};
