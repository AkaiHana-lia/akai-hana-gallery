(function restructureGalleryCollections() {
  const locales = window.AKAI_HANA_LOCALES;
  if (!locales) return;

  const copy = {
    es: {
      worldLabel: "World Symbols",
      worldCategory: "Símbolos del mundo",
      worldStyle: "Iconografía universal, geometría simbólica y archivo cultural",
      worldShort: "Un archivo visual dedicado a símbolos que atraviesan culturas, épocas y formas de entender el mundo.",
      worldDescription: "Colección editorial de símbolos universales reinterpretados mediante tinta, grabado, geometría y una dirección visual negra, carmesí y dorada.",
      worldIncludes: "Investigación visual, composición simbólica, arte digital y archivo en alta resolución.",
      worldUses: "Ilustración, referencia artística, póster, portada y exploración cultural.",
      worldExamples: "Símbolos solares, lunares, naturales, protectores y geométricos.",
      worldAlt: "Composición negra, carmesí y dorada con símbolos universales del sol, la luna, el agua, la naturaleza y la geometría.",
      worldProjects: [
        {
          title: "Ankh",
          style: "Simbolismo egipcio y composición ornamental",
          shortDescription: "El símbolo egipcio de la vida, la eternidad y la continuidad del alma.",
          description: "Una interpretación editorial del Ankh en negro, carmesí y oro, acompañada por iconografía inspirada en el antiguo Egipto.",
          includes: "Composición vertical, ornamentación simbólica y acabado de metal dorado.",
          uses: "Referencia artística, póster, portada e inspiración para tatuaje.",
          examples: "Ankh, escarabajo, alas e iconografía egipcia.",
          tags: ["Egipto", "vida", "eternidad"]
        },
        {
          title: "Eye of Horus",
          style: "Iconografía egipcia y geometría protectora",
          shortDescription: "Símbolo egipcio de protección, visión y poder espiritual.",
          description: "El Ojo de Horus reinterpretado como emblema ceremonial con líneas doradas, piedra carmesí y detalles inspirados en el loto.",
          includes: "Composición vertical, emblema central y marco ornamental.",
          uses: "Referencia artística, póster, portada e inspiración para tatuaje.",
          examples: "Ojo de Horus, loto, alas y geometría circular.",
          tags: ["Egipto", "protección", "visión"]
        },
        {
          title: "Sak Yant",
          style: "Geometría ritual y arte tradicional tailandés",
          shortDescription: "Tatuaje sagrado tailandés asociado a protección, intención y fuerza espiritual.",
          description: "Composición inspirada en la tradición Sak Yant, con tigres guardianes, geometría ritual y trazos ornamentales dorados.",
          includes: "Ilustración vertical, simetría ceremonial y detalle lineal.",
          uses: "Archivo visual, estudio simbólico y referencia artística respetuosa.",
          examples: "Tigres guardianes, geometría yantra y flor de loto.",
          tags: ["Tailandia", "protección", "fuerza"]
        },
        {
          title: "Valknut",
          style: "Simbolismo nórdico y ornamentación rúnica",
          shortDescription: "Símbolo nórdico asociado al honor, la memoria y el vínculo entre vida y muerte.",
          description: "Interpretación del Valknut rodeada de cuervos, nudos nórdicos y una composición rúnica en oro envejecido.",
          includes: "Ilustración vertical, nudos ornamentales y marco simbólico.",
          uses: "Referencia artística, póster, portada e inspiración para tatuaje.",
          examples: "Valknut, cuervos, runas y nudos nórdicos.",
          tags: ["Nórdico", "memoria", "honor"]
        },
        {
          title: "Hamsa",
          style: "Ornamentación mediterránea y geometría protectora",
          shortDescription: "Símbolo de protección, intuición y energía positiva.",
          description: "La mano Hamsa convertida en una pieza ornamental de gran detalle, con ojo central, motivos botánicos y acentos carmesí.",
          includes: "Composición vertical, filigrana dorada y geometría simbólica.",
          uses: "Referencia artística, póster, portada e inspiración para tatuaje.",
          examples: "Mano Hamsa, ojo protector, lunas y motivos florales.",
          tags: ["protección", "intuición", "equilibrio"]
        },
        {
          title: "Dreamcatcher",
          style: "Composición espiritual inspirada en el atrapasueños",
          shortDescription: "Protección, sabiduría, equilibrio y conexión con el mundo de los sueños.",
          description: "Una composición visual centrada en el atrapasueños, con lobo, luna, plumas y una atmósfera nocturna de carácter ceremonial.",
          includes: "Ilustración vertical, retrato animal y ornamentación detallada.",
          uses: "Archivo visual, referencia artística y exploración simbólica respetuosa.",
          examples: "Atrapasueños, lobo, plumas, luna y bosque.",
          tags: ["sueños", "protección", "sabiduría"]
        }
      ],
      photoLabel: "PHOTO",
      photoDescription: "Retratos digitales y composiciones fotográficas con identidad, atmósfera y acabado editorial.",
      brandLabel: "BRAND DESIGN",
      brandDescription: "Identidades visuales, aplicaciones de marca y sistemas gráficos con dirección premium.",
      memoryLabel: "MEMORY ART",
      memoryDescription: "Recuerdos, personas y relatos personales convertidos en piezas visuales para conservar y compartir.",
      wallpapersLabel: "Wallpapers",
      wallpapersCategory: "Wallpapers",
      photoCategory: "Foto",
      brandCategory: "Brand Design",
      memoryCategory: "Memory Art"
    },
    en: {
      worldLabel: "World Symbols",
      worldCategory: "World Symbols",
      worldStyle: "Universal iconography, symbolic geometry and cultural archive",
      worldShort: "A visual archive devoted to symbols that travel across cultures, eras and ways of understanding the world.",
      worldDescription: "An editorial collection of universal symbols reimagined through ink, engraving, geometry and a black, crimson and gold art direction.",
      worldIncludes: "Visual research, symbolic composition, digital artwork and a high-resolution archive.",
      worldUses: "Illustration, artistic reference, posters, covers and cultural exploration.",
      worldExamples: "Solar, lunar, natural, protective and geometric symbols.",
      worldAlt: "Black, crimson and gold composition with universal symbols of the sun, moon, water, nature and geometry.",
      worldProjects: [
        {
          title: "Ankh",
          style: "Egyptian symbolism and ornamental composition",
          shortDescription: "The Egyptian symbol of life, eternity and the continuity of the soul.",
          description: "An editorial interpretation of the Ankh in black, crimson and gold, accompanied by iconography inspired by ancient Egypt.",
          includes: "Vertical composition, symbolic ornament and a polished gold-metal finish.",
          uses: "Art reference, poster, cover and tattoo inspiration.",
          examples: "Ankh, scarab, wings and Egyptian iconography.",
          tags: ["Egypt", "life", "eternity"]
        },
        {
          title: "Eye of Horus",
          style: "Egyptian iconography and protective geometry",
          shortDescription: "An Egyptian symbol of protection, vision and spiritual power.",
          description: "The Eye of Horus reimagined as a ceremonial emblem with gold lines, a crimson stone and lotus-inspired details.",
          includes: "Vertical composition, central emblem and ornamental frame.",
          uses: "Art reference, poster, cover and tattoo inspiration.",
          examples: "Eye of Horus, lotus, wings and circular geometry.",
          tags: ["Egypt", "protection", "vision"]
        },
        {
          title: "Sak Yant",
          style: "Ritual geometry and traditional Thai art",
          shortDescription: "Sacred Thai tattoo art associated with protection, intention and spiritual strength.",
          description: "A composition inspired by the Sak Yant tradition, featuring guardian tigers, ritual geometry and ornate gold linework.",
          includes: "Vertical illustration, ceremonial symmetry and detailed linework.",
          uses: "Visual archive, symbolic study and respectful artistic reference.",
          examples: "Guardian tigers, yantra geometry and lotus flower.",
          tags: ["Thailand", "protection", "strength"]
        },
        {
          title: "Valknut",
          style: "Norse symbolism and runic ornament",
          shortDescription: "A Norse symbol associated with honor, memory and the bond between life and death.",
          description: "An interpretation of the Valknut surrounded by ravens, Norse knots and an aged-gold runic composition.",
          includes: "Vertical illustration, ornamental knots and symbolic framing.",
          uses: "Art reference, poster, cover and tattoo inspiration.",
          examples: "Valknut, ravens, runes and Norse knots.",
          tags: ["Norse", "memory", "honor"]
        },
        {
          title: "Hamsa",
          style: "Mediterranean ornament and protective geometry",
          shortDescription: "A symbol of protection, intuition and positive energy.",
          description: "The Hamsa hand transformed into a highly detailed ornamental piece with a central eye, botanical motifs and crimson accents.",
          includes: "Vertical composition, gold filigree and symbolic geometry.",
          uses: "Art reference, poster, cover and tattoo inspiration.",
          examples: "Hamsa hand, protective eye, moons and floral motifs.",
          tags: ["protection", "intuition", "balance"]
        },
        {
          title: "Dreamcatcher",
          style: "Spiritual composition inspired by the dreamcatcher",
          shortDescription: "Protection, wisdom, balance and a connection to the world of dreams.",
          description: "A visual composition centred on the dreamcatcher, with a wolf, moon, feathers and a ceremonial nocturnal atmosphere.",
          includes: "Vertical illustration, animal portrait and detailed ornament.",
          uses: "Visual archive, artistic reference and respectful symbolic exploration.",
          examples: "Dreamcatcher, wolf, feathers, moon and forest.",
          tags: ["dreams", "protection", "wisdom"]
        }
      ],
      photoLabel: "PHOTO",
      photoDescription: "Digital portraits and photographic compositions with identity, atmosphere and an editorial finish.",
      brandLabel: "BRAND DESIGN",
      brandDescription: "Visual identities, brand applications and graphic systems with premium art direction.",
      memoryLabel: "MEMORY ART",
      memoryDescription: "Memories, people and personal stories transformed into visual pieces to preserve and share.",
      wallpapersLabel: "Wallpapers",
      wallpapersCategory: "Wallpapers",
      photoCategory: "Photo",
      brandCategory: "Brand Design",
      memoryCategory: "Memory Art"
    }
  };

  function applyGalleryRestructure(dictionary, locale) {
    const gallery = dictionary?.gallery;
    if (!gallery?.items || !Array.isArray(dictionary.categories)) return dictionary;
    const text = copy[locale];

    const retainedCategories = dictionary.categories.filter((category) => (
      category.id !== "avatar-3d"
      && category.id !== "brand-design"
      && category.id !== "world-symbols"
      && category.id !== "wallpapers"
    ));
    const customIndex = retainedCategories.findIndex((category) => category.id === "custom-creations");
    retainedCategories.splice(customIndex + 1, 0, { id: "world-symbols", label: text.worldLabel });
    const animeIndex = retainedCategories.findIndex((category) => category.id === "anime");
    retainedCategories.splice(animeIndex + 1, 0, { id: "wallpapers", label: text.wallpapersLabel });
    const wallpapersIndex = retainedCategories.findIndex((category) => category.id === "wallpapers");
    retainedCategories.splice(wallpapersIndex + 1, 0, { id: "brand-design", label: text.brandCategory });
    dictionary.categories = retainedCategories;

    gallery.items.forEach((item) => {
      if (item.id === "IL-003") {
        item.image = {
          src: "./assets/images/gallery/anime-dragon-violet-castle.png",
          width: 1024,
          height: 1536,
          alt: locale === "es"
            ? "Espadachín y maga pelirroja frente a un dragón y un castillo bajo un vórtice violeta."
            : "Swordsman and red-haired mage facing a dragon and a castle beneath a violet vortex."
        };
      }
      if (item.id === "AN-006") {
        item.image = {
          src: "./assets/images/gallery/anime-warrior-mage-dragon.png",
          width: 1086,
          height: 1448,
          alt: locale === "es"
            ? "Guerrero con escudo y maga de cabello azul frente a un dragón entre ruinas y magia roja."
            : "Shield-bearing warrior and blue-haired mage facing a dragon amid ruins and red magic."
        };
      }
      if (item.categoryId === "custom-creations" && item.familyId === "wallpapers") {
        item.categoryId = "wallpapers";
        item.category = text.wallpapersCategory;
        delete item.familyId;
      } else if (item.categoryId === "avatar-3d") {
        item.categoryId = "custom-creations";
        item.familyId = "photo";
        item.category = text.photoCategory;
        item.collectionLabel = text.photoLabel;
        delete item.isCover;
      } else if (item.categoryId === "brand-design" || item.familyId === "brand-design") {
        item.categoryId = "brand-design";
        item.category = text.brandCategory;
        delete item.familyId;
        delete item.collectionLabel;
        if (item.id === "TD-006") {
          item.isCover = true;
        } else {
          delete item.isCover;
        }
      } else if (item.categoryId === "custom-creations" && item.familyId && item.familyId !== "wallpapers") {
        item.familyId = "memory-art";
        item.category = text.memoryCategory;
        item.collectionLabel = text.memoryLabel;
      }
    });

    const worldCover = {
      id: "WS-000",
      title: text.worldLabel,
      isCover: true,
      categoryId: "world-symbols",
      category: text.worldCategory,
      style: text.worldStyle,
      shortDescription: text.worldShort,
      description: text.worldDescription,
      includes: text.worldIncludes,
      uses: text.worldUses,
      examples: text.worldExamples,
      tags: ["symbols", "culture", "iconography"],
      image: {
        src: "./assets/images/gallery/world-symbols-cover.png",
        width: 1086,
        height: 1448,
        alt: text.worldAlt
      }
    };
    const worldAltText = locale === "es"
      ? [
          "Ankh ornamental en negro, carmesí y oro.",
          "Ojo de Horus ornamental en negro, carmesí y oro.",
          "Composición Sak Yant con tigres guardianes y geometría ritual.",
          "Valknut dorado rodeado de cuervos, runas y nudos nórdicos.",
          "Mano Hamsa ornamental con ojo protector y detalles florales.",
          "Atrapasueños con lobo, plumas y luna en una composición nocturna."
        ]
      : [
          "Ornamental Ankh in black, crimson and gold.",
          "Ornamental Eye of Horus in black, crimson and gold.",
          "Sak Yant composition with guardian tigers and ritual geometry.",
          "Golden Valknut surrounded by ravens, runes and Norse knots.",
          "Ornamental Hamsa hand with a protective eye and floral details.",
          "Dreamcatcher with a wolf, feathers and moon in a nocturnal composition."
        ];
    const worldImages = [
      { src: "./assets/images/gallery/world-symbol-ankh.png", width: 1122, height: 1402 },
      { src: "./assets/images/gallery/world-symbol-eye-of-horus.png", width: 1122, height: 1402 },
      { src: "./assets/images/gallery/world-symbol-sak-yant.png", width: 1024, height: 1536 },
      { src: "./assets/images/gallery/world-symbol-valknut.png", width: 1024, height: 1536 },
      { src: "./assets/images/gallery/world-symbol-hamsa.png", width: 1024, height: 1536 },
      { src: "./assets/images/gallery/world-symbol-dreamcatcher.png", width: 1024, height: 1536 }
    ];
    const worldProjects = text.worldProjects.map((project, index) => ({
      id: `WS-00${index + 1}`,
      ...project,
      categoryId: "world-symbols",
      category: text.worldCategory,
      collectionLabel: "WORLD SYMBOLS",
      image: { ...worldImages[index], alt: worldAltText[index] }
    }));
    const worldProjectIds = new Set([worldCover.id, ...worldProjects.map((project) => project.id)]);
    gallery.items = gallery.items
      .filter((item) => !worldProjectIds.has(item.id))
      .concat(worldCover, ...worldProjects);

    gallery.customCreations = gallery.customCreations || {};
    gallery.customCreations.families = [
      { id: "photo", label: text.photoLabel, description: text.photoDescription, coverItemId: "AV-000" },
      { id: "memory-art", label: text.memoryLabel, description: text.memoryDescription, coverItemId: "CC-002" }
    ];

    // Replace the public Custom Creations collection without deleting archived assets.
    const fitnessCopy = {
  "es": {
    "lead": "Una aplicación de entrenamiento personalizada para Fitness Park Torrelavega – Plaza Mayor.",
    "tagline": "Entrena a tu ritmo.",
    "sublead": "Diseñada para que llegues al gimnasio con tu rutina preparada, registres cada ejercicio y conozcas tu progreso. Desde el calentamiento hasta la recuperación, todo en un mismo lugar.",
    "status": "PROYECTO EN FASE DE PRUEBAS",
    "video": "Vídeo de presentación · 25 s",
    "screensTitle": "Una app que se adapta a ti.",
    "screensCopy": "Explora las pantallas de la versión en pruebas.",
    "note": "Las capturas y el vídeo muestran la interfaz y registros de demostración. La aplicación todavía no está disponible al público.",
    "independent": "Proyecto independiente de AKAIHANA STUDIO. No es la aplicación oficial de Fitness Park ni cuenta con afiliación oficial a la cadena.",
    "featuresTitle": "Mucho más que registrar series",
    "f1": "Tu gimnasio, organizado",
    "d1": "Explora las máquinas por plantas y grupos musculares, planifica tu semana y añade cualquier ejercicio personalizado, incluso peso libre, yoga o calistenia.",
    "f2": "Cada repetición cuenta",
    "d2": "Registra cargas, series, repeticiones y notas en cualquier ejercicio. Controla el tiempo de entrenamiento y los descansos.",
    "f3": "Hidratación y nutrición",
    "d3": "Anota el agua que bebes, sigue tu objetivo personal de hidratación y registra tus comidas y sus calorías.",
    "f4": "Conoce tu evolución",
    "d4": "Guarda pesajes, medidas y datos de composición corporal, visualiza las zonas musculares trabajadas y consulta tu historial.",
    "f5": "Recuperación y bienestar",
    "d5": "Integra movilidad, estiramientos, yoga, cardio y sesiones de recuperación en tu diario.",
    "f6": "Constancia a tu ritmo",
    "d6": "Revisa tus progresos, organiza tus próximas sesiones y celebra tus logros.",
    "homeCaption": "Inicio · Tu entrenamiento, en un solo lugar",
    "trainCaption": "Mi entreno · Rutina, entrenador y recuperación",
    "hydrationCaption": "Hidratación · Tu objetivo y progreso diario",
    "progressCaption": "Progreso · Biometría y músculos trabajados",
    "homeAlt": "Pantalla de inicio de AKAIHANA FITNESS",
    "trainAlt": "Pantalla de sesión y recuperación con rutina semanal",
    "hydrationAlt": "Pantalla de registro de agua y progreso frente al objetivo",
    "progressAlt": "Pantalla de progreso, peso, medidas y mapa muscular"
  },
  "en": {
    "lead": "A personalised training app for Fitness Park Torrelavega – Plaza Mayor.",
    "tagline": "Train at your own pace.",
    "sublead": "Built to help you arrive at the gym with your routine ready, log every exercise and understand your progress. From warm-up to recovery, all in one place.",
    "status": "PROJECT IN PRIVATE TESTING",
    "video": "Introducing the app · 25 s",
    "screensTitle": "An app that adapts to you.",
    "screensCopy": "Explore screens from the current test version.",
    "note": "Screenshots and video show the interface and demonstration records. The app is not yet available to the public.",
    "independent": "An independent project by AKAIHANA STUDIO. It is not the official Fitness Park app and is not officially affiliated with the chain.",
    "featuresTitle": "Much more than logging sets",
    "f1": "Your gym, organised",
    "d1": "Browse machines by floor and muscle group, plan your week and add custom exercises, including free weights, yoga and calisthenics.",
    "f2": "Every rep counts",
    "d2": "Record loads, sets, reps and notes for any exercise. Track workout time and rest periods.",
    "f3": "Hydration and nutrition",
    "d3": "Log the water you drink, track your personal hydration goal, and record your meals and their calories.",
    "f4": "Understand your progress",
    "d4": "Log weight, measurements and body composition, see the muscles worked and review your training history.",
    "f5": "Recovery and well-being",
    "d5": "Include mobility, stretching, yoga, cardio and recovery sessions in your training diary.",
    "f6": "Consistency at your own pace",
    "d6": "Review your progress, plan your next sessions and celebrate your achievements.",
    "homeCaption": "Home · Your training in one place",
    "trainCaption": "Workout · Routine, trainer and recovery",
    "hydrationCaption": "Hydration · Your daily goal and progress",
    "progressCaption": "Progress · Body metrics and muscles worked",
    "homeAlt": "AKAIHANA FITNESS home screen",
    "trainAlt": "Workout and recovery screen with the weekly routine",
    "hydrationAlt": "Water tracking screen showing progress toward the goal",
    "progressAlt": "Progress screen showing body metrics and muscle map"
  }
};
    dictionary.fitness = fitnessCopy[locale];
    dictionary.categories = dictionary.categories.map(category => category.id === "custom-creations"
      ? {id:"akaihana-fitness", label:"AKAIHANA FITNESS"} : category);
    gallery.items = gallery.items.filter(item => item.categoryId !== "custom-creations" && item.categoryId !== "akaihana-fitness");
    gallery.items.push({
      id:"AF-000",title:"AKAIHANA FITNESS",categoryId:"akaihana-fitness",category:"AKAIHANA FITNESS",isCover:true,
      style:locale === "es" ? "App de entrenamiento personalizada" : "Personalised training app",
      shortDescription:dictionary.fitness.lead,description:dictionary.fitness.sublead,
      tags:["Fitness","Training","AKAIHANA"],
      image:{src:"./assets/fitness/cover.webp",width:874,height:875,alt:"AKAI HANA FITNESS"}
    });

    // A compact, curated front page. Archived artwork remains in the source files.
    const es = locale === "es";
    const customLabel = es ? "Personalizaciones" : "Personalised Art";
    const customDescription = es
      ? "Conviértete en protagonista de tu propio universo, recupera recuerdos y crea arte a tu medida."
      : "Become the star of your own universe, restore memories and create bespoke art.";
    dictionary.categories = [
      { id: "akaihana-fitness", label: "AKAIHANA FITNESS" },
      { id: "personalised-art", label: customLabel },
      { id: "cinema-art", label: es ? "Arte cinematográfico" : "Cinematic Art" },
      { id: "custom-software", label: es ? "Programación personalizada" : "Custom Software" },
      { id: "illustrations", label: es ? "Ilustraciones" : "Illustrations" },
      { id: "brand-design", label: "Brand Design" },
      { id: "world-symbols", label: text.worldLabel },
      { id: "discord-themes", label: "Discord Themes" }
    ];
    const personalCoverArt = gallery.items.find(item => item.id === "WP-000");
    const brand = gallery.items.find(item => item.id === "TD-006");
    if (brand) {
      brand.style = es ? "Logotipos, identidad visual y ropa personalizada" : "Logos, visual identity and custom apparel";
      brand.shortDescription = es
        ? "Del logo original de AKAIHANA a conceptos de ropa para el gimnasio."
        : "From the original AKAIHANA logo to gym apparel concepts.";
    }
    const personalCover = {
      id: "PE-000", title: customLabel, category: customLabel, categoryId: "personalised-art", isCover: true,
      style: es ? "Personajes, recuerdos y arte a medida" : "Characters, memories and bespoke artwork",
      shortDescription: customDescription, description: customDescription,
      tags: [], image: { ...personalCoverArt.image }
    };
    const brandLogo = {
      id: "BD-LOGO", title: es ? "El logo de AKAIHANA" : "The AKAIHANA Logo",
      category: "Brand Design", categoryId: "brand-design",
      style: es ? "Identidad visual propia" : "Original visual identity",
      shortDescription: es ? "La flor roja, el círculo dorado y el sello que identifican al estudio." : "The red flower, gold circle and seal that identify the studio.",
      description: es ? "El logotipo original de AKAIHANA Studio, diseñado por Lia." : "The original AKAIHANA Studio logo, designed by Lia.",
      tags: ["AKAIHANA"],
      image: { src: "./assets/logo/akai-hana-logo.svg", alt: "AKAIHANA Studio", width: 900, height: 520 }
    };
    const illustrationLabel = es ? "Ilustraciones" : "Illustrations";
    const illustrationProjects = gallery.items.filter(item => ["anime","illustrations","wallpapers"].includes(item.categoryId) && !["WP-000","WP-001"].includes(item.id)).map(item => ({...item, category: illustrationLabel, categoryId: "illustrations", isCover: false}));
    const illustrationCover = {
      id:"ILLUSTRATIONS-000", title:illustrationLabel, category:illustrationLabel, categoryId:"illustrations", isCover:true, overviewHidden:true,
      style:es ? "Anime, cuadros y fondos de pantalla" : "Anime, framed artwork and wallpapers",
      shortDescription:es ? "Una colección de ilustraciones y fondos de pantalla." : "A collection of illustrations and wallpapers.",
      tags:[], image:{...gallery.items.find(item => item.id === "IL-002").image}
    };
    const sectionCard = (id, label, style, shortDescription, image, targetCategory) => ({
      id, title: label, category: customLabel, categoryId: "personalised-art",
      layout: "standard", style, shortDescription, description: shortDescription,
      tags: [], image, targetCategory
    });
    const cinemaCard = sectionCard("PE-CINEMA", es ? "Arte cinematográfico" : "Cinematic Art",
      es ? "Retratos personalizados, cine y moda" : "Personalised portraits, cinema and fashion",
      es ? "Tu historia en un universo que admiras." : "Your story in a world you admire.",
      {src:"./assets/personalisation/card-cinema.webp",width:1672,height:941,alt:"Akai Hana"}, "cinema-art");
    const softwareCard = sectionCard("PE-SOFTWARE", es ? "Programación personalizada" : "Custom Software",
      es ? "Software de gestión a medida" : "Bespoke business software",
      es ? "Soluciones adaptadas a tu actividad." : "Software tailored to your business.",
      {src:"./assets/personalisation/card-software.webp",width:1672,height:941,alt:es?"Gestión Autónomo AKAIHANA · imagen ilustrativa":"AKAIHANA Business Management · illustrative image"}, "custom-software");
    const illustrationCard = sectionCard("PE-ILLUSTRATIONS", illustrationLabel,
      es ? "Anime, cuadros y fondos de pantalla" : "Anime, framed artwork and wallpapers",
      es ? "Todas nuestras ilustraciones en una colección." : "All our illustrations in one collection.",
      {...gallery.items.find(item => item.id === "WP-004").image}, "illustrations");
    const sakura = {
      id: "WP-SAKURA", title: "Sakura", category: "Discord Themes", categoryId: "discord-themes",
      layout: "feature", collectionLabel: es ? "Tema personalizado para Discord" : "Custom Discord theme",
      style: es ? "Flores de cerezo y luna rosa" : "Cherry blossoms and a pink moon",
      shortDescription: es
        ? "Flores de cerezo y una luna rosa enmarcan el chat de Akai Hana."
        : "Cherry blossoms and a pink moon frame the Akai Hana chat.",
      description: es
        ? "Así se ve Sakura en el Discord de Akai Hana. Tú eliges qué quieres ver de fondo y yo lo convierto en un tema que deje respirar el chat."
        : "This is Sakura in the Akai Hana Discord. Choose what goes in your background, and I’ll turn it into a theme that gives the chat room to breathe.",
      uses: es ? "Diseño no oficial para escritorio." : "Unofficial desktop theme.",
      tags: ["Discord", "Sakura"],
      originalImage: {src: "./assets/images/gallery/sakura-original.webp", width:1672, height:941, alt: es ? "Fondo original de Sakura" : "Original Sakura wallpaper"},
      image: {
        src: "./assets/images/gallery/sakura-discord-full.webp", width: 1293, height: 708,
        alt: es ? "Captura del canal Chat de Akai Hana en Discord con flores de cerezo y luna rosa."
                : "Screenshot of Akai Hana’s Chat channel in Discord with cherry blossoms and a pink moon."
      }
    };
    const drake = gallery.items.find(item => item.id === "WP-001");
    const discordCover = {
      id: "DC-THEMES", title: "Discord Themes", category: customLabel, categoryId: "personalised-art",
      layout: "standard", style: es ? "Temas personalizados" : "Custom themes",
      shortDescription: es ? "Explora Golden Drake y Sakura." : "Explore Golden Drake and Sakura.",
      description: es ? "Elige tu propio fondo para Discord." : "Choose your own Discord background.",
      tags: ["Discord"], targetCategory: "discord-themes", image: {...(drake?.image || sakura.image)}
    };
    const fitness = gallery.items.find(item => item.id === "AF-000");
    gallery.items = [
      fitness, personalCover, brand, { ...worldCover, overviewHidden: true },
      cinemaCard, softwareCard, illustrationCard, discordCover, illustrationCover, ...illustrationProjects, brandLogo,
      ...(drake ? [{...drake, category: "Discord Themes", categoryId: "discord-themes", isCover: false, originalImage: {src: "./assets/images/gallery/golden-drake-original.webp", width:1672, height:941, alt: es ? "Fondo original de Golden Drake" : "Original Golden Drake wallpaper"}}] : []), sakura,
      ...gallery.items.filter(item => item.categoryId === "brand-design" && item.id !== "BD-003" && item.id !== "TD-006"),
      ...worldProjects
    ].filter(Boolean);
    gallery.hideDuplicateFilters = true;
    gallery.eyebrow = "AKAIHANA STUDIO";
    gallery.body = es
      ? "Proyectos propios y diseño a medida."
      : "Original projects and bespoke design.";
    gallery.accent = "";
    gallery.studioNote = { ...gallery.studioNote, title: "", body: "", disclaimer: "" };
    gallery.notice = { ...gallery.notice, title: "", body: "" };

    return dictionary;
  }

  window.AKAI_HANA_RESTRUCTURE_GALLERY = applyGalleryRestructure;

  for (const locale of ["es", "en"]) {
    applyGalleryRestructure(locales[locale], locale);
  }
})();
