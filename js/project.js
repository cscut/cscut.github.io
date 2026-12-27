document.getElementById("year").textContent = new Date().getFullYear();

const root = document.getElementById("project");
const id = new URLSearchParams(location.search).get("id");
const p = PROJECTS.find(x => x.id === id);

function videoHTML(v) {
  const title = v.title ? `<p class="caption">${v.title}</p>` : "";
  if (v.type === "youtube") {
    return `<figure class="video">
      <div class="embed">
        <iframe src="https://www.youtube.com/embed/${v.id}" title="${v.title || "Video"}"
          allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>${title}</figure>`;
  }
  return `<figure class="video">
    <video controls preload="metadata" src="${v.src}"></video>${title}</figure>`;
}

if (!p) {
  root.innerHTML = `<h1>Project not found</h1><p><a href="index.html">Back to all projects</a></p>`;
} else {
  document.title = `${p.title} | Benjamin Harris`;

  root.innerHTML = `
    <article class="project">
      <h1>${p.title}</h1>
      <p class="meta">${[p.role, p.team, p.date].filter(Boolean).join(" · ")}</p>
      <div class="tags">${p.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <p class="lead">${p.summary}</p>

      ${p.links?.length ? `<div class="btn-row">
        ${p.links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}
      </div>` : ""}

      <div class="gallery">
        ${p.images.map(src => `<img src="${src}" alt="${p.title}" loading="lazy">`).join("")}
      </div>

      ${p.details.map(d => `
        <section class="detail">
          <h2>${d.heading}</h2>
          <p>${d.text}</p>
        </section>`).join("")}

      ${p.videos?.length ? `<section class="detail"><h2>Videos</h2>${p.videos.map(videoHTML).join("")}</section>` : ""}
    </article>`;

  // Lightbox for photos
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  root.addEventListener("click", e => {
    if (e.target.matches(".gallery img")) {
      lbImg.src = e.target.src;
      lb.hidden = false;
    }
  });
  lb.addEventListener("click", () => (lb.hidden = true));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });
}
