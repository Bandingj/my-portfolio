"use strict";

{
  const canvas = document.querySelector(".waves");
  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let gradient;
  let time = 0;
  let last = 0;
  let frame = 0;
  let visible = false;

  function draw() {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    context.strokeStyle = gradient;
    context.lineWidth = width < 700 ? 0.8 : 1.1;
    const scale = Math.max(height, 0.42 * width);
    for (let thread = 0; thread < 64; thread += 1) {
      const lane = thread / 63 * 2 - 1;
      context.beginPath();
      for (let sample = 0; sample <= 150; sample += 1) {
        const progress = sample / 150;
        const x = (-0.05 + 1.1 * progress) * width;
        const heightAtX = height * (0.84 - 0.7 * progress);
        const wave = 0.12 * scale * Math.sin(2 * Math.PI * 0.85 * progress + 0.3 * time);
        const spread = scale * lane * (
          0.15 * Math.sin(1.4 * Math.PI * progress + 1.2 + 0.22 * time) +
          0.012 * Math.cos(2 * Math.PI * progress * 1.3 - 0.4 * time)
        );
        const curve = 0.018 * scale * lane ** 2 * Math.sin(2 * Math.PI * progress + 0.5 * time);
        if (sample === 0) context.moveTo(x, heightAtX + wave + spread + curve);
        else context.lineTo(x, heightAtX + wave + spread + curve);
      }
      context.globalAlpha = 0.35 + 0.65 * (1 - 0.6 * Math.abs(lane));
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const density = Math.min(devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    gradient = context.createLinearGradient(0, height, width, 0);
    gradient.addColorStop(0, "#d83cff");
    gradient.addColorStop(0.5, "#8b4dff");
    gradient.addColorStop(1, "#3f7bff");
    draw();
  }

  function animate(now) {
    time += Math.min(now - last, 100) / 1000;
    last = now;
    draw();
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !motionPreference.matches) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  if (context) {
    resize();
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(canvas);
    motionPreference.addEventListener("change", sync);
  }

  if (!motionPreference.matches) {
    const countObserver = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        countObserver.unobserve(target);
        const end = Number(target.dataset.count);
        const format = target.dataset.format;
        const start = performance.now();
        function countUp(now) {
          const progress = Math.min(1, (now - start) / 1300);
          const value = Math.round(end * (1 - (1 - progress) ** 4));
          target.textContent = format === "suffix" ? `${value}+` : format === "approximate" ? `≈${value}%` : `${value}%`;
          if (progress < 1) requestAnimationFrame(countUp);
        }
        requestAnimationFrame(countUp);
      }
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach((stat) => countObserver.observe(stat));
  }
}
