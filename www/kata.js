// ---------- Kata 1: Taikyoku Shodan ----------
// Schrittdiagramm von oben gesehen: Start unten in der Mitte, "vorne" ist oben.
// kime: "kurz" = nach dem Kime gleich weiter, "stark" = starker Kime, 1 s Pause
// richtung: Blickrichtung L / R / O (oben) / U (unten)

const GB = { jp: "Gedan barai", de: "Abwehr nach unten" };
const OZ = { jp: "Oi-zuki chudan", de: "Fauststoß, mittlere Stufe" };

const kata1 = [
  { nr: "Yoi", tech: { jp: "Yoi", de: "Bereitschaft" }, stand: "Hachiji dachi", bewegung: "Grundstellung, Blick nach vorne", pos: [150, 290], richtung: "O" },
  { nr: 1,  tech: GB, stand: "Zenkutsu dachi links", bewegung: "90° nach links drehen", pos: [100, 304], richtung: "L", kime: "kurz" },
  { nr: 2,  tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [50, 304], richtung: "L", kime: "stark" },
  { nr: 3,  tech: GB, stand: "Zenkutsu dachi rechts", bewegung: "180° nach rechts drehen", pos: [200, 304], richtung: "R", kime: "kurz" },
  { nr: 4,  tech: OZ, stand: "Zenkutsu dachi links", bewegung: "Schritt vorwärts", pos: [250, 304], richtung: "R", kime: "stark" },
  { nr: 5,  tech: GB, stand: "Zenkutsu dachi links", bewegung: "90° nach links drehen", pos: [136, 230], richtung: "O", kime: "kurz" },
  { nr: 6,  tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [136, 180], richtung: "O", kime: "kurz" },
  { nr: 7,  tech: OZ, stand: "Zenkutsu dachi links", bewegung: "Schritt vorwärts", pos: [136, 130], richtung: "O", kime: "kurz" },
  { nr: 8,  tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [136, 80], richtung: "O", kime: "kurz", kiai: true, pause: true },
  { nr: 9,  tech: GB, stand: "Zenkutsu dachi links", bewegung: "270° nach links drehen", pos: [200, 50], richtung: "R", kime: "kurz" },
  { nr: 10, tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [250, 50], richtung: "R", kime: "stark" },
  { nr: 11, tech: GB, stand: "Zenkutsu dachi rechts", bewegung: "180° nach rechts drehen", pos: [100, 50], richtung: "L", kime: "kurz" },
  { nr: 12, tech: OZ, stand: "Zenkutsu dachi links", bewegung: "Schritt vorwärts", pos: [50, 50], richtung: "L", kime: "stark" },
  { nr: 13, tech: GB, stand: "Zenkutsu dachi links", bewegung: "90° nach links drehen", pos: [164, 80], richtung: "U", kime: "stark" },
  { nr: 14, tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [164, 130], richtung: "U", kime: "kurz" },
  { nr: 15, tech: OZ, stand: "Zenkutsu dachi links", bewegung: "Schritt vorwärts", pos: [164, 180], richtung: "U", kime: "kurz" },
  { nr: 16, tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [164, 230], richtung: "U", kiai: true, pause: true },
  { nr: 17, tech: GB, stand: "Zenkutsu dachi links", bewegung: "270° nach links drehen", pos: [100, 276], richtung: "L", kime: "kurz" },
  { nr: 18, tech: OZ, stand: "Zenkutsu dachi rechts", bewegung: "Schritt vorwärts", pos: [50, 276], richtung: "L", kime: "stark" },
  { nr: 19, tech: GB, stand: "Zenkutsu dachi rechts", bewegung: "180° nach rechts drehen", pos: [200, 276], richtung: "R", kime: "kurz" },
  { nr: 20, tech: OZ, stand: "Zenkutsu dachi links", bewegung: "Schritt vorwärts", pos: [250, 276], richtung: "R", kime: "stark", pause: true },
  { nr: "Yame", tech: { jp: "Yame", de: "Ende" }, stand: "Hachiji dachi", bewegung: "Linken Fuß zurückziehen, zurück zum Start", pos: [150, 290], richtung: "O" }
];

const SVGNS = "http://www.w3.org/2000/svg";
const PFEIL = { O: 0, R: 90, U: 180, L: 270 };

function kimeZeichen(s) {
  let out = "";
  if (s.kime === "kurz")  out += `<span class="sym sym-kurz" title="nach dem Kime gleich weiter"></span>`;
  if (s.kime === "stark") out += `<span class="sym sym-stark" title="starker Kime, 1 s Pause"></span>`;
  if (s.kiai)  out += `<span class="sym-kiai">Kiai</span>`;
  if (s.pause) out += `<span class="sym-pause" title="2 s Pause">×</span>`;
  return out;
}

function initKata() {
  const svg = document.getElementById("embusen");
  const liste = document.getElementById("kata-liste");
  const detail = document.getElementById("kata-detail");
  const playBtn = document.getElementById("kata-play");
  let aktuell = 0;
  let timer = null;

  // Grundlinie (I-Form)
  svg.innerHTML = `
    <path class="emb-guide" d="M40 290 H260 M150 290 V50 M40 50 H260" />
    <polyline class="emb-route" id="emb-route" points="" />
    <g id="emb-marker"></g>
    <text class="emb-label" x="150" y="22">vorne · Shomen</text>
  `;

  const markerG = svg.querySelector("#emb-marker");
  const marker = kata1.map((s, i) => {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("class", "emb-step");
    g.setAttribute("transform", `translate(${s.pos[0]} ${s.pos[1]})`);
    const istStart = typeof s.nr !== "number";
    g.innerHTML = istStart
      ? `<g class="emb-arrow" transform="rotate(${PFEIL[s.richtung]})"><path d="M0 -24 L6 -15 L-6 -15 Z"/></g>
         <circle r="9" class="emb-start"/>`
      : `<g class="emb-arrow" transform="rotate(${PFEIL[s.richtung]})"><path d="M0 -24 L6 -15 L-6 -15 Z"/></g>
         <circle r="11"/><text dy="4">${s.nr}</text>`;
    g.addEventListener("click", () => zeige(i));
    if (istStart && i > 0) return markerG.querySelector(".emb-step"); // Yame teilt sich den Punkt mit Yoi
    markerG.appendChild(g);
    return g;
  });

  // Schrittliste
  liste.innerHTML = kata1.map((s, i) => `
    <li data-i="${i}">
      <span class="k-nr">${typeof s.nr === "number" ? s.nr : "•"}</span>
      <span class="k-text">
        <strong>${s.tech.jp}</strong>
        <small>${s.bewegung}</small>
      </span>
      <span class="k-sym">${kimeZeichen(s)}</span>
    </li>
  `).join("");
  liste.querySelectorAll("li").forEach(li =>
    li.addEventListener("click", () => { stop(); zeige(+li.dataset.i); })
  );

  function zeige(i) {
    aktuell = i;
    const s = kata1[i];

    marker.forEach((g, j) => {
      g.classList.remove("done", "active");
    });
    kata1.forEach((_, j) => {
      if (j < i) marker[j].classList.add("done");
    });
    marker[i].classList.remove("done");
    marker[i].classList.add("active");

    const punkte = kata1.slice(0, i + 1).map(p => p.pos.join(",")).join(" ");
    svg.querySelector("#emb-route").setAttribute("points", punkte);

    liste.querySelectorAll("li").forEach((li, j) => li.classList.toggle("active", j === i));

    detail.innerHTML = `
      <div class="d-nr">${typeof s.nr === "number" ? s.nr : s.nr}</div>
      <div class="d-body">
        <div class="d-tech">${s.tech.jp}</div>
        <div class="d-de">${s.tech.de}</div>
        <div class="d-meta">${s.bewegung} · ${s.stand}</div>
        <div class="d-sym">${kimeZeichen(s)}</div>
      </div>
    `;
  }

  function dauer(s) {
    let ms = 1200;
    if (s.kime === "stark") ms += 1000;
    if (s.pause) ms += 2000;
    return ms;
  }

  function weiter() {
    if (aktuell >= kata1.length - 1) { stop(); return; }
    zeige(aktuell + 1);
    timer = setTimeout(weiter, dauer(kata1[aktuell]));
  }

  function stop() {
    clearTimeout(timer);
    timer = null;
    playBtn.classList.remove("playing");
    playBtn.setAttribute("aria-label", "Abspielen");
  }

  playBtn.addEventListener("click", () => {
    if (timer) { stop(); return; }
    if (aktuell >= kata1.length - 1) zeige(0);
    playBtn.classList.add("playing");
    playBtn.setAttribute("aria-label", "Pause");
    timer = setTimeout(weiter, 800);
  });
  document.getElementById("kata-prev").addEventListener("click", () => { stop(); zeige(Math.max(0, aktuell - 1)); });
  document.getElementById("kata-next").addEventListener("click", () => { stop(); zeige(Math.min(kata1.length - 1, aktuell + 1)); });

  window.addEventListener("hashchange", stop);
  zeige(0);
}

initKata();
