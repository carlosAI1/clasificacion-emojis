/**
 * @file catalog.ts
 * @description Catálogo inicial de obras clasificadas por burbujas de emojis
 * en cine, series (incluyendo cambios de tono como Young Justice o La leyenda de Korra),
 * novelas, manga y cómics. Todos los registros están auditados con las 16 categorías
 * (incluyendo ⛓️ Secuestro y esclavitud, 🔪 Tortura, 🪢 BDSM y 🌋 Catástrofes y desastres).
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

import { MediaWork } from "@/types/content";

export const INITIAL_CATALOG: MediaWork[] = [
  // ==================== CINE ====================
  {
    id: "cine-rey-leon",
    title: "El Rey León",
    mediaType: "cine",
    year: 1994,
    creator: "Roger Allers & Rob Minkoff",
    studio: "Walt Disney",
    genre: "Animación / Musical / Drama familiar",
    ageGuidance: "7",
    synopsis:
      "Simba, un joven cachorro de león destinado a heredar la sabana, huye tras una tragedia orquestada por su tío Scar hasta que debe afrontar su pasado.",
    accentGradient: "from-amber-950 via-orange-950/75 to-stone-950",
    posterUrl: "/works/cine/rey-leon/poster.jpg",
    backdropUrl: "/works/cine/rey-leon/backdrop.jpg",
    warnings: [
      {
        warningId: "muerte",
        intensity: 2,
        note: "Fallecimiento trágico de un personaje central en pantalla y duelo infantil marcado.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Estampida intensa, hienas amenazantes y escenas sombrías que pueden impresionar a los más pequeños.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Peleas animales y enfrentamiento final sin sangre explícita.",
      },
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Sentimiento de culpa prolongado y miedo a regresar al hogar.",
      },
    ],
  },
  {
    id: "cine-encanto",
    title: "Encanto",
    mediaType: "cine",
    year: 2021,
    creator: "Jared Bush & Byron Howard",
    studio: "Walt Disney",
    genre: "Animación / Musical / Fantasía familiar",
    ageGuidance: "TP",
    synopsis:
      "Mirabel, la única integrante sin un don mágico de la extraordinaria familia Madrigal, descubre que la magia que protege su hogar corre peligro.",
    accentGradient: "from-fuchsia-950 via-amber-950/60 to-emerald-950",
    posterUrl: "/works/cine/encanto/poster.jpg",
    backdropUrl: "/works/cine/encanto/backdrop.jpg",
    warnings: [
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Presión familiar, perfeccionismo y trauma generacional tratados con sensibilidad.",
      },
      {
        warningId: "guerra",
        intensity: 1,
        note: "Recuerdo breve de desplazamiento forzado y pérdida en el pasado de la familia.",
      },
      {
        warningId: "muerte",
        intensity: 1,
        note: "Alusión emotiva a un sacrificio familiar pasado sin violencia gráfica.",
      },
    ],
  },
  {
    id: "cine-caballero-oscuro",
    title: "El Caballero Oscuro",
    mediaType: "cine",
    year: 2008,
    creator: "Christopher Nolan",
    studio: "Warner Bros.",
    genre: "Acción / Thriller policial / Superhéroes",
    ageGuidance: "12",
    synopsis:
      "Batman, el teniente Gordon y el fiscal Harvey Dent unen fuerzas contra el crimen organizado de Gotham hasta que el Joker desata el caos moral en la ciudad.",
    accentGradient: "from-slate-950 via-zinc-900 to-indigo-950",
    posterUrl: "/works/cine/caballero-oscuro/poster.jpg",
    backdropUrl: "/works/cine/caballero-oscuro/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Tiroteos, explosiones, intimidación física y violencia criminal intensa con poca sangre explícita.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Tensión psicológica sostenida, amenazas inquietantes y deformación facial impactante.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Atentados y pérdida trágica de personajes importantes.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Obsesión, caída moral por el duelo y caos psicológico.",
      },
      {
        warningId: "lenguaje",
        intensity: 1,
        note: "Expresiones fuertes puntuales propias de un thriller policial.",
      },
    ],
  },
  {
    id: "cine-laberinto-fauno",
    title: "El Laberinto del Fauno",
    mediaType: "cine",
    year: 2006,
    creator: "Guillermo del Toro",
    studio: "Tequila Gang / Estudios Picasso",
    genre: "Fantasía oscura / Drama",
    ageGuidance: "16",
    synopsis:
      "En la posguerra española, una niña descubre un laberinto antiguo y debe superar tres pruebas mientras convive con la brutalidad de su padrastro.",
    accentGradient: "from-emerald-950 via-teal-900/70 to-slate-900",
    posterUrl: "/works/cine/laberinto-fauno/poster.jpg",
    backdropUrl: "/works/cine/laberinto-fauno/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Escenas puntuales de violencia muy gráfica y brutalidad militar.",
      },
      {
        warningId: "tortura",
        intensity: 3,
        note: "Interrogatorio con tortura física explícita en la posguerra.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Criaturas inquietantes y secuencias de alta tensión.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Represión militar y enfrentamientos en la posguerra.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Autoritarismo y crueldad hacia menores y subordinados.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Pérdidas significativas y despedidas trágicas.",
      },
    ],
  },
  {
    id: "cine-parasitos",
    title: "Parásitos",
    mediaType: "cine",
    year: 2019,
    creator: "Bong Joon-ho",
    studio: "Barunson E&A / CJ Entertainment",
    genre: "Thriller / Sátira social",
    ageGuidance: "16",
    synopsis:
      "Una familia sin recursos se infiltra poco a poco en la vida cotidiana de una familia adinerada hasta que un secreto desata el caos.",
    accentGradient: "from-slate-900 via-zinc-800 to-emerald-950",
    posterUrl: "/works/cine/parasitos/poster.jpg",
    backdropUrl: "/works/cine/parasitos/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Escalado brusco de violencia con armas blancas en el tercer acto.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Tensión sostenida y giros inquietantes.",
      },
      {
        warningId: "sexual",
        intensity: 2,
        note: "Una escena íntima breve y diálogos sugerentes.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Escena íntima cargada de tensión sensual e insinuaciones adultas.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Lenguaje coloquial fuerte en discusiones familiares.",
      },
      {
        warningId: "sustancias",
        intensity: 1,
        note: "Consumo habitual de alcohol en reuniones sociales.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Muertes repentinas con fuerte impacto dramático.",
      },
    ],
  },
  {
    id: "cine-spiderverse",
    title: "Spider-Man: Cruzando el Multiverso",
    mediaType: "cine",
    year: 2023,
    creator: "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
    studio: "Sony Pictures Animation",
    genre: "Animación / Acción / Sci-Fi",
    ageGuidance: "7",
    synopsis:
      "Miles Morales atraviesa el Multiverso y se enfrenta a una sociedad de Spider-People sobre cómo proteger a las personas que ama.",
    accentGradient: "from-fuchsia-950 via-indigo-950 to-slate-900",
    posterUrl: "/works/cine/spiderverse/poster.jpg",
    backdropUrl: "/works/cine/spiderverse/backdrop.jpg",
    warnings: [
      {
        warningId: "estimulos",
        intensity: 3,
        note: "Cambios rápidos de estilo, destellos intensos y planos muy dinámicos.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Acción estilizada de superhéroes sin sangre explícita.",
      },
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Presión adolescente, aislamiento y conflictos de identidad.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Coqueteo y tensión romántica juvenil muy suave.",
      },
      {
        warningId: "muerte",
        intensity: 1,
        note: "Referencias a pérdidas pasadas y destino trágico.",
      },
    ],
  },
  {
    id: "cine-viaje-chihiro",
    title: "El Viaje de Chihiro",
    mediaType: "cine",
    year: 2001,
    creator: "Hayao Miyazaki",
    studio: "Studio Ghibli",
    genre: "Animación / Fantasía",
    ageGuidance: "7",
    synopsis:
      "Chihiro queda atrapada en un mundo de espíritus tras la transformación de sus padres y debe trabajar en una casa de baños para rescatarlos.",
    accentGradient: "from-cyan-950 via-teal-950 to-amber-950/60",
    posterUrl: "/works/cine/viaje-chihiro/poster.jpg",
    backdropUrl: "/works/cine/viaje-chihiro/backdrop.jpg",
    warnings: [
      {
        warningId: "terror",
        intensity: 1,
        note: "Transformación de los padres y espíritus que pueden asustar a pequeños.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Un par de persecuciones con heridas leves estilizadas.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Trato autoritario y explotación laboral en la casa de baños.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 1,
        note: "Retención de la protagonista y servidumbre mágica para liberar a sus padres.",
      },
    ],
  },
  {
    id: "cine-red-one",
    title: "Red One",
    mediaType: "cine",
    year: 2024,
    creator: "Jake Kasdan",
    studio: "Amazon MGM Studios",
    genre: "Acción / Aventura / Comedia navideña",
    ageGuidance: "12",
    synopsis:
      "Tras el secuestro de Papá Noel en vísperas de Navidad, el jefe de seguridad del Polo Norte debe aliarse con un cazarrecompensas cínico para rescatarlo antes de Nochebuena.",
    accentGradient: "from-red-950 via-slate-900 to-sky-950",
    posterUrl: "/works/cine/red-one/poster.jpg",
    backdropUrl: "/works/cine/red-one/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 2,
        note: "Peleas cuerpo a cuerpo, combates contra criaturas mitológicas y acción explosiva de estilo aventura.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 1,
        note: "Secuestro de Papá Noel como detonante de la trama y retención mágica sin crudeza.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Criaturas navideñas oscuras como Krampus y brujas con estética fantástica que puede impresionar a niños pequeños.",
      },
      {
        warningId: "lenguaje",
        intensity: 1,
        note: "Expresiones coloquiales y tacos suaves propios de una comedia de acción.",
      },
    ],
  },
  {
    id: "cine-solo-en-casa",
    title: "Solo en casa",
    mediaType: "cine",
    year: 1990,
    creator: "Chris Columbus",
    studio: "20th Century Fox",
    genre: "Comedia familiar / Navidad",
    ageGuidance: "7",
    synopsis:
      "Kevin McCallister, un niño de ocho años olvidado accidentalmente en casa durante las vacaciones de Navidad, debe defender su hogar de dos ladrones torpes con trampas ingeniosas.",
    accentGradient: "from-red-950 via-emerald-950/75 to-amber-950/70",
    posterUrl: "/works/cine/solo-en-casa/poster.jpg",
    backdropUrl: "/works/cine/solo-en-casa/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 1,
        note: "Violencia cómica tipo slapstick con trampas caseras, golpes, quemaduras y caídas exageradas sin sangre.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Tensión leve por el allanamiento nocturno y sustos cómicos puntuales para los más pequeños.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Burlas y trato brusco entre hermanos al comienzo antes de la reconciliación familiar.",
      },
    ],
  },
  {
    id: "cine-solo-en-casa-2",
    title: "Solo en casa 2: Perdido en Nueva York",
    mediaType: "cine",
    year: 1992,
    creator: "Chris Columbus",
    studio: "20th Century Fox",
    genre: "Comedia familiar / Navidad",
    ageGuidance: "7",
    synopsis:
      "Al equivocarse de avión en el aeropuerto, Kevin acaba solo en Nueva York con la tarjeta de su padre y vuelve a cruzarse con los mismos ladrones recién fugados de prisión.",
    accentGradient: "from-emerald-950 via-red-950/70 to-amber-950/70",
    posterUrl: "/works/cine/solo-en-casa-2/poster.jpg",
    backdropUrl: "/works/cine/solo-en-casa-2/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 1,
        note: "Trampas cómicas aún más exageradas (ladrillos, descargas y caídas slapstick) y amenaza breve con arma sin sangre.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Persecución nocturna por Central Park y momentos de tensión infantil con los ladrones.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Burlas familiares al comienzo y amenazas verbales de los villanos.",
      },
    ],
  },
  {
    id: "cine-spiderman-nuevo-universo",
    title: "Spider-Man: Un nuevo universo",
    mediaType: "cine",
    year: 2018,
    creator: "Bob Persichetti, Peter Ramsey & Rodney Rothman",
    studio: "Sony Pictures Animation",
    genre: "Animación / Superhéroes",
    ageGuidance: "7",
    synopsis:
      "Tras ser mordido por una araña radiactiva en Brooklyn, Miles Morales descubre la existencia del multiverso y une fuerzas con versiones alternativas de Spider-Man para detener un colisionador dimensional.",
    accentGradient: "from-red-950 via-amber-950/75 to-indigo-950",
    posterUrl: "/works/cine/spiderman-nuevo-universo/poster.png",
    backdropUrl: "/works/cine/spiderman-nuevo-universo/backdrop.jpg",
    warnings: [
      {
        warningId: "estimulos",
        intensity: 3,
        note: "Efectos glitch frecuentes, destellos de neón, cambios de fotogramas y ritmo visual muy intenso.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Combates estilizados de acción superheroica con estética de cómic sin sangre gráfica.",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Pérdidas trágicas relevantes para el protagonista y duelo familiar.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Persecuciones tensas y villanos imponentes en escenas nocturnas.",
      },
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Presión adolescente, sensación de no encajar y dudas sobre la propia identidad.",
      },
    ],
  },
  {
    id: "cine-avatar-aang-2026",
    title: "Avatar Aang: La leyenda de Aang",
    mediaType: "cine",
    year: 2026,
    creator: "Lauren Montgomery, Steve Ahn & William Mata",
    studio: "Avatar Studios / Paramount",
    genre: "Animación / Fantasía / Aventura",
    ageGuidance: "12",
    synopsis:
      "Años después del final de la Guerra de los Cien Años, un Aang joven adulto y el Equipo Avatar emprenden una nueva misión global tras descubrir una antigua pista ligada al destino de los Nómadas Aire.",
    accentGradient: "from-cyan-950 via-amber-950/70 to-slate-950",
    posterUrl: "/works/cine/avatar-aang-2026/poster.jpg",
    backdropUrl: "/works/cine/avatar-aang-2026/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 2,
        note: "Combates dinámicos de artes marciales y control elemental con alto riesgo físico.",
      },
      {
        warningId: "guerra",
        intensity: 2,
        note: "Tensiones geopolíticas de posguerra, insurgencia y consecuencias del genocidio de los Nómadas Aire.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Peso emocional del legado del Avatar, pérdida cultural y carga de responsabilidad.",
      },
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Destellos luminosos intensos en el Estado Avatar y batallas elementales.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Momentos de amenaza sobrenatural y suspense dramático.",
      },
    ],
  },
  {
    id: "cine-2012",
    title: "2012",
    mediaType: "cine",
    year: 2009,
    creator: "Roland Emmerich",
    studio: "Columbia Pictures / Sony Pictures",
    genre: "Cine de catástrofes / Ciencia ficción",
    ageGuidance: "12",
    synopsis:
      "Cuando un calentamiento del núcleo terrestre desata terremotos, erupciones y megatsunamis a escala planetaria, un escritor lucha por llevar a su familia hasta unas arcas secretas construidas en el Himalaya.",
    accentGradient: "from-sky-950 via-slate-900 to-amber-950/75",
    posterUrl: "/works/cine/2012/poster.jpg",
    backdropUrl: "/works/cine/2012/backdrop.jpg",
    warnings: [
      {
        warningId: "catastrofes",
        intensity: 3,
        note: "Terremotos masivos, hundimiento de ciudades, erupción de Yellowstone y megatsunamis globales.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Pérdidas humanas masivas a escala global y fallecimientos dramáticos de personajes secundarios.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Tensión constante por derrumbes, huidas al límite y situaciones de encierro bajo el agua.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Impactos físicos, explosiones y destrucción intensa sin gore explícito.",
      },
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Secuencias continuas de explosiones, sacudidas de cámara y destellos luminosos.",
      },
      {
        warningId: "lenguaje",
        intensity: 1,
        note: "Expresiones malsonantes puntuales en momentos de pánico.",
      },
    ],
  },

  // ==================== SERIES ====================
  {
    id: "series-gravity-falls",
    title: "Gravity Falls",
    mediaType: "series",
    year: 2012,
    creator: "Alex Hirsch",
    studio: "Walt Disney",
    genre: "Animación / Misterio / Comedia sobrenatural",
    ageGuidance: "7 → 12",
    synopsis:
      "Los mellizos Dipper y Mabel pasan el verano con su tío abuelo Stan en un pueblo repleto de criaturas extrañas, diarios secretos y una conspiración dimensional.",
    accentGradient: "from-teal-950 via-amber-950/60 to-indigo-950",
    posterUrl: "/works/series/gravity-falls/poster.jpg",
    backdropUrl: "/works/series/gravity-falls/backdrop.jpg",
    toneShiftNote:
      "Evoluciona de aventuras cómicas ligeras en la temporada 1 a misterio más oscuro, horror surrealista suave y apocalipsis dimensional en la temporada 2.",
    warnings: [
      {
        warningId: "terror",
        intensity: 2,
        note: "Criaturas inquietantes, posesiones y momentos surrealistas oscuros en la segunda temporada.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Acción cómica y combates sobrenaturales aptos para público juvenil.",
      },
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Secuencias psicodélicas y destellos rápidos en los episodios finales.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Enamoramientos adolescentes y chistes románticos inocentes.",
      },
    ],
    segments: [
      {
        id: "gf-t1",
        label: "Temp. 1",
        subtitle: "Misterios veraniegos y comedia ligera",
        ageGuidance: "7",
        warnings: [
          {
            warningId: "terror",
            intensity: 1,
            note: "Monstruos cómicos y sustos suaves de misterio infantil.",
          },
          {
            warningId: "violencia",
            intensity: 1,
            note: "Peleas caricaturescas sin consecuencias gráficas.",
          },
          {
            warningId: "picante",
            intensity: 1,
            note: "Primeros amores adolescentes tratados en clave de comedia.",
          },
        ],
      },
      {
        id: "gf-t2",
        label: "Temp. 2",
        subtitle: "Secretos oscuros y Raromagedón",
        ageGuidance: "12",
        warnings: [
          {
            warningId: "terror",
            intensity: 2,
            note: "Horror surrealista, figuras distorsionadas y tensión psicológica elevada para animación infantil.",
          },
          {
            warningId: "estimulos",
            intensity: 2,
            note: "Destellos dimensionales y secuencias visuales muy rápidas en el clímax.",
          },
          {
            warningId: "violencia",
            intensity: 1,
            note: "Enfrentamientos de mayor riesgo con monstruos y energía mágica.",
          },
        ],
      },
    ],
  },
  {
    id: "series-batman-tas",
    title: "Batman: La Serie Animada",
    mediaType: "series",
    year: 1992,
    creator: "Bruce Timm & Eric Radomski",
    studio: "Warner Bros.",
    genre: "Animación / Noir / Superhéroes",
    ageGuidance: "12",
    synopsis:
      "En una Gotham gótica y atemporal, Batman combate a una galería de villanos tan peligrosos como trágicos mientras protege a la ciudad desde las sombras.",
    accentGradient: "from-zinc-950 via-red-950/60 to-slate-900",
    posterUrl: "/works/series/batman-tas/poster.jpg",
    backdropUrl: "/works/series/batman-tas/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 2,
        note: "Combates cuerpo a cuerpo, armas de fuego y tono noir más serio que la animación convencional.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Estética oscura, alucinaciones del Espantapájaros y villanos perturbadores.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Retrato trágico de la obsesión, el duelo y el trastorno psicológico en varios antagonistas.",
      },
      {
        warningId: "abuso",
        intensity: 2,
        note: "Relaciones tóxicas y manipulación emocional (especialmente en el arco de Harley Quinn y el Joker).",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Coqueteo noir elegante y tensión romántica con personajes como Catwoman.",
      },
    ],
  },
  {
    id: "series-young-justice",
    title: "Young Justice",
    mediaType: "series",
    year: 2010,
    creator: "Brandon Vietti & Greg Weisman",
    studio: "Warner Bros. / DC",
    genre: "Animación / Superhéroes / Espionaje",
    ageGuidance: "7 → 16",
    synopsis:
      "Un equipo encubierto de jóvenes héroes de DC ejecuta misiones secretas mientras crece y afronta conspiraciones globales cada vez más oscuras.",
    accentGradient: "from-sky-950 via-indigo-950 to-rose-950/80",
    posterUrl: "/works/series/young-justice/poster.jpg",
    backdropUrl: "/works/series/young-justice/backdrop.jpg",
    toneShiftNote:
      "Salto tonal muy marcado: las temporadas 1 y 2 (Cartoon Network) mantienen acción juvenil sin sangre; las temporadas 3 y 4 (Outsiders y Phantoms) pasan a violencia gráfica, tráfico de menores y salud mental adulta.",
    warnings: [
      {
        warningId: "violencia",
        intensity: 4,
        note: "Pasa de acción juvenil sin sangre (T1–T2) a mutilaciones, quemaduras y muertes explícitas (T3–T4).",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "En T3–T4 aborda depresión clínica, duelo prolongado, trauma y terapia psicológica.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Tráfico de menores metahumanos, experimentación y manipulación psicológica en T3–T4.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 3,
        note: "Secuestro, trata de jóvenes metahumanos y control forzado en T3–T4.",
      },
      {
        warningId: "tortura",
        intensity: 2,
        note: "Experimentación dolorosa y tortura psicológica en T3–T4.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Fallecimientos duros y pérdidas traumáticas con fuerte peso emocional.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Horror corporal y secuencias inquietantes a partir de la temporada 3.",
      },
      {
        warningId: "sexual",
        intensity: 2,
        note: "Relaciones adultas e insinuaciones más abiertas en las últimas temporadas.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Evoluciona de romances juveniles (T1–T2) a besos apasionados y tensión sensual adulta (T3–T4).",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Diálogos más maduros y tensos en T3–T4.",
      },
    ],
    segments: [
      {
        id: "yj-t1-t2",
        label: "Temp. 1–2",
        subtitle: "Etapa juvenil (Cartoon Network · 2010–2013)",
        ageGuidance: "7",
        warnings: [
          {
            warningId: "violencia",
            intensity: 1,
            note: "Combates de superhéroes estilizados, golpes y explosiones sin sangre explícita.",
          },
          {
            warningId: "salud_mental",
            intensity: 2,
            note: "Presión adolescente, secretos de equipo y conflictos de identidad.",
          },
          {
            warningId: "muerte",
            intensity: 2,
            note: "Pérdidas puntuales relevantes tratadas con contención juvenil.",
          },
          {
            warningId: "abuso",
            intensity: 1,
            note: "Manipulación de villanos y control mental sin crudeza gráfica.",
          },
          {
            warningId: "picante",
            intensity: 1,
            note: "Coqueteos y romances juveniles ligeros entre miembros del equipo.",
          },
        ],
      },
      {
        id: "yj-t3-t4",
        label: "Temp. 3–4",
        subtitle: "Outsiders & Phantoms (Etapa adulta · 2019–2022)",
        ageGuidance: "16",
        warnings: [
          {
            warningId: "violencia",
            intensity: 4,
            note: "Sangre abundante, desmembramientos, incineraciones y muertes crudas en pantalla.",
          },
          {
            warningId: "salud_mental",
            intensity: 3,
            note: "Depresión severa, estrés postraumático, disociación y crisis emocionales realistas.",
          },
          {
            warningId: "abuso",
            intensity: 3,
            note: "Tráfico de jóvenes metahumanos, experimentación forzada y abusos de poder.",
          },
          {
            warningId: "secuestro_esclavitud",
            intensity: 3,
            note: "Secuestro y trata organizada de jóvenes metahumanos.",
          },
          {
            warningId: "tortura",
            intensity: 2,
            note: "Tortura física y psicológica durante interrogatorios y experimentos.",
          },
          {
            warningId: "muerte",
            intensity: 3,
            note: "Muertes reiteradas, duelo profundo y consecuencias irreversibles.",
          },
          {
            warningId: "terror",
            intensity: 2,
            note: "Imágenes perturbadoras, horror corporal y tortura psicológica.",
          },
          {
            warningId: "sexual",
            intensity: 2,
            note: "Escenas románticas adultas e insinuaciones explícitas.",
          },
          {
            warningId: "picante",
            intensity: 2,
            note: "Tensión romántica adulta, besos apasionados e insinuaciones subidas de tono.",
          },
          {
            warningId: "lenguaje",
            intensity: 2,
            note: "Tono verbal más crudo y adulto que en las primeras temporadas.",
          },
        ],
      },
    ],
  },
  {
    id: "series-the-last-of-us",
    title: "The Last of Us",
    mediaType: "series",
    year: 2023,
    creator: "Craig Mazin & Neil Druckmann",
    studio: "HBO / Warner Bros.",
    genre: "Drama postapocalíptico",
    ageGuidance: "18",
    synopsis:
      "Veinte años después de una pandemia fúngica, un superviviente endurecido escolta a una adolescente a través de un país devastado.",
    accentGradient: "from-stone-900 via-amber-950/70 to-emerald-950",
    posterUrl: "/works/series/the-last-of-us/poster.jpg",
    backdropUrl: "/works/series/the-last-of-us/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 4,
        note: "Enfrentamientos crudos, infecciones grotescas y violencia muy explícita.",
      },
      {
        warningId: "terror",
        intensity: 3,
        note: "Secuencias claustrofóbicas con criaturas infectadas.",
      },
      {
        warningId: "muerte",
        intensity: 4,
        note: "Duelo constante y pérdida de personajes principales y menores.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Estrés postraumático, culpa del superviviente y crisis de pánico.",
      },
      {
        warningId: "lenguaje",
        intensity: 3,
        note: "Lenguaje soez frecuente a lo largo de todos los episodios.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Momentos románticos adultos e intimidad emocional puntual.",
      },
    ],
  },
  {
    id: "series-arcane",
    title: "Arcane",
    mediaType: "series",
    year: 2021,
    creator: "Christian Linke & Alex Yee",
    studio: "Fortiche / Netflix",
    genre: "Animación / Steampunk / Drama",
    ageGuidance: "16",
    synopsis:
      "Dos hermanas luchan en bandos opuestos de una guerra entre la utópica Piltover y la oprimida ciudad subterránea de Zaun.",
    accentGradient: "from-blue-950 via-purple-950 to-rose-950/70",
    posterUrl: "/works/series/arcane/poster.jpg",
    backdropUrl: "/works/series/arcane/backdrop.jpg",
    warnings: [
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Alucinaciones, trauma infantil severo y deterioro emocional.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Combates brutales, explosiones y heridas intensas.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Escenas de marcada tensión romántica y sensualidad estilizada.",
      },
      {
        warningId: "sustancias",
        intensity: 2,
        note: "Adicción a una droga ficticia (Shimmer) con efectos físicos.",
      },
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Destellos visuales durante crisis psicológicas y batallas.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Fallecimientos trágicos que marcan el arco de las protagonistas.",
      },
    ],
  },
  {
    id: "series-stranger-things",
    title: "Stranger Things",
    mediaType: "series",
    year: 2016,
    creator: "Hermanos Duffer",
    studio: "Netflix",
    genre: "Ciencia ficción / Terror ochentero",
    ageGuidance: "16",
    synopsis:
      "Tras la desaparición de un niño en Hawkins, sus amigos descubren experimentos secretos y una dimensión paralela aterradora.",
    accentGradient: "from-red-950 via-slate-900 to-indigo-950",
    posterUrl: "/works/series/stranger-things/poster.jpg",
    backdropUrl: "/works/series/stranger-things/backdrop.jpg",
    warnings: [
      {
        warningId: "terror",
        intensity: 3,
        note: "Monstruos, posesiones y escenas de horror corporal en temporadas avanzadas.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Ataques de criaturas y peleas con sangre moderada.",
      },
      {
        warningId: "estimulos",
        intensity: 3,
        note: "Luces parpadeantes frecuentes como recurso narrativo.",
      },
      {
        warningId: "abuso",
        intensity: 2,
        note: "Acoso escolar y maltrato familiar en subtramas.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Expresiones fuertes propias de adolescentes en peligro.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Romances juveniles e insinuaciones ligeras.",
      },
    ],
  },
  {
    id: "series-succession",
    title: "Succession",
    mediaType: "series",
    year: 2018,
    creator: "Jesse Armstrong",
    studio: "HBO / Warner Bros.",
    genre: "Drama / Sátira corporativa",
    ageGuidance: "16",
    synopsis:
      "Los hijos del patriarca de un imperio mediático compiten sin piedad por controlar la empresa mientras se destruyen emocionalmente.",
    accentGradient: "from-zinc-900 via-slate-800 to-amber-950/60",
    posterUrl: "/works/series/succession/poster.jpg",
    backdropUrl: "/works/series/succession/backdrop.jpg",
    warnings: [
      {
        warningId: "lenguaje",
        intensity: 4,
        note: "Insultos creativos, blasfemias y lenguaje explícito en cada escena.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Manipulación psicológica, humillación y abuso emocional familiar.",
      },
      {
        warningId: "sustancias",
        intensity: 3,
        note: "Consumo recurrente de cocaína, alcohol y recaídas de adicción.",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Diálogos provocadores, dinámicas cargadas de morbo y tensión sexual constante.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Autodestrucción, depresión encubierta y crisis de ansiedad.",
      },
      {
        warningId: "sexual",
        intensity: 2,
        note: "Comentarios sexuales explícitos y dinámicas de poder.",
      },
      {
        warningId: "desnudez",
        intensity: 1,
        note: "Desnudez parcial puntual en escenas puntuales de ambiente adulto.",
      },
    ],
  },
  {
    id: "series-galactik-football",
    title: "Galactik Football",
    mediaType: "series",
    year: 2006,
    creator: "Vincent Vandelli & Charles Barrez",
    studio: "Alphanim / Jetix",
    genre: "Animación / Ciencia ficción / Deportes",
    ageGuidance: "7",
    synopsis:
      "En el planeta helado de Akillian, un antiguo campeón reúne a siete jóvenes futbolistas para formar los Snow Kids, recuperar el poder del Fluido y competir en la Copa Galactik Football.",
    accentGradient: "from-sky-950 via-cyan-950/80 to-indigo-950",
    posterUrl: "/works/series/galactik-football/poster.jpg",
    backdropUrl: "/works/series/galactik-football/backdrop.jpg",
    warnings: [
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Destellos frecuentes del Fluido, efectos de energía luminosa y cortes rápidos durante los partidos.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Partidos futuristas con placajes intensos, energía del Fluido y enfrentamientos de acción sin sangre.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Intrigas corporativas, estadios en peligro y momentos de tensión dramática suaves.",
      },
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Presión competitiva, dudas personales y superación en equipo.",
      },
    ],
  },
  {
    id: "series-avatar-aang",
    title: "Avatar: La leyenda de Aang",
    mediaType: "series",
    year: 2005,
    creator: "Michael Dante DiMartino & Bryan Konietzko",
    studio: "Nickelodeon Animation",
    genre: "Animación / Fantasía / Aventura",
    ageGuidance: "7",
    synopsis:
      "Tras permanecer cien años congelado en un iceberg, el joven maestro aire Aang debe dominar los cuatro elementos junto a Katara y Sokka para restaurar el equilibrio en un mundo devastado por la Nación del Fuego.",
    accentGradient: "from-amber-950 via-sky-950/75 to-orange-950",
    posterUrl: "/works/series/avatar-aang/poster.jpg",
    backdropUrl: "/works/series/avatar-aang/backdrop.jpg",
    warnings: [
      {
        warningId: "guerra",
        intensity: 2,
        note: "Conflicto bélico global, ocupación militar, refugiados y secuelas del exterminio de los Nómadas Aire.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Combates frecuentes de artes marciales y control elemental con acción intensa sin gore.",
      },
      {
        warningId: "abuso",
        intensity: 2,
        note: "Maltrato paterno, manipulación familiar y cicatrices emocionales graves en personajes clave.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Culpa del superviviente, duelo, crisis de identidad y colapso emocional en la recta final.",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Pérdidas familiares, menciones de genocidio y muertes dramáticas fuera de plano.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Criaturas espirituales inquietantes y episodios puntuales de atmósfera sombría.",
      },
    ],
  },
  {
    id: "series-leyenda-korra",
    title: "La leyenda de Korra",
    mediaType: "series",
    year: 2012,
    creator: "Michael Dante DiMartino & Bryan Konietzko",
    studio: "Nickelodeon Animation",
    genre: "Animación / Fantasía / Acción",
    ageGuidance: "7 → 12",
    synopsis:
      "Setenta años después de Aang, la impulsiva Avatar Korra llega a Ciudad República para dominar el aire control mientras afronta revoluciones políticas, crisis espirituales y rivales ideológicos cada vez más peligrosos.",
    accentGradient: "from-sky-950 via-amber-950/70 to-indigo-950",
    posterUrl: "/works/series/leyenda-korra/poster.jpg",
    backdropUrl: "/works/series/leyenda-korra/backdrop.jpg",
    toneShiftNote:
      "Empieza como aventura juvenil urbana y evoluciona en los Libros 3 y 4 hacia conflictos políticos graves, secuelas psicológicas postraumáticas y amenazas letales.",
    warnings: [
      {
        warningId: "violencia",
        intensity: 2,
        note: "Combates elementales de alto impacto, asaltos urbanos y enfrentamientos cuerpo a cuerpo más duros.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Trastorno de estrés postraumático, depresión, alucinaciones y larga recuperación física y emocional.",
      },
      {
        warningId: "guerra",
        intensity: 2,
        note: "Terrorismo ideológico, guerra civil, golpes de estado y armas espirituales de destrucción masiva.",
      },
      {
        warningId: "tortura",
        intensity: 2,
        note: "Envenenamiento deliberado y sometimiento físico severo en el clímax del Libro 3.",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Muertes explícitas para una serie animada juvenil, asesinatos políticos y sacrificios.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Escenas opresivas, amenazas de asfixia y pesadillas derivadas del trauma.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Romances adolescentes, triángulos amorosos y besos.",
      },
    ],
    segments: [
      {
        id: "korra-l1-l2",
        label: "Libros 1–2",
        subtitle: "Aire y Espíritus (Aventura juvenil y conflicto urbano)",
        ageGuidance: "7",
        warnings: [
          {
            warningId: "violencia",
            intensity: 2,
            note: "Combates deportivos y enfrentamientos contra los Igualitarios y espíritus oscuros.",
          },
          {
            warningId: "guerra",
            intensity: 2,
            note: "Revuelta política en Ciudad República y tensión entre las Tribus Agua.",
          },
          {
            warningId: "terror",
            intensity: 1,
            note: "Amenaza de perder el control elemental y espíritus inquietantes.",
          },
          {
            warningId: "picante",
            intensity: 1,
            note: "Romances juveniles y tensiones sentimentales en el equipo.",
          },
        ],
      },
      {
        id: "korra-l3-l4",
        label: "Libros 3–4",
        subtitle: "Cambio y Equilibrio (Tono dramático y postraumático)",
        ageGuidance: "12",
        warnings: [
          {
            warningId: "salud_mental",
            intensity: 3,
            note: "Retrato profundo del TEPT, miedo paralizante, aislamiento y rehabilitación.",
          },
          {
            warningId: "violencia",
            intensity: 2,
            note: "Combates letales contra el Loto Rojo y batallas militares con mechas.",
          },
          {
            warningId: "tortura",
            intensity: 2,
            note: "Envenenamiento forzado y sufrimiento físico prolongado.",
          },
          {
            warningId: "muerte",
            intensity: 2,
            note: "Asesinatos en pantalla insinuados con dureza y bajas durante la guerra.",
          },
          {
            warningId: "guerra",
            intensity: 2,
            note: "Dictadura expansionista, campos de reeducación y superarma espiritual.",
          },
          {
            warningId: "terror",
            intensity: 2,
            note: "Secuencias angustiosas de asfixia y visiones traumáticas.",
          },
        ],
      },
    ],
  },
  {
    id: "series-bob-esponja",
    title: "Bob Esponja",
    mediaType: "series",
    year: 1999,
    creator: "Stephen Hillenburg",
    studio: "Nickelodeon Animation",
    genre: "Animación / Comedia / Familiar",
    ageGuidance: "TP",
    synopsis:
      "Las disparatadas aventuras submarinas de una optimista esponja marina que vive en una piña en Fondo de Bikini, trabaja en el Crustáceo Crujiente y mete en líos a su mejor amigo Patricio y a su vecino Calamardo.",
    accentGradient: "from-yellow-950 via-cyan-950/80 to-sky-950",
    posterUrl: "/works/series/bob-esponja/poster.jpg",
    backdropUrl: "/works/series/bob-esponja/backdrop.jpg",
    warnings: [
      {
        warningId: "estimulos",
        intensity: 1,
        note: "Ritmo cómico frenético, cambios bruscos de expresión y colores muy saturados.",
      },
      {
        warningId: "terror",
        intensity: 1,
        note: "Primeros planos grotescos humorísticos y sustos cómicos muy suaves (como el Holandés Errante).",
      },
    ],
  },
  {
    id: "series-solo-leveling",
    title: "Solo Leveling",
    mediaType: "series",
    year: 2024,
    creator: "Chugong & Shunsuke Nakashige",
    studio: "A-1 Pictures",
    genre: "Anime / Acción / Fantasía oscura",
    ageGuidance: "16",
    synopsis:
      "En un mundo asediado por portales llenos de monstruos, Sung Jinwoo —el cazador de rango E más débil de la humanidad— sobrevive a una mazmorra doble mortal y despierta un misterioso Sistema que le permite subir de nivel sin límite.",
    accentGradient: "from-indigo-950 via-blue-950/80 to-slate-950",
    posterUrl: "/works/series/solo-leveling/poster.jpg",
    backdropUrl: "/works/series/solo-leveling/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Combates muy sangrientos contra monstruos y cazadores, desmembramientos frecuentes y acción brutal.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Masacres en mazmorras, bajas explícitas de cazadores y sacrificios en situaciones límite.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Escenas opresivas en la mazmorra doble, estatuas colosales inquietantes y tensión constante de supervivencia.",
      },
      {
        warningId: "estimulos",
        intensity: 2,
        note: "Animación de combates muy rápida con destellos intensos de energía, auras y cortes luminosos.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Trauma de supervivencia, presión económica extrema por la enfermedad de su madre y endurecimiento emocional progresivo.",
      },
    ],
  },
  {
    id: "series-dan-da-dan",
    title: "DAN DA DAN",
    mediaType: "series",
    year: 2024,
    creator: "Yukinobu Tatsu & Fuga Yamashiro",
    studio: "Science SARU",
    genre: "Anime / Ciencia ficción / Sobrenatural / Comedia",
    ageGuidance: "16",
    synopsis:
      "Momo Ayase cree en los fantasmas pero no en los extraterrestres, mientras que su compañero Okarun cree exactamente lo contrario. Al retarse a demostrar quién tiene razón, ambos acaban inmersos en una frenética batalla paranormal llena de yokais, alienígenas y poderes sobrenaturales.",
    accentGradient: "from-rose-950 via-amber-950/70 to-indigo-950",
    posterUrl: "/works/series/dan-da-dan/poster.jpg",
    backdropUrl: "/works/series/dan-da-dan/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Combates sobrenaturales intensos, golpes contundentes, sangre estilizada y monstruos agresivos.",
      },
      {
        warningId: "estimulos",
        intensity: 3,
        note: "Animación psicodélica de altísima velocidad, cambios bruscos de paleta neón y destellos intensos.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Humor sexual recurrente, situaciones subidas de tono, desnudez parcial cómica e insinuaciones constantes.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Espíritus grotescos, abducciones alienígenas inquietantes y pasados trágicos de yokais con carga macabra.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Expresiones malsonantes y humor vulgar frecuente entre adolescentes.",
      },
      {
        warningId: "abuso",
        intensity: 2,
        note: "Episodios de acoso escolar, explotación emocional y amenazas inquietantes en secuencias de abducción.",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Historias de origen muy emotivas y trágicas vinculadas a muertes violentas y duelos pasados.",
      },
    ],
  },

  // ==================== NOVELAS ====================
  {
    id: "novelas-principe-cautivo-1",
    title: "El príncipe cautivo (Trilogía #1)",
    mediaType: "novelas",
    year: 2013,
    creator: "C. S. Pacat",
    studio: "Berkley / Penguin",
    genre: "Fantasía política / Romance oscuro",
    ageGuidance: "18",
    synopsis:
      "Traicionado por su propio hermano, Damen —heredero legítimo de Akielos— es despojado de su identidad y enviado como esclavo a la corte enemiga de Vere, al servicio del calculador príncipe Laurent.",
    accentGradient: "from-amber-950 via-rose-950/80 to-slate-950",
    posterUrl: "/works/novelas/principe-cautivo-1/poster.jpg",
    backdropUrl: "/works/novelas/principe-cautivo-1/backdrop.jpg",
    warnings: [
      {
        warningId: "abuso",
        intensity: 4,
        note: "Humillación sistemática, castigos físicos y fuerte desequilibrio de poder.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 4,
        note: "Protagonista reducido a la esclavitud cortesana y privación total de libertad.",
      },
      {
        warningId: "tortura",
        intensity: 3,
        note: "Azotes públicos, castigos corporales y crueldad física deliberada.",
      },
      {
        warningId: "bdsm",
        intensity: 2,
        note: "Dinámicas de amo y esclavo, collares y juegos de poder cortesanos.",
      },
      {
        warningId: "sexual",
        intensity: 4,
        note: "Contenido sexual explícito y situaciones de coacción / ausencia de consentimiento en el entorno cortesano.",
      },
      {
        warningId: "desnudez",
        intensity: 3,
        note: "Desnudez recurrente en baños, vestimenta cortesana y situaciones de cautiverio.",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Intensa tensión enemies-to-lovers, sensualidad cortesana y carga erótica constante.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Azotes, combates de arena y brutalidad política.",
      },
      {
        warningId: "guerra",
        intensity: 2,
        note: "Intrigas diplomáticas y tensiones militares entre reinos rivales.",
      },
    ],
  },
  {
    id: "novelas-principe-cautivo-2",
    title: "El gambito del príncipe (Trilogía #2)",
    mediaType: "novelas",
    year: 2015,
    creator: "C. S. Pacat",
    studio: "Berkley / Penguin",
    genre: "Fantasía política / Romance oscuro",
    ageGuidance: "18",
    synopsis:
      "Con ambos reinos al borde de la guerra, Damen y Laurent marchan hacia la frontera y deben formar una alianza frágil entre conspiraciones, batallas y una atracción cada vez más peligrosa.",
    accentGradient: "from-orange-950 via-amber-950/75 to-zinc-950",
    posterUrl: "/works/novelas/principe-cautivo-2/poster.jpg",
    backdropUrl: "/works/novelas/principe-cautivo-2/backdrop.jpg",
    warnings: [
      {
        warningId: "picante",
        intensity: 4,
        note: "Tensión romántica arrolladora y escenas pasionales de alto voltaje.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas sexuales explícitas y referencias a abusos pasados en la corte.",
      },
      {
        warningId: "desnudez",
        intensity: 2,
        note: "Desnudez descrita en escenas íntimas y de campamento militar.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Campaña militar en la frontera, asedios, espionaje y estrategia bélica.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Batallas con espadas, emboscadas y ejecuciones.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Secuelas de trauma infantil, manipulación cortesana y esclavitud en el trasfondo.",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Bajas en combate y traiciones mortales.",
      },
    ],
  },
  {
    id: "novelas-principe-cautivo-3",
    title: "El ascenso del rey (Trilogía #3)",
    mediaType: "novelas",
    year: 2016,
    creator: "C. S. Pacat",
    studio: "Berkley / Penguin",
    genre: "Fantasía política / Romance oscuro",
    ageGuidance: "18",
    synopsis:
      "Revelada la verdadera identidad de Damen y con el conflicto abierto en ambos reinos, Damen y Laurent libran la batalla definitiva por el trono, la confianza y su futuro juntos.",
    accentGradient: "from-red-950 via-amber-900/60 to-slate-950",
    posterUrl: "/works/novelas/principe-cautivo-3/poster.jpg",
    backdropUrl: "/works/novelas/principe-cautivo-3/backdrop.jpg",
    warnings: [
      {
        warningId: "picante",
        intensity: 4,
        note: "Alta carga pasional y romance adulto intenso a lo largo del desenlace.",
      },
      {
        warningId: "sexual",
        intensity: 4,
        note: "Escenas íntimas explícitas descritas con detalle.",
      },
      {
        warningId: "desnudez",
        intensity: 3,
        note: "Desnudez descrita en escenas íntimas y de curación/descanso.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Guerra abierta por la sucesión, batallas campales y asaltos a fortalezas.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Duelos mortales, combates sangrientos y heridas graves.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Confrontación directa con traumas de abuso pasado y manipulación familiar.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Cicatrices emocionales profundas, desconfianza y proceso de sanación.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Sacrificios y fallecimientos decisivos en el cierre de la trilogía.",
      },
    ],
  },
  {
    id: "novelas-pole-position",
    title: "Pole Position",
    mediaType: "novelas",
    year: 2024,
    creator: "Rebecca J. Caffery",
    studio: "HarperCollins",
    genre: "Romance deportivo / Fórmula 1",
    ageGuidance: "18",
    synopsis:
      "Kian Walker, tetracampeón de Fórmula 1 marcado por el legado de su padre, choca con su nuevo e impulsivo compañero de escudería, Harper James, en una temporada de rivalidad y química explosiva.",
    accentGradient: "from-red-950 via-rose-950/75 to-slate-900",
    posterUrl: "/works/novelas/pole-position/poster.jpg",
    backdropUrl: "/works/novelas/pole-position/backdrop.jpg",
    warnings: [
      {
        warningId: "picante",
        intensity: 4,
        note: "Romance spicy muy elevado con tensión constante entre rivales y escenas pasionales intensas.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas sexuales explícitas descritas en página.",
      },
      {
        warningId: "desnudez",
        intensity: 2,
        note: "Desnudez parcial y completa descrita en escenas íntimas.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Presión competitiva extrema, carga familiar y enfermedad degenerativa de un ser querido.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Diálogos intensos y lenguaje coloquial fuerte en el paddock.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Accidentes de automovilismo de alto riesgo y tensión en pista.",
      },
    ],
  },
  {
    id: "novelas-first-to-finish",
    title: "First to Finish",
    mediaType: "novelas",
    year: 2026,
    creator: "Rebecca J. Caffery",
    studio: "HarperCollins",
    genre: "Romance deportivo / Fórmula 1",
    ageGuidance: "18",
    synopsis:
      "Tras una ruptura secreta que hunde su rendimiento en la Fórmula 1, el piloto Johannes Muller trabaja codo con codo con su ingeniero de carrera, Caleb Hughes, desatando una atracción inevitable.",
    accentGradient: "from-orange-950 via-red-950/70 to-zinc-900",
    posterUrl: "/works/novelas/first-to-finish/poster.jpg",
    backdropUrl: "/works/novelas/first-to-finish/backdrop.jpg",
    warnings: [
      {
        warningId: "picante",
        intensity: 4,
        note: "Romance de alta temperatura con fuerte tensión profesional y escenas spicy frecuentes.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas íntimas explícitas descritas en página.",
      },
      {
        warningId: "desnudez",
        intensity: 2,
        note: "Desnudez descrita en momentos íntimos entre los protagonistas.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Ansiedad de rendimiento, bloqueo deportivo y desgaste emocional tras una relación secreta.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Expresiones fuertes por radio de carrera y discusiones personales.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Secuelas emocionales de una relación anterior tóxica y poco saludable.",
      },
    ],
  },
  {
    id: "novelas-guerra-mundos",
    title: "La guerra de los mundos",
    mediaType: "novelas",
    year: 1898,
    creator: "H. G. Wells",
    studio: "William Heinemann / Austral",
    genre: "Ciencia ficción / Invasión alienígena",
    ageGuidance: "12",
    synopsis:
      "Un narrador anónimo relata el pánico, la destrucción y la lucha por sobrevivir en la Inglaterra victoriana cuando gigantescos trípodes marcianos descienden del cielo para conquistar la Tierra.",
    accentGradient: "from-orange-950 via-red-950/75 to-stone-950",
    posterUrl: "/works/novelas/guerra-mundos/poster.jpg",
    backdropUrl: "/works/novelas/guerra-mundos/backdrop.jpg",
    warnings: [
      {
        warningId: "guerra",
        intensity: 3,
        note: "Invasión a gran escala, bombardeos con humo negro, destrucción de ciudades y colapso militar.",
      },
      {
        warningId: "catastrofes",
        intensity: 3,
        note: "Evacuaciones masivas, incendios urbanos y colapso total de infraestructuras durante la invasión.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Pérdidas masivas de población, escenas de devastación y cadáveres descritos con sobriedad.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Tensión constante por los trípodes marcianos, encierro claustrofóbico y amenaza extraterrestre.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Rayos calóricos incineradores, estampidas humanas y enfrentamientos desesperados.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Pánico colectivo, crisis nerviosa de supervivientes y sensación de vulnerabilidad absoluta.",
      },
    ],
  },
  {
    id: "novelas-cadaver-exquisito",
    title: "Cadáver exquisito",
    mediaType: "novelas",
    year: 2017,
    creator: "Agustina Bazterrica",
    studio: "Alfaguara",
    genre: "Distopía / Horror literario",
    ageGuidance: "18",
    synopsis:
      "Cuando un virus hace letal la carne animal, la sociedad legaliza la cría y consumo de seres humanos bajo un lenguaje industrial frío.",
    accentGradient: "from-rose-950 via-neutral-900 to-red-950",
    posterUrl: "/works/novelas/cadaver-exquisito/poster.jpg",
    backdropUrl: "/works/novelas/cadaver-exquisito/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 4,
        note: "Descripciones clínicas y perturbadoras de mataderos y mutilación.",
      },
      {
        warningId: "terror",
        intensity: 4,
        note: "Horror visceral y deshumanización sistémica de alto impacto.",
      },
      {
        warningId: "abuso",
        intensity: 4,
        note: "Deshumanización absoluta y violencia sobre cuerpos.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 4,
        note: "Cautiverio industrial y cría forzada de seres humanos privados de libertad.",
      },
      {
        warningId: "tortura",
        intensity: 3,
        note: "Prácticas crueles y sufrimiento físico sistemático en el entorno distópico.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas sexuales perturbadoras atravesadas por desigualdad extrema.",
      },
      {
        warningId: "desnudez",
        intensity: 3,
        note: "Desnudez clínica y deshumanizante en el entorno industrial.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Tensión corporal incómoda y encuentros íntimos crudos.",
      },
      {
        warningId: "muerte",
        intensity: 4,
        note: "Duelo del protagonista y muerte industrializada omnipresente.",
      },
    ],
  },
  {
    id: "novelas-pedro-paramo",
    title: "Pedro Páramo",
    mediaType: "novelas",
    year: 1955,
    creator: "Juan Rulfo",
    studio: "Fondo de Cultura Económica",
    genre: "Realismo mágico / Novela mexicana",
    ageGuidance: "12",
    synopsis:
      "Juan Preciado viaja al pueblo fantasmal de Comala para reclamar a su padre lo que le corresponde, encontrando solo ecos y murmullos.",
    accentGradient: "from-amber-950 via-stone-900 to-zinc-900",
    posterUrl: "/works/novelas/pedro-paramo/poster.jpg",
    backdropUrl: "/works/novelas/pedro-paramo/backdrop.jpg",
    warnings: [
      {
        warningId: "muerte",
        intensity: 3,
        note: "El pueblo entero está habitado por ánimas, culpa y recuerdos mortuorios.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Caciquismo, despojo de tierras y abuso hacia mujeres del pueblo.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Atmósfera espectral, susurros y desorientación sobrenatural.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Venganzas, crímenes rurales y alusiones a la Revolución.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Pasión obsesiva, deseo reprimido y pasajes sensuales intensos.",
      },
    ],
  },
  {
    id: "novelas-nombre-viento",
    title: "El Nombre del Viento",
    mediaType: "novelas",
    year: 2007,
    creator: "Patrick Rothfuss",
    studio: "DAW Books / Plaza & Janés",
    genre: "Fantasía épica",
    ageGuidance: "12",
    synopsis:
      "Kvothe, músico, mago y leyenda viva retirado en una posada, narra su infancia marcada por la tragedia y su paso por la Universidad.",
    accentGradient: "from-emerald-950 via-amber-950/60 to-slate-900",
    posterUrl: "/works/novelas/nombre-viento/poster.jpg",
    backdropUrl: "/works/novelas/nombre-viento/backdrop.jpg",
    warnings: [
      {
        warningId: "muerte",
        intensity: 2,
        note: "Tragedia familiar temprana que impulsa toda la historia.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Peleas callejeras, azotes disciplinarios y enfrentamientos con criaturas.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Pobreza extrema infantil, trauma y episodios de bloqueo mental.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Tensión romántica prolongada, coqueteo ingenioso y pasajes sensuales.",
      },
      {
        warningId: "sustancias",
        intensity: 1,
        note: "Consumo de vino en tabernas y menciones a una resina adictiva.",
      },
    ],
  },

  // ==================== MANGA ====================
  {
    id: "manga-solo-leveling",
    title: "Solo Leveling",
    mediaType: "manga",
    year: 2018,
    creator: "Chugong & DUBU (REDICE Studio)",
    studio: "D&C Media / REDICE Studio",
    genre: "Manhwa / Acción / Fantasía oscura",
    ageGuidance: "16",
    synopsis:
      "Sung Jinwoo, el cazador más débil de Corea, adquiere tras rozar la muerte la habilidad única de subir de nivel como en un videojuego, transformándose en el Monarca de las Sombras frente a una guerra oculta entre dimensiones.",
    accentGradient: "from-slate-950 via-indigo-950 to-sky-950/75",
    posterUrl: "/works/manga/solo-leveling/poster.jpg",
    backdropUrl: "/works/manga/solo-leveling/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Batallas a todo color con sangre explícita, heridas graves, amputaciones y enfrentamientos letales contra monstruos y humanos.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Fallecimientos frecuentes de cazadores en incursiones fallidas y pérdidas de gran peso dramático.",
      },
      {
        warningId: "terror",
        intensity: 2,
        note: "Criaturas grotescas, mazmorras claustrofóbicas y la inquietante presencia del Templo de Cartenon.",
      },
      {
        warningId: "guerra",
        intensity: 2,
        note: "Invasiones masivas de monstruos, asedios a ciudades enteras y conflicto a gran escala entre Monarcas y Gobernantes.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Aislamiento progresivo, peso del poder absoluto y deshumanización gradual al inicio del Sistema.",
      },
    ],
  },
  {
    id: "manga-bj-alex",
    title: "BJ Alex",
    mediaType: "manga",
    year: 2017,
    creator: "Mingwa",
    studio: "Lezhin Comics",
    genre: "Manhwa / BL / Romance adulto",
    ageGuidance: "18",
    synopsis:
      "Dong-gyun, un estudiante universitario tímido, descubre que el popular streamer adulto «BJ Alex» es en realidad Ji-won, el chico más admirado y distante de su facultad.",
    accentGradient: "from-fuchsia-950 via-rose-950/80 to-slate-950",
    posterUrl: "/works/manga/bj-alex/poster.jpg",
    backdropUrl: "/works/manga/bj-alex/backdrop.jpg",
    warnings: [
      {
        warningId: "sexual",
        intensity: 4,
        note: "Contenido sexual explícito y gráfico muy frecuente a lo largo de toda la obra.",
      },
      {
        warningId: "desnudez",
        intensity: 4,
        note: "Desnudez integral frecuente y detallada en gran parte de los capítulos.",
      },
      {
        warningId: "picante",
        intensity: 4,
        note: "Altísima carga erótica, dinámicas de seducción y tensión romántica constante.",
      },
      {
        warningId: "bdsm",
        intensity: 3,
        note: "Dinámicas marcadas de dominación/sumisión y juegos de control adulto.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Desequilibrio emocional inicial, trato frío, celos intensos y manipulación afectiva.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Inseguridad profunda, dependencia emocional y heridas personales del pasado.",
      },
      {
        warningId: "sustancias",
        intensity: 2,
        note: "Consumo habitual de alcohol en fiestas universitarias y situaciones de vulnerabilidad.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Discusiones intensas y lenguaje directo adulto.",
      },
    ],
  },
  {
    id: "manga-jinx",
    title: "Jinx",
    mediaType: "manga",
    year: 2022,
    creator: "Mingwa",
    studio: "Lezhin Comics",
    genre: "Manhwa / BL / Drama deportivo",
    ageGuidance: "18",
    synopsis:
      "Kim Dan, un fisioterapeuta acorralado por deudas y la enfermedad de su abuela, acepta un acuerdo secreto y exigente con Joo Jaekyung, un campeón invicto de MMA tan brillante como implacable.",
    accentGradient: "from-rose-950 via-red-950/80 to-neutral-950",
    posterUrl: "/works/manga/jinx/poster.jpg",
    backdropUrl: "/works/manga/jinx/backdrop.jpg",
    warnings: [
      {
        warningId: "sexual",
        intensity: 4,
        note: "Escenas sexuales muy explícitas y gráficas de forma recurrente.",
      },
      {
        warningId: "desnudez",
        intensity: 4,
        note: "Desnudez integral constante en escenas íntimas y de vestuario.",
      },
      {
        warningId: "picante",
        intensity: 4,
        note: "Tensión erótica extrema y tono abiertamente adulto en casi todos los capítulos.",
      },
      {
        warningId: "bdsm",
        intensity: 3,
        note: "Dinámicas intensas de dominación, control y juegos de poder eróticos.",
      },
      {
        warningId: "abuso",
        intensity: 4,
        note: "Desequilibrio extremo de poder, coacción económica, trato abusivo y escenas con consentimiento dudoso.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Estrés financiero severo, agotamiento emocional, baja autoestima y vulnerabilidad constante.",
      },
      {
        warningId: "lenguaje",
        intensity: 3,
        note: "Insultos frecuentes, humillaciones verbales y trato agresivo.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Combates intensos de MMA, lesiones deportivas y golpes en el ring.",
      },
    ],
  },
  {
    id: "manga-berserk",
    title: "Berserk",
    mediaType: "manga",
    year: 1989,
    creator: "Kentaro Miura",
    studio: "Hakusensha",
    genre: "Fantasía oscura / Seinen",
    ageGuidance: "18",
    synopsis:
      "Guts, el Espadachín Negro, recorre un mundo medieval asolado por demonios en busca de venganza y redención tras una traición devastadora.",
    accentGradient: "from-rose-950 via-zinc-950 to-red-900/70",
    posterUrl: "/works/manga/berserk/poster.jpg",
    backdropUrl: "/works/manga/berserk/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 4,
        note: "Combates extremadamente sangrientos, desmembramientos y gore detallado.",
      },
      {
        warningId: "terror",
        intensity: 4,
        note: "Horrores demoníacos y secuencias de pesadilla explícita.",
      },
      {
        warningId: "sexual",
        intensity: 4,
        note: "Escenas de violencia sexual y contenido sexual adulto extremadamente crudas.",
      },
      {
        warningId: "desnudez",
        intensity: 4,
        note: "Desnudez integral explícita y frecuente a lo largo del manga.",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Escenas pasionales intensas y sensualidad adulta muy marcada.",
      },
      {
        warningId: "abuso",
        intensity: 4,
        note: "Trauma severo de infancia y violencia física y psicológica.",
      },
      {
        warningId: "tortura",
        intensity: 4,
        note: "Escenas gráficas de tortura prolongada y mutilación en mazmorras.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 3,
        note: "Cautiverio brutal y servidumbre en el mundo medieval oscuro.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Batallas medievales masivas y mercenarios.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Ira incontrolable, culpa y estrés postraumático profundo.",
      },
    ],
  },
  {
    id: "manga-chainsaw-man",
    title: "Chainsaw Man",
    mediaType: "manga",
    year: 2018,
    creator: "Tatsuki Fujimoto",
    studio: "Shueisha",
    genre: "Acción / Comedia negra / Shonen",
    ageGuidance: "16",
    synopsis:
      "Denji, un joven endeudado que se fusiona con su demonio motosierra Pochita, trabaja como cazador de demonios buscando una vida digna.",
    accentGradient: "from-orange-950 via-red-950 to-zinc-900",
    posterUrl: "/works/manga/chainsaw-man/poster.jpg",
    backdropUrl: "/works/manga/chainsaw-man/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 4,
        note: "Acción frenética con litros de sangre y desmembramientos estilizados.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Bajas frecuentes e inesperadas de personajes cercanos.",
      },
      {
        warningId: "abuso",
        intensity: 3,
        note: "Manipulación afectiva y explotación laboral sobre el protagonista.",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Fuerte carga de fanservice, seducción manipuladora y humor picante constante.",
      },
      {
        warningId: "sexual",
        intensity: 2,
        note: "Humor sexual, insinuaciones y escenas sugerentes.",
      },
      {
        warningId: "desnudez",
        intensity: 2,
        note: "Desnudez parcial estilizada y escenas de fanservice puntuales.",
      },
      {
        warningId: "lenguaje",
        intensity: 3,
        note: "Vocabulario brusco y groserías habituales.",
      },
    ],
  },
  {
    id: "manga-oyasumi-punpun",
    title: "Buenas noches, Punpun",
    mediaType: "manga",
    year: 2007,
    creator: "Inio Asano",
    studio: "Shogakukan",
    genre: "Drama psicológico / Seinen",
    ageGuidance: "18",
    synopsis:
      "Sigue el crecimiento de Punpun, dibujado como un pájaro minimalista, desde la infancia hasta la adultez en un retrato crudo de la soledad.",
    accentGradient: "from-slate-900 via-indigo-950 to-neutral-950",
    posterUrl: "/works/manga/oyasumi-punpun/poster.jpg",
    backdropUrl: "/works/manga/oyasumi-punpun/backdrop.jpg",
    warnings: [
      {
        warningId: "salud_mental",
        intensity: 4,
        note: "Depresión severa, ideación autodestructiva y espirales emocionales muy duras.",
      },
      {
        warningId: "abuso",
        intensity: 4,
        note: "Violencia doméstica, negligencia parental y relaciones tóxicas.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas sexuales explícitas ligadas a vacío emocional.",
      },
      {
        warningId: "desnudez",
        intensity: 3,
        note: "Desnudez realista ligada tanto a escenas íntimas como cotidianas.",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Relaciones pasionales intensas y tensión erótica recurrente.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Pérdidas devastadoras con gran peso psicológico.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Estallidos puntuales de violencia doméstica y física.",
      },
    ],
  },
  {
    id: "manga-spy-x-family",
    title: "Spy × Family",
    mediaType: "manga",
    year: 2019,
    creator: "Tatsuya Endo",
    studio: "Shueisha",
    genre: "Comedia / Espionaje",
    ageGuidance: "12",
    synopsis:
      "Un espía, una asesina y una niña telépata forman una familia falsa para cumplir una misión secreta mientras intentan llevarse bien.",
    accentGradient: "from-emerald-950 via-rose-950/50 to-amber-950/60",
    posterUrl: "/works/manga/spy-x-family/poster.jpg",
    backdropUrl: "/works/manga/spy-x-family/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 1,
        note: "Acción cómica y peleas de espías con sangre muy puntual.",
      },
      {
        warningId: "guerra",
        intensity: 1,
        note: "Trasfondo de Guerra Fría y recuerdos breves de conflicto.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Comedia romántica sutil y tensión afectiva entre los protagonistas.",
      },
      {
        warningId: "sustancias",
        intensity: 1,
        note: "Escenas cómicas ocasionales con alcohol.",
      },
    ],
  },

  // ==================== CÓMICS ====================
  {
    id: "comics-love-bites",
    title: "Love Bites",
    mediaType: "comics",
    year: 2025,
    creator: "Alicia Wallace, WmW, Alicia Warner & Anzaitea",
    studio: "WEBTOON",
    genre: "Webtoon / Romance sobrenatural / BL",
    ageGuidance: "16",
    synopsis:
      "Kieran Callisto, heredero de un aquelarre de vampiros, choca desde el primer día con Mason Kane, el carismático hijo del Alfa de una manada de hombres lobo. Tras un beso inesperado, dos enemigos mortales se ven arrastrados a un romance prohibido que amenaza la tregua entre sus clanes.",
    accentGradient: "from-red-950 via-rose-950/75 to-sky-950",
    posterUrl: "/works/comics/love-bites/poster.jpg",
    backdropUrl: "/works/comics/love-bites/backdrop.jpg",
    warnings: [
      {
        warningId: "picante",
        intensity: 3,
        note: "Alta tensión romántica, besos apasionados, atracción física intensa y escenas sensuales entre protagonistas.",
      },
      {
        warningId: "violencia",
        intensity: 2,
        note: "Peleas entre vampiros y hombres lobo, mordiscos con sangre y tensiones territoriales entre clanes.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Presión familiar extrema, miedo al rechazo, secretismo y conflictos de identidad.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Lenguaje juvenil directo, insultos y discusiones acaloradas.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Prejuicios arraigados entre facciones, intimidación escolar y dinámicas familiares autoritarias.",
      },
    ],
  },
  {
    id: "comics-fence",
    title: "Fence (Escuela de esgrima)",
    mediaType: "comics",
    year: 2017,
    creator: "C. S. Pacat & Johanna the Mad",
    studio: "BOOM! Studios",
    genre: "Cómic deportivo / Drama juvenil",
    ageGuidance: "12",
    synopsis:
      "Nicholas Cox, hijo ilegítimo de un legendario campeón de esgrima, consigue una beca en la prestigiosa escuela Kings Row, donde se enfrenta a su prodigioso y frío rival Seiji Katayama.",
    accentGradient: "from-sky-950 via-indigo-950 to-amber-950/70",
    posterUrl: "/works/comics/fence/poster.jpg",
    backdropUrl: "/works/comics/fence/backdrop.jpg",
    warnings: [
      {
        warningId: "salud_mental",
        intensity: 1,
        note: "Presión competitiva, síndrome del impostor y carga emocional familiar.",
      },
      {
        warningId: "abuso",
        intensity: 1,
        note: "Rivalidad escolar intensa, elitismo y roces de convivencia en el internado.",
      },
      {
        warningId: "picante",
        intensity: 1,
        note: "Tensión romántica juvenil, coqueteo suave y química entre rivales.",
      },
      {
        warningId: "violencia",
        intensity: 1,
        note: "Duelos deportivos de esgrima reglamentada con intensidad competitiva.",
      },
    ],
  },
  {
    id: "comics-watchmen",
    title: "Watchmen",
    mediaType: "comics",
    year: 1986,
    creator: "Alan Moore & Dave Gibbons",
    studio: "DC Comics",
    genre: "Superhéroes / Deconstrucción",
    ageGuidance: "18",
    synopsis:
      "En una Guerra Fría alternativa de 1985, el asesinato de un antiguo vigilante destapa una conspiración que cuestiona el papel de los héroes.",
    accentGradient: "from-amber-950 via-yellow-900/40 to-zinc-950",
    posterUrl: "/works/comics/watchmen/poster.jpg",
    backdropUrl: "/works/comics/watchmen/backdrop.jpg",
    warnings: [
      {
        warningId: "violencia",
        intensity: 3,
        note: "Asesinatos explícitos, fracturas y destrucción masiva.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Amenaza nuclear constante y crímenes de guerra en Vietnam.",
      },
      {
        warningId: "sexual",
        intensity: 3,
        note: "Escenas íntimas adultas y alusión explícita a agresión sexual.",
      },
      {
        warningId: "desnudez",
        intensity: 3,
        note: "Desnudez integral frontal recurrente (en especial el Dr. Manhattan).",
      },
      {
        warningId: "picante",
        intensity: 3,
        note: "Escenas íntimas apasionadas y estética sensual adulta.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Nihilismo, disociación y trauma psicológico en varios vigilantes.",
      },
      {
        warningId: "lenguaje",
        intensity: 2,
        note: "Diálogos crudos y cínicos.",
      },
    ],
  },
  {
    id: "comics-maus",
    title: "Maus",
    mediaType: "comics",
    year: 1980,
    creator: "Art Spiegelman",
    studio: "Pantheon Books",
    genre: "Novela gráfica histórica / Memoria",
    ageGuidance: "16",
    synopsis:
      "Art Spiegelman entrevista a su padre, superviviente del Holocausto, representando a los distintos grupos como animales antropomorfos.",
    accentGradient: "from-stone-900 via-neutral-800 to-zinc-950",
    posterUrl: "/works/comics/maus/poster.jpg",
    backdropUrl: "/works/comics/maus/backdrop.jpg",
    warnings: [
      {
        warningId: "guerra",
        intensity: 4,
        note: "Persecución nazi, guetos y campos de concentración.",
      },
      {
        warningId: "muerte",
        intensity: 4,
        note: "Genocidio, pérdida familiar masiva y duelo intergeneracional.",
      },
      {
        warningId: "salud_mental",
        intensity: 3,
        note: "Trauma heredado, culpa del superviviente y depresión.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Ejecuciones y brutalidad histórica en blanco y negro.",
      },
      {
        warningId: "secuestro_esclavitud",
        intensity: 4,
        note: "Deportaciones, trabajos forzados y privación total de libertad en campos.",
      },
      {
        warningId: "tortura",
        intensity: 3,
        note: "Maltrato extremo y castigos crueles documentados en los campos.",
      },
    ],
  },
  {
    id: "comics-sandman",
    title: "The Sandman",
    mediaType: "comics",
    year: 1989,
    creator: "Neil Gaiman, Sam Kieth, Mike Dringenberg et al.",
    studio: "DC / Vertigo",
    genre: "Fantasía oscura / Mitología",
    ageGuidance: "16",
    synopsis:
      "Tras décadas de cautiverio, Morfeo, el Señor de los Sueños, reconstruye su reino mientras interactúa con mortales, dioses y pesadillas.",
    accentGradient: "from-indigo-950 via-purple-950 to-slate-950",
    posterUrl: "/works/comics/sandman/poster.jpg",
    backdropUrl: "/works/comics/sandman/backdrop.jpg",
    warnings: [
      {
        warningId: "terror",
        intensity: 3,
        note: "Pesadillas inquietantes y arcos de horror psicológico intenso.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Secuencias sangrientas y mutilaciones en ciertos números.",
      },
      {
        warningId: "salud_mental",
        intensity: 2,
        note: "Delirio, obsesión y pérdida del sentido de la realidad.",
      },
      {
        warningId: "sexual",
        intensity: 2,
        note: "Temáticas adultas y encuentros íntimos puntuales.",
      },
      {
        warningId: "desnudez",
        intensity: 2,
        note: "Desnudez artística y mitológica recurrente en varios arcos.",
      },
      {
        warningId: "picante",
        intensity: 2,
        note: "Sensualidad mitológica, seducción y estética provocadora (ej. Deseo).",
      },
      {
        warningId: "muerte",
        intensity: 2,
        note: "Reflexiones constantes sobre la mortalidad y el fin.",
      },
    ],
  },
  {
    id: "comics-saga",
    title: "Saga",
    mediaType: "comics",
    year: 2012,
    creator: "Brian K. Vaughan & Fiona Staples",
    studio: "Image Comics",
    genre: "Space opera / Fantasía",
    ageGuidance: "18",
    synopsis:
      "Alana y Marko, dos soldados de especies enemigas, huyen por la galaxia para proteger a su hija recién nacida de ambos bandos.",
    accentGradient: "from-fuchsia-950 via-violet-950 to-sky-950",
    posterUrl: "/works/comics/saga/poster.jpg",
    backdropUrl: "/works/comics/saga/backdrop.jpg",
    warnings: [
      {
        warningId: "sexual",
        intensity: 4,
        note: "Escenas sexuales completamente explícitas en numerosos números.",
      },
      {
        warningId: "desnudez",
        intensity: 4,
        note: "Desnudez integral frecuente, tanto en escenas íntimas como cotidianas o médicas.",
      },
      {
        warningId: "picante",
        intensity: 4,
        note: "Altísima carga erótica, romance explícito y diálogos muy picantes en casi todos los números.",
      },
      {
        warningId: "violencia",
        intensity: 3,
        note: "Batallas espaciales sangrientas y muertes abruptas.",
      },
      {
        warningId: "lenguaje",
        intensity: 3,
        note: "Lenguaje malsonante habitual en los diálogos.",
      },
      {
        warningId: "guerra",
        intensity: 3,
        note: "Conflicto interplanetario, refugiados y crímenes bélicos.",
      },
      {
        warningId: "sustancias",
        intensity: 2,
        note: "Consumo de drogas y alcohol en arcos posteriores.",
      },
      {
        warningId: "muerte",
        intensity: 3,
        note: "Pérdidas desgarradoras de personajes muy queridos.",
      },
    ],
  },
];
