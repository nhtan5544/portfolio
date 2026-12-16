"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cvRequest } from "@/lib/site";

const sections = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <nav aria-label="Main" className="wrap flex h-16 items-center gap-3 md:h-19 md:gap-9"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            document.getElementById("menu-toggle")?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}>
        <a href="#home" onClick={() => setOpen(false)} className="mr-auto flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-base font-bold tracking-tighter text-primary-foreground" aria-hidden="true">TN</span>
          Tan Nguyen
        </a>
        <button type="button" id="menu-toggle" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="order-last grid size-11 place-items-center md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b bg-background px-5 py-3 text-sm font-medium text-muted-foreground md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {sections.map(([label, href]) => (
            <a key={href} href={href} className="py-3 hover:text-primary" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="action outline-action" href={cvRequest} onClick={() => setOpen(false)}>Request CV <ArrowUpRight /></a>
      </nav>
    </header>
  );
}
