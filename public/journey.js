"use strict";

{
  const journey = document.querySelector(".journey");
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.classList.add("route");
  svg.setAttribute("aria-hidden", "true");
  journey.prepend(svg);

  let routes = [];
  let stations = [];
  let train;
  let activeIndex = 2;
  let progress = null;
  let frame = 0;

  function shape(tag, attributes) {
    const element = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  }

  function routePath({ x, y, offset, stops, left, right, radius }) {
    let path = `M${x} ${y}`;
    let length = 0;
    const marks = [[y - 1, 0]];

    function line(nextX, nextY) {
      path += `L${nextX} ${nextY}`;
      length += Math.abs(nextX - x) + Math.abs(nextY - y);
      x = nextX;
      y = nextY;
    }

    function arc(nextX, nextY, turn, clockwise) {
      path += `A${turn} ${turn} 0 0 ${Number(clockwise)} ${nextX} ${nextY}`;
      length += Math.PI * turn / 2;
      x = nextX;
      y = nextY;
    }

    const edge = right + offset;
    line(edge - radius, y);
    arc(edge, y + radius, radius, true);
    marks.push([y, length]);
    stops.forEach((stop, index) => {
      if (index === stops.length - 1 || stop.band === undefined) {
        line(x, stop.y);
        marks.push([y, length]);
        return;
      }
      const fromRight = stop.right;
      const direction = fromRight ? -1 : 1;
      const firstBend = radius - direction * offset;
      const lastBend = radius + direction * offset;
      const crossingY = stop.band - direction * offset;
      const destination = (fromRight ? left : right) + offset;
      line(x, crossingY - firstBend);
      marks.push([stop.band - 1.8 * radius, length]);
      arc(x + direction * firstBend, crossingY, firstBend, fromRight);
      line(destination - direction * lastBend, crossingY);
      arc(destination, crossingY + lastBend, lastBend, !fromRight);
      marks.push([stop.band + 1.8 * radius, length]);
    });
    for (let index = 1; index < marks.length; index += 1) {
      marks[index][0] = Math.max(marks[index][0], marks[index - 1][0] + 1);
    }
    return { path, length, marks };
  }

  function distanceAt(marks, height) {
    if (height <= marks[0][0]) return 0;
    for (let index = 1; index < marks.length; index += 1) {
      const [endHeight, endDistance] = marks[index];
      if (height > endHeight) continue;
      const [startHeight, startDistance] = marks[index - 1];
      const ratio = (height - startHeight) / (endHeight - startHeight);
      return startDistance + ratio * (endDistance - startDistance);
    }
    return marks[marks.length - 1][1];
  }

  function paint(height) {
    const distances = routes.map(({ path, length, marks }) => {
      const distance = distanceAt(marks, height);
      path.style.strokeDashoffset = String(length - distance);
      return distance;
    });
    const location = routes[activeIndex].path.getPointAtLength(distances[activeIndex]);
    train.setAttribute("transform", `translate(${location.x} ${location.y})`);
    for (const { group, y } of stations) group.classList.toggle("reached", height >= y);
  }

  function advance() {
    frame = 0;
    if (!routes.length) return;
    if (motionPreference.matches) {
      paint(journey.offsetHeight + 1);
      return;
    }
    const target = Math.max(progress, stations[0].y - 40, innerHeight * 0.78 - journey.getBoundingClientRect().top);
    const delta = target - progress;
    progress += delta < 0.5 ? delta : delta * 0.075;
    paint(progress);
    if (delta >= 0.5) frame = requestAnimationFrame(advance);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(advance);
  }

  function layout() {
    const bounds = journey.getBoundingClientRect();
    const settings = getComputedStyle(journey);
    const pitch = parseFloat(settings.getPropertyValue("--pitch"));
    const stroke = parseFloat(settings.getPropertyValue("--line"));
    const radius = parseFloat(settings.getPropertyValue("--turn"));
    const left = 2 * pitch + stroke / 2;
    const right = bounds.width - left;
    const jobs = [...journey.querySelectorAll("[data-job]")];
    const bands = [...journey.querySelectorAll("[data-band]")];
    if (!jobs.length || !bounds.width) return;
    const stops = jobs.map((job, index) => {
      const title = job.querySelector("h3");
      const heading = title.getBoundingClientRect();
      const band = bands[index]?.getBoundingClientRect();
      return {
        y: heading.top - bounds.top + parseFloat(getComputedStyle(title).lineHeight) / 2,
        band: band ? band.top - bounds.top + band.height / 2 : undefined,
        right: index % 2 === 0,
        tags: job.dataset.stops.split(" "),
      };
    });

    svg.setAttribute("width", bounds.width);
    svg.setAttribute("height", bounds.height);
    svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
    svg.replaceChildren();
    const selected = journey.querySelector('[aria-pressed="true"]')?.dataset.lineLabel;
    activeIndex = hiringTracks.findIndex(({ id }) => id === (selected || "cloud"));

    routes = hiringTracks.map((track, index) => {
      const label = journey.querySelector(`[data-line-label="${track.id}"]`).getBoundingClientRect();
      const lastStop = stops.findLastIndex(({ tags }) => tags.includes(track.id));
      const drawing = routePath({
        x: label.right - bounds.left,
        y: label.top - bounds.top + label.height / 2,
        offset: (2 - index) * pitch,
        stops: stops.slice(0, Math.max(0, lastStop) + 1),
        left, right, radius,
      });
      const group = shape("g", { class: `on-${track.id}${selected && selected !== track.id ? " off" : ""}` });
      const path = shape("path", {
        class: "fill", d: drawing.path, "stroke-width": stroke,
        "stroke-dasharray": drawing.length, "stroke-dashoffset": drawing.length,
      });
      group.append(shape("path", { class: "track", d: drawing.path, "stroke-width": stroke }), path);
      svg.append(group);
      return { path, length: drawing.length, marks: drawing.marks };
    });

    stations = stops.map(({ y, right: rightSide, tags }, index) => {
      const offsets = hiringTracks.flatMap(({ id }, index) => tags.includes(id) ? [(2 - index) * pitch] : []);
      const first = Math.min(...offsets);
      const last = Math.max(...offsets);
      const width = last - first + stroke + 0.9 * pitch;
      const height = stroke + 0.7 * pitch;
      const x = (rightSide ? right : left) + (first + last - width) / 2;
      const titleEnd = jobs[index].querySelector("h3 span").getBoundingClientRect().right - bounds.left + 24;
      if (rightSide && bounds.width > 800 && x - titleEnd > 60) {
        svg.prepend(shape("line", { class: "leader", x1: titleEnd, x2: x, y1: y, y2: y }));
      }
      const group = shape("g", { class: "station" });
      group.append(shape("rect", { x, y: y - height / 2, width, height, rx: height / 2, "stroke-width": stroke * 0.34 }));
      svg.append(group);
      return { group, y };
    });

    train = shape("g", { class: selected ? `train on-${selected}` : "train" });
    train.append(shape("circle", { class: "glow", r: 2.1 * stroke }), shape("circle", { r: 0.95 * stroke }));
    svg.append(train);
    progress ??= routes[0].marks[0][0];
    cancelAnimationFrame(frame);
    advance();
  }

  new ResizeObserver(layout).observe(journey);
  document.fonts.ready.then(layout);
  window.addEventListener("scroll", schedule, { passive: true });
  journey.addEventListener("trackchange", layout);
  motionPreference.addEventListener("change", schedule);
}
