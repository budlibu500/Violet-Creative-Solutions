const service = new URLSearchParams(location.search).get("service");
const filtered = projects.filter(project => project.service === service);
const visible = filtered.length ? filtered : projects;
const gallery = document.querySelector("#gallery");
const dialog = document.querySelector("dialog");

for (const link of document.querySelectorAll(".filters a")) {
  const filter = new URL(link.href).searchParams.get("service");
  if (filter === (filtered.length ? service : null)) {
    link.setAttribute("aria-current", "true");
  }
}

function openProject(project) {
  const image = document.querySelector("#large");
  image.src = "images/" + project.id + ".jpg";
  image.alt = project.alt;
  document.querySelector("#title").textContent = project.name;
  document.querySelector("#brief").textContent = project.brief;
  document.querySelector("#reference").href = "commission.html?art=" + project.id;
  dialog.showModal();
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

  if (project === visible[0]) {
    const link = document.createElement("a");
    link.className = "button";
    link.href = "commission.html?art=" + project.id;
    link.textContent = "Use as reference ↗";
    card.append(link);
  }
  gallery.append(card);
}
document.querySelector("#close").onclick = () => dialog.close();
