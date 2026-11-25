// ---------- Gürtel binden ----------
// Eigene, vereinfachte Grafiken: Gi von vorne, Gürtel in wählbarer Farbe.

const guertelFarben = [
  { name: "Weiß",    farbe: "#f7f5ef" },
  { name: "Gelb",    farbe: "#f2c230" },
  { name: "Orange",  farbe: "#e8792b" },
  { name: "Grün",    farbe: "#3c9a4c" },
  { name: "Blau",    farbe: "#2f62b8" },
  { name: "Braun",   farbe: "#7a4a2a" },
  { name: "Schwarz", farbe: "#1d1d1d" }
];

// Gürtelband als Linie: dunkle Kontur + Farbe darüber
const band = d => `
  <path d="${d}" class="g-band-rand" />
  <path d="${d}" class="g-band" />`;

const bandRect = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="g-band-rect" />`;

const pfeil = d => `<path d="${d}" class="g-pfeil" marker-end="url(#g-pfeilspitze)" />`;

const gi = `
  <path class="g-gi" d="M62 150 L60 196 L96 196 L100 162 L104 196 L140 196 L138 150 Z" />
  <path class="g-gi" d="M72 24 L128 24 L156 40 L150 152 L50 152 L44 40 Z" />
  <path class="g-linie" d="M84 24 L116 94" />
  <path class="g-linie" d="M116 24 L101 56" />`;

const guertelSchritte = [
  {
    titel: "Gürtel zur Hälfte nehmen",
    text: "Beide Enden zusammenlegen und die Mitte suchen.",
    svg: `
      ${band("M92 192 V44 A8 8 0 0 1 108 44 V192")}
      <circle cx="100" cy="36" r="4" class="g-punkt" />
      <text x="114" y="30" class="g-label">Mitte</text>`
  },
  {
    titel: "Vorne mittig beginnen",
    text: "Die Mitte auf den Bauch legen und die Enden zweimal um den Körper führen.",
    svg: `
      ${gi}
      ${bandRect(22, 104, 156, 12)}
      <circle cx="100" cy="110" r="3.5" class="g-punkt" />
      ${pfeil("M24 98 Q10 74 34 66")}
      ${pfeil("M176 98 Q190 74 166 66")}
      <text x="100" y="134" class="g-label g-mitte">nach hinten</text>`
  },
  {
    titel: "Ende ganz durchziehen",
    text: "Das obere Ende von unten unter beiden Lagen durchschieben und ganz durchziehen.",
    svg: `
      ${gi}
      ${band("M84 146 L120 62")}
      ${bandRect(48, 98, 104, 12)}
      ${bandRect(48, 110, 104, 12)}
      ${band("M76 120 L58 160")}
      ${pfeil("M130 72 L142 48")}`
  },
  {
    titel: "Enden verknoten",
    text: "Die beiden Enden zu einem flachen Knoten verbinden und fest anziehen.",
    svg: `
      ${gi}
      ${bandRect(48, 100, 104, 18)}
      ${band("M100 108 L136 72")}
      ${band("M100 112 L66 150")}
      <rect x="90" y="98" width="20" height="22" rx="3" class="g-band-rect" />
      ${pfeil("M142 66 L156 52")}
      ${pfeil("M60 156 L46 170")}`
  },
  {
    titel: "Fertig",
    text: "Der Knoten sitzt mittig, beide Enden hängen gleich lang herunter.",
    svg: `
      ${gi}
      ${bandRect(48, 100, 104, 18)}
      ${band("M96 116 L84 162")}
      ${band("M104 116 L116 162")}
      <rect x="90" y="98" width="20" height="22" rx="3" class="g-band-rect" />`
  }
];

function initGuertel() {
  const view = document.getElementById("view-guertel");
  const liste = document.getElementById("guertel-schritte");
  const wahl = document.getElementById("guertel-farben");

  liste.innerHTML = guertelSchritte.map((s, i) => `
    <li class="g-schritt">
      <svg viewBox="0 0 200 200" class="g-bild" aria-hidden="true">${s.svg}</svg>
      <div class="g-text">
        <span class="g-nr">${i + 1}</span>
        <strong>${s.titel}</strong>
        <small>${s.text}</small>
      </div>
    </li>
  `).join("");

  wahl.innerHTML = guertelFarben.map((f, i) => `
    <button class="g-farbe${i === 0 ? " active" : ""}" style="--c:${f.farbe}"
            aria-label="${f.name}" title="${f.name}"></button>
  `).join("");

  wahl.querySelectorAll(".g-farbe").forEach((b, i) => b.addEventListener("click", () => {
    view.style.setProperty("--belt", guertelFarben[i].farbe);
    wahl.querySelectorAll(".g-farbe").forEach(x => x.classList.toggle("active", x === b));
  }));
}

initGuertel();
