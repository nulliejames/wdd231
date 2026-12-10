import { initNavigation } from "./common.js";

initNavigation();

const serviceSelect = document.querySelector("#service");
const savedServices = JSON.parse(localStorage.getItem("elianas-saved-services") || "[]");
const selectedServiceId = new URLSearchParams(window.location.search).get("service");

async function preselectSavedService() {
  if (!selectedServiceId || savedServices.length === 0) return;

  try {
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error(`Data request failed: ${response.status}`);
    const services = await response.json();
    const selected = services.find((service) => service.id === Number(selectedServiceId));
    if (selected) serviceSelect.value = selected.name;
  } catch (error) {
    console.error(error);
  }
}

preselectSavedService();
