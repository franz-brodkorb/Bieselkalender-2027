const unavailable = document.getElementById("form-unavailable");
const iframe = document.getElementById("order-form");
const link = document.getElementById("form-link");
const linkWrap = document.getElementById("form-link-wrap");

if (GOOGLE_FORM_URL) {
  try {
    const url = new URL(GOOGLE_FORM_URL);
    if (url.protocol !== "https:" || url.hostname !== "docs.google.com" ||
        !/^\/forms\/d\/(?:e\/)?[^/]+\/viewform$/.test(url.pathname)) {
      throw new Error("Ungültiger Google-Formular-Link");
    }
    link.href = url.href;
    url.searchParams.set("embedded", "true");
    iframe.src = url.href;
    iframe.hidden = false;
    linkWrap.hidden = false;
    unavailable.hidden = true;
  } catch (error) {
    console.error("Bestellformular konnte nicht eingebunden werden:", error);
    unavailable.textContent = "Das Bestellformular ist falsch eingerichtet. Bitte melde dich bei Franz.";
  }
}
