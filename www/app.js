// ---------- Daten ----------
const zahlen = [
  { nr: 1,  jp: "一", laut: "Itsch",     romaji: "ichi" },
  { nr: 2,  jp: "二", laut: "Ni",        romaji: "ni" },
  { nr: 3,  jp: "三", laut: "San",       romaji: "san" },
  { nr: 4,  jp: "四", laut: "Shi",       romaji: "shi" },
  { nr: 5,  jp: "五", laut: "Go",        romaji: "go" },
  { nr: 6,  jp: "六", laut: "Rock",      romaji: "roku" },
  { nr: 7,  jp: "七", laut: "Schitsch",  romaji: "shichi" },
  { nr: 8,  jp: "八", laut: "Hatsch",    romaji: "hachi" },
  { nr: 9,  jp: "九", laut: "Ku",        romaji: "ku" },
  { nr: 10, jp: "十", laut: "Dschu",     romaji: "jū" }
];

document.getElementById("zahlen").innerHTML = zahlen.map(z => `
  <div class="card">
    <div class="nr">${z.nr}</div>
    <div class="jp">${z.jp}</div>
    <div class="laut">${z.laut}</div>
    <div class="romaji">${z.romaji}</div>
  </div>
`).join("");

const vokabeln = [
  { gruppe: "Training", woerter: [
    ["Kihon",  "Grundschule"],
    ["Kata",   "Form, Bewegungsschema"],
    ["Kumite", "Partnerübung"]
  ]},
  { gruppe: "Techniken", woerter: [
    ["Tsuki", "Stoß"],
    ["Uchi",  "Schlag"],
    ["Keri",  "Tritt"],
    ["Uke",   "Abwehr"],
    ["Tachi", "Stand"]
  ]},
  { gruppe: "Richtungen", woerter: [
    ["Hidari", "links"],
    ["Migi",   "rechts"],
    ["Mae",    "(nach) vorne"],
    ["Ushiro", "(nach) hinten"],
    ["Yoko",   "(zur) Seite"],
    ["Uchi",   "innen"],
    ["Soto",   "außen"]
  ]},
  { gruppe: "Dojo", woerter: [
    ["Dojo", "Übungsraum"],
    ["Do",   "„Weg“, geistige Einstellung"]
  ]},
  { gruppe: "Zeremonie", woerter: [
    ["Sei retsu",      "in einer Linie aufstellen"],
    ["Seiza",          "Absitzen"],
    ["Mokuso",         "Konzentration"],
    ["Mokuso yame",    "Ende der Konzentration"],
    ["Rei",            "Grüßen"],
    ["Shomen ni rei",  "Gruß nach vorne"],
    ["Sensei ni rei",  "Gruß zum Lehrer"],
    ["Kiritsu",        "Aufstehen"]
  ]},
  { gruppe: "Kommandos", woerter: [
    ["Yoi",        "Achtung"],
    ["Hajime",     "Beginnen"],
    ["Yame",       "Aufhören"],
    ["Mawate",     "Wenden"],
    ["Ki o tsuke", "Aufgepasst!"]
  ]},
  { gruppe: "Haltung & Stufen", woerter: [
    ["Shizentai", "natürliche Haltung"],
    ["Kamae te",  "Körperhaltung einnehmen"],
    ["Gedan",     "untere Stufe"],
    ["Chudan",    "mittlere Stufe"],
    ["Jodan",     "obere Stufe"]
  ]}
];

document.getElementById("vokabeln").innerHTML = vokabeln.map(g => `
  <h3 class="group-title">${g.gruppe}</h3>
  <ul class="vocab">
    ${g.woerter.map(([jp, de]) => `
      <li><span class="v-jp">${jp}</span><span class="v-de">${de}</span></li>
    `).join("")}
  </ul>
`).join("");

// ---------- Menü ----------
const body = document.body;
const toggleMenu = open => body.classList.toggle("menu-open", open);

document.getElementById("burger").addEventListener("click", () => toggleMenu(true));
document.getElementById("overlay").addEventListener("click", () => toggleMenu(false));

// ---------- Seitenwechsel ----------
function show() {
  const name = location.hash.slice(1) || "start";
  const view = document.getElementById("view-" + name) || document.getElementById("view-start");

  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v === view));
  document.querySelectorAll(".drawer nav a").forEach(a =>
    a.classList.toggle("active", "view-" + a.dataset.view === view.id)
  );
  document.getElementById("title").textContent = view.dataset.title;
  toggleMenu(false);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", show);
show();
