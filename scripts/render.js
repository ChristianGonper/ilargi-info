import { IMAGES, NASA_DATA_SOURCES, PARTNER_DATA_SOURCES, PROJECT_LINKS } from "./data/links.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function externalLink(href, text, className) {
  const a = el("a", className, text);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function createSectionHeader(kicker, title, headingTag = "h2") {
  const header = el("div", "section-header");
  header.append(el("span", "section-kicker", kicker));
  header.append(el(headingTag, "section-title", title));
  return header;
}

function createDetailHeading(index, title) {
  const h = el("h3", "detail-heading");
  h.append(el("span", "detail-index", index));
  h.append(el("span", "", title));
  return h;
}

function createFigure(figData, galleryItems, zoomHint, onOpenLightbox) {
  const src = IMAGES[figData.key];
  const itemIndex = galleryItems.length;
  galleryItems.push({ src, alt: figData.alt, caption: figData.caption });

  const figure = el("figure", "figure-card");
  const btn = el("button", "figure-btn");
  btn.type = "button";
  btn.setAttribute("aria-label", `${figData.caption} — ${zoomHint}`);

  const img = document.createElement("img");
  img.src = src;
  img.alt = figData.alt;
  img.loading = "lazy";

  btn.append(img);
  btn.append(el("span", "figure-zoom-hint", zoomHint));
  btn.addEventListener("click", () => onOpenLightbox(itemIndex, btn));

  figure.append(btn);
  figure.append(el("figcaption", "figure-caption", figData.caption));
  return figure;
}

function buildOutlineList(outline) {
  const list = el("ul", "outline-list");
  outline.forEach((item) => {
    const li = document.createElement("li");
    const a = el("a", item.sub ? "outline-link outline-link-sub" : "outline-link", item.label);
    a.href = `#${item.id}`;
    li.append(a);
    list.append(li);
  });
  return list;
}

function buildHero(copy, galleryItems, onOpenLightbox) {
  const hero = document.getElementById("hero-section");
  hero.innerHTML = "";

  const container = el("div", "container hero-grid");

  const textCol = el("div", "hero-copy");
  textCol.append(el("div", "hero-eyebrow", copy.hero.eyebrow));

  const title = el("h1", "hero-title", copy.hero.title);
  title.id = "hero-title";
  textCol.append(title);

  textCol.append(el("p", "hero-subtitle", `${copy.hero.fullName}. ${copy.hero.subtitle}`));

  const ctaRow = el("div", "hero-cta-row");
  ctaRow.append(externalLink(PROJECT_LINKS.app, `${copy.ui.openApp} ↗`, "btn btn-primary"));
  const demoBtn = el("a", "btn btn-secondary", copy.ui.watchDemo);
  demoBtn.href = "#demo";
  ctaRow.append(demoBtn);
  ctaRow.append(externalLink(PROJECT_LINKS.repo, `${copy.ui.viewSource} ↗`, "btn btn-ghost"));
  textCol.append(ctaRow);

  const telemetry = el("div", "hero-telemetry");
  copy.hero.telemetry.forEach((item) => {
    const cell = el("div", "hero-telemetry-item");
    cell.append(el("span", "", item.label));
    cell.append(el("span", "hero-telemetry-value", item.value));
    telemetry.append(cell);
  });
  textCol.append(telemetry);

  const visualCol = el("div", "hero-visual");
  const frameIndex = galleryItems.length;
  galleryItems.push({
    src: IMAGES.appHome,
    alt: copy.hero.heroImageAlt,
    caption: copy.hero.heroImageAlt,
  });

  const frame = el("div", "hero-frame");
  const frameBtn = el("button", "figure-btn");
  frameBtn.type = "button";
  frameBtn.setAttribute("aria-label", `${copy.hero.heroImageAlt} — ${copy.ui.zoomHint}`);
  const heroImg = document.createElement("img");
  heroImg.src = IMAGES.appHome;
  heroImg.alt = copy.hero.heroImageAlt;
  frameBtn.append(heroImg);
  frameBtn.append(el("span", "figure-zoom-hint", copy.ui.zoomHint));
  frameBtn.addEventListener("click", () => onOpenLightbox(frameIndex, frameBtn));
  frame.append(frameBtn);
  visualCol.append(frame);

  const mascotChip = el("div", "hero-mascot-chip");
  const mascotImg = document.createElement("img");
  mascotImg.src = IMAGES.mascot;
  mascotImg.alt = "Ilargi mascot";
  mascotChip.append(mascotImg);
  mascotChip.append(el("p", "hero-mascot-text", copy.hero.mascotCaption));
  visualCol.append(mascotChip);

  container.append(textCol, visualCol);
  hero.append(container);
}

function buildSidebarAndMobileToc(copy) {
  const sidebar = document.getElementById("sidebar-outline");
  sidebar.setAttribute("aria-label", copy.ui.outlineTitle);
  sidebar.innerHTML = "";
  sidebar.append(el("h2", "outline-title", copy.ui.outlineTitle));
  sidebar.append(buildOutlineList(copy.outline));

  const challengeBox = el("div", "sidebar-challenge-box");
  challengeBox.append(el("h3", "", `${copy.challenge.kicker} · ${copy.challenge.title}`));
  challengeBox.append(el("p", "", copy.challenge.body));
  sidebar.append(challengeBox);

  const mobileSummary = document.getElementById("mobile-toc-summary");
  mobileSummary.textContent = copy.ui.mobileTocLabel;
  const mobileBody = document.getElementById("mobile-toc-body");
  mobileBody.innerHTML = "";
  mobileBody.append(buildOutlineList(copy.outline));
}

function buildReferenceSection(id, kicker, title, items) {
  const section = el("section", "content-section");
  section.id = id;
  section.append(createSectionHeader(kicker, title));

  const list = el("ul", "reference-list");
  items.forEach((item) => {
    const li = el("li", "reference-item");
    const a = externalLink(item.url, "");
    a.append(el("span", "", item.title));
    a.append(el("span", "reference-domain", `${item.domain} ↗`));
    li.append(a);
    list.append(li);
  });

  section.append(list);
  return section;
}

function buildMainArticle(copy, galleryItems, onOpenLightbox) {
  const main = document.getElementById("main-content");
  main.innerHTML = "";

  // Public archive notice
  const notice = el("div", "callout-box");
  notice.append(el("p", "", copy.ui.publicArchiveNote));
  main.append(notice);

  // 1. Summary
  const summarySection = el("section", "content-section");
  summarySection.id = "summary";
  summarySection.append(createSectionHeader(copy.summary.kicker, copy.summary.title));

  const summaryProse = el("div", "prose");
  copy.summary.paragraphs.forEach((text) => summaryProse.append(el("p", "", text)));
  summarySection.append(summaryProse);

  const pillarsGrid = el("div", "pillars-grid");
  copy.summary.pillars.forEach((pillar) => {
    const card = el("article", "pillar-card");
    card.append(el("span", "pillar-tag", pillar.tag));
    card.append(el("h3", "", pillar.title));
    card.append(el("p", "", pillar.description));
    pillarsGrid.append(card);
  });
  summarySection.append(pillarsGrid);
  main.append(summarySection);

  // 2. Demo Video & Live App
  const demoSection = el("section", "content-section");
  demoSection.id = "demo";
  demoSection.append(createSectionHeader(copy.demo.kicker, copy.demo.title));

  const videoCard = el("div", "video-card");
  const ratio = el("div", "video-ratio");
  const iframe = document.createElement("iframe");
  iframe.src = PROJECT_LINKS.videoEmbed;
  iframe.title = copy.demo.videoCaption;
  iframe.loading = "lazy";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  ratio.append(iframe);
  videoCard.append(ratio);

  const videoCaption = el("div", "video-caption");
  videoCaption.append(el("span", "", copy.demo.videoCaption));
  videoCaption.append(externalLink(PROJECT_LINKS.video, copy.ui.openOnYoutube));
  videoCard.append(videoCaption);
  demoSection.append(videoCard);

  const liveNote = el("div", "callout-box");
  const liveP = el("p", "");
  liveP.append(document.createTextNode(`${copy.demo.liveAppNote} `));
  liveP.append(externalLink(PROJECT_LINKS.app, `${PROJECT_LINKS.app} ↗`));
  liveNote.append(liveP);
  demoSection.append(liveNote);
  main.append(demoSection);

  // 3. Project Details (0 through 8)
  const detailsSection = el("section", "content-section");
  detailsSection.id = "details";
  detailsSection.append(createSectionHeader(copy.details.kicker, copy.details.title));

  // Detail 0: Source Code
  const d0 = el("article", "detail-block");
  d0.id = "detail-0";
  d0.append(createDetailHeading(copy.details.s0.index, copy.details.s0.title));
  const d0p = el("p", "prose");
  d0p.append(document.createTextNode(`${copy.details.s0.body} `));
  d0p.append(externalLink(PROJECT_LINKS.repo, `${PROJECT_LINKS.repo} ↗`));
  d0.append(d0p);
  detailsSection.append(d0);

  // Detail 1: What does it do?
  const d1 = el("article", "detail-block");
  d1.id = "detail-1";
  d1.append(createDetailHeading(copy.details.s1.index, copy.details.s1.title));
  const d1Intro = el("div", "prose");
  d1Intro.append(el("p", "", copy.details.s1.intro));
  d1Intro.append(el("p", "", copy.details.s1.maParagraphs[0]));
  d1.append(d1Intro);

  const maFigGrid = el("div", "figure-grid two-col");
  copy.details.s1.maFigures.forEach((fig) => {
    maFigGrid.append(createFigure(fig, galleryItems, copy.ui.zoomHint, onOpenLightbox));
  });
  d1.append(maFigGrid);

  const d1MaRest = el("div", "prose");
  copy.details.s1.maParagraphs.slice(1).forEach((p) => d1MaRest.append(el("p", "", p)));
  d1.append(d1MaRest);

  const maGlobeGrid = el("div", "figure-grid");
  maGlobeGrid.append(
    createFigure(copy.details.s1.maGlobeFigure, galleryItems, copy.ui.zoomHint, onOpenLightbox),
  );
  d1.append(maGlobeGrid);

  const d1Edu = el("div", "prose");
  copy.details.s1.eduParagraphs.forEach((p) => d1Edu.append(el("p", "", p)));
  d1.append(d1Edu);

  const eduFigGrid = el("div", "figure-grid two-col");
  copy.details.s1.eduFigures.forEach((fig) => {
    eduFigGrid.append(createFigure(fig, galleryItems, copy.ui.zoomHint, onOpenLightbox));
  });
  d1.append(eduFigGrid);
  detailsSection.append(d1);

  // Detail 2: How does it work?
  const d2 = el("article", "detail-block");
  d2.id = "detail-2";
  d2.append(createDetailHeading(copy.details.s2.index, copy.details.s2.title));
  const d2Prose = el("div", "prose");
  copy.details.s2.paragraphs.forEach((p) => d2Prose.append(el("p", "", p)));
  d2.append(d2Prose);
  const d2Fig = el("div", "figure-grid");
  d2Fig.append(
    createFigure(copy.details.s2.diagram, galleryItems, copy.ui.zoomHint, onOpenLightbox),
  );
  d2.append(d2Fig);
  detailsSection.append(d2);

  // Detail 3: Benefits
  const d3 = el("article", "detail-block");
  d3.id = "detail-3";
  d3.append(createDetailHeading(copy.details.s3.index, copy.details.s3.title));
  const d3Prose = el("div", "prose");
  copy.details.s3.paragraphs.forEach((p) => d3Prose.append(el("p", "", p)));
  d3.append(d3Prose);
  detailsSection.append(d3);

  // Detail 4: Intended impact
  const d4 = el("article", "detail-block");
  d4.id = "detail-4";
  d4.append(createDetailHeading(copy.details.s4.index, copy.details.s4.title));
  const d4Prose = el("div", "prose");
  copy.details.s4.paragraphs.forEach((p) => d4Prose.append(el("p", "", p)));
  d4.append(d4Prose);
  detailsSection.append(d4);

  // Detail 5: Tools & Architecture
  const d5 = el("article", "detail-block");
  d5.id = "detail-5";
  d5.append(createDetailHeading(copy.details.s5.index, copy.details.s5.title));

  const stackGroups = el("div", "stack-groups");
  copy.details.s5.stackGroups.forEach((group) => {
    const card = el("div", "stack-card");
    card.append(el("h5", "", group.title));
    const ul = el("ul", "tag-list");
    group.items.forEach((tag) => ul.append(el("li", "tag-item", tag)));
    card.append(ul);
    stackGroups.append(card);
  });
  d5.append(stackGroups);

  const d5Prose = el("div", "prose");
  copy.details.s5.paragraphs.forEach((p) => d5Prose.append(el("p", "", p)));
  d5.append(d5Prose);

  const d5Fig = el("div", "figure-grid");
  d5Fig.append(
    createFigure(copy.details.s5.diagram, galleryItems, copy.ui.zoomHint, onOpenLightbox),
  );
  d5.append(d5Fig);
  detailsSection.append(d5);

  // Detail 6: Super Intelligence (SI)
  const d6 = el("article", "detail-block");
  d6.id = "detail-6";
  d6.append(createDetailHeading(copy.details.s6.index, copy.details.s6.title));
  const d6Prose = el("div", "prose");
  copy.details.s6.paragraphs.forEach((p) => d6Prose.append(el("p", "", p)));
  d6.append(d6Prose);
  detailsSection.append(d6);

  // Detail 7: Validation against Horizons
  const d7 = el("article", "detail-block");
  d7.id = "detail-7";
  d7.append(createDetailHeading(copy.details.s7.index, copy.details.s7.title));
  const d7Prose = el("div", "prose");
  copy.details.s7.paragraphs.slice(0, 2).forEach((p) => d7Prose.append(el("p", "", p)));
  d7.append(d7Prose);

  const metricsGrid = el("div", "metrics-grid");
  copy.details.s7.metrics.forEach((metric) => {
    const card = el("div", "metric-card");
    card.append(el("span", "metric-label", metric.label));
    card.append(el("span", `metric-value ${metric.tone}`, metric.value));
    card.append(el("span", "metric-note", metric.note));
    metricsGrid.append(card);
  });
  d7.append(metricsGrid);

  const d7Rest = el("div", "prose");
  d7Rest.append(el("p", "", copy.details.s7.paragraphs[2]));
  d7.append(d7Rest);

  const caveat = el("div", "callout-box");
  caveat.append(el("p", "", copy.details.s7.caveat));
  d7.append(caveat);
  detailsSection.append(d7);

  // Detail 8: Future improvements
  const d8 = el("article", "detail-block");
  d8.id = "detail-8";
  d8.append(createDetailHeading(copy.details.s8.index, copy.details.s8.title));
  d8.append(el("p", "prose", copy.details.s8.intro));

  const roadmapGrid = el("div", "roadmap-grid");
  copy.details.s8.roadmap.forEach((item) => {
    const card = el("div", "roadmap-card");
    card.append(el("h5", "", item.title));
    item.paragraphs.forEach((p) => card.append(el("p", "", p)));
    roadmapGrid.append(card);
  });
  d8.append(roadmapGrid);
  detailsSection.append(d8);

  main.append(detailsSection);

  // 4. NASA Data
  main.append(
    buildReferenceSection(
      "nasa-data",
      copy.references.nasaKicker,
      copy.references.nasaTitle,
      NASA_DATA_SOURCES,
    ),
  );

  // 5. Partner & Other Data
  main.append(
    buildReferenceSection(
      "partner-data",
      copy.references.partnerKicker,
      copy.references.partnerTitle,
      PARTNER_DATA_SOURCES,
    ),
  );
}

function buildFooter(copy) {
  const footer = document.getElementById("site-footer");
  footer.innerHTML = "";

  const container = el("div", "container");
  const grid = el("div", "footer-grid");

  const col1 = el("div", "");
  col1.append(el("h2", "footer-heading", copy.footer.aboutHeading));
  col1.append(el("p", "", copy.footer.aboutText));

  const col2 = el("div", "");
  col2.append(el("h2", "footer-heading", copy.footer.linksHeading));
  const links = el("ul", "footer-links");
  [
    [PROJECT_LINKS.app, `${copy.ui.openApp} (ilargi.pages.dev) ↗`],
    [PROJECT_LINKS.video, `${copy.ui.watchDemo} (YouTube) ↗`],
    [PROJECT_LINKS.repo, `${copy.ui.viewSource} (GitHub) ↗`],
    [PROJECT_LINKS.challenge, "NASA Space Apps Challenge 2026 ↗"],
  ].forEach(([href, label]) => {
    const li = document.createElement("li");
    li.append(externalLink(href, label));
    links.append(li);
  });
  col2.append(links);

  const col3 = el("div", "");
  col3.append(el("h2", "footer-heading", copy.footer.eventHeading));
  col3.append(el("p", "", copy.footer.eventText));

  grid.append(col1, col2, col3);

  const bottom = el("div", "footer-bottom");
  bottom.append(el("span", "", copy.footer.copyright));
  bottom.append(el("span", "", "Lunar Landing Site Navigator"));

  container.append(grid, bottom);
  footer.append(container);
}

export function renderPage(copy, onOpenLightbox) {
  document.documentElement.lang = copy.lang;
  document.title = copy.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", copy.meta.description);

  document.getElementById("skip-link").textContent = copy.ui.skipLink;
  document.getElementById("brand-meta").textContent = copy.ui.brandMeta;
  document.getElementById("header-app-cta").textContent = `${copy.ui.openApp} ↗`;

  const galleryItems = [];
  buildHero(copy, galleryItems, onOpenLightbox);
  buildSidebarAndMobileToc(copy);
  buildMainArticle(copy, galleryItems, onOpenLightbox);
  buildFooter(copy);

  return galleryItems;
}
