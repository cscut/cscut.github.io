document.getElementById("year").textContent = new Date().getFullYear();

const grid = document.getElementById("grid");
const filtersEl = document.getElementById("filters");

const allSkills = [...new Set(PROJECTS.flatMap(p => p.skills))].sort();
let activeSkill = "All";

function renderFilters() {
  filtersEl.innerHTML = ["All", ...allSkills].map(skill =>
    `<button class="chip ${skill === activeSkill ? "active" : ""}" data-skill="${skill}">${skill}</button>`
  ).join("");
}

function renderGrid() {
  const list = activeSkill === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.skills.includes(activeSkill));

  grid.innerHTML = list.map(p => {
    const [cover, ...rest] = p.images;
    const thumbs = rest.slice(0, 2);
    return `
      <a class="card" href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="card-media">
          <img class="cover" src="${cover}" alt="${p.title}" loading="lazy">
          ${thumbs.length ? `
            <div class="thumbs">
              ${thumbs.map(t => `<img src="${t}" alt="" loading="lazy">`).join("")}
            </div>` : ""}
        </div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <p class="meta">${[p.role, p.date].filter(Boolean).join(" · ")}</p>
          <p>${p.summary}</p>
          <div class="tags">
            ${p.skills.map(s => `<span class="tag">${s}</span>`).join("")}
          </div>
          <span class="more">View project →</span>
        </div>
      </a>`;
  }).join("");
}

filtersEl.addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeSkill = btn.dataset.skill;
  renderFilters();
  renderGrid();
});

renderFilters();
renderGrid();
