// Contact page: copy the email address
const copyButton = document.getElementById("copy-email");
if (copyButton) {
  copyButton.addEventListener("click", () => {
    const email = document.getElementById("email");
    const select = () => {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    };
    if (!navigator.clipboard) return select();
    navigator.clipboard
      .writeText(email.textContent)
      .then(() => {
        copyButton.textContent = "Copied";
        setTimeout(() => (copyButton.textContent = "Copy"), 1600);
      })
      .catch(select);
  });
}

// Services panel in the menu: close it after a link on the same page is used
const services = document.querySelector("#menu .dd");
addEventListener("hashchange", () => {
  if (services.contains(document.activeElement)) document.activeElement.blur();
  services.classList.add("shut");
});
services.addEventListener("mouseleave", () => services.classList.remove("shut"));
