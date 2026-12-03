// Page behaviour: countdown, mobile menu, scroll-spy, topic switcher, mobile action bar, cycle reveal.
// Everything is progressive: content and links work without this script.
import { daysUntilCsv, daysLeftText, mailto, TOPICS } from "../data/site";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. CSV countdown — real date in the browser; after 01.01.2027 the counter disappears. */
function initCountdown(): void {
  const days = daysUntilCsv();
  document.querySelectorAll<HTMLElement>("[data-csv-state]").forEach((el) => {
    el.dataset.csvState = days > 0 ? "before" : "after";
  });
  if (days > 0) {
    document.querySelectorAll<HTMLElement>("[data-csv-days]").forEach((el) => {
      el.textContent = daysLeftText(days);
    });
  }
}

/* 2. Mobile menu: full screen, closes on choice and Esc, focus returns to the toggle. */
function initMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  const label = document.querySelector<HTMLElement>("[data-menu-label]");
  if (!toggle || !menu) return;
  const setOpen = (open: boolean, returnFocus = true): void => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (label) label.textContent = open ? "Закрити меню" : "Відкрити меню";
    if (open) menu.querySelector<HTMLElement>("a, [tabindex]")?.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false, false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
  });
  window.matchMedia("(min-width: 60rem)").addEventListener("change", (m) => {
    if (m.matches && !menu.hidden) setOpen(false, false);
  });
}

/* 3. Scroll-spy: the red circle moves under the active menu item. */
function initSpy(): void {
  const list = document.querySelector<HTMLElement>("[data-spy-list]");
  const dot = document.querySelector<HTMLElement>("[data-spy-dot]");
  if (!list || !dot) return;
  const links = Array.from(list.querySelectorAll<HTMLAnchorElement>("[data-spy-link]"));
  const sections = links
    .map((a) => document.getElementById(a.dataset.spyLink ?? ""))
    .filter((s): s is HTMLElement => s !== null);
  let current = "";
  const place = (id: string): void => {
    const link = links.find((a) => a.dataset.spyLink === id);
    links.forEach((a) => a.removeAttribute("aria-current"));
    if (!link) { dot.classList.remove("is-on"); current = ""; return; }
    link.setAttribute("aria-current", "true");
    const x = link.offsetLeft + link.offsetWidth / 2 - dot.offsetWidth / 2;
    if (!current || reduce) dot.classList.add("no-anim");
    dot.style.setProperty("--spy-x", `${x}px`);
    dot.classList.add("is-on");
    if (!current || reduce) requestAnimationFrame(() => requestAnimationFrame(() => dot.classList.remove("no-anim")));
    current = id;
  };
  let ticking = false;
  const update = (): void => {
    ticking = false;
    const line = window.innerHeight * 0.35;
    let active = "";
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) active = s.id;
    }
    if (active !== current) place(active);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", () => { const id = current; current = ""; if (id) place(id); update(); });
  update();
}

/* 4. Topic switcher in #kontakty changes the e-mail subject. */
function initTopics(): void {
  const group = document.querySelector<HTMLElement>("[data-topics]");
  const target = document.querySelector<HTMLAnchorElement>("[data-topic-mail]");
  if (!group || !target) return;
  const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>("button[data-topic]"));
  buttons.forEach((b) => b.addEventListener("click", () => {
    buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const t = TOPICS.find((x) => x.key === b.dataset.topic);
    if (t) {
      target.href = mailto(t.subject);
      const out = document.querySelector<HTMLElement>("[data-topic-out]");
      if (out) out.textContent = t.subject;
    }
  }));
}

/* 5. Mobile action bar appears once the first screen is gone. */
function initBar(): void {
  const bar = document.querySelector<HTMLElement>("[data-bar]");
  const hero = document.getElementById("hero");
  const end = document.querySelector<HTMLElement>("[data-bar-stop]");
  if (!bar || !hero || !("IntersectionObserver" in window)) { bar?.classList.add("is-on"); return; }
  let heroGone = false;
  let atEnd = false;
  const sync = (): void => { bar.classList.toggle("is-on", heroGone && !atEnd); bar.inert = !(heroGone && !atEnd); };
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; sync(); }).observe(hero);
  if (end) new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(end);
  sync();
}

/* 6. The cycle line draws once and the circle travels to «Сервіс». */
function initCycle(): void {
  const items = document.querySelectorAll<HTMLElement>("[data-play]");
  if (reduce || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-played")); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-played"); io.unobserve(e.target); }
  }, { threshold: 0.4 });
  items.forEach((el) => io.observe(el));
}

initCountdown();
initMenu();
initSpy();
initTopics();
initBar();
initCycle();
