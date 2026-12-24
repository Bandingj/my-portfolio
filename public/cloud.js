"use strict";

{
  const platform = document.querySelector(".platform");
  const canvas = platform.querySelector("canvas");
  const [attackButton, failButton] = platform.querySelectorAll("button");
  const [count, status] = platform.querySelectorAll(".console p > *");
  const modules = Object.assign({}, ...(window.webpackChunk_N_E ?? []).map(([, factories]) => factories));
  const exportsById = new Map();

  // Load only the two local visual modules. The original site runtime is not required.
  function loadVisualModule(id) {
    if (exportsById.has(id)) return exportsById.get(id);
    const exports = {};
    exportsById.set(id, exports);
    modules[id]({}, exports, loadVisualModule);
    return exports;
  }

  loadVisualModule.d = (target, getters) => {
    for (const [name, get] of Object.entries(getters)) {
      Object.defineProperty(target, name, { enumerable: true, get });
    }
  };
  loadVisualModule.r = (target) => {
    Object.defineProperty(target, "__esModule", { value: true });
  };

  let automaticTimeout;
  let automaticInterval;
  function enableAnnouncements() {
    clearTimeout(automaticTimeout);
    clearInterval(automaticInterval);
    status.setAttribute("aria-live", "polite");
  }

  function updateStatus({ healthy, total, blocked, event, seconds }) {
    count.textContent = `${healthy} of ${total} servers healthy, ${blocked} attacks blocked`;
    const messages = {
      attack: "Attack incoming. AWS Shield is holding it back.",
      defended: "Attack stopped. None of it reached a server.",
      down: "Server down. Traffic rerouted.",
      recovered: `Replaced in ${seconds?.toFixed(1)} seconds. No requests lost.`,
    };
    if (messages[event]) status.textContent = messages[event];
  }

  try {
    const { createPlatform } = loadVisualModule(3036);
    const model = createPlatform(canvas, {
      still: motionPreference.matches,
      labels: [...platform.querySelector(".labels").children],
      onTouch: enableAnnouncements,
      onStatus: updateStatus,
    });
    const updateTheme = () => model.setMode(theme.dataset.mode === "dark");
    updateTheme();
    new MutationObserver(updateTheme).observe(theme, { attributes: true, attributeFilter: ["data-mode"] });
    attackButton.addEventListener("click", () => { enableAnnouncements(); model.attack(); });
    failButton.addEventListener("click", () => { enableAnnouncements(); model.fail(); });
    platform.classList.add("ready");

    if (!motionPreference.matches) {
      let scenario = 0;
      const runDemo = () => {
        if (scenario++ % 2 === 0) model.attack();
        else model.fail();
      };
      automaticTimeout = setTimeout(runDemo, 3000);
      automaticInterval = setInterval(runDemo, 10000);
    }
  } catch {
    const image = new Image();
    image.className = "stage-fallback";
    const updateFallback = () => {
      image.src = theme.dataset.mode === "light" ? "assets/cloud-fallback-light.png" : "assets/cloud-fallback.png";
    };
    updateFallback();
    new MutationObserver(updateFallback).observe(theme, { attributes: true, attributeFilter: ["data-mode"] });
    image.alt = canvas.getAttribute("aria-label");
    canvas.replaceWith(image);
    attackButton.disabled = true;
    failButton.disabled = true;
    status.textContent = "Enable WebGL to run the cloud simulation.";
  }
}
