import { Locale } from "@/lib/i18n";
import {
  EmojiGroupId,
  EmojiWarningCategory,
  MediaItem,
} from "@/types/content";

interface LocalizedMediaPatch {
  title?: string;
  genres?: string[];
  synopsis?: string;
  warnings?: Partial<Record<EmojiGroupId, string>>;
  phases?: Record<
    string,
    {
      label: string;
      toneNote: string;
      warnings?: Partial<Record<EmojiGroupId, string>>;
    }
  >;
}

const MEDIA_EN: Record<string, LocalizedMediaPatch> = {
  "cine-laberinto-fauno": {
    title: "Pan's Labyrinth",
    genres: ["Dark fantasy", "War drama"],
    synopsis:
      "In 1944 post-war Spain, a young girl discovers a magical labyrinth while enduring the brutality of her military stepfather.",
    warnings: {
      violencia: "War violence, torture, and graphic injuries.",
      terror: "Unsettling creatures and oppressive atmosphere.",
      perdida: "Severe medical complications and death of loved ones.",
      social: "Fascist repression and military abuse of authority.",
      guerra: "Post-war armed conflict and guerrilla clashes.",
      sobrenatural: "Faun, fairies, and the Pale Man in a dark fantasy setting.",
      embarazo: "High-risk pregnancy with severe childbirth complications.",
      menores: "Child protagonist exposed to mortal danger and cruelty.",
    },
  },
  "cine-parasitos": {
    title: "Parasite",
    genres: ["Thriller", "Social satire"],
    synopsis:
      "A struggling family gradually infiltrates the household employment of a wealthy Seoul family.",
    warnings: {
      social: "Extreme inequality, classism, and economic precarity.",
      violencia: "Sudden outbreak of bladed-weapon violence in the third act.",
      sexual: "Brief intimate scene without explicit nudity.",
      sustancias: "Social alcohol consumption at gatherings.",
      manipulacion: "Elaborate deception, fake identities, and manipulation.",
      apuestas: "Crushing debt, scams, and financial desperation.",
    },
  },
  "cine-midsommar": {
    genres: ["Folk horror", "Psychological drama"],
    synopsis:
      "A struggling couple travels to a remote Swedish midsummer festival that turns into an increasingly disturbing pagan ritual.",
    warnings: {
      terror: "Cult manipulation and psychological horror in broad daylight.",
      violencia: "Very explicit gore, severe trauma, and ritual sacrifices.",
      "salud-mental": "Traumatic grief, panic attacks, emotional dependence, and suicide.",
      sustancias: "Repeated hallucinogenic mushrooms and drinks without full consent.",
      sexual: "Frontal nudity and ritual sex without lucid consent.",
      animales: "Images of a slaughtered and taxidermied bear.",
      "relaciones-toxicas": "Deeply worn-down relationship, emotional neglect, and codependency.",
      sectas: "Isolated pagan cult that manipulates and sacrifices visitors.",
    },
  },
  "cine-spiderverse": {
    title: "Spider-Man: Across the Spider-Verse",
    genres: ["Animation", "Action", "Sci-Fi"],
    synopsis:
      "Miles Morales travels across the multiverse and meets a society of Spider-People tasked with protecting its existence.",
    warnings: {
      sensorial: "Rapid flashes, abrupt color shifts, and strobe effects.",
      violencia: "Stylized superhero action without realistic blood.",
      perdida: "Recurring themes around the inevitable loss of loved ones.",
    },
  },
  "cine-sociedad-nieve": {
    title: "Society of the Snow",
    genres: ["Survival", "Historical drama"],
    synopsis:
      "The story of the survivors of Uruguayan Air Force Flight 571, which crashed in the Andes mountains in 1972.",
    warnings: {
      perdida: "Realistic plane crash, hypothermia, and constant grief.",
      violencia: "Exposed fractures, severe impact wounds, and extreme survival.",
      terror: "Severe claustrophobia during an avalanche inside the fuselage.",
      desastres: "Extreme mountain survival under freezing cold and avalanches.",
      accidentes: "Very realistic plane crash and multiple injuries.",
      fobias: "Intense claustrophobia while buried inside the plane.",
      canibalismo: "Survival anthropophagy handled respectfully yet emotionally raw.",
      alimentacion: "Prolonged starvation and severe physical deterioration.",
    },
  },
  "cine-john-wick": {
    genres: ["Action", "Neo-noir"],
    synopsis:
      "A retired hitman returns to the criminal underworld after his car is stolen and the last memory of his wife is taken.",
    warnings: {
      animales: "Death of a puppy near the start of the film (off-screen yet very emotional).",
      violencia: "Continuous gunfights, hand-to-hand combat, and explicit executions.",
      lenguaje: "Frequent profanity in criminal underworld dialogue.",
      perdida: "Recent grief over a spouse's terminal illness.",
      armas: "Choreographed shootouts with pistols, rifles, and shotguns.",
      crimen: "Russian mob, international assassin network, and criminal underworld.",
    },
  },
  "cine-el-viaje-de-chihiro": {
    title: "Spirited Away",
    genres: ["Animation", "Fantasy"],
    synopsis:
      "A ten-year-old girl becomes trapped in a spirit world and must work at a bathhouse to free her parents.",
    warnings: {
      terror: "Parents transformed into pigs and mildly eerie spirits.",
      "salud-mental": "Distress over family separation and loss of identity.",
      sobrenatural: "Spirits, gods, and magical creatures in a supernatural bathhouse.",
    },
  },
  "cine-hereditary": {
    genres: ["Psychological horror", "Supernatural"],
    synopsis:
      "After the Graham family matriarch passes away, her daughter and grandchildren uncover terrifying secrets about their ancestry.",
    warnings: {
      terror: "Unbearable tension, hidden cult, and deeply disturbing imagery.",
      sobrenatural: "Demonic possessions, summoning rituals, and apparitions.",
      perdida: "Sudden death of a child and devastating family grief.",
      "salud-mental": "Psychotic episodes, dangerous sleepwalking, extreme guilt, and self-harm.",
      violencia: "Decapitations, mutilation, and burning bodies.",
      accidentes: "Graphic car accident that shifts the entire film.",
      sectas: "Occult cult conspiring across generations.",
      menores: "Extreme danger and tragic death of a minor.",
    },
  },
  "cine-dune-2": {
    title: "Dune: Part Two",
    genres: ["Sci-Fi", "Epic"],
    synopsis:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    warnings: {
      guerra: "Large-scale battles, nuclear blasts, and holy war.",
      poder: "Religious manipulation, messianic fanaticism, and imperial intrigue.",
      violencia: "Knife duels, arena executions, and intense combat.",
      sustancias: "Ritual ingestion of the Water of Life with hallucinogenic visions.",
      desastres: "Extreme sandstorms and desert survival on Arrakis.",
    },
  },
  "cine-la-sustancia": {
    title: "The Substance",
    genres: ["Body horror", "Satire"],
    synopsis:
      "A fading celebrity tries an underground drug that generates a younger version of herself, with monstrous consequences if the balance is broken.",
    warnings: {
      medico: "Repeated injections, needles, explicit sutures, and body deformation.",
      violencia: "Extreme gore, heavy blood, and body mutilation in the climax.",
      sobrenatural: "Surreal body horror and monstrous transformation.",
      "salud-mental": "Body dysmorphia, extreme self-loathing, and obsession with youth.",
      sexual: "Prolonged frontal nudity and media objectification.",
      sensorial: "Uncomfortably amplified sounds and frantic editing.",
      alimentacion: "Extreme body dysmorphia, aesthetic obsession, and aggressive food imagery.",
    },
  },
  "cine-del-reves-2": {
    title: "Inside Out 2",
    genres: ["Animation", "Comedy-drama"],
    synopsis:
      "Entering adolescence, Riley's mind welcomes new emotions led by Anxiety, turning headquarters upside down.",
    warnings: {
      "salud-mental": "Accurate yet all-ages portrayal of a teenage anxiety attack.",
    },
  },
  "serie-young-justice": {
    genres: ["Animation", "Superheroes", "Espionage"],
    synopsis:
      "A covert team of young DC heroes carries out secret missions while growing up. Seasons 1–2 keep a youthful tone, whereas Seasons 3–4 shift dramatically to darker, mature drama.",
    warnings: {
      violencia: "Sharp shift: from stylized combat in S1–S2 to graphic blood and dismemberment in S3–S4.",
      "salud-mental": "Clinical depression, PTSD, survivor's guilt, and prolonged grief in S3–S4.",
      cautiverio: "Metahuman teen trafficking, forced experimentation, and mind control in S3–S4.",
      poder: "Geopolitical conspiracies, media manipulation, and secret wars.",
      social: "Xenophobia, systemic discrimination, and refugee crises in S3–S4.",
      perdida: "Loss of teammates, funerals, and lasting emotional fallout.",
    },
    phases: {
      "yj-t1-t2": {
        label: "Seasons 1–2",
        toneNote:
          "Youthful era (Cartoon Network): stylized action without explicit blood, espionage, and contained teen drama.",
        warnings: {
          violencia: "Dynamic stylized superhero combat without graphic blood.",
          poder: "Espionage, secrets between mentors, and Light conspiracies.",
          "salud-mental": "Identity crises, family pressure, and post-mission therapy.",
          perdida: "Occasional losses handled with a youth-friendly tone.",
        },
      },
      "yj-t3-t4": {
        label: "Seasons 3–4",
        toneNote:
          "Mature streaming shift: explicit bloody violence, teen trafficking, clinical depression, and raw sociopolitical themes.",
        warnings: {
          violencia: "Explicit blood, dismemberment, burns, and raw on-screen deaths.",
          "salud-mental": "Severe clinical depression, PTSD, emotional breakdowns, and deep grief.",
          cautiverio: "Illegal trafficking of metahuman teens and forced experiments.",
          social: "Systemic racism, Martian xenophobia, and global political manipulation.",
          perdida: "Persistent grief, funerals, and permanent consequences of death.",
          terror: "Body horror (alien tech) and disturbing sequences.",
        },
      },
    },
  },
  "serie-breaking-bad": {
    genres: ["Crime drama", "Thriller"],
    synopsis:
      "A chemistry teacher diagnosed with terminal cancer begins manufacturing methamphetamine to secure his family's future.",
    warnings: {
      sustancias: "Manufacturing, trafficking, and graphic hard-drug use and overdoses.",
      violencia: "Cartel hits, murders, explosions, and body disposal.",
      perdida: "Terminal cancer diagnosis, medical treatments, and tragic deaths.",
      lenguaje: "Recurring explicit language in family and criminal conflicts.",
      "salud-mental": "Psychological manipulation, narcissism, and severe family breakdown.",
      medico: "Chemotherapy, surgeries, and extended hospital scenes.",
      crimen: "Cartels, money laundering, drug trafficking, and gang hits.",
      armas: "Shootouts, ambushes, and firearm executions.",
      manipulacion: "Constant gaslighting and emotional manipulation of family and partners.",
    },
  },
  "serie-bojack-horseman": {
    genres: ["Adult animation", "Comedy-drama"],
    synopsis:
      "A washed-up 90s sitcom star struggles with past fame, addictions, and existential emptiness.",
    warnings: {
      "salud-mental": "Chronic depression, panic attacks, self-loathing, and suicidal ideation.",
      sustancias: "Severe alcoholism, opioid abuse, relapses, and overdoses.",
      lenguaje: "Regular profanity and biting sarcasm.",
      sexual: "Frequent sexual references and power-abuse dynamics.",
    },
  },
  "serie-the-last-of-us": {
    genres: ["Post-apocalyptic", "Drama", "Survival"],
    synopsis:
      "Twenty years after civilization collapses from a parasitic fungus, a smuggler escorts a teenager across the United States.",
    warnings: {
      violencia: "Brutal survival violence, infected attacks, and shootouts.",
      perdida: "Global pandemic, loss of children, and deep grief from episode one.",
      terror: "Fungal body-horror creatures and tense enclosed sequences.",
      "salud-mental": "PTSD, survivor's guilt, and suicide references.",
      lenguaje: "Constant strong profanity.",
      sobrenatural: "Cordyceps-mutated infected and biological horror.",
    },
  },
  "serie-chernobyl": {
    genres: ["Historical drama", "Disaster"],
    synopsis:
      "Chronicle of the 1986 nuclear explosion in the Soviet Union and the desperate efforts to contain the radiation.",
    warnings: {
      perdida: "Very graphic acute radiation sickness and hospital deaths.",
      animales: "Episode centered on the mandatory culling of abandoned pets.",
      social: "State cover-up, censorship, and bureaucratic negligence.",
      "salud-mental": "Suicide at the opening of the series and extreme distress.",
      desastres: "Catastrophic nuclear explosion, mass evacuation, and contamination.",
      medico: "Acute radiation injuries and explicit physical deterioration in hospital.",
      poder: "Political cover-up and bureaucratic decisions worsening the tragedy.",
    },
  },
  "serie-stranger-things": {
    genres: ["Sci-Fi", "Supernatural horror"],
    synopsis:
      "A boy's disappearance in a small 1980s town uncovers secret experiments and a parallel dimension.",
    warnings: {
      terror: "Monsters, jump scares, and supernatural possessions.",
      sensorial: "Frequent flashing lights in Upside Down and storm scenes.",
      violencia: "Increasingly graphic supernatural deaths in later seasons.",
      "salud-mental": "Bullying, childhood trauma, and post-traumatic guilt.",
      sobrenatural: "Demogorgons, the Upside Down, telekinesis, and possessions.",
    },
  },
  "serie-euphoria": {
    genres: ["Teen drama"],
    synopsis:
      "A group of high school students navigates identity, addiction, social media, and toxic relationships.",
    warnings: {
      sustancias: "Severe opioid addiction, relapses, withdrawal, and overdoses.",
      sexual: "Very frequent frontal nudity, explicit sex scenes, and blackmail.",
      "salud-mental": "Bipolar disorder, self-harm, emotional abuse, and domestic violence.",
      sensorial: "Strobe neon party lighting and frantic editing.",
      lenguaje: "Highly explicit language in nearly all dialogue.",
      "relaciones-toxicas": "Abusive relationships, emotional blackmail, violent jealousy, and control.",
      spicy: "Passionate scenes and explicit romantic tension.",
    },
  },
  "serie-arcane": {
    genres: ["Animation", "Steampunk", "Drama"],
    synopsis:
      "Amid the growing divide between utopian Piltover and oppressed Zaun, two sisters end up fighting on opposite sides.",
    warnings: {
      "salud-mental": "Auditory and visual hallucinations, severe PTSD, guilt, and psychotic breaks.",
      violencia: "Brutal fights, explosions, severe injuries, and tragic deaths.",
      social: "Extreme inequality, police brutality, and class oppression.",
      sustancias: "Shimmer addiction, physical mutation, and compulsive use.",
      poder: "Council corruption, political manipulation, and arms race.",
      sensorial: "Fight sequences with rapid flashes and strobe editing.",
    },
  },
  "serie-bridgerton": {
    title: "Bridgerton",
    genres: ["Period romance", "Drama"],
    synopsis:
      "The eight siblings of the influential Bridgerton family seek love and happiness amid the balls and scandals of London high society.",
    warnings: {
      spicy: "High spicy level, passionate chemistry, and extended intimate scenes.",
      sexual: "Explicit sex scenes and frequent partial nudity.",
      poder: "Social blackmail, reputation, and aristocratic pressure.",
      "relaciones-toxicas": "Romantic deception, marriages of convenience, and family wounds.",
      perdida: "Paternal grief and period childbirth complications.",
    },
  },
  "serie-hill-house": {
    title: "The Haunting of Hill House",
    genres: ["Gothic horror", "Family drama"],
    synopsis:
      "Five siblings scarred by the summer they spent in a haunted mansion reunite years later after a new tragedy.",
    warnings: {
      terror: "Highly effective jump scares, sleep paralysis, and oppressive atmosphere.",
      sobrenatural: "Hidden background ghosts, grotesque apparitions, and a cursed house.",
      "salud-mental": "Suicide, severe depression, childhood trauma, and emotional decline.",
      perdida: "Funerals, family deaths, and decades of unresolved grief.",
      sustancias: "Severe heroin addiction, relapses, and withdrawal.",
    },
  },
  "serie-hora-aventuras": {
    title: "Adventure Time",
    genres: ["Animation", "Fantasy", "Post-apocalyptic"],
    synopsis:
      "Finn the human and Jake the dog explore the colorful Land of Ooo, gradually revealing a post-apocalyptic, philosophical, and emotionally complex backstory.",
    warnings: {
      sobrenatural: "Cosmic entities (The Lich), dark dimensions, and surreal creatures.",
      "salud-mental": "Ice King's progressive dementia, parental abandonment, and existential crises.",
      desastres: "Nuclear war backstory (The Mushroom War) and ruined world.",
      terror: "Occasional unsettling imagery and existential horror.",
    },
    phases: {
      "at-t1-t4": {
        label: "Seasons 1–4",
        toneNote:
          "Lighthearted & surreal era: absurd humor, colorful dungeons, and standalone adventures.",
        warnings: {
          sobrenatural: "Comedic monsters and kid-friendly fantasy magic.",
          violencia: "Cartoonish sword and monster action.",
        },
      },
      "at-t5-t10": {
        label: "Seasons 5–10",
        toneNote:
          "Emotional maturity & dark lore: past nuclear war, dementia, limb loss, and cosmic horror.",
        warnings: {
          "salud-mental": "Memory loss, loneliness, depression, and abandonment trauma.",
          sobrenatural: "The Lich, primordial entities, and existential horror.",
          desastres: "Nuclear ruins, mutants, and global extinction flashbacks.",
          terror: "Unsettling surreal sequences and possessions.",
        },
      },
    },
  },
  "novela-1984": {
    genres: ["Dystopia", "Political fiction"],
    synopsis:
      "In a totalitarian society watched by Big Brother, Winston Smith tries to preserve his memory and freedom of thought.",
    warnings: {
      social: "Totalitarianism, mass surveillance, language censorship, and persecution.",
      violencia: "Prolonged physical torture and brutal interrogations in the finale.",
      "salud-mental": "Brainwashing, constant paranoia, and psychological breakdown.",
      terror: "Use of extreme phobias (rats) as torture.",
      fobias: "Torture using extreme rodent phobia and Room 101 confinement.",
      poder: "Absolute state control, surveillance, and historical manipulation.",
    },
  },
  "novela-cuento-criada": {
    title: "The Handmaid's Tale",
    genres: ["Dystopia", "Speculative fiction"],
    synopsis:
      "In the theocracy of Gilead, fertile women are stripped of their rights and forced to serve as handmaids.",
    warnings: {
      social: "Institutionalized gender oppression, fanaticism, and total loss of rights.",
      sexual: "Institutionalized sexual violence and reproductive coercion.",
      "salud-mental": "Isolation, forced separation from children, and suicide references.",
      violencia: "Public executions, corporal punishment, and mutilation.",
      cautiverio: "Forced servitude, domestic confinement, and total loss of freedom.",
      embarazo: "Forced pregnancy, reproductive coercion, and separation from newborns.",
      sectas: "Totalitarian theocracy built on extreme religious fanaticism.",
    },
  },
  "novela-cadaver-exquisito": {
    title: "Tender Is the Flesh",
    genres: ["Dystopia", "Literary horror"],
    synopsis:
      "After a virus makes animal meat lethal, society legalizes the industrial breeding and consumption of humans.",
    warnings: {
      violencia: "Clinical descriptions of slaughterhouses, dismemberment, and industrial cannibalism.",
      animales: "Mass animal culling and explicit mistreatment in several scenes.",
      sexual: "Sexual abuse of dehumanized people stripped of agency.",
      perdida: "Grief over the death of a child and human degradation.",
      canibalismo: "Legalized cannibalism and human meat industry described clinically.",
    },
  },
  "novela-pedro-paramo": {
    genres: ["Magical realism", "Mexican literature"],
    synopsis:
      "Juan Preciado travels to the ghost town of Comala to find his father, a dead cacique whose deeds still echo through the voices of the town.",
    warnings: {
      perdida: "Town inhabited by echoes of the dead, grief, and constant desolation.",
      terror: "Spectral atmosphere, whispers from beyond, and blurring of living and dead.",
      social: "Bossism, abuse of power, impunity, and land dispossession.",
      sexual: "Allusions to abuse of power and implied incest.",
      sobrenatural: "Town inhabited by spirits and voices from the afterlife.",
    },
  },
  "novela-cien-anos-soledad": {
    title: "One Hundred Years of Solitude",
    genres: ["Magical realism", "Family saga"],
    synopsis:
      "Seven generations of the Buendía family found, inhabit, and watch the mythical town of Macondo decline.",
    warnings: {
      social: "Civil wars, labor exploitation, and the banana workers' massacre.",
      sexual: "Incestuous relationships, explicit sexuality, and period underage marriages.",
      perdida: "Illnesses, insomnia plague, solitude, and generational deaths.",
      violencia: "Firing squads, duels, and political violence.",
    },
  },
  "novela-frankenstein": {
    title: "Frankenstein",
    genres: ["Gothic", "Sci-Fi"],
    synopsis:
      "A young scientist brings to life a creature assembled from human remains, whose rejection triggers an unstoppable tragedy.",
    warnings: {
      perdida: "Death of innocent relatives, guilt, and desolation.",
      "salud-mental": "Unhealthy obsession, social rejection, extreme loneliness, and existential anguish.",
      terror: "Grave robbing, corpses, and gothic pursuit.",
      violencia: "Murders by strangulation and unjust execution.",
    },
  },
  "novela-pole-position": {
    genres: ["Contemporary romance", "Sports / F1", "Queer"],
    synopsis:
      "A rookie driver and the star champion of a Formula 1 team fake a relationship for the press while competing for the title.",
    warnings: {
      sexual: "Explicit sex scenes and high romantic tension.",
      spicy: "High spicy level: enemies-to-lovers chemistry and detailed passionate scenes.",
      lenguaje: "Frequent explicit language in the competitive paddock environment.",
      social: "Homophobia in sports, media scrutiny, and pressure around coming out.",
      "salud-mental": "Performance anxiety, family pressure, and tense parental relationships.",
      sustancias: "Social alcohol consumption at celebrations and events.",
      accidentes: "Constant Formula 1 track danger and high-speed crashes.",
    },
  },
  "novela-first-to-finish": {
    genres: ["Contemporary romance", "Sports / F1", "Queer"],
    synopsis:
      "Second entry in Rebecca J. Caffery's Formula 1 world: championship pressure, paddock rivalries, and public scrutiny push a passionate relationship to the edge.",
    warnings: {
      spicy: "High spicy level with passionate, highly explicit romantic scenes.",
      sexual: "Explicit, consensual sex scenes.",
      lenguaje: "Frequent strong language in the competitive Formula 1 paddock.",
      accidentes: "High-speed crashes, track tension, and real racing danger.",
      "salud-mental": "Competitive anxiety, relentless media pressure, and imposter syndrome.",
      social: "Homophobia in motorsport, tabloid scrutiny, and public-image pressure.",
    },
  },
  "novela-principe-cautivo-1": {
    title: "Captive Prince (Book 1)",
    genres: ["Fantasy", "Political intrigue", "Dark romance"],
    synopsis:
      "Betrayed by his half-brother, Prince Damen is stripped of his identity and sent as a slave to Prince Laurent of an enemy nation.",
    warnings: {
      sexual: "Institutionalized sexual slavery, coercion, and sexual assault scenes.",
      violencia: "Physical punishments, whippings, arena fights, and court cruelty.",
      social: "Slavery, dehumanization, extreme power dynamics, and political betrayal.",
      "salud-mental": "Systematic humiliation, psychological trauma, and repressed grief.",
      cautiverio: "Protagonist reduced to a personal slave with collars and physical punishments.",
      poder: "Palace conspiracies, throne usurpation, and cruel power games.",
    },
  },
  "novela-principe-cautivo-2": {
    title: "Prince's Gambit (Captive Prince #2)",
    genres: ["Fantasy", "Political intrigue", "Military fantasy"],
    synopsis:
      "With war looming on the border, Damen and Laurent must forge a fragile alliance while facing betrayals and hidden secrets.",
    warnings: {
      violencia: "Medieval battles, ambushes, executions, and war wounds.",
      sexual: "Explicit sexual content and references to past childhood abuse.",
      spicy: "High-tension slow burn romance and passionate scenes.",
      "salud-mental": "Deep trauma from past abuse, emotional manipulation, and extreme distrust.",
      social: "Slavery, palace intrigue, and corruption of power.",
      perdida: "Battle casualties and emotional aftermath of grief.",
      guerra: "Border military campaign, ambushes, and constant war strategy.",
      cautiverio: "Aftermath of captivity and prisoners of war.",
      poder: "Political betrayals, forced alliances, and court manipulation.",
    },
  },
  "novela-principe-cautivo-3": {
    title: "Kings Rising (Captive Prince #3)",
    genres: ["Fantasy", "Political intrigue", "Romance"],
    synopsis:
      "With his true identity revealed, Damen must reclaim his throne and face the final battle for both kingdoms alongside Laurent.",
    warnings: {
      violencia: "Open warfare, sieges, torture, lethal duels, and graphic violence.",
      sexual: "Explicit sex scenes and references to past sexual abuse.",
      spicy: "Very intense, explicit romantic scenes between the protagonists.",
      "salud-mental": "Direct confrontation with a past abuser, guilt, and traumatic aftermath.",
      perdida: "Major battle deaths and political sacrifice.",
      social: "Abolition conflict around slavery and dynastic struggles.",
      guerra: "Decisive battle between kingdoms, sieges, and duels to the death.",
      poder: "Final struggle for two thrones and unmasking of conspiracies.",
    },
  },
  "novela-alas-de-sangre": {
    title: "Fourth Wing",
    genres: ["Romantasy", "Epic fantasy"],
    synopsis:
      "Violet Sorrengail is forced into the brutal Riders Quadrant of dragon riders, where surviving training is as hard as resisting her greatest rival.",
    warnings: {
      spicy: "High-spice romantasy, constant tension, and explicit scenes.",
      violencia: "Lethal cadet fights, executions, and frequent injuries.",
      guerra: "Unforgiving military training, dragon battles, and war secrets.",
      lenguaje: "Regular strong profanity in dialogue.",
      perdida: "Sudden deaths of fellow cadets during trials.",
      poder: "Historical censorship and military manipulation of the kingdom.",
    },
  },
  "novela-cancion-aquiles": {
    title: "The Song of Achilles",
    genres: ["Mythology", "Historical romance", "Tragedy"],
    synopsis:
      "Narrated by Patroclus, this retelling of the Iliad follows his deep bond with Achilles from youth through the Trojan War.",
    warnings: {
      perdida: "Foretold tragedy, heartbreaking grief, and devastating losses.",
      guerra: "Ten-year siege of Troy, bloody battles, and raids.",
      spicy: "Passionate, lyrical intimate scenes between the protagonists.",
      violencia: "Combat deaths and desecration of corpses from the myth.",
      cautiverio: "Women taken as war captives in the Greek camp.",
    },
  },
  "novela-nuestra-parte-de-noche": {
    title: "Our Share of Night",
    genres: ["Literary horror", "Latin American gothic"],
    synopsis:
      "A medium father and his son travel across Argentina during the dictatorship trying to escape a powerful secret order that worships the Darkness.",
    warnings: {
      terror: "Unsettling horror, aristocratic cult, and blood rituals.",
      sobrenatural: "Mediumship, dark entities, devouring houses, and curses.",
      violencia: "Ritual mutilations, torture, and dictatorship political violence.",
      poder: "State terrorism, the disappeared, and untouchable elites.",
      perdida: "Severe heart disease, maternal death, and generational pain.",
      medico: "Extreme physical deterioration of the medium and hospitalizations.",
      sectas: "The Order: elitist cult devoted to dark rituals and sacrifices.",
      menores: "Child pursued by a cult and exposed to supernatural dangers.",
    },
  },
  "novela-heated-rivalry": {
    genres: ["Sports romance", "Queer", "Hockey"],
    synopsis:
      "Two rival pro hockey stars carry on an intense secret relationship for years amid fierce competition and fear of public scrutiny.",
    warnings: {
      spicy: "Very high spicy content with frequent explicit scenes throughout.",
      sexual: "Explicit, consensual adult sexuality.",
      lenguaje: "Frequent strong language in locker rooms and sports rivalry.",
      social: "Homophobia in pro sports and pressure to stay closeted.",
      "salud-mental": "Anxiety, family pressure, and emotional loneliness.",
    },
  },
  "novela-por-los-fans": {
    title: "For the Fans",
    genres: ["Contemporary romance", "Queer", "College sports"],
    synopsis:
      "Two rival stepbrothers—a struggling artist buried in debt and a college football star—secretly team up to create adult content online to make ends meet.",
    warnings: {
      spicy: "Very high spice level with frequent passionate scenes and adult content creation.",
      sexual: "Highly explicit, consensual adult sexual scenes throughout.",
      lenguaje: "Constant strong profanity in dialogue.",
      "salud-mental": "Emotional insecurity, depression, academic pressure, and family wounds.",
      social: "Homophobia in college sports and fear of public exposure.",
      apuestas: "Urgent financial debt and student precarity.",
      "relaciones-toxicas": "Initial hostility and complicated blended-family tension.",
    },
  },
};

const MEDIA_FR: Record<string, LocalizedMediaPatch> = {
  "cine-laberinto-fauno": {
    title: "Le Labyrinthe de Pan",
    genres: ["Dark fantasy", "Drame de guerre"],
    synopsis:
      "Dans l'Espagne d'après-guerre en 1944, une fillette découvre un labyrinthe magique tout en subissant la brutalité de son beau-père militaire.",
  },
  "cine-parasitos": {
    title: "Parasite",
    genres: ["Thriller", "Satire sociale"],
    synopsis:
      "Une famille modeste s'infiltre peu à peu au service d'une riche famille de Séoul.",
  },
  "cine-midsommar": {
    genres: ["Horreur folk", "Drame psychologique"],
    synopsis:
      "Un couple en crise se rend à un festival suédois reculé qui se transforme en rituel païen de plus en plus inquiétant.",
  },
  "cine-spiderverse": {
    title: "Spider-Man: Across the Spider-Verse",
    genres: ["Animation", "Action", "Science-fiction"],
    synopsis:
      "Miles Morales traverse le multivers et découvre une société de Spider-Héros chargée d'en protéger l'équilibre.",
  },
  "cine-sociedad-nieve": {
    title: "Le Cercle des neiges",
    genres: ["Survie", "Drame historique"],
    synopsis:
      "L'histoire des survivants du vol 571 de l'armée de l'air uruguayenne écrasé dans les Andes en 1972.",
  },
  "cine-john-wick": {
    genres: ["Action", "Néo-noir"],
    synopsis:
      "Un ancien tueur à gages replonge dans la pègre après le vol de sa voiture et la perte du dernier souvenir de sa femme.",
  },
  "cine-el-viaje-de-chihiro": {
    title: "Le Voyage de Chihiro",
    genres: ["Animation", "Fantastique"],
    synopsis:
      "Une fillette de dix ans se retrouve piégée dans un monde d'esprits et doit travailler dans un établissement de bains pour libérer ses parents.",
  },
  "cine-hereditary": {
    title: "Hérédité",
    genres: ["Horreur psychologique", "Surnaturel"],
    synopsis:
      "Après le décès de la matriarche des Graham, sa famille découvre des secrets terrifiants sur son héritage.",
  },
  "cine-dune-2": {
    title: "Dune : Deuxième Partie",
    genres: ["Science-fiction", "Épique"],
    synopsis:
      "Paul Atréides s'unit à Chani et aux Fremen pour venger sa famille des conspirateurs qui l'ont détruite.",
  },
  "cine-la-sustancia": {
    title: "The Substance",
    genres: ["Body horror", "Satire"],
    synopsis:
      "Une célébrité sur le déclin teste une drogue clandestine qui génère une version plus jeune d'elle-même, aux conséquences monstrueuses.",
  },
  "cine-del-reves-2": {
    title: "Vice-Versa 2",
    genres: ["Animation", "Comédie dramatique"],
    synopsis:
      "À l'entrée dans l'adolescence, l'esprit de Riley accueille de nouvelles émotions menées par Anxiété.",
  },
  "serie-young-justice": {
    title: "La Ligue des Justiciers : Nouvelle Génération",
    genres: ["Animation", "Super-héros", "Espionnage"],
    synopsis:
      "Une équipe secrète de jeunes héros DC mène des missions clandestines. Les saisons 1–2 restent jeunesse, tandis que les saisons 3–4 deviennent bien plus sombres et matures.",
    phases: {
      "yj-t1-t2": {
        label: "Saisons 1–2",
        toneNote:
          "Ère jeunesse (Cartoon Network) : action stylisée sans sang explicite, espionnage et drame ado mesuré.",
      },
      "yj-t3-t4": {
        label: "Saisons 3–4",
        toneNote:
          "Virage mature en streaming : violence sanglante explicite, trafic de jeunes, dépression clinique et thèmes sociopolitiques crus.",
      },
    },
  },
  "serie-breaking-bad": {
    genres: ["Drame criminel", "Thriller"],
    synopsis:
      "Un professeur de chimie atteint d'un cancer incurable fabrique de la méthamphétamine pour assurer l'avenir de sa famille.",
  },
  "serie-bojack-horseman": {
    genres: ["Animation adulte", "Comédie dramatique"],
    synopsis:
      "Une ancienne star de sitcom des années 90 affronte sa gloire passée, ses addictions et son vide existentiel.",
  },
  "serie-the-last-of-us": {
    genres: ["Post-apocalyptique", "Drame", "Survie"],
    synopsis:
      "Vingt ans après l'effondrement causé par un champignon parasite, un contrebandier escorte une adolescente à travers les États-Unis.",
  },
  "serie-chernobyl": {
    genres: ["Drame historique", "Catastrophe"],
    synopsis:
      "Chronique de l'explosion nucléaire de 1986 en URSS et des efforts désespérés pour contenir les radiations.",
  },
  "serie-stranger-things": {
    genres: ["Science-fiction", "Horreur surnaturelle"],
    synopsis:
      "La disparition d'un enfant dans une petite ville des années 80 révèle des expériences secrètes et une dimension parallèle.",
  },
  "serie-euphoria": {
    genres: ["Drame adolescent"],
    synopsis:
      "Un groupe de lycéens navigue entre identité, addictions, réseaux sociaux et relations toxiques.",
  },
  "serie-arcane": {
    genres: ["Animation", "Steampunk", "Drame"],
    synopsis:
      "Entre l'utopique Piltover et l'opprimée Zaun, deux sœurs finissent par se battre dans des camps opposés.",
  },
  "serie-bridgerton": {
    title: "La Chronique des Bridgerton",
    genres: ["Romance historique", "Drame"],
    synopsis:
      "Les huit enfants de la famille Bridgerton cherchent l'amour parmi les bals et scandales de la haute société londonienne.",
  },
  "serie-hill-house": {
    title: "The Haunting of Hill House",
    genres: ["Horreur gothique", "Drame familial"],
    synopsis:
      "Cinq frères et sœurs marqués par leur enfance dans un manoir hanté se réunissent des années plus tard après une tragédie.",
  },
  "serie-hora-aventuras": {
    title: "Adventure Time",
    genres: ["Animation", "Fantaisie", "Post-apocalyptique"],
    synopsis:
      "Finn et Jake parcourent la terre colorée d'Ooo, révélant peu à peu un passé post-apocalyptique, philosophique et émouvant.",
    phases: {
      "at-t1-t4": {
        label: "Saisons 1–4",
        toneNote:
          "Ère légère et surréaliste : humour absurde, donjons colorés et aventures indépendantes.",
      },
      "at-t5-t10": {
        label: "Saisons 5–10",
        toneNote:
          "Maturité émotionnelle et lore sombre : guerre nucléaire passée, démence et horreur cosmique.",
      },
    },
  },
  "novela-1984": {
    genres: ["Dystopie", "Fiction politique"],
    synopsis:
      "Dans une société totalitaire surveillée par Big Brother, Winston Smith tente de préserver sa mémoire et sa liberté de pensée.",
  },
  "novela-cuento-criada": {
    title: "La Servante écarlate",
    genres: ["Dystopie", "Fiction spéculative"],
    synopsis:
      "Dans la théocratie de Galaad, les femmes fertiles sont privées de leurs droits et réduites à la servitude.",
  },
  "novela-cadaver-exquisito": {
    title: "Cadavre exquis",
    genres: ["Dystopie", "Horreur littéraire"],
    synopsis:
      "Après un virus rendant la viande animale mortelle, la société légalise l'élevage et la consommation industrielle d'êtres humains.",
  },
  "novela-pedro-paramo": {
    genres: ["Réalisme magique", "Littérature mexicaine"],
    synopsis:
      "Juan Preciado se rend dans le village fantôme de Comala à la recherche de son père, un cacique mort dont les actes résonnent encore.",
  },
  "novela-cien-anos-soledad": {
    title: "Cent ans de solitude",
    genres: ["Réalisme magique", "Saga familiale"],
    synopsis:
      "Sept générations de la famille Buendía fondent, habitent et voient décliner le village mythique de Macondo.",
  },
  "novela-frankenstein": {
    title: "Frankenstein",
    genres: ["Gothique", "Science-fiction"],
    synopsis:
      "Un jeune savant donne vie à une créature assemblée de restes humains, dont le rejet déclenche une tragédie implacable.",
  },
  "novela-pole-position": {
    genres: ["Romance contemporaine", "Sport / F1", "Queer"],
    synopsis:
      "Un pilote débutant et le champion vedette d'une écurie de Formule 1 simulent une relation devant la presse tout en visant le titre.",
  },
  "novela-first-to-finish": {
    genres: ["Romance contemporaine", "Sport / F1", "Queer"],
    synopsis:
      "Deuxième volet dans l'univers de la Formule 1 de Rebecca J. Caffery : la pression du championnat et les rivalités du paddock mettent une relation passionnée à rude épreuve.",
  },
  "novela-principe-cautivo-1": {
    title: "Prince Captif (Tome 1)",
    genres: ["Fantaisie", "Intrigue politique", "Dark romance"],
    synopsis:
      "Trahi par son demi-frère, le prince Damen est déchu et envoyé comme esclave au prince Laurent d'une nation ennemie.",
  },
  "novela-principe-cautivo-2": {
    title: "Le Gambit du Prince (Prince Captif #2)",
    genres: ["Fantaisie", "Intrigue politique", "Guerre"],
    synopsis:
      "À l'aube d'une guerre à la frontière, Damen et Laurent doivent forger une alliance fragile face aux trahisons.",
  },
  "novela-principe-cautivo-3": {
    title: "Le Roi en devenir (Prince Captif #3)",
    genres: ["Fantaisie", "Intrigue politique", "Romance"],
    synopsis:
      "Sa véritable identité révélée, Damen doit reconquérir son trône et mener la bataille décisive aux côtés de Laurent.",
  },
  "novela-alas-de-sangre": {
    title: "Fourth Wing",
    genres: ["Romantasy", "Fantaisie épique"],
    synopsis:
      "Violet Sorrengail est contrainte d'intégrer le brutal Quadrant des Cavaliers de dragons, où survivre est aussi difficile que résister à son rival.",
  },
  "novela-cancion-aquiles": {
    title: "Le Chant d'Achille",
    genres: ["Mythologie", "Romance historique", "Tragédie"],
    synopsis:
      "Racontée par Patrocle, cette réécriture de l'Iliade suit son lien profond avec Achille jusqu'à la guerre de Troie.",
  },
  "novela-nuestra-parte-de-noche": {
    title: "Notre part de nuit",
    genres: ["Horreur littéraire", "Gothique latino-américain"],
    synopsis:
      "Un père médium et son fils traversent l'Argentine sous la dictature pour fuir un ordre secret vénérant les Ténèbres.",
  },
  "novela-heated-rivalry": {
    title: "Heated Rivalry",
    genres: ["Romance sportive", "Queer", "Hockey"],
    synopsis:
      "Deux stars rivales du hockey professionnel entretiennent pendant des années une relation secrète intense.",
  },
  "novela-por-los-fans": {
    title: "For the Fans",
    genres: ["Romance contemporaine", "Queer", "Sport universitaire"],
    synopsis:
      "Deux demi-frères rivaux — un artiste endetté et une star du football universitaire — s'associent en secret pour créer du contenu adulte en ligne.",
  },
};

const CATEGORY_DESC_EN: Partial<Record<EmojiGroupId, string>> = {
  spicy:
    "Elevated romantic tension, passionate scenes, consensual erotica, or high spice levels.",
  sexual:
    "Frontal nudity, explicit sex, or sensitive themes involving coercion and sexual violence.",
  "relaciones-toxicas":
    "Severe emotional dependence, pathological jealousy, affective blackmail, or partner abuse.",
  "salud-mental":
    "Portrayal of severe depression, anxiety, self-harm, psychological abuse, or PTSD.",
  perdida:
    "Loss of loved ones, terminal illnesses, pandemics, funerals, and deep grief.",
  terror:
    "Psychological horror, jump scares, paranoia, tense pursuits, and disturbing imagery.",
  sobrenatural:
    "Monsters, ghosts, possessions, curses, body horror, or otherworldly entities.",
  sectas:
    "Closed cults, extreme religious fanaticism, ritual sacrifices, and indoctrination.",
  fobias:
    "Claustrophobia, insects, rodents, extreme heights, or oppressive darkness.",
  sensorial:
    "Strobe lights, rapid flashes (photosensitivity risk), harsh sounds, or frantic editing.",
  violencia:
    "Explicit combat, blood, torture, weapons, mutilation, or intense physical violence.",
  armas:
    "Frequent shootouts, prominent firearms, armed ambushes, or ballistic violence.",
  guerra:
    "Armed conflicts, pitched battles, sieges, military occupation, and aftermath of war.",
  desastres:
    "Natural or nuclear catastrophes, fires, avalanches, famine, and extreme survival.",
  accidentes:
    "Car or plane crashes, lethal high-speed danger, falls, and severe injuries.",
  social:
    "Racism, xenophobia, extreme classism, homophobia, or systemic injustice.",
  poder:
    "Court or state conspiracies, betrayal, institutional corruption, and authoritarianism.",
  crimen:
    "Drug trafficking, cartels, mafias, heists, scams, and the criminal underworld.",
  cautiverio:
    "Deprivation of liberty, slavery, kidnapping, trafficking, or loss of autonomy.",
  lenguaje:
    "Frequent profanity, strong insults, or verbally aggressive dialogue.",
  manipulacion:
    "Systematic psychological deception, brainwashing, fake identities, or calculated betrayal.",
  menores:
    "Children or teens in serious danger, child neglect, mistreatment, or loss of minors.",
  embarazo:
    "Traumatic childbirth, obstetric complications, pregnancy loss, or reproductive coercion.",
  apuestas:
    "Gambling addiction, crushing debt, desperate precarity, or financial ruin.",
  sustancias:
    "Frequent or graphic alcohol, narcotics, psychedelics, overdoses, or addiction.",
  medico:
    "Surgical procedures, needles, aggressive treatments, or intense hospital settings.",
  alimentacion:
    "Eating disorders, severe body dysmorphia, extreme starvation, or food distress.",
  canibalismo:
    "Consumption of human flesh, survival anthropophagy, or related visceral horror.",
  animales:
    "Mistreatment, hunting, sacrifice, death, or suffering of animals.",
};

const CATEGORY_DESC_FR: Partial<Record<EmojiGroupId, string>> = {
  spicy:
    "Tension romantique élevée, scènes passionnées, érotisme consenti ou haut niveau de spicy.",
  sexual:
    "Nudité frontale, sexe explicite ou thèmes sensibles liés à la coercition sexuelle.",
  "relaciones-toxicas":
    "Dépendance affective, jalousie pathologique, chantage émotionnel ou maltraitance.",
  "salud-mental":
    "Dépression sévère, anxiété, automutilation, abus psychologique ou stress post-traumatique.",
  perdida:
    "Perte de proches, maladies incurables, pandémies, funérailles et deuil profond.",
  terror:
    "Horreur psychologique, sursauts (jumpscares), paranoïa et atmosphère oppressante.",
  sobrenatural:
    "Monstres, fantômes, possessions, malédictions, body horror ou entités obscures.",
  sectas:
    "Cultes fermés, fanatisme religieux extrême, sacrifices rituels et endoctrinement.",
  fobias:
    "Claustrophobie, insectes, rongeurs, vertige extrême ou obscurité oppressante.",
  sensorial:
    "Lumières stroboscopiques, flashs rapides (photosensibilité) ou sons stridents.",
  violencia:
    "Combats explicites, sang, torture, armes, mutilations ou violence physique intense.",
  armas:
    "Fusillades fréquentes, armes à feu au premier plan ou embuscades armées.",
  guerra:
    "Conflits armés, batailles, sièges, occupation militaire et séquelles de guerre.",
  desastres:
    "Catastrophes naturelles ou nucléaires, incendies, avalanches et survie extrême.",
  accidentes:
    "Accidents de voiture ou d'avion, vitesse dangereuse et blessures graves.",
  social:
    "Racisme, xénophobie, classisme extrême, homophobie ou injustice systémique.",
  poder:
    "Complots de cour ou d'État, trahisons, corruption et autoritarisme.",
  crimen:
    "Trafic de drogue, cartels, mafias, braquages, escroqueries et pègre.",
  cautiverio:
    "Privation de liberté, esclavage, enlèvement, trafic ou perte d'autonomie.",
  lenguaje:
    "Gros mots fréquents, insultes fortes ou langage verbalement agressif.",
  manipulacion:
    "Tromperie psychologique, lavage de cerveau, fausses identités ou trahison.",
  menores:
    "Enfants ou adolescents en danger grave, négligence ou perte de mineurs.",
  embarazo:
    "Accouchements traumatisants, complications médicales ou coercition reproductive.",
  apuestas:
    "Addiction au jeu, dettes écrasantes, escroqueries ou ruine financière.",
  sustancias:
    "Consommation fréquente d'alcool, drogues dures, psychédéliques ou overdoses.",
  medico:
    "Chirurgies, aiguilles, traitements lourds ou scènes hospitalières intenses.",
  alimentacion:
    "Troubles alimentaires (TCA), dysmorphophobie sévère ou famine extrême.",
  canibalismo:
    "Consommation de chair humaine, anthropophagie de survie ou horreur viscérale.",
  animales:
    "Maltraitance, chasse, sacrifice, mort ou souffrance d'animaux.",
};

export function localizeMediaItem(item: MediaItem, locale: Locale): MediaItem {
  if (locale === "es") return item;
  const patch = locale === "en" ? MEDIA_EN[item.id] : MEDIA_FR[item.id];
  if (!patch) return item;

  return {
    ...item,
    title: patch.title ?? item.title,
    genres: patch.genres ?? item.genres,
    synopsis: patch.synopsis ?? item.synopsis,
    warnings: item.warnings.map((w) => ({
      ...w,
      summary:
        patch.warnings?.[w.categoryId] ??
        (locale === "fr"
          ? CATEGORY_DESC_FR[w.categoryId] ?? w.summary
          : w.summary),
    })),
    phases: item.phases?.map((phase) => {
      const pPatch = patch.phases?.[phase.id];
      if (!pPatch) return phase;
      return {
        ...phase,
        label: pPatch.label ?? phase.label,
        toneNote: pPatch.toneNote ?? phase.toneNote,
        warnings: phase.warnings.map((w) => ({
          ...w,
          summary:
            pPatch.warnings?.[w.categoryId] ??
            (locale === "fr"
              ? CATEGORY_DESC_FR[w.categoryId] ?? w.summary
              : w.summary),
        })),
      };
    }),
  };
}

export function localizeCategoryDescription(
  cat: EmojiWarningCategory,
  locale: Locale
): string {
  if (locale === "es") return cat.description;
  if (locale === "en") return CATEGORY_DESC_EN[cat.id] ?? cat.description;
  return CATEGORY_DESC_FR[cat.id] ?? cat.description;
}
