import { discoverItems } from "../data/discover.mjs";

const grid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");
const yearElement = document.querySelector("#current-year");
const modifiedElement = document.querySelector("#last-modified");

function showVisitMessage() {
  const storageKey = "chamber-discover-last-visit";
  const now = Date.now();
  const previousVisit = Number(localStorage.getItem(storageKey));

  if (!previousVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsedMilliseconds = now - previousVisit;
    const elapsedDays = Math.floor(elapsedMilliseconds / 86400000);

    if (elapsedMilliseconds < 86400000) {
      visitMessage.textContent = "Back so soon! Awesome!";
    } else {
      visitMessage.textContent = `You last visited ${elapsedDays} ${elapsedDays === 1 ? "day" : "days"} ago.`;
    }
  }

  localStorage.setItem(storageKey, String(now));
}

function createDiscoverCard(item, index) {
  const article = document.createElement("article");
  article.className = `discover-card area-${index + 1}`;

  const title = document.createElement("h2");
  title.textContent = item.name;

  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = `images/${item.image}`;
  image.alt = `${item.name} in Freetown`;
  image.width = 300;
  image.height = 200;
  image.loading = "lazy";
  figure.append(image);

  const address = document.createElement("address");
  address.textContent = item.address;

  const description = document.createElement("p");
  description.textContent = item.description;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Learn More";
  button.setAttribute("aria-label", `Learn more about ${item.name}`);

  article.append(title, figure, address, description, button);
  return article;
}

function renderDiscoverItems() {
  const cards = discoverItems.map(createDiscoverCard);
  grid.replaceChildren(...cards);
  grid.setAttribute("aria-busy", "false");
}

yearElement.textContent = String(new Date().getFullYear());

if (modifiedElement) {
  const modifiedDate = new Date(document.lastModified);
  if (!Number.isNaN(modifiedDate.getTime())) {
    const timestamp = modifiedDate.toISOString();
    modifiedElement.dateTime = timestamp;
    modifiedElement.textContent = timestamp.slice(0, 10);
  }
}

showVisitMessage();
renderDiscoverItems();
