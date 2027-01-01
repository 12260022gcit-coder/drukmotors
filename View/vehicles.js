const $ = id => document.getElementById(id);
const searchBox = document.querySelector(".search input");
const params = new URLSearchParams(location.search);

// Builds an element using textContent, so database text is never run as HTML.
function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

const price = v => `Nu. ${v.price.toLocaleString("en-US")}`;
const stock = v => v.inStock ? "In Stock" : "Order to Manufacture";

function photo(file, alt) {
  const img = el("img");
  img.src = `images/${file}`;
  img.alt = alt;
  return img;
}

function link(className, href, text) {
  const a = el("a", className, text);
  a.href = href;
  return a;
}

function card(v) {
  return el("article", "vehicle-card",
    el("div", "photo", photo(v.images[0], v.name)),
    el("div", "info",
      el("div", "top", el("span", "type", `${v.body} • ${v.fuel}`), el("span", "tag", stock(v))),
      el("h2", "", v.name),
      el("p", "", `${v.fuel} • ${v.transmission} • ${v.seats}-Seater`),
      el("div", "bottom",
        el("div", "", el("small", "", "Starting at"), el("strong", "", price(v))),
        link("btn", `vehicle.html?model=${encodeURIComponent(v.slug)}`, "View Details →"))));
}

function showList(vehicles) {
  function filter(keyword) {
    const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
    const found = vehicles.filter(v => {
      const text = `${v.name} ${v.body} ${v.fuel} ${v.transmission} ${v.seats}-seater`.toLowerCase();
      return words.every(word => text.includes(word));
    });
    $("cards").replaceChildren(...found.map(card));
    if (!found.length) $("cards").append(el("p", "", "No vehicles match your search."));
    $("count").textContent = `${found.length} Vehicles Found`;
    for (const chip of $("keywords").children) {
      chip.classList.toggle("active", chip.dataset.key === keyword.toLowerCase());
    }
  }

  for (const name of ["All", "Hatchback", "SUV", "Van", "Automatic", "Manual"]) {
    const chip = el("button", "", name);
    chip.type = "button";
    chip.dataset.key = name === "All" ? "" : name.toLowerCase();
    chip.addEventListener("click", () => {
      searchBox.value = chip.dataset.key;
      filter(chip.dataset.key);
    });
    $("keywords").append(chip);
  }

  searchBox.value = params.get("q") || "";
  searchBox.addEventListener("input", () => filter(searchBox.value.trim()));
  filter(searchBox.value);
}

function showOverview(vehicles) {
  const index = vehicles.findIndex(v => v.slug === params.get("model"));
  if (index < 0) {
    $("overview").append(el("p", "", "Vehicle not found."));
    return;
  }
  const v = vehicles[index];
  const go = step => `vehicle.html?model=${vehicles[(index + step + vehicles.length) % vehicles.length].slug}`;

  const main = photo(v.images[0], v.name);
  const thumbs = el("div", "thumbs", ...(v.images.length > 1 ? v.images : []).map((file, i) => {
    const button = el("button", i ? "" : "active", photo(file, `${v.name} photo ${i + 1}`));
    button.type = "button";
    button.addEventListener("click", () => {
      main.src = `images/${file}`;
      thumbs.querySelector(".active").classList.remove("active");
      button.classList.add("active");
    });
    return button;
  }));

  const details = [["Model", v.name], ["Body Style", v.body], ["Seating Capacity", `${v.seats} passengers`],
    ["Fuel", v.fuel], ["Transmission", v.transmission], ["Starting Price", price(v)]];

  $("overview").append(
    el("section", "panel overview-head",
      el("div", "", el("h1", "", "Vehicle Overview"), el("p", "", `${v.name} • ${v.body} • ${stock(v)}`)),
      el("div", "steps-nav", link("", go(-1), "‹ Prev"), link("", go(1), "Next ›"))),
    el("section", "panel gallery", el("div", "photo large", main), thumbs),
    el("section", "panel",
      el("h2", "", "General Details"),
      el("dl", "", ...details.map(([name, value]) => el("div", "", el("dt", "", name), el("dd", "", value))))));
}

async function load() {
  try {
    const response = await fetch("/api/vehicles");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const vehicles = await response.json();
    if ($("cards")) showList(vehicles);
    else showOverview(vehicles);
  } catch {
    $("listError").textContent = "Could not load vehicles. Please try again.";
  }
}

load();
