const navToggle = document.querySelector(".nav-toggle");
const navigation = document.getElementById("site-navigation");

if (navToggle && navigation) {
  const isExpanded = () => navToggle.getAttribute("aria-expanded") === "true";
  const closeNavigation = () => navToggle.setAttribute("aria-expanded", "false");
  const header = navToggle.closest(".site-header");

  navToggle.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", String(!isExpanded()));
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });

  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isExpanded()) return;
    closeNavigation();
    navToggle.focus();
  });

  document.addEventListener("pointerdown", (event) => {
    if (isExpanded() && !header.contains(event.target)) closeNavigation();
  });

  navToggle.hidden = false;
}

const demoDialog = document.querySelector("[data-demo-dialog]");
const demoLink = document.querySelector("[data-open-demo]");

if (demoDialog && demoLink && typeof demoDialog.showModal === "function") {
  const video = demoDialog.querySelector("video");

  demoLink.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    demoDialog.showModal();
    video.play().catch(() => {
      // Native playback controls remain available when autoplay is restricted.
    });
  });

  demoDialog.addEventListener("close", () => {
    video.pause();
    demoLink.focus();
  });

  demoDialog.addEventListener("click", (event) => {
    if (event.target !== demoDialog) return;
    const bounds = demoDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) demoDialog.close();
  });
}

const compare = document.querySelector("[data-compare]");
const compareRange = document.querySelector("[data-compare-range]");

if (compare && compareRange) {
  const updateComparison = () => {
    compare.style.setProperty("--split", compareRange.value + "%");
    compareRange.setAttribute("aria-valuetext", "修改前 " + compareRange.value + "%");
  };
  compareRange.addEventListener("input", updateComparison);
  updateComparison();
}

const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const email = document.querySelector(".email-link");

if (copyButton && copyStatus && email && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      copyStatus.textContent = "邮箱已复制";
    } catch {
      copyStatus.textContent = "可选中邮箱地址后手动复制。";
    }
  });
}

const renderViewer = document.querySelector("[data-render-viewer]");
const renderingLinks = [...document.querySelectorAll("[data-render-image]")];

if (renderViewer && renderingLinks.length && typeof renderViewer.showModal === "function") {
  const fullImage = renderViewer.querySelector("[data-render-full]");
  const caption = renderViewer.querySelector("[data-render-caption]");
  const position = renderViewer.querySelector("[data-render-position]");
  let currentImage = 0;
  let returnFocus;

  const showRendering = (index) => {
    currentImage = (index + renderingLinks.length) % renderingLinks.length;
    const link = renderingLinks[currentImage];
    fullImage.src = link.href;
    fullImage.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.caption;
    position.textContent = (currentImage + 1) + " / " + renderingLinks.length;
  };

  renderingLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnFocus = link;
      showRendering(index);
      renderViewer.showModal();
    });
  });

  renderViewer.querySelector("[data-render-previous]").addEventListener("click", () => {
    showRendering(currentImage - 1);
  });
  renderViewer.querySelector("[data-render-next]").addEventListener("click", () => {
    showRendering(currentImage + 1);
  });
  renderViewer.addEventListener("keydown", (event) => {
    const directions = { ArrowLeft: -1, ArrowRight: 1 };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    showRendering(currentImage + direction);
  });
  renderViewer.addEventListener("close", () => {
    returnFocus?.focus();
  });
}
