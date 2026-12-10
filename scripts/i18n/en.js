export const en = {
  lang: "en",
  meta: {
    title: "ILARGI — Interactive Lunar Analyzer for Radiance, Geometry, and Intervisibility",
    description:
      "Public showcase of ILARGI, a NASA Space Apps Challenge 2026 project combining SPICE ephemerides and LOLA lunar topography for mission analysis and interactive space education.",
  },
  ui: {
    skipLink: "Skip to main content",
    brandMeta: "NASA Space Apps Challenge 2026",
    openApp: "Launch Live App",
    watchDemo: "Watch Demo Video",
    viewSource: "Source Code",
    outlineTitle: "Project Outline",
    mobileTocLabel: "Jump to section",
    zoomHint: "Click to expand",
    closeLightbox: "Close",
    prevImage: "Previous",
    nextImage: "Next",
    openOnYoutube: "Watch on YouTube ↗",
    publicArchiveNote:
      "Public mirror of our NASA Space Apps Challenge 2026 project submission so anyone can explore ILARGI without a Space Apps login.",
  },
  hero: {
    eyebrow: "NASA Space Apps Challenge 2026 · Lunar Landing Site Navigator",
    title: "ILARGI",
    fullName: "Interactive Lunar Analyzer for Radiance, Geometry, and Intervisibility",
    subtitle:
      "An interactive lunar exploration platform uniting high-precision SPICE + LOLA mission analysis with an engaging educational workspace and lunar landing minigame.",
    telemetry: [
      { label: "Ephemeris Engine", value: "NAIF SPICE (DE440s)" },
      { label: "Topography", value: "LRO LOLA DEM" },
      { label: "JPL Horizons Delta", value: "< 0.00122 arcsec" },
      { label: "Experiences", value: "Mission Analysis + Education" },
    ],
    mascotCaption:
      "Ilargi (“Moon” in Basque) is our mascot, crafted from a real photograph of the Moon taken by a team member.",
    heroImageAlt: "ILARGI web application home screen showing the lunar globe and dual experience selector",
  },
  challenge: {
    kicker: "The Challenge",
    title: "Lunar Landing Site Navigator",
    body: "Missions to the Moon’s south pole face extreme lighting and communication constraints, and planning them takes careful coordination between science and engineering teams. Tools for determining Sun and Earth positions at candidate landing sites exist, but their complicated interfaces make it difficult to evaluate critical information with efficiency. Our challenge was to create an intuitive tool or application that lets mission planners, educators, and the public compare landing sites and dates quickly, visualizing Sun and Earth positions relative to the horizon to assess power generation potential and direct-to-Earth communication windows.",
  },
  outline: [
    { id: "summary", label: "Summary" },
    { id: "demo", label: "Project Demonstration" },
    { id: "details", label: "Project Details" },
    { id: "detail-0", label: "0. Source Code", sub: true },
    { id: "detail-1", label: "1. What does it do?", sub: true },
    { id: "detail-2", label: "2. How does it work?", sub: true },
    { id: "detail-3", label: "3. What benefits does it have?", sub: true },
    { id: "detail-4", label: "4. Intended impact", sub: true },
    { id: "detail-5", label: "5. Tools & tech stack", sub: true },
    { id: "detail-6", label: "6. Super Intelligence (SI)", sub: true },
    { id: "detail-7", label: "7. Validation against Horizons", sub: true },
    { id: "detail-8", label: "8. Future improvements", sub: true },
    { id: "nasa-data", label: "NASA Data" },
    { id: "partner-data", label: "Partner & Other Data" },
  ],
  summary: {
    kicker: "Overview",
    title: "Summary",
    paragraphs: [
      "ILARGI (meaning “Moon” in Basque) is an interactive app designed to be a useful tool for both the engineering and educational worlds, the two most important pillars for the present and future of space exploration. Our idea is to merge both worlds in the same space: ILARGI.",
      "The science branch of our app does not aim to substitute the more advanced tools that mission planners have and use daily. Instead, it is a quick support tool that allows easy visualization and comparison of different landing sites (L/S), providing accurate data on, among other things, their sunlight and communication windows. Although it is not meant as a substitute, that does not mean its simulations are inexact: as a team, we believe there is no room for compromising precision, so we use ephemeris and LOLA data to simulate the conditions of each L/S on the Moon as faithfully as possible.",
      "The educational branch, on the other hand, has been given the same amount of thought as the science branch, if not more. It aims to be a great tool for cultivating the curiosity of future generations, so we made it interactive and engaging for them. Teachers around the world can use it as a classroom complement and parents can use it at home too. It is easy to use and can spark a newfound hobby in a future astrophysicist or be the starting point for a future astronaut. Additionally, as a hook, we have included a minigame that can serve as a simple introduction to the Moon and the space physics world.",
    ],
    pillars: [
      {
        tag: "01 · Engineering",
        title: "Mission Analysis",
        description:
          "Compare preset NASA sites or custom coordinates with SPICE ephemerides, LOLA terrain horizons, solar/Earth visibility windows, eclipses, incidence angles, and LP-GRS/WEH resource overlays.",
      },
      {
        tag: "02 · Outreach",
        title: "Explore with ILARGI",
        description:
          "Interactive 3D lunar phases, three-body Sun–Earth–Moon orbital view, water-ice layers, mascot-guided facts, IM-1 Odysseus lander notes, and a physics-based Lunar Landing minigame.",
      },
    ],
  },
  demo: {
    kicker: "Walkthrough & Live App",
    title: "Project Demonstration",
    videoCaption: "Official ILARGI walkthrough — NASA Space Apps Challenge 2026.",
    liveAppNote:
      "Try the live interactive web application directly in your browser at ilargi.pages.dev.",
  },
  details: {
    kicker: "Deep Dive",
    title: "Project Details",
    s0: {
      index: "00",
      title: "Source Code",
      body: "You can explore the complete source code built for the project in our GitHub repository:",
    },
    s1: {
      index: "01",
      title: "What does it do?",
      intro:
        "We divide this explanation into two sections: Mission Analysis (M/A) and the Educational experience.",
      maParagraphs: [
        "In Mission Analysis (M/A), the user faces three options: load a preexisting landing site (L/S) from NASA’s previous missions, load a previous search, or make a new search. For a new search, the user enters the position of the L/S in spherical coordinates (lat, lon, z), where z is the height above the spherical lunar surface, along with the beginning and end dates (duration) and the time-step for the ephemeris calculations.",
        "With that information, the Sun’s and Earth’s trajectories are simulated and key parameters of interest are obtained: sunlight and Earth visibility windows; the percentage of time with combined Sun and Earth visibility; the duration of dark intervals, highlighting the longest night; eclipses with timestamps and percentage of the Sun covered; the solar incidence angle (critical for solar array power budgets); and the estimated percentage of lunar resources found in a 150 × 150 km area around the L/S.",
        "Additionally, the user can toggle lunar resource overlays across the Moon, including Water Equivalent Hydrogen (WEH), Aluminum (Al), Calcium (Ca), Iron(II) oxide (FeO), and Thorium (Th).",
      ],
      maFigures: [
        {
          key: "maOverview",
          alt: "Mission Analysis stacked comparison charts showing azimuth-elevation horizon profiles and elevation over time",
          caption:
            "Mission Analysis — Stacked azimuth-elevation horizon diagrams and Sun/Earth elevation over time comparing two lunar south pole sites.",
        },
        {
          key: "maPlots",
          alt: "Mission Analysis detailed metrics, visibility windows, eclipse events, and regional resource estimates",
          caption:
            "Mission Analysis — Visibility summary, dark-interval durations, solar incidence, eclipse tracking, and LP-GRS/WEH regional abundances.",
        },
      ],
      maGlobeFigure: {
        key: "maGlobe",
        alt: "3D lunar globe view in Mission Analysis with landing site selection and geochemical resource layers",
        caption:
          "3D Lunar Globe — Interactive landing site selection with toggleable WEH, Al, Ca, FeO, and Th resource layers.",
      },
      eduParagraphs: [
        "The Educational section offers simplified, approachable functionalities focused on notable landing sites across the Moon’s surface. It is intended both as a classroom support tool and for independent exploration. Its two main simulations visualize lunar illumination (Moon phases) and the Moon’s simultaneous orbit around the Earth and the Sun.",
        "Users can also toggle a Water-Equivalent Hydrogen (WEH) layer to learn about where water ice exists on the Moon.",
        "Kids can explore a “Did you know...?” section guided by Ilargi, our mascot, who shares engaging facts about the Moon. We also included lander details inspired by IM-1 Odysseus for older students who want to go deeper.",
        "Finally, we included a Lunar Landing minigame where players select a landing site and touch down on the lunar surface. After a successful landing, curated information about that site appears.",
      ],
      eduFigures: [
        {
          key: "education",
          alt: "ILARGI Education mode showing the 3D Moon globe, lunar phases, orbital view, and mascot facts",
          caption:
            "Education Mode — Guided exploration with Ilargi, lunar phase illumination, three-body orbital view, and water-ice toggle.",
        },
        {
          key: "landingGame",
          alt: "ILARGI Lunar Landing minigame showing descent physics and touchdown interface",
          caption:
            "Lunar Landing Minigame — Real-time Canvas 2D descent and landing physics unlocking site-specific lunar facts.",
        },
      ],
    },
    s2: {
      index: "02",
      title: "How does it work?",
      paragraphs: [
        "The physics backbone of ILARGI works as follows. We use ephemeris data from NASA’s NAIF SPICE to calculate the precise trajectories followed by the Earth and the Sun as viewed from the landing site on the Moon’s surface during a defined time period. From an East-North-Up (ENU) reference system situated on the landing site, we apply a terrain horizon mask built from LOLA elevation data so we can compute the exact moments of earthsets and sunsets; using the sky positions of both the Earth and the Sun, we also detect when the Earth passes in front of the Sun (solar eclipses).",
        "This same scientific engine powers both Mission Analysis and the Educational section, so the simulations that students explore are grounded in the exact same SPICE ephemerides and LOLA topography used for mission analysis.",
      ],
      diagram: {
        key: "horizonDiagram",
        alt: "Technical diagram illustrating lunar horizon masking from LOLA topography and visible solar/Earth disc fractions",
        caption:
          "Horizon Geometry & Visible Disc — How ILARGI projects LOLA elevation over lunar curvature in the local ENU frame to compute horizon masking and eclipses.",
      },
    },
    s3: {
      index: "03",
      title: "What benefits does it have?",
      paragraphs: [
        "ILARGI serves as a rapid support web app that mission planners can turn to in order to quickly visualize key aspects of a future lunar mission. It helps confirm the suitability of a candidate landing area or rapidly compare two or more proposed landing sites across their most critical illumination and communication characteristics.",
        "Our other core goal is to ignite curiosity in children so they can learn interactively. Imagine a teacher wanting to explain the Moon when most apps online are either too technical or too shallow: ILARGI bridges a wider age group, offering accessible discoveries for primary school learners alongside deeper technical context for high school students.",
      ],
    },
    s4: {
      index: "04",
      title: "What is the intended impact of the project?",
      paragraphs: [
        "In Mission Analysis, ILARGI helps planners discard unsuitable sites early and focus detailed engineering studies on the most promising candidates, saving time and resources during early mission phases. Bringing sunlight, communication windows, eclipses, and nearby resources into one workspace makes it easy to grasp a site’s conditions at a glance—without configuring complex tools for every question—and to justify why one site outperforms another.",
        "This lowers the barrier for early-stage landing site trade studies and makes results easier to share across multidisciplinary teams, including members who are not orbital mechanics specialists. In the long run, we hope ILARGI becomes a habitual first step before heavier mission-design suites are invoked.",
        "Our second goal is to inspire the people who will plan those missions in the future. Many will have their first memorable contact with the Moon in a classroom. By experimenting with Moon phases, lunar water, and landing physics, students discover that the same principles driving real lunar missions are within their reach.",
        "Bringing both worlds into the same app lets the curiosity of one feed the other.",
      ],
    },
    s5: {
      index: "05",
      title: "Tools, languages, and architecture",
      paragraphs: [
        "The easiest way to explain the tools behind ILARGI is to follow the path of the data, from the Moon to the user’s screen.",
        "Everything starts in the scientific engine, written in Python (3.13). To determine where the Sun, the Earth, and the Moon are, we use SpiceyPy—the Python wrapper of NASA’s NAIF SPICE—which provides high-precision ephemerides, light-time and aberration corrections, and lunar reference frames. To determine how terrain blocks the sky from a landing site, we read LOLA elevation models with Rasterio and project them with PyProj. NumPy traces the horizon over lunar curvature and calculates the visible or eclipsed fraction of the Sun and Earth discs, while Pandas manages time series and geochemistry datasets. Matplotlib and SciPy support static terrain figure exports.",
        "Those results reach the browser through a REST API built with FastAPI and served with Uvicorn, with Pydantic validating every request so scientific inputs and outputs stay consistent.",
        "On the client side, the app is written in TypeScript with React, HTML5, and CSS3 for the Mission Analysis workspace, educational experience, and minigame. Three.js (WebGL) renders the 3D lunar globe with relief, illumination, orbits, and spacecraft models. Plotly.js draws interactive scientific charts (elevation over time, horizon profiles, and sky tracks), and the native Canvas 2D API runs the real-time descent physics of the landing minigame. Lucide React supplies iconography and Vite compiles and bundles the frontend.",
        "Behind the pipeline, Git and GitHub handle version control, uv manages Python dependencies, and npm (Node.js) manages web packages. Automated tests with pytest and tsx verify correctness, while Ruff and Prettier enforce formatting via pre-commit hooks. Final ephemeris outputs are validated against the JPL Horizons API.",
        "The visual side was also crafted by the team: our mascot Ilargi was created from a Moon photograph taken by a team member and edited in Canva, and the demonstration video was edited with iMovie and DaVinci Resolve.",
      ],
      stackGroups: [
        {
          title: "Scientific Engine",
          items: ["Python 3.13", "SpiceyPy / NAIF SPICE", "Rasterio", "PyProj", "NumPy", "Pandas", "SciPy", "Matplotlib"],
        },
        {
          title: "API & Transport",
          items: ["FastAPI", "Uvicorn", "Pydantic", "Cloud Run"],
        },
        {
          title: "Interactive Frontend",
          items: ["TypeScript", "React", "Three.js (WebGL)", "Plotly.js", "Canvas 2D", "Vite", "Lucide React", "Cloudflare Pages"],
        },
        {
          title: "Quality & Validation",
          items: ["JPL Horizons API", "pytest", "tsx", "Ruff", "Prettier", "pre-commit", "uv", "Git / GitHub"],
        },
      ],
      diagram: {
        key: "architecture",
        alt: "ILARGI system architecture and state diagram from SPICE and LOLA backend to React and Three.js frontend",
        caption:
          "System Architecture & States — End-to-end data flow from NAIF SPICE kernels and LOLA DEMs through FastAPI to the interactive web client.",
      },
    },
    s6: {
      index: "06",
      title: "How did we use Super Intelligence (SI)?",
      paragraphs: [
        "Throughout the development of ILARGI we used Super Intelligence (SI) tools primarily as coding agents. Models from the Gemini, GPT, and Grok suites worked inside T3 Code—an agentic development environment (ADE)—while Cursor was used to inspect and review their diffs. To accelerate iteration, we used separate Git worktrees so multiple agents could work in parallel on independent pull requests.",
        "To keep quality high, we applied a multi-model peer review workflow: each agent’s changes were reviewed by two other models, which also drove a browser to verify behavior directly in the running app. Beyond writing code, agents downloaded datasets from official sources while preserving provenance so every dataset in ILARGI remains traceable to its origin.",
        "We also used Claude for research queries and Hex, a local speech-to-text tool by Anomaly, to speak directly with our development agents instead of typing everything.",
        "Although SI agents assisted with implementation, every product, scientific, and design decision was made by our team. We defined the roadmap and priorities, verified the physics, iterated on the UI until it matched our vision, and designed the landing minigame mechanics. In short, every decision beyond internal code generation was made by the team.",
      ],
    },
    s7: {
      index: "07",
      title: "How did we validate our results?",
      paragraphs: [
        "Because we believe there is no room for compromising precision, we benchmarked ILARGI’s ephemeris calculations against NASA’s JPL Horizons, the reference online ephemeris service across the space community.",
        "We queried Horizons for apparent Sun and Earth positions as seen from three lunar surface locations—equatorial, mid-latitude, and polar—and compared them against ILARGI. For a fair comparison, both used identical settings: a spherical Moon of radius 1,737.4 km, identical light-time and stellar aberration corrections, and no atmosphere.",
        "These validation cases are integrated directly into our automated test suite so they re-run after every code change.",
      ],
      metrics: [
        {
          label: "Earth Position Delta",
          value: "2.45 – 2.47 m",
          note: "At ~384,000 km distance",
          tone: "is-earth",
        },
        {
          label: "Sun Position Delta",
          value: "9.26 – 9.35 m",
          note: "At ~150 million km distance",
          tone: "is-solar",
        },
        {
          label: "Sky Az / El Error",
          value: "≤ 0.00122″",
          note: "Less than 1/1,000,000 of the Sun’s ~1,900″ disc",
          tone: "is-accent",
        },
      ],
      caveat:
        "Technical note: Horizons uses DE441 while ILARGI uses DE440s, both from the same JPL ephemeris family. This comparison confirms our SPICE implementation and frame transformations are accurate rather than representing an independent observational measurement.",
    },
    s8: {
      index: "08",
      title: "What would we improve with more time?",
      intro:
        "Ideas and extensions we designed for Mission Analysis, Education Mode, and the Lunar Landing minigame that we would build next:",
      roadmap: [
        {
          title: "Mission Analysis",
          paragraphs: [
            "Deep Space Network (DSN) station visibility: incorporate the exact locations of the three DSN complexes to compute site-to-station communication windows and show which ground station has line of sight at any moment.",
            "Alternative landing site generator: when a mission launch is delayed, automatically search within an X km radius for similar or better landing sites over the new date window using a customizable weighted scoring function (1 to 10).",
          ],
        },
        {
          title: "Education Mode",
          paragraphs: [
            "Richer global map overview displaying the names of major lunar craters and landmarks right from the initial view.",
            "Progressive “Learn More” disclosure inside Ilargi’s contextual tips: concise, friendly explanations up front with deeper scientific context one click away.",
            "Upcoming lunar mission profiles—including NASA’s Artemis program, VIPER, and commercial CLPS landers—showing agency, timeline, instrumentation, and ISRU experiments, plus matching landing targets in the minigame.",
          ],
        },
        {
          title: "Lunar Landing Minigame",
          paragraphs: [
            "Expand the story after touchdown into a lunar base-building phase introducing real lunar resources—alongside a playful fictional radioactive element, “Hamburgurium”—culminating in crafting the ultimate lunar Burger.",
          ],
        },
      ],
    },
  },
  references: {
    nasaKicker: "Official Datasets",
    nasaTitle: "NASA Data",
    partnerKicker: "Scientific Literature & Standards",
    partnerTitle: "Space Agency Partner & Other Data",
  },
  footer: {
    aboutHeading: "About ILARGI",
    aboutText:
      "Created for the 2026 NASA Space Apps Challenge (Lunar Landing Site Navigator). This static site provides permanent public access to the project documentation, media, and scientific references.",
    linksHeading: "Project Links",
    eventHeading: "Event & Context",
    eventText:
      "Built independently from the main evaluation repository so visitors, educators, and reviewers can explore the project overview freely.",
    copyright: "ILARGI Team · NASA Space Apps Challenge 2026",
  },
};
