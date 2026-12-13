const art = new URLSearchParams(location.search).get("art");
const reference = document.querySelector("#reference");
const service = document.querySelector("#service");
const dialog = document.querySelector("dialog");
const idea = document.querySelector("#idea");
const email = document.querySelector("#email");
const deadline = document.querySelector("#deadline");
const title = document.querySelector("#request-title");
const review = document.querySelector("#review");
const receipt = document.querySelector("#receipt");

for (const project of projects) {
  reference.add(new Option(project.name, project.id));
  if (project.id === art) reference.value = art;
}

function showReference() {
  // The dropdown and the projects array are in the same order.
  const project = projects[reference.selectedIndex];
  document.querySelector("#name").textContent = project.name;
  document.querySelector("#art").src = "images/" + project.id + ".jpg";
  document.querySelector("#art").alt = project.alt;
  service.value = project.service;
}
reference.onchange = showReference;
showReference();

idea.oninput = () => idea.setCustomValidity("");
document.querySelector("form").onsubmit = event => {
  event.preventDefault();
  if (!idea.value.trim()) {
    idea.setCustomValidity("Describe the piece you have in mind.");
    idea.reportValidity();
    return;
  }
  const lines = [
    "Service: " + service.selectedOptions[0].text,
    "Reference: " + reference.selectedOptions[0].text,
    "Reply email: " + email.value,
    "Deadline: " + (deadline.value || "Flexible"),
    "",
    idea.value.trim()
  ];
  const text = lines.join("\n");
  document.querySelector("#preview").textContent = text;
  title.textContent = "Review your request";
  review.hidden = false;
  receipt.hidden = true;
  dialog.showModal();
};
document.querySelector("#edit").onclick = () => dialog.close();

document.querySelector("#confirm").onclick = () => {
  const text = document.querySelector("#preview").textContent;
  const download = document.querySelector("#download");
  download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
  title.textContent = "Demo request confirmed";
  review.hidden = true;
  receipt.hidden = false;
  download.focus();
};
document.querySelector("#close").onclick = () => dialog.close();
