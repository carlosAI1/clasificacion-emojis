import { MediaItem } from "@/types/content";

export const INITIAL_MEDIA_CATALOG: MediaItem[] = [
  // ================= CINE =================
  {
    id: "cine-laberinto-fauno",
    title: "El laberinto del fauno",
    type: "cine",
    year: 2006,
    creator: "Guillermo del Toro",
    genres: ["Fantasía oscura", "Drama bélico"],
    ageRating: "+16",
    synopsis:
      "En la posguerra española de 1944, una niña descubre un laberinto mágico mientras convive con la brutalidad de su padrastro militar.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Violencia bélica, tortura y heridas gráficas.",
        spoilerContext:
          "Incluye una escena breve pero muy explícita de agresión con una botella y una sesión de tortura militar.",
      },
      {
        categoryId: "terror",
        severity: "moderado",
        summary: "Criaturas inquietantes y atmósfera opresiva.",
        spoilerContext:
          "La secuencia del Hombre Pálido genera alto suspenso e imaginería perturbadora.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Complicaciones médicas graves y muerte de personajes cercanos.",
      },
      {
        categoryId: "social",
        severity: "moderado",
        summary: "Represión fascista y abuso de autoridad militar.",
      },
      {
        categoryId: "guerra",
        severity: "intenso",
        summary: "Conflicto armado de posguerra y enfrentamientos guerrilleros.",
      },
      {
        categoryId: "sobrenatural",
        severity: "intenso",
        summary: "Fauno, hadas y el Hombre Pálido con estética de fantasía oscura.",
      },
      {
        categoryId: "embarazo",
        severity: "intenso",
        summary: "Embarazo de alto riesgo con complicaciones médicas graves durante el parto.",
      },
      {
        categoryId: "menores",
        severity: "intenso",
        summary: "Protagonista niña expuesta a peligro mortal constante y crueldad militar.",
      },
    ],
  },
  {
    id: "cine-parasitos",
    title: "Parásitos",
    originalTitle: "Gisaengchung",
    type: "cine",
    year: 2019,
    creator: "Bong Joon-ho",
    genres: ["Thriller", "Sátira social"],
    ageRating: "+16",
    synopsis:
      "Una familia de escasos recursos se infiltra poco a poco en la vida laboral de una acaudalada familia de Seúl.",
    warnings: [
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Desigualdad extrema, clasismo y precariedad económica.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Estallido repentino de violencia con armas blancas en el tercer acto.",
        spoilerContext:
          "Durante la fiesta en el jardín ocurre un ataque múltiple con heridas sangrientas.",
      },
      {
        categoryId: "sexual",
        severity: "leve",
        summary: "Breve escena íntima sin desnudez explícita.",
      },
      {
        categoryId: "sustancias",
        severity: "leve",
        summary: "Consumo social de alcohol en varias reuniones.",
      },
      {
        categoryId: "manipulacion",
        severity: "intenso",
        summary: "Engaño elaborado, identidades falsas y manipulación laboral.",
      },
      {
        categoryId: "apuestas",
        severity: "moderado",
        summary: "Deudas asfixiantes, estafas y precariedad económica desesperada.",
      },
    ],
  },
  {
    id: "cine-midsommar",
    title: "Midsommar",
    type: "cine",
    year: 2019,
    creator: "Ari Aster",
    genres: ["Terror folk", "Drama psicológico"],
    ageRating: "+18",
    synopsis:
      "Una pareja en crisis viaja a un remoto festival de verano en Suecia que se transforma en un ritual pagano cada vez más perturbador.",
    warnings: [
      {
        categoryId: "terror",
        severity: "extremo",
        summary: "Secta, manipulación ritual y terror psicológico a plena luz del día.",
      },
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Gore muy explícito, traumatismos y sacrificios rituales.",
        spoilerContext:
          "Contiene escenas gráficas de suicidio ritual desde un acantilado y cadáveres mutilados.",
      },
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Duelo traumático, ataques de pánico, dependencia emocional y suicidio.",
      },
      {
        categoryId: "sustancias",
        severity: "intenso",
        summary: "Consumo repetido de hongos y bebidas alucinógenas sin pleno consentimiento.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Desnudez frontal y escena sexual ritual sin consentimiento lúcido.",
      },
      {
        categoryId: "animales",
        severity: "moderado",
        summary: "Imágenes de un oso sacrificado y disecado.",
      },
      {
        categoryId: "relaciones-toxicas",
        severity: "intenso",
        summary: "Relación de pareja profundamente desgastada, negligencia emocional y codependencia.",
      },
      {
        categoryId: "sectas",
        severity: "extremo",
        summary: "Culto pagano aislado que manipula y sacrifica visitantes.",
      },
    ],
  },
  {
    id: "cine-spiderverse",
    title: "Spider-Man: Cruzando el Multiverso",
    originalTitle: "Spider-Man: Across the Spider-Verse",
    type: "cine",
    year: 2023,
    creator: "Joaquim Dos Santos, Kemp Powers y Justin K. Thompson",
    genres: ["Animación", "Acción", "Ciencia ficción"],
    ageRating: "+7",
    synopsis:
      "Miles Morales viaja a través del multiverso y se encuentra con una sociedad de Spider-People encargados de proteger su existencia.",
    warnings: [
      {
        categoryId: "sensorial",
        severity: "intenso",
        summary: "Destellos rápidos, cambios abruptos de color y efectos estroboscópicos.",
        spoilerContext:
          "Varias batallas con The Spot y los saltos dimensionales presentan parpadeos intensos para personas fotosensibles.",
      },
      {
        categoryId: "violencia",
        severity: "leve",
        summary: "Acción estilizada de superhéroes sin sangre realista.",
      },
      {
        categoryId: "perdida",
        severity: "moderado",
        summary: "Discusión recurrente sobre la pérdida inevitable de seres queridos.",
      },
    ],
  },
  {
    id: "cine-sociedad-nieve",
    title: "La sociedad de la nieve",
    type: "cine",
    year: 2023,
    creator: "J. A. Bayona",
    genres: ["Supervivencia", "Drama histórico"],
    ageRating: "+16",
    synopsis:
      "El relato de los sobrevivientes del vuelo 571 de la Fuerza Aérea Uruguaya estrellado en la cordillera de los Andes en 1972.",
    warnings: [
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Accidente aéreo realista, agonía, hipotermia y duelo constante.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Fracturas expuestas, heridas severas del impacto y supervivencia extrema.",
        spoilerContext:
          "La secuencia del accidente aéreo es muy cruda; el tema de la antropofagia se trata con respeto pero resulta emocionalmente duro.",
      },
      {
        categoryId: "terror",
        severity: "moderado",
        summary: "Claustrofobia severa durante una avalancha dentro del fuselaje.",
      },
      {
        categoryId: "desastres",
        severity: "extremo",
        summary: "Supervivencia extrema en la cordillera bajo frío glacial y avalanchas.",
      },
      {
        categoryId: "accidentes",
        severity: "extremo",
        summary: "Impacto aéreo muy realista y lesiones múltiples.",
      },
      {
        categoryId: "fobias",
        severity: "intenso",
        summary: "Claustrofobia intensa al quedar sepultados dentro del avión.",
      },
      {
        categoryId: "canibalismo",
        severity: "intenso",
        summary: "Antropofagia por supervivencia extrema tratada con respeto pero emocionalmente cruda.",
      },
      {
        categoryId: "alimentacion",
        severity: "intenso",
        summary: "Inanición prolongada y deterioro físico extremo por falta de alimento.",
      },
    ],
  },
  {
    id: "cine-john-wick",
    title: "John Wick",
    type: "cine",
    year: 2014,
    creator: "Chad Stahelski",
    genres: ["Acción", "Neo-noir"],
    ageRating: "+16",
    synopsis:
      "Un exasesino a sueldo regresa al submundo criminal tras el robo de su auto y la pérdida del último recuerdo de su esposa.",
    warnings: [
      {
        categoryId: "animales",
        severity: "intenso",
        summary: "Muerte de un cachorro al inicio de la película (fuera de plano pero muy emotiva).",
        spoilerContext:
          "El asesinato del perro ocurre en los primeros 15 minutos y detona toda la trama.",
      },
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Tiroteos continuos, combates cuerpo a cuerpo y ejecuciones explícitas.",
      },
      {
        categoryId: "lenguaje",
        severity: "moderado",
        summary: "Insultos frecuentes en diálogos del crimen organizado.",
      },
      {
        categoryId: "perdida",
        severity: "moderado",
        summary: "Duelo reciente por enfermedad terminal de la pareja.",
      },
      {
        categoryId: "armas",
        severity: "extremo",
        summary: "Tiroteos coreografiados continuos con pistolas, rifles y escopetas.",
      },
      {
        categoryId: "crimen",
        severity: "extremo",
        summary: "Mafia rusa, red internacional de asesinos a sueldo y submundo criminal.",
      },
    ],
  },
  {
    id: "cine-el-viaje-de-chihiro",
    title: "El viaje de Chihiro",
    originalTitle: "Sen to Chihiro no Kamikakushi",
    type: "cine",
    year: 2001,
    creator: "Hayao Miyazaki",
    genres: ["Animación", "Fantasía"],
    ageRating: "TP",
    synopsis:
      "Una niña de diez años queda atrapada en un mundo de espíritus y debe trabajar en una casa de baños para liberar a sus padres.",
    warnings: [
      {
        categoryId: "terror",
        severity: "leve",
        summary: "Transformación de los padres en cerdos y espíritus ligeramente inquietantes.",
      },
      {
        categoryId: "salud-mental",
        severity: "leve",
        summary: "Angustia por separación familiar y pérdida de identidad.",
      },
      {
        categoryId: "sobrenatural",
        severity: "moderado",
        summary: "Espíritus, dioses y criaturas mágicas en una casa de baños sobrenatural.",
      },
    ],
  },
  {
    id: "cine-hereditary",
    title: "Hereditary",
    type: "cine",
    year: 2018,
    creator: "Ari Aster",
    genres: ["Terror psicológico", "Sobrenatural"],
    ageRating: "+18",
    synopsis:
      "Tras la muerte de la matriarca de la familia Graham, su hija y sus nietos comienzan a descubrir secretos aterradores sobre su linaje.",
    warnings: [
      {
        categoryId: "terror",
        severity: "extremo",
        summary: "Tensión insoportable, secta oculta e imágenes profundamente perturbadoras.",
      },
      {
        categoryId: "sobrenatural",
        severity: "extremo",
        summary: "Posesiones demoníacas, rituales de invocación y apariciones.",
      },
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Muerte repentina de un menor y duelo familiar devastador.",
        spoilerContext:
          "Un accidente automovilístico en el primer acto desencadena una espiral de culpa y horror.",
      },
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Crisis psicóticas, sonambulismo peligroso, culpa extrema y autolesiones.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Decapitaciones, mutilación y cuerpos en llamas.",
      },
      {
        categoryId: "accidentes",
        severity: "intenso",
        summary: "Accidente de tráfico gráfico que marca el rumbo de la película.",
      },
      {
        categoryId: "sectas",
        severity: "extremo",
        summary: "Secta ocultista que conspira durante generaciones sobre la familia.",
      },
      {
        categoryId: "menores",
        severity: "extremo",
        summary: "Peligro extremo y muerte trágica de una menor.",
      },
    ],
  },
  {
    id: "cine-dune-2",
    title: "Dune: Parte Dos",
    originalTitle: "Dune: Part Two",
    type: "cine",
    year: 2024,
    creator: "Denis Villeneuve",
    genres: ["Ciencia ficción", "Épica"],
    ageRating: "+12",
    synopsis:
      "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia.",
    warnings: [
      {
        categoryId: "guerra",
        severity: "intenso",
        summary: "Batallas a gran escala, explosiones nucleares y guerra santa.",
      },
      {
        categoryId: "poder",
        severity: "intenso",
        summary: "Manipulación religiosa, fanatismo mesiánico e intrigas imperiales.",
      },
      {
        categoryId: "violencia",
        severity: "moderado",
        summary: "Duelos con cuchillos, ejecuciones en la arena y combates intensos.",
      },
      {
        categoryId: "sustancias",
        severity: "moderado",
        summary: "Ingesta ritual del Agua de la Vida con visiones alucinógenas.",
      },
      {
        categoryId: "desastres",
        severity: "moderado",
        summary: "Tormentas de arena extremas y supervivencia en el desierto de Arrakis.",
      },
    ],
  },
  {
    id: "cine-la-sustancia",
    title: "La sustancia",
    originalTitle: "The Substance",
    type: "cine",
    year: 2024,
    creator: "Coralie Fargeat",
    genres: ["Horror corporal", "Sátira"],
    ageRating: "+18",
    synopsis:
      "Una celebridad en declive prueba una droga clandestina que genera una versión más joven de sí misma, con consecuencias monstruosas si rompe el equilibrio.",
    warnings: [
      {
        categoryId: "medico",
        severity: "extremo",
        summary: "Inyecciones repetidas, agujas, suturas explícitas y deformación corporal.",
      },
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Gore extremo, sangre abundante y mutilación corporal en el clímax.",
      },
      {
        categoryId: "sobrenatural",
        severity: "extremo",
        summary: "Horror corporal surrealista y transformación monstruosa.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Dismorfia corporal, autodesprecio extremo y obsesión por la juventud.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Desnudez frontal prolongada y cosificación mediática.",
      },
      {
        categoryId: "sensorial",
        severity: "moderado",
        summary: "Sonidos amplificados muy incómodos y montaje frenético.",
      },
      {
        categoryId: "alimentacion",
        severity: "extremo",
        summary: "Dismorfia corporal extrema, obsesión estética y relación agresiva con la comida.",
      },
    ],
  },
  {
    id: "cine-del-reves-2",
    title: "Del revés 2",
    originalTitle: "Inside Out 2",
    type: "cine",
    year: 2024,
    creator: "Kelsey Mann",
    genres: ["Animación", "Comedia dramática"],
    ageRating: "ERI",
    synopsis:
      "Al entrar en la adolescencia, la mente de Riley recibe nuevas emociones encabezadas por Ansiedad, revolucionando su cuartel general.",
    warnings: [
      {
        categoryId: "salud-mental",
        severity: "leve",
        summary: "Representación muy fiel pero apta para todos de un ataque de ansiedad adolescente.",
      },
    ],
  },

  // ================= SERIES =================
  {
    id: "serie-young-justice",
    title: "Young Justice",
    originalTitle: "Justicia Joven",
    type: "serie",
    year: 2010,
    creator: "Brandon Vietti y Greg Weisman",
    genres: ["Animación", "Superhéroes", "Espionaje"],
    ageRating: "+16",
    synopsis:
      "Un equipo encubierto de jóvenes héroes de DC ejecuta misiones secretas mientras crece y afronta amenazas cada vez más oscuras. Sus dos primeras temporadas mantienen un tono juvenil, pero las temporadas 3 y 4 dan un salto notable hacia un drama mucho más crudo y adulto.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "intenso",
        summary:
          "Salto brusco: de combate estilizado en T1–T2 a violencia gráfica, sangre y desmembramientos en T3–T4.",
        spoilerContext:
          "En las temporadas 3 y 4 aparecen muertes explícitas, heridas sangrientas y daño corporal repetido (especialmente con Halo y el origen de Cyborg).",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary:
          "Depresión clínica, trauma postraumático, culpa del sobreviviente y duelo prolongado en T3–T4.",
        spoilerContext:
          "La temporada 4 dedica un arco muy realista a la depresión severa y el aislamiento de Chico Bestia.",
      },
      {
        categoryId: "cautiverio",
        severity: "intenso",
        summary:
          "Tráfico de metahumanos adolescentes, experimentación forzada y control mental en T3–T4.",
      },
      {
        categoryId: "poder",
        severity: "intenso",
        summary:
          "Conspiraciones geopolíticas, manipulación mediática y guerras secretas de La Luz.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary:
          "Xenofobia, discriminación sistémica, crisis de refugiados y conflictos religiosos/culturales en T3–T4.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary:
          "Pérdida de compañeros, funerales y secuelas emocionales duraderas.",
      },
    ],
    phases: [
      {
        id: "yj-t1-t2",
        label: "Temporadas 1–2",
        years: "2010–2013",
        ageRating: "+12",
        toneNote:
          "Etapa juvenil (Cartoon Network): acción estilizada sin sangre explícita, espionaje ágil y drama adolescente contenido.",
        warnings: [
          {
            categoryId: "violencia",
            severity: "leve",
            summary: "Combate de superhéroes dinámico y estilizado sin sangre gráfica.",
          },
          {
            categoryId: "poder",
            severity: "moderado",
            summary: "Espionaje, secretos entre mentores y conspiraciones de La Luz.",
          },
          {
            categoryId: "salud-mental",
            severity: "moderado",
            summary: "Crisis de identidad, presión familiar y terapia tras misiones difíciles.",
          },
          {
            categoryId: "perdida",
            severity: "leve",
            summary: "Pérdidas puntuales tratadas con tono apto para público juvenil.",
          },
        ],
      },
      {
        id: "yj-t3-t4",
        label: "Temporadas 3–4",
        years: "2019–2022",
        ageRating: "+16",
        toneNote:
          "Salto maduro (streaming): violencia sangrienta explícita, tráfico de jóvenes, depresión clínica y temas sociopolíticos crudos.",
        warnings: [
          {
            categoryId: "violencia",
            severity: "extremo",
            summary: "Sangre explícita, desmembramientos, quemaduras y muertes crudas en pantalla.",
          },
          {
            categoryId: "salud-mental",
            severity: "intenso",
            summary: "Depresión clínica severa, TEPT, crisis emocionales y duelo profundo.",
          },
          {
            categoryId: "cautiverio",
            severity: "intenso",
            summary: "Tráfico ilegal de adolescentes metahumanos y experimentación forzada.",
          },
          {
            categoryId: "social",
            severity: "intenso",
            summary: "Racismo sistémico, xenofobia marciana y manipulación política global.",
          },
          {
            categoryId: "perdida",
            severity: "intenso",
            summary: "Duelo persistente, funerales y consecuencias permanentes de la muerte.",
          },
          {
            categoryId: "terror",
            severity: "moderado",
            summary: "Horror corporal (tecnología alienígena) y secuencias perturbadoras.",
          },
        ],
      },
    ],
  },
  {
    id: "serie-breaking-bad",
    title: "Breaking Bad",
    type: "serie",
    year: 2008,
    creator: "Vince Gilligan",
    genres: ["Drama criminal", "Thriller"],
    ageRating: "+18",
    synopsis:
      "Un profesor de química diagnosticado con cáncer terminal comienza a fabricar metanfetamina para asegurar el futuro de su familia.",
    warnings: [
      {
        categoryId: "sustancias",
        severity: "extremo",
        summary: "Fabricación, tráfico y consumo gráfico de drogas duras y sobredosis.",
        spoilerContext:
          "Incluye escenas muy realistas de adicción a la heroína y metanfetamina, así como una muerte por sobredosis.",
      },
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Ajustes de cuentas, asesinatos, explosiones y disolución de cuerpos.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Diagnóstico de cáncer terminal, tratamientos médicos y muertes trágicas.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Lenguaje explícito recurrente en conflictos familiares y criminales.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Manipulación psicológica, narcisismo y deterioro familiar severo.",
      },
      {
        categoryId: "medico",
        severity: "moderado",
        summary: "Quimioterapia, cirugías y escenas hospitalarias prolongadas.",
      },
      {
        categoryId: "crimen",
        severity: "extremo",
        summary: "Cárteles, lavado de dinero, narcotráfico y ajustes de cuentas.",
      },
      {
        categoryId: "armas",
        severity: "intenso",
        summary: "Tiroteos, emboscadas y ejecuciones con armas de fuego.",
      },
      {
        categoryId: "manipulacion",
        severity: "extremo",
        summary: "Gaslighting constante y manipulación emocional hacia familiares y socios.",
      },
    ],
  },
  {
    id: "serie-bojack-horseman",
    title: "BoJack Horseman",
    type: "serie",
    year: 2014,
    creator: "Raphael Bob-Waksberg",
    genres: ["Animación adulta", "Comedia dramática"],
    ageRating: "+16",
    synopsis:
      "Una antigua estrella de televisión de los años 90 intenta lidiar con su fama pasada, sus adicciones y su vacío existencial.",
    warnings: [
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Depresión crónica, ataques de pánico, autodesprecio e ideación suicida.",
        spoilerContext:
          "Las temporadas finales abordan crisis depresivas profundas y episodios dedicados a la mortalidad.",
      },
      {
        categoryId: "sustancias",
        severity: "extremo",
        summary: "Alcoholismo severo, abuso de opioides, recaídas y sobredosis.",
      },
      {
        categoryId: "lenguaje",
        severity: "moderado",
        summary: "Groserías y sarcasmo mordaz de forma habitual.",
      },
      {
        categoryId: "sexual",
        severity: "moderado",
        summary: "Referencias sexuales frecuentes y dinámicas de abuso de poder.",
      },
    ],
  },
  {
    id: "serie-the-last-of-us",
    title: "The Last of Us",
    type: "serie",
    year: 2023,
    creator: "Craig Mazin y Neil Druckmann",
    genres: ["Postapocalíptico", "Drama", "Supervivencia"],
    ageRating: "+18",
    synopsis:
      "Veinte años después del colapso de la civilización por un hongo parasitario, un contrabandista escolta a una adolescente a través de Estados Unidos.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Violencia brutal de supervivencia, infectados y tiroteos.",
      },
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Pandemia global, pérdida de hijos y duelo profundo desde el primer episodio.",
      },
      {
        categoryId: "terror",
        severity: "intenso",
        summary: "Criaturas con horror corporal (hongos) y secuencias tensas en espacios cerrados.",
      },
      {
        categoryId: "sobrenatural",
        severity: "intenso",
        summary: "Infectados mutados por Cordyceps y horror biológico.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "TEPT, culpa del sobreviviente y mención de suicidio.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Vocabulario soez constante.",
      },
    ],
  },
  {
    id: "serie-chernobyl",
    title: "Chernobyl",
    type: "serie",
    year: 2019,
    creator: "Craig Mazin",
    genres: ["Drama histórico", "Catástrofe"],
    ageRating: "+16",
    synopsis:
      "Crónica de la explosión nuclear de 1986 en la Unión Soviética y los esfuerzos desesperados por contener la radiación.",
    warnings: [
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Síndrome de irradiación aguda muy gráfico y fallecimientos hospitalarios.",
      },
      {
        categoryId: "animales",
        severity: "intenso",
        summary: "Episodio centrado en el sacrificio obligatorio de mascotas abandonadas.",
        spoilerContext:
          "El episodio 4 dedica una subtrama completa a la brigada encargada de sacrificar animales contaminados.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Encubrimiento estatal, censura y negligencia burocrática.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Suicidio al inicio de la serie y angustia extrema.",
      },
      {
        categoryId: "desastres",
        severity: "extremo",
        summary: "Explosión nuclear catastrófica, evacuación masiva y contaminación ambiental.",
      },
      {
        categoryId: "medico",
        severity: "extremo",
        summary: "Lesiones agudas por radiación y deterioro físico muy explícito en hospital.",
      },
      {
        categoryId: "poder",
        severity: "intenso",
        summary: "Ocultamiento político y decisiones burocráticas que agravan la tragedia.",
      },
    ],
  },
  {
    id: "serie-stranger-things",
    title: "Stranger Things",
    type: "serie",
    year: 2016,
    creator: "Hermanos Duffer",
    genres: ["Ciencia ficción", "Terror sobrenatural"],
    ageRating: "+16",
    synopsis:
      "La desaparición de un niño en un pequeño pueblo de los años 80 destapa experimentos secretos y una dimensión paralela.",
    warnings: [
      {
        categoryId: "terror",
        severity: "intenso",
        summary: "Monstruos, sustos repentinos (jumpscares) y posesiones sobrenaturales.",
      },
      {
        categoryId: "sobrenatural",
        severity: "extremo",
        summary: "Demogorgons, el Mundo del Revés, telequinesis y posesiones.",
      },
      {
        categoryId: "sensorial",
        severity: "intenso",
        summary: "Luces parpadeantes frecuentes en escenas del Mundo del Revés y tormentas.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Muertes sobrenaturales cada vez más gráficas en temporadas avanzadas.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Acoso escolar, trauma infantil y culpa postraumática.",
      },
    ],
  },
  {
    id: "serie-euphoria",
    title: "Euphoria",
    type: "serie",
    year: 2019,
    creator: "Sam Levinson",
    genres: ["Drama adolescente"],
    ageRating: "+18",
    synopsis:
      "Un grupo de estudiantes de secundaria navega por la identidad, las adicciones, las redes sociales y relaciones tóxicas.",
    warnings: [
      {
        categoryId: "sustancias",
        severity: "extremo",
        summary: "Adicción severa a opioides, recaídas, síndrome de abstinencia y sobredosis.",
      },
      {
        categoryId: "sexual",
        severity: "extremo",
        summary: "Desnudez frontal muy frecuente, escenas sexuales explícitas y chantaje.",
      },
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Trastorno bipolar, autolesiones, abuso emocional y violencia doméstica.",
      },
      {
        categoryId: "sensorial",
        severity: "intenso",
        summary: "Iluminación de neón estroboscópica en fiestas y montaje frenético.",
      },
      {
        categoryId: "lenguaje",
        severity: "extremo",
        summary: "Lenguaje altamente explícito en casi todos los diálogos.",
      },
      {
        categoryId: "relaciones-toxicas",
        severity: "extremo",
        summary: "Relaciones abusivas, chantaje emocional, celos violentos y control.",
      },
      {
        categoryId: "spicy",
        severity: "intenso",
        summary: "Escenas pasionales y tensión romántica explícita.",
      },
    ],
  },
  {
    id: "serie-arcane",
    title: "Arcane",
    type: "serie",
    year: 2021,
    creator: "Christian Linke y Alex Yee",
    genres: ["Animación", "Steampunk", "Drama"],
    ageRating: "+16",
    synopsis:
      "En medio de la creciente brecha entre la utópica Piltover y la oprimida Zaun, dos hermanas terminan luchando en bandos opuestos.",
    warnings: [
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Alucinaciones auditivas y visuales, TEPT severo, culpa y crisis psicóticas.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Combates brutales, explosiones, heridas graves y muertes trágicas.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Desigualdad extrema, brutalidad policial y opresión de clase.",
      },
      {
        categoryId: "sustancias",
        severity: "intenso",
        summary: "Adicción al Shimmer, mutación física y consumo compulsivo.",
      },
      {
        categoryId: "poder",
        severity: "intenso",
        summary: "Corrupción del consejo, manipulación política y carrera armamentística.",
      },
      {
        categoryId: "sensorial",
        severity: "moderado",
        summary: "Secuencias de combate con destellos rápidos y montaje estroboscópico.",
      },
    ],
  },
  {
    id: "serie-bridgerton",
    title: "Los Bridgerton",
    originalTitle: "Bridgerton",
    type: "serie",
    year: 2020,
    creator: "Chris Van Dusen",
    genres: ["Romance de época", "Drama"],
    ageRating: "+16",
    synopsis:
      "Los ocho hermanos de la influyente familia Bridgerton buscan el amor y la felicidad entre los bailes y escándalos de la alta sociedad londinense.",
    warnings: [
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Alto contenido spicy, química apasionada y múltiples escenas íntimas prolongadas.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Escenas sexuales explícitas y desnudez parcial frecuente.",
      },
      {
        categoryId: "poder",
        severity: "moderado",
        summary: "Chantaje social, reputación y presión aristocrática.",
      },
      {
        categoryId: "relaciones-toxicas",
        severity: "moderado",
        summary: "Engaños sentimentales, matrimonios por interés y heridas familiares.",
      },
      {
        categoryId: "perdida",
        severity: "moderado",
        summary: "Duelo paterno y complicaciones médicas en partos de época.",
      },
    ],
  },
  {
    id: "serie-hill-house",
    title: "La maldición de Hill House",
    originalTitle: "The Haunting of Hill House",
    type: "serie",
    year: 2018,
    creator: "Mike Flanagan",
    genres: ["Terror gótico", "Drama familiar"],
    ageRating: "+16",
    synopsis:
      "Cinco hermanos marcados por el verano que pasaron en una mansión embrujada deben reunirse años después tras una nueva tragedia.",
    warnings: [
      {
        categoryId: "terror",
        severity: "extremo",
        summary: "Sustos repentinos muy efectivos, parálisis del sueño y atmósfera opresiva.",
      },
      {
        categoryId: "sobrenatural",
        severity: "extremo",
        summary: "Fantasmas ocultos en el fondo, apariciones grotescas y casa maldita.",
      },
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Suicidio, depresión severa, trauma infantil y deterioro emocional.",
      },
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Funerales, muerte de familiares y duelo irresuelto durante décadas.",
      },
      {
        categoryId: "sustancias",
        severity: "intenso",
        summary: "Adicción grave a la heroína, recaídas y síndrome de abstinencia.",
      },
    ],
  },
  {
    id: "serie-hora-aventuras",
    title: "Hora de Aventuras",
    originalTitle: "Adventure Time",
    type: "serie",
    year: 2010,
    creator: "Pendleton Ward",
    genres: ["Animación", "Fantasía", "Postapocalíptico"],
    ageRating: "+12",
    synopsis:
      "Finn el humano y Jake el perro recorren la colorida Tierra de Ooo, aunque con el avance de las temporadas la serie revela un trasfondo postapocalíptico, filosófico y emocionalmente complejo.",
    warnings: [
      {
        categoryId: "sobrenatural",
        severity: "moderado",
        summary: "Entidades cósmicas (El Lich), dimensiones oscuras y criaturas surrealistas.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Demencia progresiva del Rey Hielo, abandono paterno y crisis existenciales.",
      },
      {
        categoryId: "desastres",
        severity: "moderado",
        summary: "Trasfondo de guerra nuclear (La Guerra de los Champiñones) y mundo destruido.",
      },
      {
        categoryId: "terror",
        severity: "leve",
        summary: "Episodios puntuales con imágenes inquietantes y terror existencial.",
      },
    ],
    phases: [
      {
        id: "at-t1-t4",
        label: "Temporadas 1–4",
        years: "2010–2012",
        ageRating: "+7",
        toneNote:
          "Etapa ligera y surrealista: humor absurdo, mazmorras coloridas y aventuras autoconclusivas.",
        warnings: [
          {
            categoryId: "sobrenatural",
            severity: "leve",
            summary: "Monstruos cómicos y magia fantástica apta para público infantil.",
          },
          {
            categoryId: "violencia",
            severity: "leve",
            summary: "Acción caricaturesca de espadas y monstruos.",
          },
        ],
      },
      {
        id: "at-t5-t10",
        label: "Temporadas 5–10",
        years: "2012–2018",
        ageRating: "+12",
        toneNote:
          "Madurez emocional y lore oscuro: guerra nuclear pasada, demencia, pérdida de extremidad y terror cósmico.",
        warnings: [
          {
            categoryId: "salud-mental",
            severity: "intenso",
            summary: "Pérdida de memoria, soledad, depresión y trauma por abandono.",
          },
          {
            categoryId: "sobrenatural",
            severity: "moderado",
            summary: "El Lich, entidades primordiales y horror existencial.",
          },
          {
            categoryId: "desastres",
            severity: "moderado",
            summary: "Ruinas nucleares, mutantes y extinción global en flashbacks.",
          },
          {
            categoryId: "terror",
            severity: "moderado",
            summary: "Secuencias surrealistas inquietantes y posesiones.",
          },
        ],
      },
    ],
  },

  // ================= NOVELAS =================
  {
    id: "novela-1984",
    title: "1984",
    type: "novela",
    year: 1949,
    creator: "George Orwell",
    genres: ["Distopía", "Ficción política"],
    ageRating: "+16",
    synopsis:
      "En una sociedad totalitaria vigilada por el Gran Hermano, Winston Smith intenta preservar su memoria y libertad de pensamiento.",
    warnings: [
      {
        categoryId: "social",
        severity: "extremo",
        summary: "Totalitarismo, vigilancia masiva, censura del lenguaje y persecución política.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Tortura física prolongada e interrogatorios brutales en la parte final.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Lavado de cerebro, paranoia constante y quiebre psicológico.",
      },
      {
        categoryId: "terror",
        severity: "moderado",
        summary: "Uso de fobias extremas (ratas) como método de tortura.",
      },
      {
        categoryId: "fobias",
        severity: "intenso",
        summary: "Tortura basada en fobia extrema a roedores y encierro en la Habitación 101.",
      },
      {
        categoryId: "poder",
        severity: "extremo",
        summary: "Control absoluto del Estado, vigilancia y manipulación histórica.",
      },
    ],
  },
  {
    id: "novela-cuento-criada",
    title: "El cuento de la criada",
    originalTitle: "The Handmaid's Tale",
    type: "novela",
    year: 1985,
    creator: "Margaret Atwood",
    genres: ["Distopía", "Ficción especulativa"],
    ageRating: "+18",
    synopsis:
      "En la teocracia de Gilead, las mujeres fértiles son despojadas de sus derechos y obligadas a servir como criadas.",
    warnings: [
      {
        categoryId: "social",
        severity: "extremo",
        summary: "Opresión de género institucionalizada, fanatismo y pérdida total de derechos.",
      },
      {
        categoryId: "sexual",
        severity: "extremo",
        summary: "Violencia sexual institucionalizada y coerción reproductiva.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Aislamiento, separación forzada de hijos y referencias al suicidio.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Ejecuciones públicas, castigos corporales y mutilación.",
      },
      {
        categoryId: "cautiverio",
        severity: "extremo",
        summary: "Servidumbre forzada, confinamiento doméstico y pérdida total de libertad.",
      },
      {
        categoryId: "embarazo",
        severity: "extremo",
        summary: "Embarazo forzado, coerción reproductiva y separación de recién nacidos.",
      },
      {
        categoryId: "sectas",
        severity: "extremo",
        summary: "Teocracia totalitaria basada en fanatismo religioso extremo.",
      },
    ],
  },
  {
    id: "novela-cadaver-exquisito",
    title: "Cadáver exquisito",
    type: "novela",
    year: 2017,
    creator: "Agustina Bazterrica",
    genres: ["Distopía", "Terror literario"],
    ageRating: "+18",
    synopsis:
      "Tras un virus que vuelve letal la carne animal, la sociedad legaliza la cría y consumo industrial de seres humanos.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Descripciones clínicas de mataderos, desmembramiento y canibalismo industrial.",
      },
      {
        categoryId: "animales",
        severity: "intenso",
        summary: "Sacrificio masivo de animales y maltrato explícito en varias escenas.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Abuso sexual hacia personas deshumanizadas y desprovistas de agencia.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Duelo por la muerte de un hijo y degradación humana.",
      },
      {
        categoryId: "canibalismo",
        severity: "extremo",
        summary: "Canibalismo legalizado e industria cárnica humana descrita con detalle clínico.",
      },
    ],
  },
  {
    id: "novela-pedro-paramo",
    title: "Pedro Páramo",
    type: "novela",
    year: 1955,
    creator: "Juan Rulfo",
    genres: ["Realismo mágico", "Literatura mexicana"],
    ageRating: "+12",
    synopsis:
      "Juan Preciado viaja al pueblo fantasma de Comala para buscar a su padre, un cacique ya muerto cuyas acciones aún resuenan en las voces del lugar.",
    warnings: [
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Pueblo habitado por ecos de muertos, duelo y desolación constante.",
      },
      {
        categoryId: "terror",
        severity: "moderado",
        summary: "Atmósfera espectral, murmullos de ultratumba y confusión entre vivos y muertos.",
      },
      {
        categoryId: "sobrenatural",
        severity: "moderado",
        summary: "Pueblo habitado por espectros y voces del más allá.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Caciquismo, abuso de poder, impunidad y despojo de tierras.",
      },
      {
        categoryId: "sexual",
        severity: "moderado",
        summary: "Alusiones a abusos de poder e incesto implícito.",
      },
    ],
  },
  {
    id: "novela-cien-anos-soledad",
    title: "Cien años de soledad",
    type: "novela",
    year: 1967,
    creator: "Gabriel García Márquez",
    genres: ["Realismo mágico", "Saga familiar"],
    ageRating: "+16",
    synopsis:
      "Siete generaciones de la familia Buendía fundan, habitan y ven decaer el mítico pueblo de Macondo.",
    warnings: [
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Guerras civiles, explotación laboral y masacre de trabajadores bananeros.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Relaciones incestuosas, sexualidad explícita y matrimonios con menores propios de la época narrada.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Enfermedades, peste del insomnio, soledad y múltiples muertes generacionales.",
      },
      {
        categoryId: "violencia",
        severity: "moderado",
        summary: "Fusilamientos, duelos y violencia política.",
      },
    ],
  },
  {
    id: "novela-frankenstein",
    title: "Frankenstein o el moderno Prometeo",
    type: "novela",
    year: 1818,
    creator: "Mary Shelley",
    genres: ["Gótico", "Ciencia ficción"],
    ageRating: "+12",
    synopsis:
      "Un joven científico logra dar vida a una criatura ensamblada con restos humanos, pero su rechazo desata una tragedia implacable.",
    warnings: [
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Muerte de familiares inocentes, culpa y desolación.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Obsesión enfermiza, rechazo social, soledad extrema y angustia existencial.",
      },
      {
        categoryId: "terror",
        severity: "moderado",
        summary: "Profanación de tumbas, cadáveres y persecución gótica.",
      },
      {
        categoryId: "violencia",
        severity: "moderado",
        summary: "Asesinatos por estrangulamiento y ejecución injusta.",
      },
    ],
  },
  {
    id: "novela-pole-position",
    title: "Pole Position",
    type: "novela",
    year: 2025,
    creator: "Rebecca J. Caffery",
    genres: ["Romance contemporáneo", "Deporte / F1", "Queer"],
    ageRating: "+18",
    synopsis:
      "Un piloto debutante y el campeón estrella de una escudería de Fórmula 1 fingen una relación frente a la prensa mientras compiten por la cima del campeonato.",
    warnings: [
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Escenas sexuales explícitas y alta tensión romántica.",
      },
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Alto nivel spicy: química enemies-to-lovers y escenas apasionadas detalladas.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Lenguaje explícito frecuente en el entorno competitivo del paddock.",
      },
      {
        categoryId: "social",
        severity: "moderado",
        summary: "Homofobia en el deporte, escrutinio mediático y presión por salir del armario.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Ansiedad por rendimiento, presión familiar y relaciones parentales tensas.",
      },
      {
        categoryId: "sustancias",
        severity: "leve",
        summary: "Consumo social de alcohol en celebraciones y eventos.",
      },
      {
        categoryId: "accidentes",
        severity: "moderado",
        summary: "Riesgo constante en pista de Fórmula 1 y choques a alta velocidad.",
      },
    ],
  },
  {
    id: "novela-first-to-finish",
    title: "First to Finish",
    type: "novela",
    year: 2026,
    creator: "Rebecca J. Caffery",
    genres: ["Romance contemporáneo", "Deporte / F1", "Queer"],
    ageRating: "+18",
    synopsis:
      "Segunda entrega en el universo de Fórmula 1 de Rebecca J. Caffery: la presión del campeonato mundial, las rivalidades en el paddock y el escrutinio público ponen a prueba una relación apasionada al límite.",
    warnings: [
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Alto nivel spicy con escenas románticas apasionadas y muy explícitas.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Escenas sexuales explícitas y consensuadas.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Lenguaje explícito frecuente en el ambiente competitivo de la Fórmula 1.",
      },
      {
        categoryId: "accidentes",
        severity: "intenso",
        summary: "Choques a alta velocidad, tensión en circuito y riesgo físico real en carrera.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Ansiedad competitiva, presión mediática constante y síndrome del impostor.",
      },
      {
        categoryId: "social",
        severity: "moderado",
        summary: "Homofobia en el automovilismo, prensa sensacionalista y presión por la imagen pública.",
      },
    ],
  },
  {
    id: "novela-principe-cautivo-1",
    title: "El príncipe cautivo (Libro 1)",
    originalTitle: "Captive Prince",
    type: "novela",
    year: 2013,
    creator: "C. S. Pacat",
    genres: ["Fantasía", "Intriga política", "Romance oscuro"],
    ageRating: "+18",
    synopsis:
      "Traicionado por su medio hermano, el príncipe Damen es despojado de su identidad y enviado como esclavo al príncipe Laurent de una nación enemiga.",
    warnings: [
      {
        categoryId: "sexual",
        severity: "extremo",
        summary: "Esclavitud sexual institucionalizada, coerción y escenas de agresión sexual.",
        spoilerContext:
          "El entorno cortesano de Vere normaliza la servidumbre sexual; incluye escenas explícitas de falta de consentimiento.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Castigos físicos, azotes, peleas en la arena y crueldad cortesana.",
      },
      {
        categoryId: "social",
        severity: "extremo",
        summary: "Esclavitud, deshumanización, dinámicas extremas de poder y traición política.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Humillación sistemática, trauma psicológico y duelo reprimido.",
      },
      {
        categoryId: "cautiverio",
        severity: "extremo",
        summary: "Protagonista reducido a esclavo personal con collares y castigos físicos.",
      },
      {
        categoryId: "poder",
        severity: "extremo",
        summary: "Conspiraciones palaciegas, usurpación del trono y juegos de poder crueles.",
      },
    ],
  },
  {
    id: "novela-principe-cautivo-2",
    title: "El gambito del príncipe (El príncipe cautivo #2)",
    originalTitle: "Prince's Gambit",
    type: "novela",
    year: 2015,
    creator: "C. S. Pacat",
    genres: ["Fantasía", "Intriga política", "Fantasía bélica"],
    ageRating: "+18",
    synopsis:
      "Con la guerra inminente en la frontera, Damen y Laurent deben formar una frágil alianza mientras enfrentan traiciones y secretos ocultos.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Batallas medievales, emboscadas, ejecuciones y heridas de guerra.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Contenido sexual explícito y referencias a abuso infantil del pasado.",
        spoilerContext:
          "Se revelan detalles sobre el trauma y abuso sufrido por un protagonista en su juventud.",
      },
      {
        categoryId: "spicy",
        severity: "intenso",
        summary: "Slow burn de altísima tensión romántica y escenas apasionadas.",
      },
      {
        categoryId: "salud-mental",
        severity: "extremo",
        summary: "Trauma profundo por abuso pasado, manipulación emocional y desconfianza extrema.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Esclavitud, intrigas palaciegas y corrupción del poder.",
      },
      {
        categoryId: "perdida",
        severity: "moderado",
        summary: "Bajas en combate y secuelas emocionales del duelo.",
      },
      {
        categoryId: "guerra",
        severity: "extremo",
        summary: "Campaña militar fronteriza, emboscadas y estrategia bélica constante.",
      },
      {
        categoryId: "cautiverio",
        severity: "intenso",
        summary: "Secuelas del cautiverio y prisioneros de guerra.",
      },
      {
        categoryId: "poder",
        severity: "extremo",
        summary: "Traiciones políticas, alianzas forzadas y manipulación cortesana.",
      },
    ],
  },
  {
    id: "novela-principe-cautivo-3",
    title: "Reyes en ascenso (El príncipe cautivo #3)",
    originalTitle: "Kings Rising",
    type: "novela",
    year: 2016,
    creator: "C. S. Pacat",
    genres: ["Fantasía", "Intriga política", "Romance"],
    ageRating: "+18",
    synopsis:
      "Con su verdadera identidad al descubierto, Damen debe reclamar su trono y enfrentarse junto a Laurent a la batalla definitiva por ambos reinos.",
    warnings: [
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Guerra abierta, asedios, tortura, duelos mortales y violencia gráfica.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Escenas sexuales explícitas y menciones a abusos sexuales previos.",
      },
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Escenas románticas muy intensas y explícitas entre los protagonistas.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Confrontación directa con un abusador del pasado, culpa y secuelas traumáticas.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Muertes importantes en batalla y sacrificio político.",
      },
      {
        categoryId: "social",
        severity: "intenso",
        summary: "Abolición y conflicto en torno a la esclavitud y luchas dinásticas.",
      },
      {
        categoryId: "guerra",
        severity: "extremo",
        summary: "Batalla decisiva entre reinos, asedios y duelos a muerte.",
      },
      {
        categoryId: "poder",
        severity: "extremo",
        summary: "Disputa final por dos tronos y desenmascaramiento de conspiraciones.",
      },
    ],
  },
  {
    id: "novela-alas-de-sangre",
    title: "Alas de sangre",
    originalTitle: "Fourth Wing",
    type: "novela",
    year: 2023,
    creator: "Rebecca Yarros",
    genres: ["Romantasy", "Fantasía épica"],
    ageRating: "+18",
    synopsis:
      "Violet Sorrengail es obligada a ingresar en el brutal Cuadrante de Jinetes de dragones, donde sobrevivir al entrenamiento es tan difícil como resistirse a su mayor rival.",
    warnings: [
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Romantasy con alto nivel spicy, tensión constante y escenas explícitas.",
      },
      {
        categoryId: "violencia",
        severity: "intenso",
        summary: "Combates mortales entre cadetes, ejecuciones y heridas frecuentes.",
      },
      {
        categoryId: "guerra",
        severity: "intenso",
        summary: "Entrenamiento militar implacable, batallas con dragones y secretos de guerra.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Vocabulario soez habitual en los diálogos.",
      },
      {
        categoryId: "perdida",
        severity: "moderado",
        summary: "Muertes repentinas de compañeros durante las pruebas.",
      },
      {
        categoryId: "poder",
        severity: "moderado",
        summary: "Censura histórica y manipulación militar del reino.",
      },
    ],
  },
  {
    id: "novela-cancion-aquiles",
    title: "La canción de Aquiles",
    originalTitle: "The Song of Achilles",
    type: "novela",
    year: 2011,
    creator: "Madeline Miller",
    genres: ["Mitología", "Romance histórico", "Tragedia"],
    ageRating: "+16",
    synopsis:
      "Narrada por Patroclo, esta reinterpretación de la Ilíada sigue su profundo vínculo con Aquiles desde su juventud hasta la Guerra de Troya.",
    warnings: [
      {
        categoryId: "perdida",
        severity: "extremo",
        summary: "Tragedia anunciada, duelo desgarrador y pérdidas devastadoras.",
      },
      {
        categoryId: "guerra",
        severity: "intenso",
        summary: "Diez años de asedio en Troya, batallas cruentas y saqueos.",
      },
      {
        categoryId: "spicy",
        severity: "moderado",
        summary: "Escenas íntimas apasionadas y líricas entre los protagonistas.",
      },
      {
        categoryId: "violencia",
        severity: "moderado",
        summary: "Muertes en combate y profanación de cadáveres propia del mito.",
      },
      {
        categoryId: "cautiverio",
        severity: "moderado",
        summary: "Mujeres tomadas como botín de guerra en el campamento griego.",
      },
    ],
  },
  {
    id: "novela-nuestra-parte-de-noche",
    title: "Nuestra parte de noche",
    type: "novela",
    year: 2019,
    creator: "Mariana Enríquez",
    genres: ["Terror literario", "Gótico latinoamericano"],
    ageRating: "+18",
    synopsis:
      "Un padre médium y su hijo recorren Argentina durante la dictadura intentando escapar de una poderosa orden secreta que adora a la Oscuridad.",
    warnings: [
      {
        categoryId: "terror",
        severity: "extremo",
        summary: "Horror inquietante, secta aristocrática y rituales de sangre.",
      },
      {
        categoryId: "sobrenatural",
        severity: "extremo",
        summary: "Mediumnidad, entidades oscuras, casas devoradoras y maldiciones.",
      },
      {
        categoryId: "violencia",
        severity: "extremo",
        summary: "Mutilaciones rituales, tortura y violencia política de la dictadura.",
      },
      {
        categoryId: "poder",
        severity: "intenso",
        summary: "Terrorismo de Estado, desaparecidos y élites impunes.",
      },
      {
        categoryId: "perdida",
        severity: "intenso",
        summary: "Enfermedad cardíaca grave, muerte materna y dolor generacional.",
      },
      {
        categoryId: "medico",
        severity: "moderado",
        summary: "Deterioro físico extremo del médium y episodios hospitalarios.",
      },
      {
        categoryId: "sectas",
        severity: "extremo",
        summary: "La Orden: secta elitista dedicada a rituales oscuros y sacrificios.",
      },
      {
        categoryId: "menores",
        severity: "intenso",
        summary: "Niño perseguido por una secta y sometido a peligros sobrenaturales.",
      },
    ],
  },
  {
    id: "novela-heated-rivalry",
    title: "Heated Rivalry",
    type: "novela",
    year: 2019,
    creator: "Rachel Reid",
    genres: ["Romance deportivo", "Queer", "Hockey"],
    ageRating: "+18",
    synopsis:
      "Dos estrellas rivales de la liga profesional de hockey mantienen durante años una intensa relación secreta marcada por la competencia y el miedo al escrutinio público.",
    warnings: [
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Muy alto contenido spicy con escenas explícitas frecuentes a lo largo de la novela.",
      },
      {
        categoryId: "sexual",
        severity: "intenso",
        summary: "Sexualidad adulta explícita y consensuada.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Lenguaje explícito habitual en vestuarios y rivalidad deportiva.",
      },
      {
        categoryId: "social",
        severity: "moderado",
        summary: "Homofobia en el deporte profesional y presión por mantenerse en el armario.",
      },
      {
        categoryId: "salud-mental",
        severity: "moderado",
        summary: "Ansiedad, presión familiar y soledad emocional.",
      },
    ],
  },
  {
    id: "novela-por-los-fans",
    title: "Por los fans",
    originalTitle: "For the Fans",
    type: "novela",
    year: 2022,
    creator: "Nyla K.",
    genres: ["Romance contemporáneo", "Queer", "Deporte universitario"],
    ageRating: "+18",
    synopsis:
      "Dos hermanastros rivales —un artista solitario con deudas y la estrella de fútbol universitario— unen fuerzas en secreto para crear contenido para adultos en internet y salir adelante.",
    warnings: [
      {
        categoryId: "spicy",
        severity: "extremo",
        summary: "Nivel spicy muy alto con escenas apasionadas frecuentes y creación de contenido adulto.",
      },
      {
        categoryId: "sexual",
        severity: "extremo",
        summary: "Contenido sexual muy explícito y consensuado a lo largo de toda la novela.",
      },
      {
        categoryId: "lenguaje",
        severity: "intenso",
        summary: "Lenguaje explícito constante en los diálogos.",
      },
      {
        categoryId: "salud-mental",
        severity: "intenso",
        summary: "Inseguridad emocional, depresión, presión académica y heridas familiares.",
      },
      {
        categoryId: "social",
        severity: "moderado",
        summary: "Homofobia en el deporte universitario y miedo al escrutinio público.",
      },
      {
        categoryId: "apuestas",
        severity: "moderado",
        summary: "Deudas económicas urgentes y precariedad estudiantil.",
      },
      {
        categoryId: "relaciones-toxicas",
        severity: "moderado",
        summary: "Hostilidad inicial y tensiones familiares complicadas.",
      },
    ],
  },
];
