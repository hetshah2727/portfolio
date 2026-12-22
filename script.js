/* =========================================================
   HET.md — conductor
   One fixed stage. Each scroll / swipe / key = one scene.
   ========================================================= */
{
const CONFIG = {
  email: "hetmshah05@gmail.com",
  calendar: "", // Calendly / Cal.com link. Empty = "book a call" opens an email.
  photos: "assets/photos/het-", // het-standing.png, het-pointing.png, het-arms-crossed.png, het-waving.png
};

/* ---------------- data ---------------- */
const PROJECTS = [
  {
    tab: "Wizard", n: "1", title: "Wizard AI Agent", one: "A voice-driven bug-reporting agent that tests web apps on its own.", problem: "Writing a good bug report is slow: reproduce it, screenshot it, describe the steps, fill the form.", built: "Speak the bug. Whisper (via Groq) transcribes it, a Gemini agent turns it into a test plan, Playwright drives a real browser to reproduce and verify, DeepSeek OCR annotates the screenshots, and the report lands in a Next.js dashboard with auth and user-level access control.", wall: "#cb9cf8", floor: "#ffabc8",
    sub: "A voice-driven bug-reporting agent. Describe a bug out loud: it transcribes you, plans a test, drives a real browser with Playwright, annotates the screenshots and files a structured report.",
    metrics: [["Voice→bug", "speech to structured report, no forms"], ["Autonomous", "Playwright navigation and UI checks"], ["Role-based", "auth and user-level access control"]],
    pipe: [["Voice input", "user"], ["Whisper · Groq", "speech → text"], ["Gemini agent", "intent + test plan", "hl"], ["Playwright", "navigate · verify"], ["DeepSeek OCR", "annotate"], ["FastAPI + DB", "auth · access"], ["Next.js dashboard", "reports", "hl2"]],
    tags: ["Python", "FastAPI", "Next.js", "Gemini API", "Whisper", "Groq API", "DeepSeek OCR", "Playwright"],
    links: [["live demo ↗", "https://wizard-blush.vercel.app/dashboard"]],
    note: "demo password: Wizard123@xyz",
  },
  {
    tab: "Fraud", n: "2", title: "Document Fraud Detection", one: "Forgery detection for document images, chosen by benchmark rather than by hype.", problem: "Forged documents get past manual review, and a model is only useful if bad inputs never reach it.", built: "Benchmarked ResNet50, ViT-B/16 and CLIP ViT-B/32 on the same data and shipped ViT-B/16. A validation layer rejects oversized, low-resolution and corrupted files before inference. Deployed as a public Hugging Face Space you can try below.", wall: "#f8d867", floor: "#5e9dc3",
    sub: "Forgery detection for document images. I benchmarked ResNet50, ViT-B/16 and CLIP ViT-B/32 on the same data and shipped the winner, behind a validation layer that rejects oversized, low-res and corrupted files.",
    metrics: [["1.00", "precision, recall and F1 on the test benchmark"], ["~18.8ms", "inference per request"], ["3 → 1", "architectures benchmarked, ViT-B/16 shipped"]],
    pipe: [["Upload", "document image"], ["Validate", "size · res · corrupt"], ["Preprocess", "→ tensor"], ["ViT-B/16", "classifier", "hl"], ["Verdict", "genuine / forged", "hl2"]],
    tags: ["PyTorch", "ViT-B/16", "ResNet50", "CLIP", "Hugging Face Spaces"],
    links: [["try it here", "demo:https://wellknownh-document-fraud-detection.hf.space"], ["hugging face ↗", "https://huggingface.co/spaces/wellknownh/document-fraud-detection"]],
  },
  {
    tab: "Traffic", n: "3", title: "Real-Time Traffic Violation Detection", one: "Flags helmet, triple-riding and seatbelt violations in live video.", problem: "Checking every rider and driver for helmets, seatbelts and triple riding by eye does not scale to live traffic.", built: "A YOLOv8 detector trained on a custom dataset runs on live video streams, draws real-time bounding boxes, applies a rule check for each violation type and reads text in the scene with OCR.", wall: "#b0be77", floor: "#26512f",
    sub: "Flags helmet, triple-riding and seatbelt violations in live video. A YOLOv8 detector trained on a custom dataset, a rule layer for each violation, and an OCR stage.",
    metrics: [["80–85%", "detection accuracy on a custom dataset"], ["3 rules", "helmet · triple riding · seatbelt"], ["Live", "real-time inference on video streams"]],
    pipe: [["Live video", "stream"], ["Frame capture", "per frame"], ["YOLOv8", "detect", "hl"], ["Violation rules", "3 checks"], ["OCR", "text"], ["Flagged output", "boxes + events", "hl2"]],
    tags: ["YOLOv8", "Python", "OCR", "Custom dataset"],
    links: [["github ↗", "https://github.com/hetshah2727/Real-Time-Traffic-Violation-Detection"]],
  },
  {
    tab: "Meeting", n: "4", title: "AI Meeting Notes Summarizer", one: "Turns meeting transcripts into decisions, action items and a knowledge base you can ask.", problem: "Decisions and action items get lost after meetings, and nobody re-reads old transcripts.", built: "A LangChain + Gemini pipeline that summarizes transcripts, extracts action items, tracks decisions and answers follow-up questions with RAG over past meetings. Served through FastAPI with PostgreSQL storage.", wall: "#69b488", floor: "#f4efe8",
    sub: "Meeting intelligence: summaries, action items, decision tracking, and a chat that answers from past meetings with retrieval-augmented generation.",
    metrics: [["4", "outputs: summary · actions · decisions · Q&A"], ["RAG", "answers grounded in your own meetings"], ["API", "FastAPI + PostgreSQL backend"]],
    pipe: [["Transcript", "meeting text"], ["Chunk + embed", "LangChain"], ["Vector store", "PostgreSQL"], ["Gemini", "retrieve → generate", "hl"], ["Extractors", "actions · decisions"], ["Chat API", "FastAPI", "hl2"]],
    tags: ["LangChain", "Gemini", "RAG", "FastAPI", "PostgreSQL", "Python"],
    links: [["github ↗", "https://github.com/hetshah2727/AI-Meeting-Notes-Summeriser"]],
  },
];

const CERTS = [
  { n: "aws", logo: "aws.svg", plate: "#ffffff", alt: "AWS", room: "#ffd21e", t: "AWS Academy: Machine Learning Foundations", d: "Amazon Web Services Academy." },
  { n: "aws", logo: "aws.svg", plate: "#ffffff", alt: "AWS", room: "#5e9dc3", t: "AWS Academy: Data Engineering", d: "Amazon Web Services Academy." },
  { n: "iot", logo: "edunet.svg", plate: "#ffffff", alt: "Edunet Foundation", room: "#b0be77", t: "Certificate in Internet of Things", d: "Edunet Foundation." },
  { n: "3rd", logo: "parul.png", plate: "#1c2148", alt: "Parul University", room: "#ffabc8", t: "Ideathon 2021 · 3rd place", d: "Parul University." },
  { n: "★", logo: "dreams-design.png", plate: "#ffffff", alt: "Dreams Design", room: "#cb9cf8", t: "Shining Star Award", d: "Dreams Design, for the company website." },
];

const SKILLS = [
  ["RAG", "k-cob"], ["LangChain", ""], ["AI agents", "k-acc"], ["FastAPI", "k-ink"], ["PyTorch", ""], ["ViT-B/16", "k-ser"],
  ["YOLOv8", "k-ink"], ["OCR", ""], ["Gemini", "k-lil"], ["Groq", ""], ["Whisper", "k-ser"], ["Playwright", "k-cob"],
  ["Docker", ""], ["Keycloak SSO", "k-ink"], ["JWT", ""], ["PostgreSQL", "k-cob"], ["vector DBs", "k-acc"], ["Python", "k-ink"],
  ["SQL", ""], ["scikit-learn", ""], ["Pandas", "k-ser"], ["NumPy", ""], ["Next.js", "k-lil"], ["NLP", "k-acc"], ["CLIP", "k-ser"], ["REST APIs", ""],
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFlow = () => innerWidth < 900 || innerHeight < 600;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hasGsap = !!window.gsap;
const G = hasGsap ? gsap : null;

const body = document.body;
const stage = $("#stage");
const scenes = $$(".scene");
const dot = $("#dot");
let cur = 0, busy = false, flow = isFlow(), sceneTl = null;

/* ---------------- placeholder person (until real photos exist) ---------------- */
function personSVG(pose) {
  const arms = {
    standing: `<path d="M58 126 Q38 204 46 300 L62 300 Q60 214 72 152Z"/><path d="M142 126 Q160 200 150 250 L140 262 Q128 252 136 246 Q144 200 128 152Z"/>`,
    pointing: `<path d="M58 126 Q38 204 46 300 L62 300 Q60 214 72 152Z"/><path d="M140 124 L198 176 L190 190 L132 150Z"/>`,
    "arms-crossed": `<path d="M58 126 Q42 168 60 196 L72 176Z"/><path d="M142 126 Q158 168 140 196 L128 176Z"/><path d="M54 176 Q100 204 146 176 L148 204 Q100 230 52 204Z"/>`,
    waving: `<path d="M58 126 Q38 204 46 300 L62 300 Q60 214 72 152Z"/><path d="M140 128 L174 40 L190 46 L152 142Z"/><circle cx="182" cy="34" r="11"/>`,
  }[pose] || "";
  return `<svg class="ph" viewBox="0 0 200 580" preserveAspectRatio="xMidYMax meet" role="img" aria-label="photo slot: ${pose}">
    <g fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-opacity=".7" stroke-width="2" stroke-dasharray="6 6">
      <ellipse cx="100" cy="58" rx="30" ry="36"/>
      <path d="M90 92h20v20H90z"/>
      <path d="M58 122 Q100 104 142 122 L150 304 Q100 318 50 304Z"/>
      <path d="M60 302 L66 552 H96 L100 334 L104 552 H134 L140 302Z"/>
      ${arms}
    </g>
    <text class="ph-label" x="100" y="574" text-anchor="middle">photo: het-${pose}</text>
  </svg>`;
}

function loadPhoto(fig) {
  const pose = fig.dataset.photo;
  fig.innerHTML = personSVG(pose);
  const exts = ["webp", "png", "jpg"];
  const tryNext = (i) => {
    if (i >= exts.length) return;
    const img = new Image();
    img.alt = "Het Shah";
    img.onload = () => { fig.innerHTML = ""; fig.appendChild(img); fig.classList.add("has-photo"); };
    img.onerror = () => tryNext(i + 1);
    img.src = `${CONFIG.photos}${pose}.${exts[i]}`;
  };
  tryNext(0);
}
$$(".cut[data-photo]").forEach(loadPhoto);

/* ---------------- small icons for cards ---------------- */
const ICON = {
  person: personSVG("standing"),
  deck: `<svg viewBox="0 0 100 100"><rect x="22" y="24" width="52" height="64" rx="6" fill="#e9dfca" transform="rotate(-8 48 56)"/><rect x="28" y="18" width="52" height="64" rx="6" fill="#f3ead8" stroke="#201e1f" stroke-width="2"/><path d="M36 34h30M36 44h36M36 54h22" stroke="#201e1f" stroke-width="3" stroke-linecap="round"/><circle cx="68" cy="70" r="5" fill="#fc4109"/></svg>`,
  pills: `<svg viewBox="0 0 100 100"><rect x="10" y="62" width="44" height="18" rx="9" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><rect x="50" y="64" width="40" height="18" rx="9" fill="#063ec2"/><rect x="24" y="44" width="50" height="18" rx="9" fill="#201e1f" transform="rotate(-10 49 53)"/><rect x="40" y="26" width="34" height="18" rx="9" fill="#fc4109" transform="rotate(14 57 35)"/></svg>`,
  bubble: `<svg viewBox="0 0 100 100"><path d="M14 22h72a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10H46l-16 14 4-14H14A10 10 0 0 1 4 62V32a10 10 0 0 1 10-10z" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><path d="M18 38h50M18 50h60" stroke="#201e1f" stroke-width="3" stroke-linecap="round"/></svg>`,
  open: `<svg viewBox="0 0 100 100"><circle cx="30" cy="24" r="9" fill="#f4efe8" stroke="#201e1f" stroke-width="3"/><circle cx="30" cy="78" r="9" fill="#f4efe8" stroke="#201e1f" stroke-width="3"/><circle cx="72" cy="40" r="9" fill="#fc4109"/><path d="M30 33v36M72 49c0 16-26 12-38 24" stroke="#201e1f" stroke-width="3" fill="none"/></svg>`,
  quote: `<svg viewBox="0 0 100 100"><text x="50" y="80" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="86" fill="#ffabc8">“</text></svg>`,
  mail: `<svg viewBox="0 0 100 100"><rect x="18" y="14" width="64" height="76" rx="3" fill="#fffdf6"/><path d="M30 14v76" stroke="#fc4109" stroke-width="1.5"/><path d="M18 34h64M18 48h64M18 62h64M18 76h64" stroke="#5d9dc5" stroke-width="1.2" opacity=".7"/><path d="M38 44c8-6 18-6 30 0" stroke="#201e1f" stroke-width="2.5" fill="none"/></svg>`,
  hf: `<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="34" fill="#ffd21e" stroke="#201e1f" stroke-width="2"/><circle cx="38" cy="46" r="4" fill="#201e1f"/><circle cx="62" cy="46" r="4" fill="#201e1f"/><path d="M36 62q14 12 28 0" stroke="#201e1f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  chat: `<svg viewBox="0 0 100 100"><rect x="10" y="20" width="60" height="38" rx="19" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><rect x="34" y="50" width="56" height="32" rx="16" fill="#201e1f"/><circle cx="50" cy="66" r="3" fill="#f4efe8"/><circle cx="62" cy="66" r="3" fill="#f4efe8"/><circle cx="74" cy="66" r="3" fill="#fc4109"/></svg>`,
  signal: `<svg viewBox="0 0 100 100"><rect x="36" y="8" width="28" height="64" rx="7" fill="#201e1f"/><circle cx="50" cy="22" r="7" fill="#ff3b1a"/><circle cx="50" cy="40" r="7" fill="#4a3c30"/><circle cx="50" cy="58" r="7" fill="#4a3c30"/><rect x="47" y="72" width="6" height="22" fill="#fc4109"/></svg>`,
  trophy: `<svg viewBox="0 0 100 100"><path d="M30 16h40v18a20 20 0 0 1-40 0z" fill="#e9b949" stroke="#201e1f" stroke-width="2"/><path d="M30 22H18c0 14 8 18 14 18M70 22h12c0 14-8 18-14 18" fill="none" stroke="#201e1f" stroke-width="2"/><rect x="44" y="54" width="12" height="16" fill="#e9b949"/><rect x="32" y="70" width="36" height="12" rx="2" fill="#201e1f"/><text x="50" y="42" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="20" fill="#201e1f">3</text></svg>`,
  cloud: `<svg viewBox="0 0 100 100"><path d="M28 70a16 16 0 0 1 0-32 22 22 0 0 1 42-4 16 16 0 0 1 4 36z" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><path d="M34 82q16 8 32 0" stroke="#fc4109" stroke-width="3" fill="none"/></svg>`,
  db: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="24" rx="28" ry="10" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><path d="M22 24v52c0 6 12 10 28 10s28-4 28-10V24" fill="#f4efe8" stroke="#201e1f" stroke-width="2"/><path d="M22 42c0 6 12 10 28 10s28-4 28-10M22 60c0 6 12 10 28 10s28-4 28-10" fill="none" stroke="#201e1f" stroke-width="2"/><circle cx="68" cy="78" r="5" fill="#fc4109"/></svg>`,
  chip: `<svg viewBox="0 0 100 100"><rect x="28" y="28" width="44" height="44" rx="6" fill="#201e1f"/><rect x="38" y="38" width="24" height="24" rx="3" fill="#fc4109"/><path d="M36 28v-12M50 28v-12M64 28v-12M36 72v12M50 72v12M64 72v12M28 36h-12M28 50h-12M28 64h-12M72 36h12M72 50h12M72 64h12" stroke="#201e1f" stroke-width="4" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 100 100"><path d="M50 10l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" fill="#f8d867" stroke="#201e1f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="50" cy="52" r="5" fill="#fc4109"/></svg>`,
  pen: `<svg viewBox="0 0 100 100"><rect x="22" y="14" width="50" height="70" rx="3" fill="#fffdf6" stroke="#201e1f" stroke-width="2"/><path d="M30 30h34M30 42h34M30 54h22" stroke="#5d9dc5" stroke-width="2"/><path d="M60 78 L84 30 L92 34 L68 82 L58 86Z" fill="#fc4109" stroke="#201e1f" stroke-width="2"/></svg>`,
};

/* ---------------- render: projects (intro + one screen per project) ---------------- */
const slidesEl = $("#slides");
const pad2 = (n) => String(n).padStart(2, "0");
const linkHTML = (p) => p.links.map(([l, h]) => h.startsWith("demo:")
  ? `<button type="button" class="c-pill c-pill--ink" data-demo="${esc(h.slice(5))}">${esc(l)}</button>`
  : `<a class="c-pill${/live|github/.test(l) ? " c-pill--ink" : ""}" href="${esc(h)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("");
slidesEl.insertAdjacentHTML("beforeend", PROJECTS.map((p, i) => `
  <article class="slide pslide" data-k="${i + 1}" aria-label="Project ${i + 1} of ${PROJECTS.length}: ${esc(p.title)}">
    <div class="wall" style="--wall:${p.wall}"></div>
    <div class="floor" style="--floor:${p.floor}; --h:24%"></div>
    <header class="ps-head">
      <p class="ps-k mono">project ${pad2(i + 1)} / ${pad2(PROJECTS.length)}</p>
      <h3 class="ps-t">${esc(p.title)}<span class="end"></span></h3>
      <p class="ps-one">${esc(p.one)}</p>
    </header>
    <div class="ps-left">
      <div class="ps-b"><p class="ps-l mono">the problem</p><p>${esc(p.problem)}</p></div>
      <div class="ps-b"><p class="ps-l mono">what I built</p><p>${esc(p.built)}</p></div>
      <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="ps-links">${linkHTML(p)}${p.note ? `<span class="pnote">${esc(p.note)}</span>` : ""}</div>
    </div>
    <figure class="ps-arch">
      <figcaption class="mono">system architecture</figcaption>
      <div class="pipe">${p.pipe.map(([b, sm, c]) => `<div class="node ${c || ""}"><span>${esc(b)}</span><small>${esc(sm)}</small></div>`).join("")}</div>
    </figure>
    <ul class="ps-metrics">${p.metrics.map(([b, sm]) => `<li><b>${esc(b)}</b><span>${esc(sm)}</span></li>`).join("")}</ul>
  </article>`).join(""));
$("#agenda").innerHTML = PROJECTS.map((p, i) => `
  <li><button type="button" class="agenda__i" data-k="${i + 1}"><em>${pad2(i + 1)}</em><span><b>${esc(p.title)}</b><small>${esc(p.one)}</small></span><i aria-hidden="true">→</i></button></li>`).join("");
const pnav = $("#pnav");
pnav.innerHTML = `<button type="button" class="pn" data-d="-1" aria-label="Previous">←</button>` +
  PROJECTS.map((p, i) => `<button type="button" class="pn pn--n" data-k="${i + 1}" aria-label="Project ${i + 1}">${pad2(i + 1)}</button>`).join("") +
  `<button type="button" class="pn" data-d="1" aria-label="Next">→</button>`;
const slides = $$(".slide", slidesEl);
const NSTEP = slides.length;
let step = 0, stepTl = null;

function workUI() {
  $$(".pn--n", pnav).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.k === step)));
  if (scenes[cur] && scenes[cur].id === "s-work") {
    const sc = scenes[cur];
    crumbT.textContent = sc.dataset.crumb + (step ? ` · ${step}/${PROJECTS.length}` : "");
    hintT.textContent = step < NSTEP - 1 ? (step === 0 ? "first project" : "next project") : "scroll";
  }
}
function setStepSilent(k) {
  step = k;
  slides.forEach((sl, i) => { sl.classList.toggle("is-on", i === k); sl.classList.remove("is-leaving"); if (G) G.set(sl, { clearProps: "transform" }); });
  workUI();
}
function slideAnim(sl, delay = 0) {
  if (!G || flow || sl.classList.contains("slide--intro")) return;
  stepTl && stepTl.kill();
  pipeTl && pipeTl.kill();
  const tl = G.timeline({ delay, defaults: { ease: "expo.out" } });
  const end = typeOn(tl, $(".ps-t", sl), 0, true);
  tl.fromTo($$(".ps-k, .ps-one", sl), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, stagger: .08 }, .1);
  tl.fromTo($$(".ps-left > *", sl), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .8, stagger: .09 }, .35);
  tl.fromTo($(".ps-arch", sl), { opacity: 0, y: 30, rotation: 1.5 }, { opacity: 1, y: 0, rotation: 0, duration: 1 }, .3);
  tl.fromTo($$(".node", sl), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: .5, stagger: .06 }, .55);
  tl.fromTo($$(".ps-metrics li", sl), { y: innerHeight * .35, rotation: (i) => [-6, 4, -3][i] }, { y: 0, rotation: 0, duration: 1.1, stagger: .09 }, .25);
  tl.call(() => pipeDot(sl), null, Math.max(end, 1.3));
  stepTl = tl;
}
function showStep(k, anim = true) {
  if (k === step || k < 0 || k >= NSTEP) return;
  const dir = k > step ? 1 : -1;
  const old = slides[step], nu = slides[k];
  step = k;
  slides.forEach((sl) => sl.classList.toggle("is-on", sl === nu));
  workUI();
  if (anim && G && !reduce) {
    busy = true;
    old.classList.add("is-leaving");
    G.fromTo(old, { xPercent: 0 }, { xPercent: -100 * dir, duration: .95, ease: "expo.inOut", onComplete() { old.classList.remove("is-leaving"); G.set(old, { clearProps: "transform" }); } });
    G.fromTo(nu, { xPercent: 100 * dir }, { xPercent: 0, duration: .95, ease: "expo.inOut", onComplete() { busy = false; } });
    if (k === 0) G.delayedCall(.8, () => dotRest(.5)); else slideAnim(nu, .55);
  } else {
    if (k === 0) dotRest(0); else slideAnim(nu, 0);
  }
}
$("#agenda").addEventListener("click", (e) => { const b = e.target.closest(".agenda__i"); if (b && !busy) showStep(+b.dataset.k); });
pnav.addEventListener("click", (e) => {
  const b = e.target.closest(".pn"); if (!b || busy) return;
  if (b.dataset.k) showStep(+b.dataset.k); else advance(+b.dataset.d);
});

/* ---------------- render: open-source cards ---------------- */
$("#cards").innerHTML = CERTS.map((o, i) => {
  const inner = `<span class="index-card__in" style="--a:${[-3, 2, -1.5, 3, -2, 1.5][i]}deg"><span class="index-card__face">
      <span class="index-card__pic" style="--room:${o.room}"><span class="logo-plate" style="--plate:${o.plate}"><img src="assets/logos/${o.logo}" alt="${esc(o.alt)} logo"></span></span>
      <span class="index-card__n">${esc(o.n)}</span>${o.href ? `<span class="ocard__go">↗</span>` : ""}
      <span class="index-card__t">${esc(o.t)}</span>
      <span class="index-card__d">${esc(o.d)}</span></span></span>`;
  return o.href
    ? `<a class="ocard" data-pop2 href="${esc(o.href)}" target="_blank" rel="noopener">${inner}</a>`
    : `<div class="ocard" data-pop2 tabindex="0">${inner}</div>`;
}).join("");

/* ---------------- render: index ---------------- */
const photoImg = (pose) => `<img class="ic-photo" src="${CONFIG.photos}${pose}.webp" alt="" onerror="this.outerHTML=''">`;
ICON.photoStanding = photoImg("standing");
ICON.photoPointing = photoImg("pointing");
ICON.photoCrossed = photoImg("arms-crossed");
const CH = [
  { n: "H", t: "HET.md", room: "#063ec2", icon: "photoStanding" },
  { n: "1", t: "about me", room: "#26512f", icon: "quote" },
  { n: "2", t: "the actual job", room: "#b68a30", icon: "photoCrossed" },
  { n: "3", t: "ship the system, not the demo", room: "#5e9dc3", icon: "photoPointing" },
  { n: "4", t: "know the whole stack", room: "#f6a7c1", icon: "pills" },
  { n: "5", t: "certified & recognised", room: "#fa440d", icon: "trophy" },
  { n: "#", t: "say hi", room: "#fdfdfd", icon: "mail" },
];
const indexEl = $("#index"), indexBtn = $("#indexBtn"), track = $("#indexTrack");
track.innerHTML = CH.map((c, i) => `
  <a class="index-card" href="#${scenes[i].id}" data-i="${i}">
    <span class="index-card__in" style="--a:${[-2.5, 3, -1.5, 2, -3, 1.5, -2][i]}deg"><span class="index-card__face">
      <span class="index-card__pic" style="--room:${c.room};color:${i <= 1 ? "#f4efe8" : "#201e1f"}">${ICON[c.icon]}</span>
      <span class="index-card__n">${esc(c.n)}</span>
      <span class="index-card__t">${esc(c.t)}</span>
    </span></span>
  </a>`).join("");
const idot = document.createElement("i"); idot.className = "index__dot";

let indexOpen = false;
function openIndex() {
  indexOpen = true;
  indexEl.hidden = false;
  body.classList.add("index-open");
  indexBtn.setAttribute("aria-expanded", "true");
  const cards = $$(".index-card", track);
  cards[cur].appendChild(idot);
  const r = indexBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  if (G && !reduce) {
    G.fromTo(indexEl, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight) * 1.1}px at ${x}px ${y}px)`, duration: .9, ease: "expo.inOut" });
    G.fromTo(cards, { x: -innerWidth * .55, y: innerHeight * .45, rotation: -28 }, { x: 0, y: 0, rotation: 0, duration: 1.1, ease: "expo.out", stagger: .05, delay: .12 });
  } else indexEl.style.clipPath = "none";
  setTimeout(() => cards[cur].focus({ preventScroll: true }), 300);
}
function closeIndex(then) {
  if (!indexOpen) return then && then();
  indexOpen = false;
  indexBtn.setAttribute("aria-expanded", "false");
  const r = indexBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const done = () => { indexEl.hidden = true; body.classList.remove("index-open"); then && then(); };
  if (G && !reduce) G.to(indexEl, { clipPath: `circle(0px at ${x}px ${y}px)`, duration: .7, ease: "expo.inOut", onComplete: done });
  else done();
}
indexBtn.addEventListener("click", () => (indexOpen ? closeIndex() : openIndex()));
track.addEventListener("click", (e) => {
  const c = e.target.closest(".index-card"); if (!c) return;
  e.preventDefault();
  const i = +c.dataset.i;
  closeIndex(() => (i === cur && scenes[i].id === "s-work" ? showStep(0) : go(i, 0)));
});

/* ---------------- text splitting ---------------- */
function split(el) {
  if (el._chars) return el._chars;
  const chars = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          const word = document.createElement("span");
          word.style.whiteSpace = "nowrap";
          [...w].forEach((c) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; word.appendChild(s); chars.push(s); });
          frag.appendChild(word);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains("end")) walk(n);
    });
  };
  walk(el);
  el._chars = chars;
  return chars;
}

/* ---------------- the dot ---------------- */
let dotSize = 14;
function dotAt(x, y, size = 14, dur = .6, ease = "power3.out") {
  dotSize = size;
  if (!G || dur === 0) { dot.style.width = dot.style.height = size + "px"; dot.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px)`; return; }
  G.to(dot, { x: x - size / 2, y: y - size / 2, width: size, height: size, duration: dur, ease, overwrite: "auto" });
}
function dotCenter() {
  const r = dot.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
function endPoint(end) {
  const r = end.getBoundingClientRect();
  return { x: r.left + 9, y: r.bottom - 8 };
}
function charPoint(ch) {
  const r = ch.getBoundingClientRect();
  return { x: r.right + 9, y: r.bottom - r.height * .24 - 2 };
}
const rest = {}; // scene id -> fn returning [x, y, size]
rest["s-hero"] = () => { const m = $(".mark__dot").getBoundingClientRect(); return [m.left + m.width / 2, m.top + m.height / 2, m.width]; };
["s-skills", "s-certs"].forEach((id) => (rest[id] = () => { const p = endPoint($(`#${id} h2 .end`)); return [p.x, p.y, 14]; }));
rest["s-work"] = () => { const e = step === 0 ? $("#s-work .slide--intro h2 .end") : $(".ps-t .end", slides[step]); const p = endPoint(e); return [p.x, p.y, 14]; };
rest["s-exp"] = () => { const p = endPoint($("#s-exp .t-head .end")); return [p.x, p.y, 14]; };
rest["s-about"] = () => { const p = endPoint($("#aw2 .end")); return [p.x, p.y, 14]; };
rest["s-contact"] = () => { const p = endPoint($("#s-contact .c-cap .end")); return [p.x, p.y, 14]; };
function dotRest(dur = .7) { const f = rest[scenes[cur].id]; if (f) { const [x, y, s] = f(); dotAt(x, y, s, dur); } }

/* typing with the dot writing it */
function typeOn(tl, el, at, follow = true) {
  const chars = split(el);
  const n = chars.length;
  const dur = Math.min(1.7, Math.max(.5, n * .03));
  const state = { k: 0 };
  tl.fromTo(chars, { opacity: 0 }, { opacity: 0, duration: 0.001 }, 0);
  tl.to(state, {
    k: n, duration: dur, ease: "none",
    onUpdate() {
      const k = Math.floor(state.k);
      for (let i = 0; i < n; i++) chars[i].style.opacity = i < k ? 1 : 0;
      if (follow && k > 0) { const p = charPoint(chars[k - 1]); G.set(dot, { x: p.x - 7, y: p.y - 7, width: 14, height: 14 }); }
    },
    onComplete() { chars.forEach((c) => (c.style.opacity = 1)); },
  }, at);
  return at + dur;
}

/* ---------------- scene timelines ---------------- */
function enter(scene) {
  if (!G) return null;
  const tl = G.timeline({ paused: true, defaults: { ease: "expo.out" } });
  const q = (s) => $$(s, scene);
  const fade = q("[data-fade]");
  if (fade.length) tl.fromTo(fade, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .9, stagger: .08 }, .55);
  q("[data-slide]").forEach((el) => {
    const d = +el.dataset.slide;
    tl.fromTo(el, d === 0 ? { opacity: 0, yPercent: 18 } : { x: d * innerWidth * .45, opacity: 1 }, d === 0 ? { opacity: 1, yPercent: 0, duration: 1.2 } : { x: 0, duration: 1.5, ease: "expo.out" }, .1);
  });
  const rise = q("[data-rise]");
  if (rise.length) tl.fromTo(rise, { yPercent: 55, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: .1 }, .05);
  const pop = q("[data-pop]");
  if (pop.length) tl.fromTo(pop, { scale: .72, opacity: 0, transformOrigin: "50% 100%" }, { scale: 1, opacity: 1, duration: .8, ease: "back.out(1.6)", stagger: .16 }, .75);
  const pop2 = q("[data-pop2]");
  if (pop2.length) tl.fromTo(pop2, { y: innerHeight * .5, rotation: -18 }, { y: 0, rotation: 0, duration: 1.2, stagger: .07 }, .35);

  const typed = q("[data-type]");
  let t = .45;
  const quietDot = scene.id === "s-work" && step > 0;
  typed.forEach((el, i) => { t = typeOn(tl, el, t, i === 0 && !quietDot) + .05; });
  q("[data-type-lines] span").forEach((el) => { t = typeOn(tl, el, t, false) + .05; });

  const id = scene.id;
  if (id === "s-hero") {
    tl.call(() => dotRest(.9), null, 1.0);
  } else if (id === "s-work") {
    if (step > 0) tl.call(() => slideAnim(slides[step], 0), null, .4);
    else tl.call(() => dotRest(.5), null, t);
  } else if (id === "s-skills") {
    tl.call(() => dotRest(.5), null, t);
    tl.call(dropChips, null, .5);
  } else if (id === "s-about") {
    about(tl);
  } else {
    tl.call(() => dotRest(.5), null, t);
  }
  return tl;
}

/* the dot walks the pipeline of the visible project */
let pipeTl = null;
function pipeDot(card) {
  if (flow || !G || !card || scenes[cur].id !== "s-work" || !card.classList.contains("is-on")) return;
  pipeTl && pipeTl.kill();
  const nodes = $$(".node", card);
  nodes.forEach((n) => n.classList.remove("is-hot"));
  pipeTl = G.timeline();
  nodes.forEach((n, i) => {
    pipeTl.call(() => {
      const r = n.getBoundingClientRect();
      dotAt(r.left - 14, r.top + r.height / 2, 14, .32, "power2.inOut");
      nodes.forEach((m) => m.classList.remove("is-hot"));
      n.classList.add("is-hot");
    }, null, i * .36);
  });
  pipeTl.call(() => nodes.forEach((m) => m.classList.remove("is-hot")), null, nodes.length * .36 + .4);
}

/* philosophy: serif words appear like "Yet." / "Maybe ever." */
function about(tl) {
  const box = $(".a-say");
  if (!box._built) {
    box.innerHTML = `<span class="a-word" id="aw1">Less hype<span class="end"></span></span><span class="a-word" id="aw2" style="position:absolute;left:0;right:0">More uptime<span class="end"></span></span>`;
    box._built = true;
  }
  const w1 = split($("#aw1")), w2 = split($("#aw2"));
  const sub = $("#aSub");
  tl.set([$("#aw1"), $("#aw2")], { opacity: 1 }, 0);
  tl.set(w1, { opacity: 0 }, 0).set(w2, { opacity: 0 }, 0).set(sub, { opacity: 0 }, 0);
  const t0 = 1.6;
  tl.to(w1, { opacity: .22, duration: .4, stagger: .03, ease: "none" }, t0);
  tl.to(w1, { opacity: 1, duration: .3, stagger: .07, ease: "none" }, t0 + .2);
  tl.call(() => { const p = endPoint($("#aw1 .end")); dotAt(p.x, p.y, 14, .5); }, null, t0 + .9);
  tl.to(w1, { opacity: 0, duration: .35, stagger: .02, ease: "power1.in" }, t0 + 1.9);
  tl.to(w2, { opacity: .22, duration: .4, stagger: .03, ease: "none" }, t0 + 2.2);
  tl.to(w2, { opacity: 1, duration: .3, stagger: .07, ease: "none" }, t0 + 2.4);
  tl.call(() => { const p = endPoint($("#aw2 .end")); dotAt(p.x, p.y, 14, .5); }, null, t0 + 3.2);
  tl.to(sub, { opacity: 1, y: 0, duration: .8 }, t0 + 3.4);
  tl.fromTo($$("[data-rise2]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .12, ease: "expo.out" }, t0 + 3.8);
}

/* ---------------- skills physics ---------------- */
const pit = $("#pit");
const chips = SKILLS.map(([t, k]) => { const c = document.createElement("span"); c.className = `chip ${k}`; c.textContent = t; pit.appendChild(c); return c; });
let phys = null;
function chipFont() { return flow ? 18 : Math.max(18, Math.min(34, innerWidth * .019)); }
function initPhysics() {
  if (phys || !window.Matter) return;
  const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter;
  const engine = Engine.create();
  engine.gravity.y = 1.1;
  const host = flow ? pit : $("#s-skills");
  let walls = [];
  const fs = chipFont();
  chips.forEach((c) => (c.style.fontSize = fs + "px"));
  const bodies = chips.map((el) => {
    const w = el.offsetWidth, h = el.offsetHeight;
    const b = Bodies.rectangle(-500, -500, w, h, { chamfer: { radius: h / 2 }, restitution: .3, friction: .5, frictionAir: .012 });
    b.el = el; b.w = w; b.h = h;
    return b;
  });
  Composite.add(engine.world, bodies);
  function buildWalls() {
    Composite.remove(engine.world, walls);
    const W = host.clientWidth, H = host.clientHeight;
    const ground = flow ? H : H * (1 - .24) + H * .24 * .42;
    const t = 400;
    walls = [
      Bodies.rectangle(W / 2, ground + t / 2, W * 3, t, { isStatic: true }),
      Bodies.rectangle(-t / 2, 0, t, H * 6, { isStatic: true }),
      Bodies.rectangle(W + t / 2, 0, t, H * 6, { isStatic: true }),
    ];
    Composite.add(engine.world, walls);
  }
  buildWalls();
  if (!flow) {
    const mouse = Mouse.create(host);
    ["mousewheel", "DOMMouseScroll", "wheel"].forEach((ev) => host.removeEventListener(ev, mouse.mousewheel));
    Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: .18, render: { visible: false } } }));
  } else {
    pit.addEventListener("click", (e) => { const b = bodies.find((x) => x.el === e.target); if (b) Matter.Body.setVelocity(b, { x: (Math.random() - .5) * 8, y: -14 }); });
  }
  phys = { engine, bodies, buildWalls, host, running: false };
  const loop = () => {
    if (phys.running) {
      Engine.update(engine, 1000 / 60);
      const H = host.clientHeight;
      for (const b of bodies) {
        if (b.position.y > H + 300) Matter.Body.setPosition(b, { x: host.clientWidth / 2, y: -80 });
        b.el.style.transform = `translate(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`;
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
}
function dropChips() {
  initPhysics();
  if (!phys) return;
  const W = phys.host.clientWidth;
  const left = flow ? 20 : W * .06, span = flow ? W - 40 : W * .88;
  phys.bodies.forEach((b, i) => {
    Matter.Body.setPosition(b, { x: left + Math.random() * span, y: -80 - i * 38 });
    Matter.Body.setVelocity(b, { x: 0, y: 0 });
    Matter.Body.setAngle(b, (Math.random() - .5) * 1.2);
    Matter.Body.setAngularVelocity(b, 0);
  });
  phys.running = true;
}
function staticChips() {
  pit.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-content:flex-end;padding:16px";
  chips.forEach((c) => { c.style.position = "static"; c.style.fontSize = "18px"; });
}

/* ---------------- conductor ---------------- */
const crumb = $("#crumb"), crumbT = $("#crumbT"), hintT = $("#hintT"), hint = $("#hint");
function applyHud(scene) {
  body.dataset.hud = scene.dataset.hud;
  body.classList.toggle("on-pink", scene.id === "s-skills");
  body.classList.toggle("on-orange", scene.id === "s-certs");
  const c = scene.dataset.crumb;
  crumb.classList.toggle("is-on", !!c);
  if (c) { crumbT.textContent = c; crumb.querySelector(".md").textContent = scene.dataset.md || "###"; }
  const last = scenes.indexOf(scene) === scenes.length - 1;
  hintT.textContent = last ? "back to top" : "scroll";
  hint.querySelector("i").textContent = last ? "↑" : "↓";
  if (scene.id === "s-work" && !flow) workUI();
}

/* one gesture forward/back: steps inside Projects first, then the next chapter */
function advance(d) {
  if (busy) return;
  if (!flow && scenes[cur].id === "s-work") {
    const k = step + d;
    if (k >= 0 && k < NSTEP) { showStep(k); return; }
  }
  go(cur + d);
}

function activate(i) {
  cur = i;
  scenes.forEach((s, k) => s.classList.toggle("is-active", k === i));
  applyHud(scenes[i]);
  sceneTl && sceneTl.kill();
  sceneTl = enter(scenes[i]);
  sceneTl && sceneTl.play(0);
  if (!G) dotRest(0);
  if (phys) phys.running = scenes[i].id === "s-skills";
}

function go(i, st) {
  if (flow) { scenes[Math.max(0, Math.min(scenes.length - 1, i))].scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
  i = Math.max(0, Math.min(scenes.length - 1, i));
  if (i === cur || busy) return;
  busy = true;
  const prev = scenes[cur], next = scenes[i];
  const fwd = i > cur;
  sceneTl && sceneTl.kill();
  pipeTl && pipeTl.kill();
  stepTl && stepTl.kill();
  if (next.id === "s-work") setStepSilent(st !== undefined ? st : (fwd ? 0 : NSTEP - 1));
  cur = i;
  history.replaceState(null, "", "#" + next.id);
  if (phys) phys.running = next.id === "s-skills";

  const finish = () => {
    prev.classList.remove("is-active");
    next.classList.remove("is-entering");
    next.classList.add("is-active");
    next.style.clipPath = "";
    busy = false;
  };
  next.classList.add("is-entering");
  sceneTl = enter(next);
  if (!G || reduce) {
    applyHud(next); finish(); sceneTl && sceneTl.progress(1); dotRest(0); return;
  }
  const { x, y } = dotCenter();
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
  const arch = next.dataset.wipe === "arch" && fwd;
  const W = innerWidth;
  const from = arch ? `inset(100% 0% 0% 0% round ${W / 2}px ${W / 2}px 0px 0px)` : `circle(0px at ${x}px ${y}px)`;
  const to = arch ? `inset(0% 0% 0% 0% round ${W / 2}px ${W / 2}px 0px 0px)` : `circle(${R}px at ${x}px ${y}px)`;
  G.fromTo(next, { clipPath: from }, { clipPath: to, duration: 1.1, ease: "expo.inOut", onComplete: finish });
  G.delayedCall(.5, () => applyHud(next));
  G.delayedCall(.42, () => sceneTl && sceneTl.play(0));
}

/* wheel: one gesture = one scene, inertia tails ignored */
let acc = 0, lastT = 0, lastAbs = 0, lockUntil = 0;
addEventListener("wheel", (e) => {
  if (flow || indexOpen || !$("#modal").hidden) return;
  e.preventDefault();
  const now = performance.now(), a = Math.abs(e.deltaY);
  if (now < lockUntil) {
    if (now - lastT < 160 && a <= lastAbs + 4) lockUntil = Math.max(lockUntil, now + 160);
    lastT = now; lastAbs = a; return;
  }
  if (now - lastT > 220) acc = 0;
  acc += e.deltaY; lastT = now; lastAbs = a;
  if (Math.abs(acc) > 28) { advance(Math.sign(acc)); acc = 0; lockUntil = now + 1150; }
}, { passive: false });

let ty = 0, tx = 0, tOnChip = false;
addEventListener("touchstart", (e) => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; tOnChip = !!e.target.closest(".chip, .pad, .modal"); }, { passive: true });
addEventListener("touchend", (e) => {
  if (flow || indexOpen || tOnChip) return;
  const dy = ty - e.changedTouches[0].clientY, dx = tx - e.changedTouches[0].clientX;
  if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) advance(Math.sign(dy));
  else if (scenes[cur].id === "s-work" && Math.abs(dx) > 60) advance(Math.sign(dx));
}, { passive: true });

addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!$("#modal").hidden) closeModal(); else closeIndex(); return; }
  if (/input|textarea|select/i.test(e.target.tagName) || indexOpen || flow) return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); advance(1); }
  else if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); advance(-1); }
  else if (e.key === "Home") go(0, 0);
  else if (e.key === "End") go(scenes.length - 1);
  else if (scenes[cur].id === "s-work" && e.key === "ArrowRight") { if (step < NSTEP - 1) showStep(step + 1); }
  else if (scenes[cur].id === "s-work" && e.key === "ArrowLeft") { if (step > 0) showStep(step - 1); }
});

hint.addEventListener("click", () => (cur === scenes.length - 1 ? go(0, 0) : advance(1)));
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-go]");
  if (a) { e.preventDefault(); closeIndex(() => go(+a.dataset.go, 0)); }
});

/* keep focus inside the visible scene: tabbing into a hidden scene moves there */
document.addEventListener("focusin", (e) => {
  if (flow) return;
  const s = e.target.closest(".scene");
  if (s && !s.classList.contains("is-active") && !busy) { stage.scrollTop = 0; go(scenes.indexOf(s)); }
});

/* ---------------- live demo modal ---------------- */
const modal = $("#modal");
function closeModal() { modal.hidden = true; $("#modalBody").innerHTML = ""; }
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-demo]");
  if (!b) return;
  $("#modalBody").innerHTML = `<iframe src="${esc(b.dataset.demo)}" title="Live demo" allow="clipboard-write"></iframe>`;
  $("#modalT").textContent = "live demo · document fraud detection (Hugging Face may take a few seconds to wake)";
  modal.hidden = false;
});
$("#modalX").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

/* ---------------- contact ---------------- */
if (CONFIG.calendar) { const b = $("#bookCall"); b.href = CONFIG.calendar; b.target = "_blank"; b.rel = "noopener"; b.textContent = "book a call ↗"; }
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const st = $("#formStatus");
  const bad = $$("input[required], textarea[required]", e.target).filter((el) => !el.checkValidity());
  $$(".fld", e.target).forEach((l) => l.classList.toggle("is-bad", bad.includes(l.firstElementChild)));
  if (bad.length) { st.textContent = "> fill in your name, a valid email and a message"; bad[0].focus(); return; }
  const form = e.target, btn = $(".cform__send", form);
  if (form.dataset.busy) return;
  form.dataset.busy = "1"; btn.disabled = true; form.classList.remove("is-sent", "is-err");
  st.textContent = "> sending…";
  fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(f.entries())),
  })
    .then(async (r) => ({ ok: r.ok, data: await r.json().catch(() => ({})) }))
    .then(({ ok, data }) => {
      if (!ok || !data.ok) throw new Error(data.error || "failed");
      form.classList.add("is-sent");
      st.textContent = `> sent. Thanks ${String(f.get("name")).split(" ")[0]}, I'll reply to ${f.get("email")} soon.`;
      $$("input:not([type=radio]), textarea", form).forEach((el) => { el.value = ""; });
    })
    .catch((err) => {
      form.classList.add("is-err");
      const why = /fetch|json|unexpected|^failed$|network/i.test(err.message) ? "network error" : err.message.replace(/\.$/, "");
      st.textContent = `> couldn't send: ${why}. Try again in a moment.`;
    })
    .finally(() => { delete form.dataset.busy; btn.disabled = false; });
});

/* ---------------- flow mode (phones / short screens) ---------------- */
function startFlow() {
  body.classList.add("flow");
  scenes.forEach((s) => s.classList.add("is-active"));
  const seen = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting || en.target._played) return;
    en.target._played = true;
    const tl = enter(en.target);
    if (tl) tl.play(0);
    if (en.target.id === "s-skills") { reduce || !window.Matter ? staticChips() : dropChips(); }
  }), { threshold: .2 });
  const mid = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { cur = scenes.indexOf(en.target); applyHud(en.target); }
  }), { rootMargin: "-48% 0px -48% 0px" });
  scenes.forEach((s) => { seen.observe(s); mid.observe(s); });
}

/* ---------------- boot ---------------- */
function boot() {
  body.classList.remove("is-loading");
  if (flow) { startFlow(); return; }
  if (!window.Matter || reduce) staticChips();
  const fromHash = scenes.findIndex((s) => "#" + s.id === location.hash);
  const i = fromHash > 0 ? fromHash : 0;
  dotAt(innerWidth / 2, innerHeight / 2, 14, 0);
  activate(i);
}
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(boot);

let rT;
addEventListener("resize", () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    if (isFlow() !== flow) { location.reload(); return; }
    if (flow) return;
    if (phys) { phys.buildWalls(); }
    dotRest(.3);
  }, 180);
});
}
