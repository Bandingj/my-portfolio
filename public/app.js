"use strict";

const { person, projects, positions, capabilities, certifications } = window.portfolio;
const byId = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function element(name, text, className) {
  const node = document.createElement(name);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function chips(values) {
  const list = element("ul", "", "chips");
  values.forEach((value) => list.append(element("li", value)));
  return list;
}

const themeButton = byId("theme");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
}
try { applyTheme(localStorage.getItem("cloud-lab-theme") === "light" ? "light" : "dark"); } catch { applyTheme("dark"); }
themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try { localStorage.setItem("cloud-lab-theme", theme); } catch { /* The theme is still applied for this visit. */ }
});

const menu = byId("menu");
const menuButton = byId("mobile-nav");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
const navLinks = [...menu.querySelectorAll("a")];
const sectionMonitor = new IntersectionObserver((changes) => {
  for (const change of changes) {
    if (!change.isIntersecting) continue;
    navLinks.forEach((link) => {
      if (link.hash === "#" + change.target.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
}, { rootMargin: "-15% 0px -65% 0px" });
navLinks.forEach((link) => sectionMonitor.observe(document.querySelector(link.hash)));

const specialties = [...byId("specialty").children];
const specialtyMotion = byId("specialty-motion");
let specialtyIndex = 0;
let specialtyTimer;
let specialtyPaused = false;
function rotateSpecialty() {
  clearInterval(specialtyTimer);
  specialtyMotion.hidden = reducedMotion.matches;
  if (reducedMotion.matches || document.hidden || specialtyPaused) return;
  specialtyTimer = setInterval(() => {
    specialties[specialtyIndex].setAttribute("aria-hidden", "true");
    specialtyIndex = (specialtyIndex + 1) % specialties.length;
    specialties[specialtyIndex].removeAttribute("aria-hidden");
  }, 3500);
}
specialtyMotion.addEventListener("click", () => {
  specialtyPaused = !specialtyPaused;
  const label = specialtyPaused ? "Resume specialty rotation" : "Pause specialty rotation";
  specialtyMotion.setAttribute("aria-label", label);
  specialtyMotion.title = label;
  specialtyMotion.firstElementChild.textContent = specialtyPaused ? "▶" : "Ⅱ";
  rotateSpecialty();
});
rotateSpecialty();
reducedMotion.addEventListener("change", rotateSpecialty);
document.addEventListener("visibilitychange", rotateSpecialty);

const roleTracks = [
  ["All experience", "", "all", ""],
  ["Platform engineering", "Platform", "platform", "terraform"],
  ["DevSecOps & cloud security", "Security", "security", "sonarqube"],
  ["Cloud engineering", "Cloud", "cloud", "aws"],
  ["DevOps & delivery", "DevOps", "delivery", "jenkins"],
  ["Site reliability", "Reliability", "reliability", "prometheus"],
];
const toolBadges = [
  ["AWS", "aws"], ["Terraform", "terraform"], ["GitHub", "github"], ["Jenkins", "jenkins"],
  ["Kubernetes", "kubernetes"], ["Docker", "docker"], ["GitHub Actions", "github-actions"],
  ["Ansible", "ansible"], ["Prometheus", "prometheus"], ["Grafana", "grafana"],
  ["SonarQube", "sonarqube"], ["Python", "python"], ["Bash", "bash"], ["Linux", "linux"],
];

function createToolBadge([label, slug], index) {
  const item = element("li", "", "tool-label");
  const mark = element("span", "", "tool-icon");
  mark.style.setProperty("--lift-delay", `${-index * .34}s`);
  const image = element("img");
  image.src = `assets/tool-logos/${slug}.png`;
  image.alt = "";
  image.width = 23;
  image.height = 23;
  image.decoding = "async";
  mark.append(image);
  item.append(mark, element("span", label));
  return item;
}

const toolList = byId("tool-badges");
const toolRepeat = byId("tool-badges-repeat");
const toolWindow = byId("tool-strip");
const toolMotion = byId("tools-motion");
toolList.replaceChildren(...toolBadges.map(createToolBadge));
toolRepeat.replaceChildren(...Array.from(toolList.children, (badge) => badge.cloneNode(true)));

let pausedTools = false;
function updateToolMotion() {
  toolMotion.hidden = reducedMotion.matches;
  toolWindow.dataset.paused = String(pausedTools);
  toolMotion.textContent = pausedTools ? "Play motion" : "Pause motion";
}
toolMotion.addEventListener("click", () => {
  pausedTools = !pausedTools;
  updateToolMotion();
});
reducedMotion.addEventListener("change", updateToolMotion);
const toolObserver = new IntersectionObserver(([entry]) => {
  toolWindow.dataset.visible = String(entry.isIntersecting);
});
toolObserver.observe(toolWindow);
updateToolMotion();

function filterButton(label, active) {
  const button = element("button", label, "filter");
  button.type = "button";
  button.setAttribute("aria-pressed", String(active));
  return button;
}

function markSelected(container, selected) {
  container.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
}

const career = byId("career");
const roleFilters = byId("role-filters");
function renderCareer(track, color = "all") {
  career.dataset.track = color;
  career.replaceChildren();
  let total = 0;
  positions.forEach((job) => {
    const relevant = job.details.filter((entry) => !track || entry.tracks.includes(track));
    if (!relevant.length) return;
    total += relevant.length;
    const article = element("article");
    const header = element("div");
    header.append(element("time", job.dates), element("h3", job.role), element("p", job.employer));
    const bullets = element("ul");
    relevant.forEach((entry) => bullets.append(element("li", entry.text)));
    article.append(header, bullets);
    career.append(article);
  });
  const summary = `${total} responsibilities across ${career.children.length} roles`;
  byId("role-status").textContent = summary;
}

roleTracks.forEach(([label, track, color, logo]) => {
  const button = filterButton(label, !track);
  button.dataset.track = color;
  const icon = element("span", "", "role-icon");
  icon.setAttribute("aria-hidden", "true");
  if (logo) {
    const image = element("img");
    image.src = `assets/tool-logos/${logo}.png`;
    image.alt = "";
    image.width = 20;
    image.height = 20;
    icon.append(image);
  } else {
    icon.textContent = "BJ";
  }
  button.prepend(icon);
  roleFilters.append(button);
  button.addEventListener("click", () => {
    markSelected(roleFilters, button);
    renderCareer(track, color);
  });
});
renderCareer("");

const dialog = byId("detail-dialog");

function githubLink(url) {
  const link = element("a", "View on GitHub ↗", "inline-link project-source");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function openDetails(topic, title, sections, tools = [], flow = [], sourceUrl) {
  const content = byId("dialog-content");
  const heading = element("h2", title);
  heading.id = "dialog-title";
  content.replaceChildren(element("p", topic, "eyebrow"), heading);
  for (const [label, paragraph] of sections) content.append(element("h3", label), element("p", paragraph));
  if (flow.length) content.append(element("div", flow.join(" → "), "flow"));
  if (tools.length) content.append(chips(tools));
  if (sourceUrl) content.append(githubLink(sourceUrl));
  dialog.showModal();
}
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

const projectGrid = byId("project-grid");
const showMore = byId("project-more");
const projectGroups = ["All", ...new Set(projects.map((project) => project.category))];
let group = "All";
let expanded = false;

function projectCard(project) {
  const card = element("article", "", "project");
  const visual = element("div", "", "project-top");
  visual.dataset.tone = project.theme;
  visual.append(element("small", project.category), element("strong", project.metric));
  const content = element("div", "", "project-body");
  const details = element("button", "Read case study ↗", "inline-link");
  details.type = "button";
  details.setAttribute("aria-label", "Read case study: " + project.title);
  details.addEventListener("click", () => openDetails(project.employer + " / " + project.category, project.title, [
    ["Challenge", project.challenge], ["My contribution", project.contribution], ["Outcome", project.result],
  ], project.tools, project.flow, project.githubUrl));
  const links = element("div", "", "project-actions");
  links.append(details);
  if (project.githubUrl) links.append(githubLink(project.githubUrl));
  content.append(element("h3", project.title), element("p", project.description), chips(project.tools), links);
  card.append(visual, content);
  return card;
}

function renderProjects() {
  const filtered = projects.filter((project) => group === "All" || project.category === group);
  const initialCount = 3;
  const shown = expanded ? filtered : filtered.slice(0, initialCount);
  projectGrid.replaceChildren(...shown.map(projectCard));
  byId("project-count").textContent = `Showing ${shown.length} of ${filtered.length} case studies`;
  showMore.hidden = filtered.length <= initialCount;
  showMore.textContent = expanded ? "Show fewer projects" : `Show all ${filtered.length} projects`;
  showMore.setAttribute("aria-expanded", String(expanded));
}

projectGroups.forEach((category) => {
  const filters = byId("project-filters");
  const total = category === "All" ? projects.length : projects.filter((project) => project.category === category).length;
  const button = filterButton(category, category === group);
  button.append(element("small", String(total)));
  filters.append(button);
  button.addEventListener("click", () => {
    markSelected(filters, button);
    group = category;
    expanded = false;
    renderProjects();
  });
});
showMore.addEventListener("click", () => {
  expanded = !expanded;
  renderProjects();
});
renderProjects();

const notes = [
  { title: "Keep AWS environments consistent", sections: [
    ["Start with shared definitions", "Define the network, compute, and storage in one maintainable set of Terraform definitions. Supply environment-specific values explicitly."],
    ["Review changes before applying", "Inspect the plan in a code review and separate each environment’s state and access. Check that the intended changes match the deployment target."],
  ] },
  { title: "Decide what should block a release", sections: [
    ["Define the checks", "Make builds and tests repeatable and agree on which quality failures prevent changes from reaching production."],
    ["Make the outcome visible", "Keep a record of the failed check and its result. After remediation, run the checks again and verify the deployed service."],
  ] },
  { title: "Combine metrics with searchable logs", sections: [
    ["Start with service health", "Look at error rate, latency, throughput, and resource utilization before investigating individual components."],
    ["Use logs for context", "Record structured events and keep application and infrastructure logs searchable by environment and timestamp."],
  ] },
];
notes.forEach(({ title, sections }) => {
  const button = element("button", title + " ↗", "inline-link");
  button.type = "button";
  button.addEventListener("click", () => openDetails("Technical note", title, sections));
  byId("guides").append(button);
});

capabilities.forEach(({ title, description, tools }) => {
  const card = element("article");
  card.append(element("h3", title), element("p", description), chips(tools));
  byId("toolkit-grid").append(card);
});
certifications.forEach(({ name, issuer }) => {
  const item = element("li");
  item.append(element("strong", name), element("span", issuer));
  byId("certificates").append(item);
});

const contact = byId("contact-form");
contact.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contact);
  const name = data.get("name").trim();
  const subject = data.get("subject").trim();
  const message = data.get("message").trim();
  if (name.length < 2 || !subject || message.length < 10) {
    byId("draft-status").textContent = "Enter your name, a subject, and at least 10 characters in the message.";
    return;
  }
  const body = `${message}\n\n${name}\n${data.get("email").trim()}`;
  const link = byId("open-draft");
  link.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.hidden = false;
  byId("draft-status").textContent = "Your email draft is ready.";
  link.focus();
});
contact.addEventListener("input", () => {
  byId("open-draft").hidden = true;
  byId("draft-status").textContent = "Review and send the draft from your email app.";
});

const phases = ["Commit", "Review", "Quality gate", "Deploy", "Smoke tests", "Live"];
const stageNodes = phases.map((name) => {
  const node = element("li", name);
  node.append(element("span", "Waiting"));
  byId("pipeline").append(node);
  return node;
});
const pipelineRun = byId("release-run");
const pipelinePause = byId("release-pause");
const pipelineStatus = byId("pipeline-status");
let timer;
let step = 0;
let failure = -1;
let paused = false;

function stageStatus(index, value, state) {
  stageNodes[index].dataset.state = state;
  stageNodes[index].querySelector("span").textContent = value;
}

function finishPipeline(message) {
  clearTimeout(timer);
  pipelineStatus.textContent = message;
  pipelinePause.disabled = true;
  pipelinePause.textContent = "Pause";
}

function runStep() {
  stageStatus(step, "Running", "running");
  pipelineStatus.textContent = `${phases[step]} in progress.`;
  timer = setTimeout(() => {
    if (step === failure) {
      stageStatus(step, "Blocked", "blocked");
      const message = step === 4 ? "Smoke tests failed. The simulated release was rolled back." : `Release stopped at ${phases[step].toLowerCase()}. No deployment was made.`;
      finishPipeline(message);
    } else {
      stageStatus(step, "Passed", "pass");
      step += 1;
      if (step === phases.length) finishPipeline("All checks passed. The simulated release is live.");
      else runStep();
    }
  }, 520);
}

pipelineRun.addEventListener("click", () => {
  clearTimeout(timer);
  const selected = document.querySelector('input[name="fault"]:checked').value;
  failure = selected === "none" ? -1 : Number(selected);
  step = 0;
  paused = false;
  pipelinePause.disabled = false;
  pipelinePause.textContent = "Pause";
  stageNodes.forEach((_, index) => stageStatus(index, "Waiting", "idle"));
  runStep();
});
pipelinePause.addEventListener("click", () => {
  paused = !paused;
  if (paused) {
    clearTimeout(timer);
    stageStatus(step, "Paused", "running");
    pipelineStatus.textContent = "Pipeline paused.";
    pipelinePause.textContent = "Resume";
  } else {
    pipelinePause.textContent = "Pause";
    runStep();
  }
});
