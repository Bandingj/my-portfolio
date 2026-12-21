"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Layers3, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "/work", label: "Work" },
  { href: "/expertise", label: "Expertise" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("bdj-theme", theme); } catch { /* use the selected theme for this page */ }
  }

  return <header className="site-header">
    <div className="shell nav-inner">
      <Link prefetch={false} href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Layers3 size={19} aria-hidden /></span> Banding Jawara
      </Link>
      <nav className={open ? "nav-links is-open" : "nav-links"} id="main-navigation" aria-label="Main navigation">
        {links.map(({ href, label }) => <Link key={href} href={href}
          aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}
          onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="mobile-contact" prefetch={false} href="/contact" aria-current={path === "/contact" ? "page" : undefined} onClick={() => setOpen(false)}>Contact</Link>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
          <Moon className="moon" size={18} aria-hidden /><Sun className="sun" size={18} aria-hidden />
        </button>
        <Link className="button nav-contact" prefetch={false} href="/contact" aria-current={path === "/contact" ? "page" : undefined}>Contact <ArrowUpRight size={16} aria-hidden /></Link>
        <button id="menu-button" className="icon-btn menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
    </div>
  </header>;
}
