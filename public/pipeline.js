"use strict";

{
  const pipeline = document.querySelector(".pipeline");
  const boardArea = pipeline.querySelector(".boards");
  const status = pipeline.querySelector(".status");
  const diff = pipeline.querySelector(".diff");
  const controls = [...pipeline.querySelectorAll(".breakers [aria-pressed]")];
  const pause = pipeline.querySelector(".hold");
  const before = diff.querySelector(".before span");
  const typed = diff.querySelector(".typed");
  const untyped = diff.querySelector(".untyped");
  const boards = [...pipeline.querySelectorAll(".board")].map((board) => ({
    run: board.querySelector(".run"),
    paths: [...board.querySelectorAll(".done")],
    heads: [...board.querySelectorAll(".head")],
    stations: [...board.querySelectorAll(".station")],
  }));

  const scenarios = [
    {
      file: ".github/workflows/deploy.yml",
      before: "aws-access-key-id: AKIA••••••••••••",
      after: "role-to-assume: ${{ vars.DEPLOY_ROLE }}",
      caught: "Stopped. There’s an AWS key in the code.",
      fixed: "The key is out. GitHub now signs in to AWS with OIDC.",
    },
    {
      file: "src/orders.js",
      before: "db.query('SELECT * FROM orders WHERE id = ' + id)",
      after: "db.query('SELECT * FROM orders WHERE id = $1', [id])",
      caught: "Stopped. This query is open to SQL injection.",
      fixed: "The query now takes its input as a parameter.",
    },
    {
      file: "pom.xml",
      before: "<log4j.version>2.14.1</log4j.version>",
      after: "<log4j.version>2.17.1</log4j.version>",
      caught: "Stopped. The dependency contains a critical flaw.",
      fixed: "The library is upgraded to a patched version.",
    },
    {
      file: "storage.tf",
      before: "block_public_acls = false",
      after: "block_public_acls = true",
      caught: "Stopped. This storage bucket could be made public.",
      fixed: "Public access is now blocked in Terraform.",
    },
  ];

  const checkDurations = [1.75, 2.05, 1.9, 2.2];
  const failureTime = 2.8;
  const fixTime = 5.6;
  const recheckTime = 9.4;
  const shipTime = 12.4;
  const liveTime = 16.4;
  const cycleTime = 21.4;
  let scenario = 0;
  let time = motionPreference.matches ? cycleTime : 0;
  let lastFrame = 0;
  let frame = 0;
  let repairTimer = 0;
  let visible = false;
  let playing = true;

  function fraction(value, start, end) {
    return Math.min(1, Math.max(0, (value - start) / (end - start)));
  }

  function ease(ratio) {
    return ratio * ratio * (3 - 2 * ratio);
  }

  function score() {
    const rechecking = time >= recheckTime - 0.2;
    const start = rechecking ? recheckTime : 0.6;
    const segments = [];
    const states = Array(11).fill("idle");

    checkDurations.forEach((duration, lane) => {
      const starts = start + 0.07 * lane;
      const failed = !rechecking && lane === scenario;
      const ends = failed ? failureTime : start + duration;
      let progress = ease(fraction(time, starts, starts + 0.8));
      if (failed && time > fixTime) progress = 1 - ease(fraction(time, fixTime, 6.5));
      segments[lane] = { progress, tone: time < ends ? "run" : failed ? "bad" : "ok" };
      segments[lane + 4] = { progress: failed ? 0 : ease(fraction(time, ends, ends + 0.7)), tone: "ok" };
      states[lane + 1] = time < starts + 0.75 ? "idle" : time < ends ? "run" : failed ? "bad" : "ok";
    });

    for (let lane = 0; lane < 5; lane += 1) {
      const starts = shipTime + 0.8 * lane;
      const ends = starts + 0.8;
      segments[lane + 8] = { progress: ease(fraction(time, starts + 0.3, ends)), tone: "ok" };
      if (time >= ends - 0.0001) states[lane + 6] = "ok";
    }

    if (rechecking) {
      states[0] = time < recheckTime ? "run" : "ok";
      states[5] = time < shipTime ? "idle" : "ok";
    } else {
      states[0] = time < 0.6 ? "run" : time < 6.4 ? "ok" : time < 7.1 ? "bad" : "run";
      if (time >= failureTime + 0.8) states[5] = "bad";
    }
    const clearing = !rechecking && time >= 8.8;
    if (clearing) states.fill("idle", 1, 6);

    return { segments, states, opacity: clearing ? 1 - fraction(time, 8.8, 9.15) : 1 };
  }

  function paint() {
    const current = scenarios[scenario];
    const phases = [
      [failureTime, "check", "Checking a new change"],
      [fixTime, "fail", current.caught],
      [recheckTime - 0.2, "fix", current.fixed],
      [shipTime, "recheck", "Checking the fix"],
      [liveTime, "ship", "Every check passed. Shipping it."],
      [Infinity, "live", "Live. The problem never reached production."],
    ];
    const [, phase, message] = phases.find(([until]) => time < until);
    if (status.textContent !== message) {
      pipeline.dataset.phase = phase;
      status.textContent = message;
    }

    const { segments, states, opacity } = score();
    for (const board of boards) {
      board.run.style.opacity = String(opacity);
      segments.forEach(({ progress, tone }, index) => {
        board.paths[index].style.strokeDasharray = `${progress} 2`;
        board.paths[index].dataset.tone = tone;
        board.heads[index].style.strokeDashoffset = String(-progress);
        board.heads[index].style.opacity = progress > 0.01 && progress < 0.99 ? "1" : "0";
        board.heads[index].dataset.tone = tone;
      });
      states.forEach((state, index) => {
        const station = board.stations[index];
        if (station.dataset.state !== state) station.dataset.state = state;
      });
    }
    diff.dataset.struck = String(time >= 6.6);
    const characters = Math.round(current.after.length * fraction(time, 7, 8.6));
    if (typed.textContent.length !== characters || typed.textContent + untyped.textContent !== current.after) {
      typed.textContent = current.after.slice(0, characters);
      untyped.textContent = current.after.slice(characters);
    }
  }

  function tick(now) {
    time += Math.min(Math.max(now - lastFrame, 0) / 1000, 0.1);
    lastFrame = now;
    if (time >= cycleTime) {
      time = 0;
      selectScenario((scenario + 1) % scenarios.length);
    }
    paint();
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    pause.hidden = motionPreference.matches;
    pause.textContent = playing ? "Pause" : "Play";
    pipeline.dataset.paused = String(!playing || motionPreference.matches);
    if (visible && playing && !motionPreference.matches) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function selectScenario(index) {
    scenario = index;
    diff.querySelector("p").textContent = scenarios[index].file;
    before.textContent = scenarios[index].before;
    controls.forEach((button, which) => button.setAttribute("aria-pressed", String(which === index)));
  }

  controls.forEach((button, index) => {
    button.addEventListener("click", () => {
      selectScenario(index);
      time = motionPreference.matches ? 5.5 : 0;
      playing = true;
      paint();
      syncMotion();
      if (motionPreference.matches) {
        clearTimeout(repairTimer);
        repairTimer = setTimeout(() => { time = cycleTime; paint(); }, 4000);
      }
      if (boardArea.getBoundingClientRect().top < 64) boardArea.scrollIntoView({ block: "start" });
    });
  });
  pause.addEventListener("click", () => {
    playing = !playing;
    syncMotion();
  });
  motionPreference.addEventListener("change", () => {
    time = motionPreference.matches ? cycleTime : time;
    paint();
    syncMotion();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }, { rootMargin: "-18% 0px" }).observe(boardArea);

  paint();
  syncMotion();
}
