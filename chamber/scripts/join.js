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

const membershipDialog = document.querySelector("#membership-dialog");
const membershipDialogTitle = document.querySelector("#membership-dialog-title");
const membershipDialogDescription = document.querySelector("#membership-dialog-description");
const closeMembershipDialog = document.querySelector("#close-membership-dialog");

const membershipDetails = {
  np: ["NP Membership", "Free membership for nonprofit organizations, including directory inclusion and community announcements."],
  bronze: ["Bronze Membership", "Includes directory listing, event invitations, and basic promotional opportunities."],
  silver: ["Silver Membership", "Includes Bronze benefits plus enhanced directory placement and selected advertising opportunities."],
  gold: ["Gold Membership", "Includes premium directory placement, event recognition, and the widest advertising benefits."]
};

document.querySelectorAll(".membership-details").forEach((button) => {
  button.addEventListener("click", () => {
    const details = membershipDetails[button.dataset.level];
    if (!details || !membershipDialog) {
      return;
    }

    membershipDialogTitle.textContent = details[0];
    membershipDialogDescription.textContent = details[1];
    membershipDialog.showModal();
  });
});

if (closeMembershipDialog && membershipDialog) {
  closeMembershipDialog.addEventListener("click", () => membershipDialog.close());
  membershipDialog.addEventListener("click", (event) => {
    if (event.target === membershipDialog) {
      membershipDialog.close();
    }
  });
}
