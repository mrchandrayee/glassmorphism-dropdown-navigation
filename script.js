const dropdown = document.querySelector("#exploreDropdown");
const trigger = document.querySelector("#exploreTrigger");
const mobileToggle = document.querySelector("#mobileToggle");
const navLinks = document.querySelector("#navLinks");

function setDropdown(open) {
  dropdown.classList.toggle("open", open);
  trigger.setAttribute("aria-expanded", String(open));
}

trigger.addEventListener("click", (event) => {
  event.stopPropagation();
  setDropdown(!dropdown.classList.contains("open"));
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) setDropdown(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDropdown(false);
    navLinks.classList.remove("mobile-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.focus();
  }
});

mobileToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("mobile-open");
  mobileToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".dropdown-menu a, .nav-links > a").forEach((link) => {
  link.addEventListener("click", () => {
    setDropdown(false);
    navLinks.classList.remove("mobile-open");
    mobileToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) {
    navLinks.classList.remove("mobile-open");
    mobileToggle.setAttribute("aria-expanded", "false");
  }
});
