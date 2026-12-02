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

