const gallery = document.querySelector("#gallery");
const dialog = document.querySelector("dialog");
const filters = document.querySelectorAll(".filters a");

// use the same popup for whichever picture was clicked
function openProject(project)
{
    const image = document.querySelector("#large");
    image.src = "images/" + project.id + ".jpg";
    image.alt = project.alt;
    document.querySelector("#title").textContent = project.name;
    document.querySelector("#artist").textContent = project.artist;
    document.querySelector("#description").textContent = project.description;
    document.querySelector("#reference").href = "commission.html?art=" + project.id;
    dialog.showModal();
}

function showGallery()
{
    // get the service from the link e.g. ?service=living-ink
    const service = new URLSearchParams(location.search).get("service");
    const filtered = projects.filter(project => project.service === service);
    // show all the pictures if nothing matches
    const visible = filtered.length ? filtered : projects;

    // clear the old cards before adding the new ones
    gallery.replaceChildren();
    gallery.classList.toggle("filtered", filtered.length > 0);
    // highlight the selected service or all work
    for (const link of filters)
    {
        const filter = new URL(link.href).searchParams.get("service");
        if (filter === (filtered.length ? service : null))
        {
            link.setAttribute("aria-current", "true");
        }
        else
        {
            link.removeAttribute("aria-current");
        }
    }

    // make a card for each picture that passed the filter
    for (const project of visible)
    {
        const card = document.createElement("article");
        const button = document.createElement("button");
        const image = document.createElement("img");
        image.src = "images/" + project.id + ".jpg";
        image.alt = project.alt;
        button.append(image, project.name);
        button.onclick = () => openProject(project);
        card.append(button);
        if (project === visible[0] || filtered.length)
        {
            const link = document.createElement("a");
            link.className = "button";
            link.href = "commission.html?art=" + project.id;
            link.textContent = "Use as reference";
            card.append(link);
        }
        gallery.append(card);
        // show the details on the side if only one picture matches
        if (visible.length === 1)
        {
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

for (const link of filters)
{
    link.onclick = event =>
    {
        // allow ctrl click to open a new tab
        if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
        event.preventDefault();
        if (link.hasAttribute("aria-current")) return;
        // change the link without reloading the page
        history.pushState(null, "", link.href);
        showGallery();
    };
}
// update the gallery when going back or forward
window.addEventListener("popstate", showGallery);
document.querySelector("#close").onclick = () => dialog.close();
showGallery();
