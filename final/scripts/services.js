import { initNavigation } from "./common.js";

initNavigation();

const grid = document.querySelector("#service-grid");
const status = document.querySelector("#service-status");
const categoryFilter = document.querySelector("#category-filter");
const savedButton = document.querySelector("#show-saved");
const savedCount = document.querySelector("#saved-count");
const dialog = document.querySelector("#service-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");
const dialogQuote = document.querySelector("#dialog-quote");

let services = [];
let savedIds = new Set();
let showSavedOnly = false;

function savePreferences() {
  try {
    localStorage.setItem("elianas-saved-services", JSON.stringify([...savedIds]));
  } catch (error) {
    console.warn("Saved services could not be persisted.", error);
  }
  savedCount.textContent = `(${savedIds.size})`;
}

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem("elianas-saved-services") || "[]");
    if (Array.isArray(saved)) {
      savedIds = new Set(saved.map(Number).filter((id) => Number.isInteger(id)));
    }
  } catch (error) {
    savedIds = new Set();
    console.warn("Saved service preferences were reset.", error);
  }
}

loadPreferences();

function renderServices() {
  const category = categoryFilter.value;
  const visible = services.filter((service) => {
    const categoryMatch = category === "all" || service.category === category;
    const savedMatch = !showSavedOnly || savedIds.has(service.id);
    return categoryMatch && savedMatch;
  });

  status.textContent = `${visible.length} ${visible.length === 1 ? "service" : "services"} displayed`;
  grid.innerHTML = visible.map((service) => `
    <article class="service-card" data-id="${service.id}">
      <img class="card-photo" src="images/${service.image}" alt="${service.name}" width="${service.imageWidth}" height="${service.imageHeight}" loading="lazy">
      <div class="service-icon" aria-hidden="true">${service.icon}</div>
      <p class="card-category">${service.category}</p>
      <h2>${service.name}</h2>
      <p>${service.summary}</p>
      <dl>
        <div><dt>Coverage</dt><dd>${service.location}</dd></div>
        <div><dt>Availability</dt><dd>${service.availability}</dd></div>
      </dl>
      <div class="card-actions">
        <button class="detail-button" type="button" data-detail="${service.id}">View details</button>
        <button class="save-button ${savedIds.has(service.id) ? "saved" : ""}" type="button" data-save="${service.id}" aria-pressed="${savedIds.has(service.id)}">
          ${savedIds.has(service.id) ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  `).join("");

  if (visible.length === 0) {
    grid.innerHTML = '<p class="empty-state">No saved services match this view. Select “Save” on a service or choose all categories.</p>';
  }
}

async function loadServices() {
  try {
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error(`Data request failed: ${response.status}`);
    services = await response.json();
    savePreferences();
    renderServices();
  } catch (error) {
    status.textContent = "Unable to load the service directory.";
    grid.innerHTML = "<p>Please refresh the page or try again later.</p>";
    console.error(error);
  }
}

categoryFilter.addEventListener("change", renderServices);

savedButton.addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  savedButton.setAttribute("aria-pressed", String(showSavedOnly));
  savedButton.classList.toggle("active", showSavedOnly);
  renderServices();
});

grid.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const saveButton = target.closest("[data-save]");
  if (saveButton) {
    const id = Number(saveButton.dataset.save);
    savedIds.has(id) ? savedIds.delete(id) : savedIds.add(id);
    savePreferences();
    renderServices();
  }

  const detailButton = target.closest("[data-detail]");
  if (detailButton) {
    const service = services.find((item) => item.id === Number(detailButton.dataset.detail));
    if (!service) return;
    dialogTitle.textContent = service.name;
    dialogContent.innerHTML = `
      <p>${service.summary}</p>
      <dl>
        <div><dt>Category</dt><dd>${service.category}</dd></div>
        <div><dt>Coverage</dt><dd>${service.location}</dd></div>
        <div><dt>Availability</dt><dd>${service.availability}</dd></div>
      </dl>
    `;
    dialog.showModal();
  }
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

loadServices();
