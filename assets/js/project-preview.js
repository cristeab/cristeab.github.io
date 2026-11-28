const preview = document.querySelector("[data-preview-open]");
const dialog = document.querySelector("#project-image-dialog");

if (
  preview instanceof HTMLAnchorElement &&
  dialog instanceof HTMLDialogElement &&
  typeof dialog.showModal === "function"
) {
  preview.addEventListener("click", event => {
    event.preventDefault();

    if (!dialog.open) {
      dialog.showModal();
    }
  });

  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}
