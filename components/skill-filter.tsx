"use client";

import { Search, X } from "lucide-react";
import { Fragment, useRef, useState, type ReactNode } from "react";

type Skill = { id: string; title: string; text: string; card: ReactNode };

export function SkillFilter({ skills }: { skills: Skill[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const results = useRef<HTMLDivElement>(null);

  function animateChange() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void import("motion/mini").then(({ animate }) => {
      if (results.current) animate(results.current, { opacity: [0.82, 1] }, { duration: 0.18 });
    }).catch(() => undefined);
  }

  const search = query.trim().toLowerCase();
  const shown = skills.filter((skill) => (category === "all" || skill.id === category) && skill.text.includes(search));

  function reset() {
    setQuery("");
    setCategory("all");
    animateChange();
  }

  return <>
    <div className="skill-controls">
      <label className="skill-search"><span>Find a skill or tool</span>
        <span><Search size={18} aria-hidden /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Terraform or Kubernetes" /></span>
      </label>
      <div className="skill-categories" aria-label="Filter by expertise">
        <button type="button" aria-pressed={category === "all"} onClick={() => { setCategory("all"); animateChange(); }}>All skills</button>
        {skills.map((skill) => <button key={skill.id} type="button" aria-pressed={category === skill.id} onClick={() => { setCategory(skill.id); animateChange(); }}>{skill.title}</button>)}
      </div>
    </div>
    <p className="sr-only" aria-live="polite">{shown.length} areas of expertise shown</p>
    <div ref={results}>{shown.length > 0
      ? <div className="capabilities">{shown.map((skill) => <Fragment key={skill.id}>{skill.card}</Fragment>)}</div>
      : <div className="skills-empty"><p>No matching skills or tools.</p><button className="text-link" type="button" onClick={reset}><X size={16} aria-hidden /> Clear filters</button></div>}</div>
  </>;
}
