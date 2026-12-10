export function createLightbox() {
  const modal = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeBtn = document.getElementById("lightbox-close");

  let items = [];
  let currentIndex = 0;
  let lastTrigger = null;

  function updateView() {
    const item = items[currentIndex];
    if (!item) return;
    img.src = item.src;
    img.alt = item.alt;
    caption.textContent = item.caption;
    counter.textContent = `${currentIndex + 1} / ${items.length}`;
    const single = items.length <= 1;
    prevBtn.disabled = single;
    nextBtn.disabled = single;
  }

  function open(index, triggerEl) {
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    lastTrigger = triggerEl || null;
    updateView();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function step(delta) {
    if (items.length <= 1) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    updateView();
  }

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  closeBtn.addEventListener("click", close);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  return {
    setItems(newItems, labels) {
      items = newItems;
      if (labels) {
        prevBtn.textContent = labels.prevImage;
        nextBtn.textContent = labels.nextImage;
        closeBtn.textContent = labels.closeLightbox;
      }
    },
    open,
    close,
  };
}
