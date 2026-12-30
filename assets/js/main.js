"use strict";

// Keep the navigation usable as ordinary links if scripting is disabled.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
const narrow = window.matchMedia("(max-width: 960px)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menu.hidden = narrow.matches && !open;
}

menuButton.hidden = false;
setMenu(false);
menuButton.addEventListener("click", () => {
  setMenu(menu.hidden);
  if (!menu.hidden) menu.querySelector("a").focus({ preventScroll: true });
});
narrow.addEventListener("change", () => setMenu(false));
document.addEventListener("click", event => {
  if (!menu.hidden && narrow.matches && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (narrow.matches && !menu.contains(event.target) && event.target !== menuButton) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && narrow.matches && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

function setupServices(list) {
  const controls = document.querySelector(".services .controls");
  const previous = controls.querySelector(".previous");
  const next = controls.querySelector(".next");

  function update() {
    const remaining = list.scrollWidth - list.clientWidth;
    controls.hidden = remaining <= 1;
    previous.disabled = list.scrollLeft < 1;
    next.disabled = list.scrollLeft >= remaining - 1;
  }

  function move(direction) {
    const distance = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({ left: direction * distance });
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  list.addEventListener("scroll", update);
  new ResizeObserver(update).observe(list);
  update();
}

const services = document.querySelector("#service-list");
if (services) setupServices(services);

function setupQuote(form) {
  const { zip, service, frequency, notes } = form.elements;
  const query = new URLSearchParams(location.search);
  const address = "thehighshineinc@gmail.com";
  const status = form.querySelector(".request-status");
  const manual = form.querySelector("#manual-copy");

  // Accept only the ZIP and services we display, even on a hand-edited URL.
  if (/^[0-9]{5}$/.test(query.get("zip"))) zip.value = query.get("zip");
  if ([...service.options].some(option => option.value === query.get("service"))) {
    service.value = query.get("service");
  }

  function message() {
    return [
      "Hello High Shine,",
      "",
      "Could I get a cleaning quote and check your availability?",
      "",
      "ZIP code: " + zip.value,
      "Service: " + service.selectedOptions[0].text,
      "Frequency: " + frequency.value,
      notes.value.trim(),
      "",
      "Thank you!"
    ].join("\r\n");
  }

  form.addEventListener("input", () => {
    manual.hidden = true;
    status.textContent = "";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const subject = encodeURIComponent("Cleaning quote request for " + zip.value);
    status.textContent = "If your email app didn’t open, copy your request and send it to " + address + ".";
    location.href = "mailto:" + address + "?subject=" + subject + "&body=" + encodeURIComponent(message());
  });

  form.querySelector("#copy").addEventListener("click", async () => {
    if (!form.reportValidity()) return;
    const text = message();
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Request copied. Paste it into an email to " + address + ".";
    } catch {
      status.textContent = "Copy the message below and email it to " + address + ".";
      manual.value = text;
      manual.hidden = false;
      manual.select();
    }
  });
  form.hidden = false;
}

const quoteForm = document.querySelector("#request");
if (quoteForm) setupQuote(quoteForm);

function setupGallery(gallery) {
  const filters = document.querySelector(".filters");
  const viewer = document.querySelector("#viewer");
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("#view-caption");
  const photos = [...gallery.querySelectorAll("a")];
  let visible = photos;
  let current = 0;

  filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const room = button.dataset.filter;
    for (const filter of filters.children) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    for (const item of gallery.children) {
      item.hidden = room !== "all" && room !== item.dataset.room;
    }
    visible = photos.filter(photo => !photo.parentElement.hidden);
  });
  filters.hidden = false;

  if (!viewer.showModal) return;

  function show(index) {
    current = (index + visible.length) % visible.length;
    const photo = visible[current];
    image.src = photo.href;
    image.alt = photo.querySelector("img").alt;
    caption.textContent = photo.querySelector(".caption").textContent;
    viewer.querySelector(".controls").hidden = visible.length < 2;
  }

  gallery.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(visible.indexOf(link));
    viewer.showModal();
  });
  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  viewer.querySelector(".previous").addEventListener("click", () => show(current - 1));
  viewer.querySelector(".next").addEventListener("click", () => show(current + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") show(current + 1);
    if (event.key === "ArrowLeft") show(current - 1);
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}

const gallery = document.querySelector(".gallery");
if (gallery) setupGallery(gallery);
