import { initNavigation } from "./common.js";

initNavigation();

const featuredContainer = document.querySelector("#featured-services");

async function loadFeaturedServices() {
  try {
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error(`Data request failed: ${response.status}`);
    const services = await response.json();
    const featured = services.filter((service) => [1, 7, 13].includes(service.id));
    const featuredImages = {
      1: "images/commercialcleaning.png",
      7: "images/electricalmaintenance.webp",
      13: "images/eliana-logistics-1200x630.webp"
    };

    featuredContainer.innerHTML = featured.map((service) => `
      <article class="service-card">
        <img class="card-photo" src="${featuredImages[service.id]}" alt="" width="1200" height="800" loading="lazy">
        <div class="service-icon" aria-hidden="true">${service.icon}</div>
        <p class="card-category">${service.category}</p>
        <h3>${service.name}</h3>
        <p>${service.summary}</p>
        <a href="services.html">View service directory</a>
      </article>
    `).join("");
  } catch (error) {
    featuredContainer.innerHTML = "<p>Service highlights could not be loaded. Please visit the Services page.</p>";
    console.error(error);
  }
}

loadFeaturedServices();
