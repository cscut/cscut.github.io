const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function showTab() {
  let name = location.hash.slice(1);
  if (![...panels].some(p => p.dataset.panel === name)) name = "projects";

  panels.forEach(p => (p.hidden = p.dataset.panel !== name));
  tabs.forEach(t => {
    const on = t.dataset.tab === name;
    t.classList.toggle("active", on);
    t.setAttribute("aria-current", on ? "page" : "false");
  });
}

window.addEventListener("hashchange", showTab);
showTab();
