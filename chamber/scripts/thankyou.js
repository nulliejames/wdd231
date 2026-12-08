const params = new URLSearchParams(window.location.search);
const details = document.querySelector("#application-details");

const fields = [
  ["First name", "firstName"],
  ["Last name", "lastName"],
  ["Organization title", "organizationTitle"],
  ["Email address", "email"],
  ["Mobile phone", "phone"],
  ["Organization name", "organization"],
  ["Membership level", "membershipLevel"]
];

if (details) {
  fields.forEach(([label, name]) => {
    const value = params.get(name);
    if (!value) {
      return;
    }

    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    details.append(term, description);
  });
}
