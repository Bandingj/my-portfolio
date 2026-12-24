"use strict";

const theme = document.documentElement;
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
try {
  theme.dataset.mode = localStorage.getItem("cloud-lab-theme") === "light" ? "light" : "dark";
} catch {
  // The default theme works even when local storage is unavailable.
}
document.querySelector(".bar .mode").addEventListener("click", () => {
  const mode = theme.dataset.mode === "dark" ? "light" : "dark";
  theme.dataset.mode = mode;
  try {
    localStorage.setItem("cloud-lab-theme", mode);
  } catch {
    // The change still applies to the current page.
  }
});

const menu = document.getElementById("menu");
const menuButton = document.querySelector(".bar .menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => setMenu(false));
document.querySelector(".bar").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
document.querySelector(".year").textContent = String(new Date().getFullYear());

const roleTitles = [...document.querySelectorAll(".roles > [aria-hidden=true]")];
let currentTitle = 0;
let titleTimer;
function syncTitleMotion() {
  clearInterval(titleTimer);
  if (motionPreference.matches || roleTitles.length < 2) return;
  titleTimer = setInterval(() => {
    const nextTitle = (currentTitle + 1) % roleTitles.length;
    roleTitles.forEach((title, index) => {
      title.classList.toggle("now", index === nextTitle);
      title.classList.toggle("past", index === currentTitle);
    });
    currentTitle = nextTitle;
  }, 2600);
}
syncTitleMotion();
motionPreference.addEventListener("change", syncTitleMotion);

function node(tag, value = "", className = "") {
  const result = document.createElement(tag);
  if (value) result.textContent = value;
  if (className) result.className = className;
  return result;
}

const hiringTracks = [
  { id: "platform", tag: "Platform", label: "Platform engineering" },
  { id: "security", tag: "Security", label: "DevSecOps and cloud security" },
  { id: "cloud", tag: "Cloud", label: "Cloud engineering" },
  { id: "devops", tag: "DevOps", label: "DevOps" },
  { id: "sre", tag: "Reliability", label: "Site reliability" },
];

function setupPortfolio({ person, positions, capabilities, certifications }) {
  const tools = [
    ["AWS", "aws"], ["Kubernetes", "kubernetes"], ["Terraform", "terraform"],
    ["Docker", "docker"], ["Jenkins", "jenkins"], ["GitHub Actions", "github"],
    ["Ansible", "ansible"], ["Prometheus", "prometheus"], ["Grafana", "grafana"],
    ["Python", "python"], ["Linux", "linux"], ["Bash", "bash"],
    ["CloudFormation", "cloudformation"], ["Git", "git"], ["DevSecOps", "devsecops"],
    ["Cloud security", "cloud-security"], ["Databases", "database"],
    ["Cost optimization", "cost-optimization"], ["Infrastructure design", "infrastructure-design"],
  ];
  const marquee = document.getElementById("tools");
  const toolList = node("ul");
  for (const [label, icon] of tools) {
    const item = node("li");
    const logo = new Image(34, 34);
    logo.src = `assets/icons/${icon}.svg`;
    logo.alt = "";
    item.append(logo, label);
    toolList.append(item);
  }
  const repeatedList = toolList.cloneNode(true);
  repeatedList.setAttribute("aria-hidden", "true");
  marquee.append(toolList, repeatedList);

  const capabilityTracks = {
    infrastructure: "cloud", delivery: "devops", containers: "platform",
    security: "security", monitoring: "sre", automation: "devops",
  };
  const toolkit = document.getElementById("toolkit-items");
  for (const capability of capabilities) {
    const row = node("div", "", `on-${capabilityTracks[capability.id]}`);
    row.dataset.track = capabilityTracks[capability.id];
    const description = node("dd");
    description.append(node("p", capability.description, "what"), node("p", capability.tools.join(", ")));
    row.append(node("dt", capability.title), description);
    toolkit.append(row);
  }

  const issuers = new Set(certifications.map(({ issuer }) => issuer));
  for (const issuer of issuers) {
    const certificates = certifications.filter((item) => item.issuer === issuer);
    const group = node("div");
    const list = node("ul");
    for (const certificate of certificates) {
      const row = node("li");
      row.append(node("strong", certificate.name));
      list.append(row);
    }
    group.append(node("h3", issuer), list);
    document.getElementById("certificate-groups").append(group);
  }

  const site = document.querySelector(".site");
  const picker = document.querySelector(".picker");
  const controls = document.getElementById("hiring-tracks");
  const career = document.getElementById("career");
  const riding = document.querySelector(".riding");
  const reset = riding.querySelector("button");
  const trackForTag = Object.fromEntries(hiringTracks.map(({ id, tag }) => [tag, id]));
  let activeTrack = null;
  let pickerAboveScreen = false;

  function showResetButton() {
    const visible = Boolean(activeTrack && pickerAboveScreen);
    riding.classList.toggle("show", visible);
    riding.setAttribute("aria-hidden", String(!visible));
    reset.tabIndex = visible ? 0 : -1;
  }

  function showTrack(selected) {
    activeTrack = selected;
    site.className = selected ? `site choosing on-${selected.id}` : "site";
    riding.firstElementChild.textContent = selected?.label ?? "";
    riding.firstElementChild.className = selected ? `on-${selected.id}` : "";
    showResetButton();

    for (const button of controls.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.lineLabel === selected?.id));
    }
    for (const row of toolkit.children) {
      row.classList.toggle("off", Boolean(selected && row.dataset.track !== selected.id));
    }

    career.replaceChildren();
    let visiblePoints = 0;
    positions.forEach((position, index) => {
      const article = node("article", "", `job ${index % 2 ? "route-left" : "route-right"}`);
      const points = selected ? position.details.filter((point) => point.tracks.includes(selected.tag)) : position.details;
      const tags = new Set(position.details.flatMap((point) => point.tracks));
      article.dataset.job = "";
      article.dataset.stops = [...tags].map((tag) => trackForTag[tag]).filter(Boolean).join(" ");
      const header = node("header");
      const heading = node("h3");
      heading.append(node("span", position.role));
      const company = node("p", "", "company");
      company.append(node("strong", position.employer));
      header.append(node("p", position.dates, "when"), heading, company);
      article.append(header);

      if (points.length) {
        const list = node("ul", "", "points");
        for (const point of points) {
          const item = node("li", "", `on-${selected?.id ?? trackForTag[point.tracks[0]]}`);
          item.append(node("p", point.text));
          list.append(item);
        }
        article.append(list);
      } else {
        article.append(node("p", `No ${selected.label.toLowerCase()} responsibilities listed for this role.`, "none"));
      }
      visiblePoints += points.length;
      career.append(article);
      if (index < positions.length - 1) {
        const spacer = node("div", "", "band");
        spacer.dataset.band = "";
        spacer.setAttribute("aria-hidden", "true");
        career.append(spacer);
      }
    });
    document.getElementById("experience-status").textContent = `${visiblePoints} responsibilities shown.`;
    document.querySelector(".journey").dispatchEvent(new Event("trackchange"));
  }

  for (const track of hiringTracks) {
    const item = node("li", "", `on-${track.id}`);
    const button = node("button", track.label);
    button.type = "button";
    button.dataset.lineLabel = track.id;
    button.setAttribute("aria-controls", "career");
    button.addEventListener("click", () => showTrack(activeTrack === track ? null : track));
    item.append(button);
    controls.append(item);
  }
  reset.addEventListener("click", () => {
    const selectedButton = controls.querySelector(`[data-line-label="${activeTrack.id}"]`);
    showTrack(null);
    if (selectedButton.getBoundingClientRect().bottom > 0) selectedButton.focus();
  });
  const pickerObserver = new IntersectionObserver(([entry]) => {
    pickerAboveScreen = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    showResetButton();
  }, { rootMargin: "-90px 0px 0px" });
  pickerObserver.observe(picker);
  showTrack(hiringTracks.find((track) => track.id === new URLSearchParams(location.search).get("for")) ?? null);

  const contact = document.getElementById("contact-form");
  const draft = document.getElementById("open-draft");
  const draftStatus = document.getElementById("draft-status");
  contact.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(contact);
    const name = fields.get("name").trim();
    const subject = fields.get("subject").trim();
    const message = fields.get("message").trim();
    if (name.length < 2 || !subject || message.length < 10) {
      draftStatus.textContent = "Enter your name, a subject, and at least 10 characters in the message.";
      return;
    }
    const body = `${message}\n\n${name}\n${fields.get("email").trim()}`;
    draft.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    draft.hidden = false;
    draftStatus.textContent = "Your email draft is ready to open.";
    draft.focus();
  });
  contact.addEventListener("input", () => {
    draft.hidden = true;
    draftStatus.textContent = "Review and send the draft from your email app.";
  });
}

if (window.portfolio) {
  // Retain links to the former About section.
  if (location.hash === "#about") location.replace("about.html");
  setupPortfolio(window.portfolio);
}
