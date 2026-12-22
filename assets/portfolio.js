const choices = Array.from(document.querySelectorAll(".choices a"));
const panels = Array.from(document.querySelectorAll(".project"));
const ids = panels.map(panel => panel.id);
const languageLinks = document.querySelectorAll(".locale a");

function selectProject(id) {
  for (const panel of panels) panel.hidden = panel.id !== id;
  for (const link of choices) {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

function followLocation() {
  const id = location.hash.slice(1);
  const project = ids.includes(id) ? id : "msg";
  selectProject(project);
  for (const link of languageLinks) link.hash = location.hash;
  if (ids.includes(id) || id === "work") {
    document.getElementById("projects").scrollIntoView();
  } else if (id === "research") {
    document.getElementById("activities").scrollIntoView();
  }
}

choices.forEach(link => link.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  const hash = link.hash;
  if (location.hash !== hash) {
    try { history.pushState(null, "", hash); }
    catch { location.hash = hash; }
  }
  selectProject(hash.slice(1));
  for (const languageLink of languageLinks) languageLink.hash = hash;
}));
window.addEventListener("hashchange", followLocation);
followLocation();

if (location.protocol === "file:") {
  const localReports = document.createElement("script");
  localReports.src = "../local-reports.js";
  document.head.append(localReports);
}
