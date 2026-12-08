const applicationForm = document.querySelector(".join-form");
const timestamp = document.querySelector("#timestamp");
const yearElement = document.querySelector("#current-year");

if (timestamp) {
  timestamp.value = new Date().toISOString();
}

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (applicationForm) {
  applicationForm.addEventListener("submit", () => {
    if (timestamp) {
      timestamp.value = new Date().toISOString();
    }
  });
}
