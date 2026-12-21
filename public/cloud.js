"use strict";

(() => {
  const view = document.getElementById("cloud");
  const ctx = view.getContext("2d");
  if (!ctx) return;

  const width = 780;
  const height = 420;
  const pauseButton = document.getElementById("cloud-pause");
  const failButton = document.getElementById("toggle-node");
  const status = document.getElementById("cloud-status");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const zones = [
    { label: "ZONE A", u: 58, colors: ["#3faedf", "#246398", "#193d69"] },
    { label: "ZONE B", u: 195, colors: ["#91a0ff", "#505ec4", "#33377a"] },
    { label: "ZONE C", u: 332, colors: ["#66dbba", "#278d78", "#1a5956"] },
  ];
  const workers = zones.flatMap((zone) =>
    [[11, 55], [65, 55], [38, 112]].map(([u, v]) => ({ u: zone.u + u, v, colors: zone.colors })))
    .sort((a,b) => a.u + a.v - b.u - b.v);
  let offline = false;
  let filtered = 0;
  let paused = motion.matches;
  let visible = true;
  let frame = 0;
  let lastTime = 0;
  let elapsed = 0;
  let burst = -10000;

  const density = Math.min(window.devicePixelRatio || 1, 2);
  view.width = width * density;
  view.height = height * density;
  ctx.scale(density, density);

  function project([u, v, z = 0]) {
    return [317 + (u - v) * .92, 48 + (u + v) * .43 - z];
  }

  function polygon(points, color, outline) {
    ctx.beginPath();
    points.forEach((point, index) => {
      const [x, y] = project(point);
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (outline) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = outline;
      ctx.stroke();
    }
  }

  function block(u, v, w, d, base, h, [top, face, side], outline = "#9bb9e027") {
    const z = base + h;
    polygon([[u, v + d, base], [u + w, v + d, base], [u + w, v + d, z], [u, v + d, z]], face, outline);
    polygon([[u + w, v, base], [u + w, v + d, base], [u + w, v + d, z], [u + w, v, z]], side, outline);
    polygon([[u, v, z], [u + w, v, z], [u + w, v + d, z], [u, v + d, z]], top, outline);
  }

  function wire(points, stroke, weight = 3) {
    ctx.beginPath();
    points.forEach((point, index) => {
      const [x,y] = project(point);
      if (index === 0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.strokeStyle = stroke;
    ctx.lineWidth = weight;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function label(text, point, { offsetX = 0, offsetY = 0, align = "center", tone = "#dce8f8" } = {}) {
    const [x,y] = project(point);
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = tone;
    ctx.fillText(text, x + offsetX, y + offsetY);
  }

  function particle(points, position, color) {
    const projected = points.map(project);
    const distances = projected.slice(1).map(([x,y], index) => Math.hypot(x - projected[index][0], y - projected[index][1]));
    let distance = distances.reduce((sum, length) => sum + length, 0) * position;
    for (let index = 0; index < distances.length; index += 1) {
      const length = distances[index];
      if (distance <= length) {
        const [x,y] = projected[index];
        const [nextX,nextY] = projected[index + 1];
        const percent = distance / length;
        ctx.beginPath();
        ctx.arc(x + (nextX-x)*percent, y + (nextY-y)*percent, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
        return;
      }
      distance -= length;
    }
  }

  const entrance = [[2,289,0],[56,289,0],[56,256,0],[170,256,0],[170,223,0]];
  const branches = zones.map((zone) => [[170,223,0],[zone.u + 56,223,0],[zone.u + 56,170,0]]);
  const rejected = [[2,289,0],[56,289,0],[56,270,5]];

  function draw() {
    ctx.clearRect(0,0,width,height);
    block(-12, 14, 449, 300, -13, 13, ["#183148", "#142437", "#102235"]);
    for (let u = 0; u < 430; u += 20) {
      for (let v = 24; v < 310; v += 20) {
        const [x,y] = project([u,v,1]);
        ctx.fillStyle = "#84b0e12c";
        ctx.fillRect(x,y,1.4,1.4);
      }
    }

    zones.forEach((zone) => block(zone.u - 2, 35, 112, 137, 0, 7, ["#284561", "#1b3754", "#203149"], "#4d6985"));
    wire(entrance, "#357787", 4);
    branches.forEach((branch, index) => wire(branch, zones[index].colors[1], 4));
    wire(rejected.slice(-2), "#b97660", 3);
    wire([[378,236,0],[400,236,0],[400,161,0]], "#56739c", 2);

    workers.forEach(({ u, v, colors }) => {
      const inactive = offline && u === zones[1].u + 38 && v === 112;
      block(u, v, 27, 24, 7, 45, inactive ? ["#536477","#3b4a60","#243348"] : colors);
      for (let line = 0; line < 3; line += 1) {
        wire([[u+5,v+24.4,18+line*6],[u+18,v+24.4,18+line*6]], inactive ? "#8297ac" : "#c2dbed", 1.4);
      }
      const [x,y] = project([u+20,v+24.4,42]);
      ctx.fillStyle = inactive ? "#ffaf8a" : "#aaffc8";
      ctx.beginPath();
      ctx.arc(x,y,2,0,Math.PI*2);
      ctx.fill();
    });

    block(43, 252, 22, 28, 0, 27, ["#68e0bc","#257c70","#1b4e56"]);
    block(153, 212, 36, 24, 0, 13, ["#81addc","#385778","#2c4161"]);
    block(366, 226, 31, 25, 0, 7, ["#698bd7","#314782","#273765"]);
    zones.forEach((zone) => label(zone.label, [zone.u+47,32,63], {offsetY:-7,tone:zone.colors[0]}));
    label("Entry", [2,298,0], {offsetY:13});
    label("Policy filter", [55,275,0], {offsetY:22});
    label("Load balancer", [174,239,0], {offsetY:18});
    label("Monitoring", [379,250,0], {offsetY:22});
    if (offline) label("1 offline", [zones[1].u+52,155,0], {offsetY:12,tone:"#ffbd97"});

    for (let i=0;i<4;i+=1) particle(entrance, (elapsed/2700+i*.25)%1, "#78ebc5");
    branches.forEach((branch,index) => {
      for (let i=0;i<2;i+=1) particle(branch,(elapsed/(2300+index*440)+i*.5)%1,zones[index].colors[0]);
    });
    const age = elapsed - burst;
    for (let i=0;i<3;i+=1) {
      const position = (age-i*110)/720;
      if (position >= 0 && position <= 1) particle(rejected,position,"#ffaf8a");
    }
  }

  function announce(message) {
    status.textContent = `${offline ? 8 : 9} of 9 nodes healthy · ${filtered} test requests filtered${message ? " · " + message : ""}`;
  }

  function tick(time) {
    if (lastTime) elapsed += Math.min(time - lastTime, 50);
    lastTime = time;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function updatePlayback() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    pauseButton.title = paused ? "Play animation" : "Pause animation";
    draw();
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  document.getElementById("test-traffic").addEventListener("click", () => {
    burst = elapsed;
    filtered += 3;
    announce("3 synthetic requests rejected");
    if (paused) { burst = elapsed - 530; draw(); }
  });
  failButton.addEventListener("click", () => {
    offline = !offline;
    failButton.textContent = offline ? "Restore node" : "Take a node offline";
    announce(offline ? "Traffic rerouted to healthy nodes" : "Node restored");
    draw();
  });
  pauseButton.addEventListener("click", () => { paused = !paused; updatePlayback(); });
  motion.addEventListener("change", () => { paused = motion.matches; updatePlayback(); });
  document.addEventListener("visibilitychange", updatePlayback);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updatePlayback(); });
  observer.observe(view);
  updatePlayback();
})();
