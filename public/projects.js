"use strict";

{
  const { projects } = window.portfolio;
  const byId = (id) => document.getElementById(id);

  function chips(values) {
    const list = node("ul", "", "chips");
    values.forEach((value) => list.append(node("li", value)));
    return list;
  }

  function filterButton(label, active) {
    const button = node("button", label, "filter");
    button.type = "button";
    button.setAttribute("aria-pressed", String(active));
    return button;
  }

  function markSelected(container, selected) {
    container.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
  }

  const dialog = byId("detail-dialog");

  function githubLink(url) {
    const link = node("a", "View on GitHub ↗", "inline-link project-source");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function openDetails(topic, title, sections, tools = [], flow = [], sourceUrl) {
    const content = byId("dialog-content");
    const heading = node("h2", title);
    heading.id = "dialog-title";
    content.replaceChildren(node("p", topic, "eyebrow"), heading);
    for (const [label, paragraph] of sections) content.append(node("h3", label), node("p", paragraph));
    if (flow.length) content.append(node("div", flow.join(" → "), "flow"));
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
    const card = node("article", "", "project");
    const visual = node("div", "", "project-top");
    visual.dataset.tone = project.theme;
    visual.append(node("small", project.category), node("strong", project.metric));
    const content = node("div", "", "project-body");
    const details = node("button", "Read case study ↗", "inline-link");
    details.type = "button";
    details.setAttribute("aria-label", "Read case study: " + project.title);
    details.addEventListener("click", () => openDetails(project.employer + " / " + project.category, project.title, [
      ["Challenge", project.challenge], ["My contribution", project.contribution], ["Outcome", project.result],
    ], project.tools, project.flow, project.githubUrl));
    const links = node("div", "", "project-actions");
    links.append(details);
    if (project.githubUrl) links.append(githubLink(project.githubUrl));
    content.append(node("h3", project.title), node("p", project.description), chips(project.tools), links);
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
    button.append(node("small", String(total)));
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
    const button = node("button", title + " ↗", "inline-link");
    button.type = "button";
    button.addEventListener("click", () => openDetails("Technical note", title, sections));
    byId("guides").append(button);
  });
}
