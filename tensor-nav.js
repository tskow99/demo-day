(() => {
  const link = document.querySelector(".demo-tensor-link");
  const panel = document.getElementById("demo-tensor-panel");
  if (!panel || typeof panel.showModal !== "function") return;
  const frame = panel.querySelector("iframe");
  const resume = document.getElementById("resume-demo");
  let opener = link;

  // The case and budget slides listen for presenter shortcuts in document capture.
  function keepPresenterKeysInPanel(event) {
    if (panel.open && ["ArrowLeft", "ArrowRight", "PageUp", "PageDown", " "].includes(event.key)) {
      event.stopPropagation();
    }
  }
  window.addEventListener("keydown", keepPresenterKeysInPanel, true);
  window.addEventListener("keyup", keepPresenterKeysInPanel, true);

  function closeOnEscape(event) {
    if (event.key === "Escape" && !event.defaultPrevented && panel.open) {
      event.preventDefault();
      panel.close();
    }
  }

  // Keyboard events inside an iframe do not bubble to its containing dialog.
  frame.addEventListener("load", () => {
    try {
      frame.contentDocument?.addEventListener("keydown", closeOnEscape);
    } catch {
      // Local file previews can have separate origins. The Return button stays available.
    }
  });
  function openTensor(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = event.currentTarget;
    document.querySelector('#play[aria-label="Pause"]')?.click();
    panel.showModal();
    if (!frame.hasAttribute("src")) frame.src = frame.dataset.src;
    resume.focus({preventScroll:true});
  }
  link.addEventListener("click", openTensor);
  // The news reader and the map's score notes cover the masthead.
  document.querySelectorAll("#rd-x, #dialog-close").forEach(close => {
    const shortcut = link.cloneNode(true);
    shortcut.classList.add("demo-tensor-shortcut");
    close.before(shortcut);
    shortcut.addEventListener("click", openTensor);
  });
  resume.addEventListener("click", () => panel.close());
  panel.addEventListener("keydown", event => {
    event.stopPropagation();
    closeOnEscape(event);
  });
  panel.addEventListener("close", () => opener.focus({preventScroll:true}));
})();
