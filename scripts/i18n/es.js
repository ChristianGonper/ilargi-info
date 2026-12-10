export const es = {
  lang: "es",
  meta: {
    title: "ILARGI — Analizador Lunar Interactivo de Radiancia, Geometría e Intervisibilidad",
    description:
      "Página pública de presentación de ILARGI, proyecto del NASA Space Apps Challenge 2026 que combina efemérides SPICE y topografía lunar LOLA para análisis de misión y divulgación educativa.",
  },
  ui: {
    skipLink: "Ir al contenido principal",
    brandMeta: "NASA Space Apps Challenge 2026",
    openApp: "Abrir aplicación",
    watchDemo: "Ver vídeo demo",
    viewSource: "Código fuente",
    outlineTitle: "Índice del proyecto",
    mobileTocLabel: "Ir a una sección",
    zoomHint: "Clic para ampliar",
    closeLightbox: "Cerrar",
    prevImage: "Anterior",
    nextImage: "Siguiente",
    openOnYoutube: "Ver en YouTube ↗",
    publicArchiveNote:
      "Versión pública de nuestra ficha del NASA Space Apps Challenge 2026 para que cualquier persona pueda conocer ILARGI sin iniciar sesión en Space Apps.",
  },
  hero: {
    eyebrow: "NASA Space Apps Challenge 2026 · Lunar Landing Site Navigator",
    title: "ILARGI",
    fullName: "Interactive Lunar Analyzer for Radiance, Geometry, and Intervisibility",
    subtitle:
      "Plataforma interactiva de exploración lunar que une análisis de misión de alta precisión (SPICE + LOLA) con un entorno educativo inmersivo y un minijuego de alunizaje.",
    telemetry: [
      { label: "Motor de efemérides", value: "NAIF SPICE (DE440s)" },
      { label: "Topografía", value: "LRO LOLA DEM" },
      { label: "Delta vs. JPL Horizons", value: "< 0,00122 arcseg" },
      { label: "Experiencias", value: "Análisis de Misión + Educación" },
    ],
    mascotCaption:
      "Ilargi («Luna» en euskera) es nuestra mascota, creada a partir de una fotografía real de la Luna tomada por un miembro del equipo.",
    heroImageAlt: "Pantalla inicial de la aplicación web ILARGI mostrando el globo lunar y el selector de experiencias",
  },
  challenge: {
    kicker: "El reto",
    title: "Lunar Landing Site Navigator",
    body: "Las misiones al polo sur de la Luna afrontan restricciones extremas de iluminación y comunicaciones, y su planificación exige una coordinación estrecha entre equipos científicos y de ingeniería. Aunque existen herramientas para determinar la posición del Sol y la Tierra desde sitios candidatos, sus interfaces complejas dificultan evaluar la información clave con agilidad. El reto consistía en crear una herramienta intuitiva que permita a planificadores de misión, docentes y público general comparar sitios de alunizaje y fechas rápidamente, visualizando la posición del Sol y la Tierra respecto al horizonte para evaluar la generación de energía y las ventanas de comunicación directa con la Tierra.",
  },
  outline: [
    { id: "summary", label: "Resumen" },
    { id: "demo", label: "Demostración" },
    { id: "details", label: "Detalles del proyecto" },
    { id: "detail-0", label: "0. Código fuente", sub: true },
    { id: "detail-1", label: "1. ¿Qué hace?", sub: true },
    { id: "detail-2", label: "2. ¿Cómo funciona?", sub: true },
    { id: "detail-3", label: "3. ¿Qué beneficios aporta?", sub: true },
    { id: "detail-4", label: "4. Impacto esperado", sub: true },
    { id: "detail-5", label: "5. Herramientas y arquitectura", sub: true },
    { id: "detail-6", label: "6. Uso de Super Inteligencia (SI)", sub: true },
    { id: "detail-7", label: "7. Validación con Horizons", sub: true },
    { id: "detail-8", label: "8. Mejoras futuras", sub: true },
    { id: "nasa-data", label: "Datos de la NASA" },
    { id: "partner-data", label: "Socios y otras fuentes" },
  ],
  summary: {
    kicker: "Visión general",
    title: "Resumen",
    paragraphs: [
      "ILARGI (que significa «Luna» en euskera) es una aplicación interactiva diseñada como herramienta útil tanto para el mundo de la ingeniería como para el educativo, los dos pilares más importantes para el presente y el futuro de la exploración espacial. Nuestra idea es unir ambos mundos en un mismo espacio: ILARGI.",
      "La rama científica de la aplicación no pretende sustituir a las herramientas más avanzadas que utilizan a diario los planificadores de misión. En su lugar, actúa como una herramienta de apoyo rápida que permite visualizar y comparar fácilmente distintos sitios de alunizaje (L/S), ofreciendo datos precisos sobre sus ventanas de iluminación solar y comunicaciones, entre otros parámetros. Que no busque sustituirlas no significa que sus simulaciones sean imprecisas: como equipo creemos que no hay margen para comprometer el rigor, por lo que utilizamos efemérides SPICE y datos LOLA para simular las condiciones de cada punto de la Luna con la máxima fidelidad posible.",
      "La rama educativa, por su parte, ha recibido la misma atención que la científica, si no más. Su objetivo es cultivar la curiosidad de las próximas generaciones mediante una experiencia interactiva y atractiva. Docentes de todo el mundo pueden utilizarla como complemento en el aula y las familias también pueden explorarla en casa. Es sencilla de usar y puede despertar una nueva vocación en una futura astrofísica o ser el primer paso de un futuro astronauta. Además, como gancho, incluye un minijuego que sirve como introducción amena a la Luna y a la física espacial.",
    ],
    pillars: [
      {
        tag: "01 · Ingeniería",
        title: "Análisis de Misión",
        description:
          "Compara sitios predefinidos de la NASA o coordenadas personalizadas con efemérides SPICE, horizontes LOLA, ventanas de Sol y Tierra, eclipses, incidencia solar y capas de recursos LP-GRS/WEH.",
      },
      {
        tag: "02 · Divulgación",
        title: "Explora con ILARGI",
        description:
          "Fases lunares en 3D, visualización orbital simultánea Sol–Tierra–Luna, capa de hielo de agua, curiosidades guiadas por la mascota, detalles del módulo IM-1 Odysseus y un minijuego de alunizaje.",
      },
    ],
  },
  demo: {
    kicker: "Recorrido y aplicación en vivo",
    title: "Demostración del proyecto",
    videoCaption: "Vídeo oficial de presentación de ILARGI — NASA Space Apps Challenge 2026.",
    liveAppNote:
      "Prueba la aplicación web interactiva directamente en tu navegador en ilargi.pages.dev.",
  },
  details: {
    kicker: "En profundidad",
    title: "Detalles del proyecto",
    s0: {
      index: "00",
      title: "Código fuente",
      body: "Puedes explorar el código fuente completo desarrollado para el proyecto en nuestro repositorio de GitHub:",
    },
    s1: {
      index: "01",
      title: "¿Qué hace?",
      intro:
        "Dividimos esta explicación en dos bloques: Análisis de Misión (M/A) y la experiencia Educativa.",
      maParagraphs: [
        "En Análisis de Misión (M/A), el usuario dispone de tres opciones: cargar un sitio de alunizaje (L/S) preexistente de misiones anteriores de la NASA, recuperar una búsqueda previa o iniciar una nueva. Para una búsqueda nueva, introduce la posición del sitio en coordenadas esféricas (lat, lon, z), donde z es la altura sobre la superficie lunar esférica, además de las fechas de inicio y fin (duración) y el paso temporal para el cálculo de efemérides.",
        "Con esa información se simulan las trayectorias aparentes del Sol y la Tierra y se obtienen parámetros clave: las ventanas de luz solar y visibilidad terrestre; el porcentaje de tiempo con visibilidad combinada de Sol y Tierra; la duración de los intervalos nocturnos destacando la noche más larga; los eclipses con sus marcas de tiempo y el porcentaje del disco solar cubierto; el ángulo de incidencia solar (esencial para el balance energético de los paneles); y la estimación de recursos lunares en un entorno de 150 × 150 km alrededor del sitio.",
        "Además, el usuario puede activar o desactivar capas de recursos lunares sobre el globo, incluyendo Hidrógeno Equivalente en Agua (WEH), Aluminio (Al), Calcio (Ca), Óxido de hierro(II) (FeO) y Torio (Th).",
      ],
      maFigures: [
        {
          key: "maOverview",
          alt: "Gráficas comparativas de Análisis de Misión mostrando perfiles de horizonte acimut-elevación y evolución temporal",
          caption:
            "Análisis de Misión — Diagramas apilados de acimut–elevación con horizonte LOLA y evolución temporal de Sol y Tierra comparando dos puntos del polo sur.",
        },
        {
          key: "maPlots",
          alt: "Métricas detalladas de Análisis de Misión con ventanas de visibilidad, eclipses y estimaciones regionales de recursos",
          caption:
            "Análisis de Misión — Resumen de visibilidad, duración de periodos oscuros, incidencia solar, eclipses y abundancias regionales LP-GRS/WEH.",
        },
      ],
      maGlobeFigure: {
        key: "maGlobe",
        alt: "Globo lunar 3D en Análisis de Misión con selección de sitios de alunizaje y capas geoquímicas",
        caption:
          "Globo lunar 3D — Selección interactiva de puntos de alunizaje con capas activables de WEH, Al, Ca, FeO y Th.",
      },
      eduParagraphs: [
        "La sección Educativa ofrece funcionalidades simplificadas centradas en sitios emblemáticos de la superficie lunar. Está pensada tanto como herramienta de apoyo en el aula como para explorar por cuenta propia. Sus dos simulaciones principales muestran la iluminación lunar (fases de la Luna) y la órbita simultánea de la Luna alrededor de la Tierra y del Sol.",
        "También incluye una capa activable de Hidrógeno Equivalente en Agua (WEH) para descubrir dónde se concentra el agua en la Luna.",
        "Los más jóvenes pueden explorar una sección de «¿Sabías que...?» con Ilargi, nuestra mascota, que cuenta curiosidades sobre la Luna. Además, hemos incluido información sobre módulos de alunizaje (basada en el IM-1 Odysseus) para estudiantes de mayor edad que quieran profundizar.",
        "Por último, incorporamos un minijuego de alunizaje en el que se elige un sitio y se pilota el descenso hasta la superficie. Al lograr un alunizaje exitoso, se desbloquea información interesante sobre ese lugar.",
      ],
      eduFigures: [
        {
          key: "education",
          alt: "Modo Educativo de ILARGI mostrando el globo lunar 3D, las fases, la vista orbital y curiosidades de la mascota",
          caption:
            "Modo Educativo — Exploración guiada con Ilargi, ciclo sinódico de fases, vista orbital de tres cuerpos y capa de agua.",
        },
        {
          key: "landingGame",
          alt: "Minijuego de alunizaje de ILARGI mostrando la física de descenso y control de aterrizaje",
          caption:
            "Minijuego de alunizaje — Física de descenso y aterrizaje en tiempo real sobre Canvas 2D que desbloquea datos reales de cada sitio.",
        },
      ],
    },
    s2: {
      index: "02",
      title: "¿Cómo funciona?",
      paragraphs: [
        "La columna vertebral física de ILARGI funciona del siguiente modo. Utilizamos datos de efemérides de NAIF SPICE para calcular con precisión las trayectorias aparentes de la Tierra y el Sol vistas desde el punto de alunizaje sobre la superficie lunar durante un intervalo determinado. Desde un sistema de referencia local Este-Norte-Arriba (ENU) situado en el sitio, aplicamos una máscara de horizonte generada a partir de los modelos digitales de elevación de LOLA para determinar los instantes exactos de ortos y ocasos solares y terrestres; con las posiciones en el cielo de ambos cuerpos detectamos también cuándo la Tierra oculta al Sol (eclipses).",
        "Este mismo motor científico alimenta tanto el Análisis de Misión como la sección Educativa, de modo que las simulaciones que exploran los estudiantes se basan exactamente en las mismas efemérides SPICE y datos LOLA que el modo técnico.",
      ],
      diagram: {
        key: "horizonDiagram",
        alt: "Diagrama técnico que ilustra la máscara de horizonte lunar desde LOLA y las fracciones visibles del disco solar y terrestre",
        caption:
          "Geometría del horizonte y disco visible — Cómo proyecta ILARGI la elevación LOLA sobre la curvatura lunar en el marco local ENU para calcular ocultaciones y eclipses.",
      },
    },
    s3: {
      index: "03",
      title: "¿Qué beneficios aporta?",
      paragraphs: [
        "ILARGI actúa como una aplicación web de apoyo ágil a la que los planificadores de misión pueden recurrir para visualizar rápidamente los aspectos clave de una futura misión lunar. Sirve tanto para confirmar la viabilidad de una zona candidata como para comparar en segundos dos o más sitios propuestos y sus características más determinantes.",
        "Nuestro otro gran objetivo es encender la chispa de la curiosidad en niñas y niños mediante el aprendizaje interactivo. Pensamos en un docente que quiere explicar la Luna y encuentra herramientas o demasiado complejas o demasiado básicas: ILARGI abarca un rango de edades amplio, con contenidos accesibles para primaria y profundidad técnica para secundaria y bachillerato.",
      ],
    },
    s4: {
      index: "04",
      title: "¿Cuál es el impacto esperado del proyecto?",
      paragraphs: [
        "En Análisis de Misión, la herramienta permite descartar tempranamente ubicaciones inviables y concentrar el estudio detallado en las más prometedoras, ahorrando tiempo y recursos en las fases iniciales. Reunir iluminación, ventanas de comunicación, eclipses y recursos cercanos en un único lugar facilita entender las condiciones de un sitio de un vistazo —sin configurar programas complejos para cada consulta— y justificar por qué una alternativa es mejor que otra.",
        "Esto reduce la barrera de entrada en los estudios preliminares de sitios de alunizaje y facilita compartir resultados dentro de equipos multidisciplinares, incluso con perfiles que no son especialistas en mecánica orbital. A largo plazo, aspiramos a que ILARGI sea un primer paso habitual antes de recurrir a suites de diseño de misión más pesadas.",
        "Nuestro segundo objetivo es impactar en quienes planificarán las misiones del mañana. Muchos tendrán su primer contacto memorable con la Luna en un aula: al experimentar con las fases, la presencia de agua o cómo aterriza un módulo, descubren que las mismas ideas que impulsan una misión real están a su alcance.",
        "Unir ambos mundos en la misma aplicación permite que el interés de uno alimente al otro.",
      ],
    },
    s5: {
      index: "05",
      title: "Herramientas, lenguajes y arquitectura",
      paragraphs: [
        "La forma más clara de explicar las herramientas detrás de ILARGI es seguir el recorrido del dato, desde la Luna hasta la pantalla del usuario.",
        "Todo comienza en el motor científico, escrito en Python (3.13). Para conocer la posición del Sol, la Tierra y la Luna usamos SpiceyPy —el wrapper de Python para NAIF SPICE de la NASA—, que aporta efemérides de alta precisión, correcciones de tiempo de luz y aberración, y marcos de referencia lunares. Para modelar cómo el relieve bloquea el cielo desde un sitio, leemos los modelos de elevación LOLA con Rasterio y los proyectamos con PyProj. NumPy traza el horizonte sobre la curvatura lunar y calcula la fracción visible o eclipsada de los discos del Sol y la Tierra, mientras Pandas gestiona las series temporales y los conjuntos geoquímicos. Matplotlib junto con SciPy permiten exportar figuras estáticas del terreno.",
        "Estos resultados llegan al navegador mediante una API REST construida con FastAPI y servida con Uvicorn, con Pydantic validando cada petición para garantizar la coherencia científica.",
        "En el cliente, la aplicación está desarrollada en TypeScript con React, HTML5 y CSS3 para el panel de Análisis de Misión, el entorno educativo y el minijuego. Three.js (WebGL) renderiza el globo lunar en 3D con relieve real, iluminación solar y terrestre, órbitas y modelos de naves. Plotly.js dibuja las gráficas científicas interactivas (elevación en el tiempo, perfiles de horizonte y trayectorias celestes) y la API nativa Canvas 2D ejecuta en tiempo real la física de descenso y aterrizaje del minijuego. Lucide React aporta la iconografía y Vite compila y empaqueta el frontend.",
        "Detrás del flujo de datos, Git y GitHub gestionan el control de versiones, uv administra los paquetes Python y npm (Node.js) los del frontend. Las pruebas automatizadas con pytest y tsx verifican el código, mientras Ruff y Prettier mantienen el formato mediante pre-commit. Los resultados finales se validan frente a la API de JPL Horizons.",
        "El apartado visual también fue obra del equipo: nuestra mascota Ilargi nació de una foto de la Luna tomada por un miembro del equipo y editada en Canva, y el vídeo del proyecto se editó con iMovie y DaVinci Resolve.",
      ],
      stackGroups: [
        {
          title: "Motor científico",
          items: ["Python 3.13", "SpiceyPy / NAIF SPICE", "Rasterio", "PyProj", "NumPy", "Pandas", "SciPy", "Matplotlib"],
        },
        {
          title: "API y despliegue",
          items: ["FastAPI", "Uvicorn", "Pydantic", "Cloud Run"],
        },
        {
          title: "Frontend interactivo",
          items: ["TypeScript", "React", "Three.js (WebGL)", "Plotly.js", "Canvas 2D", "Vite", "Lucide React", "Cloudflare Pages"],
        },
        {
          title: "Calidad y validación",
          items: ["JPL Horizons API", "pytest", "tsx", "Ruff", "Prettier", "pre-commit", "uv", "Git / GitHub"],
        },
      ],
      diagram: {
        key: "architecture",
        alt: "Diagrama de arquitectura del sistema y estados de ILARGI desde SPICE y LOLA hasta React y Three.js",
        caption:
          "Arquitectura del sistema y estados — Flujo completo de datos desde los kernels NAIF SPICE y los DEM de LOLA a través de FastAPI hasta el cliente web.",
      },
    },
    s6: {
      index: "06",
      title: "¿Cómo usamos la Super Inteligencia (SI)?",
      paragraphs: [
        "Durante todo el desarrollo de ILARGI empleamos herramientas de Super Inteligencia (SI), principalmente como agentes que nos ayudaron a escribir el código. Modelos de las familias Gemini, GPT y Grok trabajaron dentro de T3 Code —un entorno de desarrollo agéntico (ADE)—, mientras Cursor se utilizó como editor para inspeccionar los cambios realizados. Para acelerar el desarrollo, empleamos distintos Git worktrees de modo que varios agentes trabajasen en paralelo en pull requests independientes.",
        "Para garantizar la fiabilidad aplicamos revisión por pares entre modelos: el trabajo de cada agente era revisado por otros dos modelos, que además controlaban el navegador para comprobar el resultado directamente en la aplicación. Además de programar, los agentes descargaron los datos desde sus fuentes oficiales conservando siempre la trazabilidad hasta el origen.",
        "También utilizamos Claude para búsqueda de información y Hex, una herramienta local de voz a texto de Anomaly, para comunicarnos por voz con los agentes en lugar de teclear cada instrucción.",
        "Aunque los agentes de SI colaboraron en el código, cada decisión del proyecto fue tomada por el equipo: definimos qué implementar y en qué orden, revisamos la corrección de la física añadida, iteramos sobre la interfaz hasta que encajó con nuestra visión y diseñamos la mecánica del minijuego. En resumen, todas las decisiones fuera del código interno fueron tomadas por el equipo.",
      ],
    },
    s7: {
      index: "07",
      title: "¿Cómo validamos los resultados?",
      paragraphs: [
        "Convencidos de que no se puede comprometer la precisión, contrastamos los cálculos de efemérides de ILARGI con JPL Horizons, el servicio de efemérides de la NASA usado como referencia en toda la comunidad espacial.",
        "Consultamos a Horizons las posiciones aparentes del Sol y la Tierra vistas desde tres puntos de la superficie lunar —ecuador, latitud media y región polar— y las comparamos con las de ILARGI bajo exactamente las mismas condiciones: Luna esférica de 1.737,4 km de radio, mismas correcciones de tiempo de luz y aberración, y sin atmósfera.",
        "Estos casos forman parte de nuestra batería de pruebas automatizadas para ejecutarse de nuevo tras cada cambio en el código.",
      ],
      metrics: [
        {
          label: "Diferencia posición Tierra",
          value: "2,45 – 2,47 m",
          note: "A ~384.000 km de distancia",
          tone: "is-earth",
        },
        {
          label: "Diferencia posición Sol",
          value: "9,26 – 9,35 m",
          note: "A ~150 millones de km de distancia",
          tone: "is-solar",
        },
        {
          label: "Error acimut / elevación",
          value: "≤ 0,00122″",
          note: "Menos de una millonésima del disco solar (~1.900″)",
          tone: "is-accent",
        },
      ],
      caveat:
        "Nota técnica: Horizons emplea las efemérides DE441 mientras que ILARGI utiliza DE440s, ambas de la misma familia de modelos del JPL. Esta comparativa confirma la corrección de nuestra implementación de SPICE y transformaciones de referencia, más que constituir una medida observacional independiente.",
    },
    s8: {
      index: "08",
      title: "¿Qué mejoraríamos con más tiempo?",
      intro:
        "Ideas y ampliaciones que diseñamos para Análisis de Misión, el Modo Educativo y el Minijuego que abordaríamos a continuación:",
      roadmap: [
        {
          title: "Análisis de Misión",
          paragraphs: [
            "Estaciones de la Deep Space Network (DSN): incorporar la ubicación de los 3 complejos DSN para calcular las ventanas de comunicación del sitio e indicar qué estación tiene visibilidad directa en cada instante.",
            "Generador de sitios alternativos: cuando una misión se retrasa, buscar automáticamente en un radio de X km alternativas similares o mejores para el nuevo rango de fechas mediante una función ponderada (propia o personalizable por el usuario) que puntúe los candidatos del 1 al 10.",
          ],
        },
        {
          title: "Modo Educativo",
          paragraphs: [
            "Enriquecer la vista inicial del mapa lunar global mostrando los nombres de los principales cráteres.",
            "Añadir un botón «Saber más» en las tarjetas contextuales de Ilargi: información concisa y accesible de entrada, con contexto científico más profundo a un clic para mentes curiosas.",
            "Incorporar perfiles de futuras misiones lunares —como el programa Artemis de la NASA, VIPER y los aterrizadores comerciales CLPS— detallando agencia, calendario, instrumentación y experimentos ISRU, además de sumar esos destinos al minijuego.",
          ],
        },
        {
          title: "Minijuego de alunizaje",
          paragraphs: [
            "Continuar la historia tras el alunizaje con una fase de construcción de base lunar para presentar los distintos recursos de la Luna —junto con un guiño a un elemento radiactivo ficticio, el «Hamburgurium»— cuyo objetivo final sería fabricar una hamburguesa lunar.",
          ],
        },
      ],
    },
  },
  references: {
    nasaKicker: "Conjuntos de datos oficiales",
    nasaTitle: "Datos de la NASA",
    partnerKicker: "Literatura científica y estándares",
    partnerTitle: "Agencias socias y otros datos",
  },
  footer: {
    aboutHeading: "Acerca de ILARGI",
    aboutText:
      "Creado para el NASA Space Apps Challenge 2026 (Lunar Landing Site Navigator). Esta web estática ofrece acceso público permanente a la documentación, capturas y referencias científicas del proyecto.",
    linksHeading: "Enlaces del proyecto",
    eventHeading: "Contexto",
    eventText:
      "Mantenida en un repositorio independiente del código principal en evaluación para que visitantes, docentes y evaluadores puedan explorar la ficha libremente.",
    copyright: "Equipo ILARGI · NASA Space Apps Challenge 2026",
  },
};
