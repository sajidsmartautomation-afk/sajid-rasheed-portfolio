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

// Menu highlight follows the scroll: each data-nav section names the menu link it belongs to
const navSections = [...document.querySelectorAll("main [data-nav]")];
if (navSections.length) {
  const links = [...document.querySelectorAll("#menu > a, #menu .dd > a, .talk")];
  const pageLink = links.find((link) => link.hasAttribute("aria-current"));
  let active = pageLink;
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.4;
    const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = navSections.filter((section) => section.getBoundingClientRect().top <= line);
    const section = atEnd ? navSections.at(-1) : passed.at(-1) || navSections[0];
    const link = links.find((item) => item.getAttribute("href") === section.dataset.nav);
    if (!link || link === active) return;
    active?.removeAttribute("aria-current");
    link.setAttribute("aria-current", link === pageLink ? "page" : "location");
    active = link;
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
}

// Opening a link such as /#why-us: line the section up again once the web fonts have changed the page height
if (location.hash) {
  let moved = false;
  const stop = () => (moved = true);
  for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(type, stop, { once: true, passive: true });
  document.fonts.ready.then(() => {
    if (!moved) document.querySelector(location.hash)?.scrollIntoView();
  });
}
