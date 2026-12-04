// Mobile navigation, shared by every page.
const menuButton = document.querySelector<HTMLButtonElement>(".mobile-menu");
const navigation = document.querySelector<HTMLElement>("#navigation");

function setMenu(open: boolean) {
  if (!menuButton || !navigation) return;
  navigation.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuButton?.addEventListener("click", () =>
  setMenu(!navigation?.classList.contains("open")),
);
navigation
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
