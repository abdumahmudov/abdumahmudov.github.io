// ===== Tarjimalar =====
// HTML ichidagi o'zbekcha matn asosiy (Google shuni o'qiydi).
// "EN" bosilganda data-i18n belgilangan elementlar shu lug'atdan almashtiriladi.
const T = {
  uz: {},
  en: {
    skip: "Skip to main content",
    nav_about: "About",
    nav_dir: "What I do",
    nav_skills: "Skills",
    nav_contact: "Contact",
    hello: "Hi, I'm",
    role: "Fullstack developer",
    place: "Namangan, Uzbekistan",
    lead: "I build websites: first I sketch how they look, then I write the code and put them online. My goal is to master every area of computing.",
    cta_tg: "Message me on Telegram",
    cta_dir: "See what I do",
    b1: "Design",
    b2: "Code",
    b3: "Publish",
    about_title: "About me",
    about_p1: "I'm 17, from Namangan region, in my final (11th) year at a Russian-language school. I spend my free time building websites: I sketch a page in Figma first, then write it in code.",
    about_p2: "I speak Russian fluently and take English seriously: I scored 6.5 on IELTS and I'm working to raise it. The best programming courses and docs are in English, so this matters a lot to me.",
    f_age: "Age",
    f_school: "School",
    f_school_v: "th grade",
    f_ielts: "IELTS score",
    f_city: "Region",
    dir_title: "What I do",
    dir_sub: "The areas I work in, and how far along I am in each.",
    d1_t: "Web development",
    d1_w: "Creating websites that open in any browser, by writing code.",
    d1_a: "I write websites from scratch",
    d1_b: "I make them look good on phones and computers",
    d1_c: "I put them online",
    d2_t: "Design",
    d2_w: "Planning how a website will look before any code is written.",
    d2_a: "I sketch page layouts in Figma",
    d2_b: "I choose fitting colors and fonts",
    d3_t: "Languages",
    d3_w: "Besides Uzbek, I speak two languages. They let me work with courses, docs and people from all over the world.",
    lang_en: "English",
    lv_en: "IELTS 6.5: good level",
    note_en: "I read technical articles and courses in the original, and I'm working to raise my score.",
    lang_ru: "Russian",
    lv_ru: "Fluent",
    note_ru: "I study at a Russian-language school, so all my classes are in Russian. No certificate yet.",
    d4_t: "Next goal: fullstack",
    d4_w: "Being able to build both the part of a site you see and the part behind it (the server and where data is stored).",
    d4_a: "— making sites live and interactive",
    d4_b: "— the \"invisible\" server side of a site",
    d4_db: "Databases",
    d4_c: "— storing users' information",
    lv2: "Learning and using it in practice",
    lv0: "Planned: my next steps",
    key: "Level scale:",
    k1: "beginner",
    k4: "expert",
    skills_title: "Skills",
    skills_sub: "The tools I work with and what they're for, in plain words.",
    t_html: "The skeleton of a site: where headings, text and images go.",
    t_css: "The site's \"clothes\": colors, fonts, layout and animations.",
    t_git: "Saves every change to the code, so you can always go back if something breaks.",
    t_gh: "A service that stores code online and hosts websites for free. This site lives there too.",
    t_figma: "An app for drawing website designs: the blueprint before the code.",
    contact_title: "Contact",
    contact_lead: "Need a website, have a question, or just want to say hi? Write to me. Telegram is the fastest way to reach me.",
    foot_built: "Hand-written in HTML and CSS, hosted on GitHub Pages."
  }
};

const root = document.documentElement;
const nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach(el => { T.uz[el.dataset.i18n] = el.textContent; });

function save(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* xotira yopiq bo'lsa ham sayt ishlayveradi */ }
}

// ===== Til almashtirish (silliq o'tish bilan) =====
function applyLang(lang) {
  nodes.forEach(el => {
    const text = T[lang][el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });
  root.setAttribute("lang", lang);
  document.title = lang === "en"
    ? "Abrorxon Abdumaxmudov — Fullstack developer | Portfolio"
    : "Abrorxon Abdumaxmudov — Fullstack dasturchi | Portfolio";
  save("lang", lang);
}

document.getElementById("langBtn").addEventListener("click", () => {
  const next = root.getAttribute("lang") === "en" ? "uz" : "en";
  const main = document.getElementById("main");
  main.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).onfinish = () => {
    applyLang(next);
    main.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out", fill: "forwards" });
  };
});
if (root.getAttribute("lang") === "en") applyLang("en");

// ===== Yorug' / qorong'i rejim =====
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#131a2b" : "#f5f7fb");
  // ikonka qayta aylanib chiqishi uchun
  themeBtn.querySelectorAll("svg").forEach(s => { s.style.animation = "none"; s.offsetWidth; s.style.animation = ""; });
  save("theme", next);
});

// ===== Telefon menyusi =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// ===== Pastga aylantirganda elementlarni ko'rsatish =====
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el) {
  const to = parseFloat(el.dataset.to);
  const dec = parseInt(el.dataset.dec || "0", 10);
  if (reduce) { el.textContent = to.toFixed(dec); return; }
  const start = performance.now(), dur = 1200;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * eased).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll(".count").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Menyu: qaysi bo'limda turganini belgilash
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
}

// ===== O'qish jarayoni chizig'i va panel soyasi =====
const bar = document.querySelector(".progress");
const header = document.querySelector(".top");
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  header.classList.toggle("scrolled", scrollY > 10);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Joriy yil =====
document.getElementById("year").textContent = new Date().getFullYear();
