const adventEnds = Date.parse("2026-12-08T23:00:00Z");
const adventStarts = Date.parse("2026-12-07T20:27:32Z");
const adventIntro = document.getElementById("advent-intro");
const adventBanner = document.getElementById("advent-banner");
const adventSkip = adventIntro.querySelector(".advent-skip");
const pageSections = document.querySelectorAll("body > header, body > main, body > footer");
let adventIntroTimer;
let adventEndTimer;

function closeAdventIntro() {
  const wasOpen = !adventIntro.hidden;
  adventIntro.hidden = true;
  document.body.classList.remove("advent-intro-open");
  pageSections.forEach(section => { section.inert = false; });
  clearTimeout(adventIntroTimer);
  if (wasOpen && document.activeElement === adventSkip) {
    document.querySelector(".brand").focus();
  }
}

function endAdvent() {
  closeAdventIntro();
  adventBanner.hidden = true;
  document.body.classList.remove("advent-active");
  clearTimeout(adventEndTimer);
}

function checkAdventExpiry() {
  const remaining = adventEnds - Date.now();
  if (remaining <= 0) {
    endAdvent();
  } else {
    clearTimeout(adventEndTimer);
    adventEndTimer = setTimeout(checkAdventExpiry, remaining);
  }
}

if (Date.now() >= adventStarts && Date.now() < adventEnds) {
  document.body.classList.add("advent-active");
  adventBanner.hidden = false;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    adventIntro.hidden = false;
    document.body.classList.add("advent-intro-open");
    pageSections.forEach(section => { section.inert = true; });
    adventSkip.focus();
    adventIntroTimer = setTimeout(closeAdventIntro, 10000);
    adventSkip.addEventListener("click", closeAdventIntro);
  }
  checkAdventExpiry();
  document.addEventListener("visibilitychange", checkAdventExpiry);
}
