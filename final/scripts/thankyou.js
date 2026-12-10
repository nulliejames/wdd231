import { initNavigation } from "./common.js";

initNavigation();

const params = new URLSearchParams(window.location.search);
const name = params.get("name");
const submittedName = document.querySelector("#submitted-name");
const submittedData = document.querySelector("#submitted-data");

if (name) submittedName.textContent = name;

const labels = {
  email: "Email address",
  organization: "Organization",
  "organization-type": "Organization type",
  service: "Service needed",
  message: "Project details"
};

[...params.entries()]
  .filter(([key]) => key !== "name")
  .forEach(([key, value]) => {
    const label = labels[key] || key;
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value || "Not provided";
    row.append(term, description);
    submittedData.append(row);
  });
