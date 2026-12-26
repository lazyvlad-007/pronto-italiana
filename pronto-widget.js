// Pronto — Widget iOS (Scriptable)
// 1. Instalează aplicația gratuită „Scriptable” din App Store.
// 2. Creează un script nou (+) și lipește acest cod.
// 3. Schimbă URL_BAZA de mai jos cu link-ul tău exact de GitHub Pages (fără index.html).
// 4. Pe ecranul principal iPhone: ține apăsat -> (+) -> Scriptable -> alege acest script!

const URL_BAZA = "https://lazyvlad-007.github.io/pronto-italiana/";

async function loadVocab() {
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.documentsDirectory(), "pronto_widget_vocab.json");
  try {
    const req = new Request(URL_BAZA.replace(/\/+$/, "") + "/vocab.json");
    req.timeoutInterval = 8;
    const data = await req.loadJSON();
    if (Array.isArray(data) && data.length > 0) {
      fm.writeString(cachePath, JSON.stringify(data));
      return data;
    }
  } catch (e) {}
  if (fm.fileExists(cachePath)) {
    return JSON.parse(fm.readString(cachePath));
  }
  return [{ it: "Poco a poco", ro: "Puțin câte puțin", pron: "po-co a po-co", cat: "Expresii", exIt: "Poco a poco l'italiano diventa naturale." }];
}

const list = await loadVocab();
const dayIdx = Math.floor(Date.now() / 86400000) % list.length;
const w = list[dayIdx];

const widget = new ListWidget();
widget.url = URL_BAZA;
widget.setPadding(16, 16, 16, 16);

const grad = new LinearGradient();
grad.colors = [new Color("#0f172a"), new Color("#090c14")];
grad.locations = [0, 1];
widget.backgroundGradient = grad;

const top = widget.addStack();
top.centerAlignContent();
const tag = top.addText("PRONTO • " + (w.cat || "IT").toUpperCase());
tag.font = Font.boldSystemFont(10);
tag.textColor = new Color("#34d399");

widget.addSpacer(6);

const wordTxt = widget.addText(w.it);
wordTxt.font = Font.boldSystemFont(21);
wordTxt.textColor = Color.white();
wordTxt.minimumScaleFactor = 0.7;

if (w.pron) {
  const pronTxt = widget.addText("/" + w.pron + "/");
  pronTxt.font = Font.mediumSystemFont(11);
  pronTxt.textColor = new Color("#38bdf8");
}

widget.addSpacer(4);

const roTxt = widget.addText(w.ro);
roTxt.font = Font.semiboldSystemFont(14);
roTxt.textColor = new Color("#cbd5e1");

if (w.exIt && config.widgetFamily !== "accessoryRectangular") {
  widget.addSpacer(6);
  const exTxt = widget.addText(w.exIt);
  exTxt.font = Font.italicSystemFont(11);
  exTxt.textColor = new Color("#64748b");
  exTxt.lineLimit = 2;
}

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}
Script.complete();
