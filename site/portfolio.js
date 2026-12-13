const gallery = document.querySelector("#gallery");
const dialog = document.querySelector("dialog");
const filters = document.querySelectorAll(".filters a");

function openProject(project) {
  const image = document.querySelector("#large");
  image.src = "images/" + project.id + ".jpg";
  image.alt = project.alt;
  document.querySelector("#title").textContent = project.name;
  document.querySelector("#artist").textContent = project.artist;
  document.querySelector("#description").textContent = project.description;
  document.querySelector("#reference").href = "commission.html?art=" + project.id;
  dialog.showModal();
}

function showGallery() {
  const service = new URLSearchParams(location.search).get("service");
  const filtered = projects.filter(project => project.service === service);
  const visible = filtered.length ? filtered : projects;

  gallery.replaceChildren();
  gallery.classList.toggle("filtered", filtered.length > 0);
  for (const link of filters) {
    const filter = new URL(link.href).searchParams.get("service");
    if (filter === (filtered.length ? service : null)) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  for (const project of visible) {
    const card = document.createElement("article");
    const button = document.createElement("button");
    const image = document.createElement("img");
    image.src = "images/" + project.id + ".jpg";
    image.alt = project.alt;
    button.append(image, project.name);
    button.onclick = () => openProject(project);
    card.append(button);

    if (project === visible[0] || filtered.length) {
      const link = document.createElement("a");
      link.className = "button";
      link.href = "commission.html?art=" + project.id;
      link.textContent = "Use as reference";
      card.append(link);
    }
    gallery.append(card);

    if (visible.length === 1) {
      const info = document.createElement("aside");
      const artist = document.createElement("h2");
      const description = document.createElement("p");
      artist.textContent = project.artist;
      description.textContent = project.description;
      info.append(artist, description);
      gallery.append(info);
    }
  }
}

// Keep the filter bar in place and let Back and Forward restore the selection.
for (const link of filters) {
  link.onclick = event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute("aria-current")) return;
    history.pushState(null, "", link.href);
    showGallery();
  };
}
window.addEventListener("popstate", showGallery);
document.querySelector("#close").onclick = () => dialog.close();
showGallery();
