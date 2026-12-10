let activeObserver = null;

export function setupNavigation() {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  const outlineLinks = Array.from(document.querySelectorAll(".outline-link"));
  if (!outlineLinks.length) return;

  const linkMap = new Map();
  outlineLinks.forEach((link) => {
    const id = link.getAttribute("href")?.slice(1);
    if (!id) return;
    if (!linkMap.has(id)) {
      linkMap.set(id, []);
    }
    linkMap.get(id).push(link);
  });

  const sections = Array.from(linkMap.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActive(id) {
    outlineLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length) {
    setActive(sections[0].id);
  }

  activeObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-18% 0px -68% 0px",
      threshold: 0,
    },
  );

  sections.forEach((section) => activeObserver.observe(section));

  const mobileToc = document.getElementById("mobile-toc");
  if (mobileToc) {
    mobileToc.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToc.open = false;
      });
    });
  }
}
