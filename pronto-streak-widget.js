// Pronto Studio — Widget Dinamic Streak & Memento (Scriptable iOS)
// Numele recomandat al scriptului în Scriptable: ProntoStreak
// 1. Instalează aplicația gratuită „Scriptable” din App Store.
// 2. Creează un script nou (+), redenumește-l EXACT: ProntoStreak
// 3. Lipește acest cod și apasă Done.
// 4. Pe ecranul principal (sau Lock Screen): ține apăsat -> (+) -> Scriptable -> alege ProntoStreak!
// 5. Din Pronto (Sistem -> Sincronizează Streak cu Widget), datele se actualizează instant cu 1 tap.

const URL_BAZA = "https://lazyvlad-007.github.io/pronto-italiana/";

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dateOffset(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const fm = FileManager.local();
const statePath = fm.joinPath(fm.documentsDirectory(), "pronto_streak_state.json");

function loadState() {
  try {
    if (fm.fileExists(statePath)) return JSON.parse(fm.readString(statePath));
  } catch (e) {}
  return { streak: 0, best: 0, date: "", freezes: 1 };
}

function saveState(st) {
  try { fm.writeString(statePath, JSON.stringify(st)); } catch (e) {}
}

let state = loadState();

// Handle 1-tap sync from Pronto PWA via scriptable:///run/ProntoStreak?streak=...&best=...&date=...&freezes=...
const qp = args.queryParameters || {};
if (qp.streak !== undefined) {
  state = {
    streak: Math.max(0, parseInt(qp.streak, 10) || 0),
    best: Math.max(0, parseInt(qp.best, 10) || 0),
    date: qp.date || "",
    freezes: Math.max(0, parseInt(qp.freezes, 10) || 0),
    syncedAt: Date.now()
  };
  saveState(state);

  if (!config.runsInWidget) {
    const a = new Alert();
    a.title = "Pronto Streak Sincronizat";
    a.message = `Seria de ${state.streak} ${state.streak === 1 ? "zi" : "zile"} a fost actualizată pe widget!`;
    a.addAction("Înapoi la Pronto");
    a.addCancelAction("OK");
    const idx = await a.presentAlert();
    if (idx === 0) Safari.open(URL_BAZA);
    Script.complete();
    return;
  }
}

const today = todayKey();
const yesterday = dateOffset(1);
const now = new Date();
const hour = now.getHours();
const minsLeftTotal = Math.max(1, (24 * 60) - (hour * 60 + now.getMinutes()));
const hLeft = Math.floor(minsLeftTotal / 60);
const mLeft = minsLeftTotal % 60;

const doneToday = state.date === today;
let effectiveStreak = state.streak || 0;
if (state.date && state.date !== today && state.date !== yesterday && effectiveStreak > 0) {
  // If user didn't sync for >1 day and has no freeze accounted yet
  effectiveStreak = 0;
}

// Dynamic Visual Mode based on status + time of day!
let colors, accentHex, badgeText, headline, subline, flameEmoji;
const okQuotes = ["Avanti così!", "Ottimo lavoro!", "La costanza vince!", "Bravissimo!", "Un passo al giorno!"];
const quote = okQuotes[now.getDate() % okQuotes.length];

if (doneToday && effectiveStreak > 0) {
  // SAFE / LIT TODAY
  colors = [new Color("#064e3b"), new Color("#071318")];
  accentHex = "#34d399";
  flameEmoji = "🔥";
  badgeText = "FOC APRINS AZI ✓";
  headline = `${effectiveStreak} ${effectiveStreak === 1 ? "zi" : "zile"} la rând`;
  subline = `${quote} Record: ${Math.max(state.best || 0, effectiveStreak)}z`;
} else if (effectiveStreak === 0) {
  // FRESH START
  colors = [new Color("#1e293b"), new Color("#090d16")];
  accentHex = "#38bdf8";
  flameEmoji = "✨";
  badgeText = "PRONTO • SERIE NOUĂ";
  headline = "Aprinde primul foc";
  subline = "5–15 min de italiană azi";
} else if (hour >= 21) {
  // CRITICAL LATE-NIGHT ALERT
  colors = [new Color("#7f1d1d"), new Color("#1c070a")];
  accentHex = "#fb7185";
  flameEmoji = "🚨";
  badgeText = `ULTIMELE ${hLeft}h ${mLeft}m!`;
  headline = `Salvează ${effectiveStreak} ${effectiveStreak === 1 ? "zi" : "zile"}!`;
  subline = "Focul se stinge la 00:00 — intră 5 min";
} else if (hour >= 18) {
  // EVENING WARNING
  colors = [new Color("#7c2d12"), new Color("#180b06")];
  accentHex = "#fb923c";
  flameEmoji = "🔥";
  badgeText = `FOCUL SCADE • ${hLeft}h ${mLeft}m`;
  headline = `Menține ${effectiveStreak} ${effectiveStreak === 1 ? "zi" : "zile"}`;
  subline = "Nu lăsa seria să se stingă diseară!";
} else {
  // DAYTIME CALM REMINDER
  colors = [new Color("#1c1917"), new Color("#0b0c12")];
  accentHex = "#fbbf24";
  flameEmoji = "🔥";
  badgeText = "PRONTO • STREAK";
  headline = `${effectiveStreak} ${effectiveStreak === 1 ? "zi" : "zile"} active`;
  subline = "Fă sesiunea de azi să păstrezi focul";
}

const widget = new ListWidget();
widget.url = URL_BAZA;
widget.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

const grad = new LinearGradient();
grad.colors = colors;
grad.locations = [0, 1];
widget.backgroundGradient = grad;

if (config.widgetFamily === "accessoryCircular") {
  const s = widget.addText(`${flameEmoji}\n${effectiveStreak}`);
  s.font = Font.boldSystemFont(15);
  s.centerAlignText();
} else if (config.widgetFamily === "accessoryRectangular") {
  widget.setPadding(4, 6, 4, 6);
  const t1 = widget.addText(`${flameEmoji} ${effectiveStreak}z • ${doneToday ? "Complet azi ✓" : `Mai ai ${hLeft}h ${mLeft}m`}`);
  t1.font = Font.boldSystemFont(13);
  const t2 = widget.addText(doneToday ? quote : "Deschide Pronto pentru italiană");
  t2.font = Font.regularSystemFont(11);
  t2.textOpacity = 0.8;
} else {
  widget.setPadding(16, 16, 16, 16);

  const top = widget.addStack();
  top.centerAlignContent();
  const badge = top.addText(badgeText);
  badge.font = Font.boldSystemFont(10);
  badge.textColor = new Color(accentHex);

  top.addSpacer();
  if ((state.freezes || 0) > 0) {
    const fr = top.addText(`❄️ ${state.freezes}`);
    fr.font = Font.boldSystemFont(11);
    fr.textColor = new Color("#7dd3fc");
  }

  widget.addSpacer(8);

  const mid = widget.addStack();
  mid.centerAlignContent();
  const ico = mid.addText(flameEmoji);
  ico.font = Font.systemFont(30);
  mid.addSpacer(8);

  const hStack = mid.addStack();
  hStack.layoutVertically();
  const hTxt = hStack.addText(headline);
  hTxt.font = Font.boldSystemFont(20);
  hTxt.textColor = Color.white();
  hTxt.minimumScaleFactor = 0.72;

  const sTxt = hStack.addText(subline);
  sTxt.font = Font.mediumSystemFont(12);
  sTxt.textColor = new Color("#cbd5e1");
  sTxt.lineLimit = 2;

  widget.addSpacer();

  const foot = widget.addText(doneToday ? "Apasă pentru lectură sau shadowing →" : "Apasă acum pentru a aprinde focul →");
  foot.font = Font.semiboldSystemFont(10);
  foot.textColor = new Color(accentHex);
}

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}
Script.complete();
