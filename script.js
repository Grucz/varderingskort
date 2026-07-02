/* ==========================================================
   Värderingskort – logik

   VILL DU ÄNDRA KORTEN?
   Redigera bara listan här nedanför. Varje påstående står
   inom citattecken och avslutas med ett kommatecken.
   Lägg till eller ta bort rader fritt – resten sköter sig själv.
   ========================================================== */

const PASTAENDEN = [
  "Jag tycker att alla människor är lika mycket värda.",
  "Jag är stolt över mitt land.",
  "Jag visar äldre mer respekt än yngre.",
  "Jag vill ha en stark ledare att följa.",
  "Barn ska lyda sina föräldrar.",
  "För mig är pengar och karriär viktigt.",
  "Jag tycker alla ska lära sig kritiskt tänkande.",
  "Jag tycker man kan skämta om allt.",
  "Jag anstränger mig för att \u201Dta seden dit jag kommer\u201D och förväntar mig detsamma av andra.",
  "Alla har rätt att inte bli kränkta.",
  "Det är viktigt att passa tider.",
  "Traditioner är viktiga att bevara.",
  "Jag skulle offra min egen komfort för klimatets skull.",
  "Yttrandefrihet är viktigare än att skydda känslor.",
  "Människan är god av naturen.",
  "Alla människor är innerst inne egoistiska.",
  "Staten bör begränsa individens frihet för samhällets bästa.",
];

/* ---------- Inget behöver ändras nedanför denna rad ---------- */

const kortEl = document.getElementById("kort");
const textEl = document.getElementById("korttext");
const nastaKnapp = document.getElementById("nasta");
const foregaendeKnapp = document.getElementById("foregaende");

let hog = []; // aktuell slumpad kortlek (inget upprepas förrän den är tom)
let historik = []; // alla kort som visats, i ordning
let position = -1; // var i historiken vi står

// Fisher–Yates-blandning: varje ordning är lika sannolik
function blanda(lista) {
  const kopia = [...lista];
  for (let i = kopia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopia[i], kopia[j]] = [kopia[j], kopia[i]];
  }
  return kopia;
}

function nyHog() {
  hog = blanda(PASTAENDEN);
  // Undvik att en ny omgång råkar börja med samma kort som nyss visades
  const senaste = historik[historik.length - 1];
  if (hog.length > 1 && hog[hog.length - 1] === senaste) {
    const i = Math.floor(Math.random() * (hog.length - 1));
    [hog[hog.length - 1], hog[i]] = [hog[i], hog[hog.length - 1]];
  }
}

function visa() {
  textEl.textContent = historik[position];
  foregaendeKnapp.disabled = position <= 0;

  // Starta om inslagsanimationen
  kortEl.classList.remove("byter");
  void kortEl.offsetWidth; // tvingar omritning så animationen körs igen
  kortEl.classList.add("byter");
}

function nasta() {
  // Har vi backat? Gå då framåt i historiken igen.
  if (position < historik.length - 1) {
    position++;
    visa();
    return;
  }
  // Annars: dra ett nytt kort. Är högen slut blandas alla kort om.
  if (hog.length === 0) {
    nyHog();
  }
  historik.push(hog.pop());
  position++;
  visa();
}

function foregaende() {
  if (position > 0) {
    position--;
    visa();
  }
}

nastaKnapp.addEventListener("click", nasta);
foregaendeKnapp.addEventListener("click", foregaende);

// Tangentbord: högerpil/mellanslag = nästa, vänsterpil = föregående
document.addEventListener("keydown", (h) => {
  if (h.key === "ArrowRight" || h.key === " ") {
    h.preventDefault();
    nasta();
  } else if (h.key === "ArrowLeft") {
    foregaende();
  }
});
