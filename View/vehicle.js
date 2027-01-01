const overview = document.getElementById("overview");

// Every vehicle has a short video in View/videos, named after the vehicle.
function videoBox(slug, name) {
  const video = el("video");
  video.src = `videos/${slug}.mp4`;
  video.controls = true;
  video.autoplay = true;
  video.muted = true; // browsers only autoplay muted videos
  video.loop = true;
  video.playsInline = true;
  video.setAttribute("aria-label", `${name} photo video`);
  return video;
}

// Builds an element using textContent, so database text is never run as HTML.
function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function photo(file, alt) {
  const img = el("img");
  img.src = `images/${file}`;
  img.alt = alt;
  return img;
}

// A list of label and value pairs.
const details = rows =>
  el("dl", "", ...rows.map(([label, value]) => el("div", "", el("dt", "", label), el("dd", "", value))));

const section = (title, ...children) => el("section", "panel", el("h2", "", title), ...children);

function show(vehicles, index) {
  const v = vehicles[index];
  const name = `${v.manufacturer} ${v.model}`;
  const price = `Nu. ${v.price.toLocaleString("en-US")}`;
  // Remembers the chosen vehicle in the address, so a refresh keeps it.
  history.replaceState(null, "", `?model=${v.slug}`);

  // Previous, drop-down list and next.
  const button = (text, step) => {
    const b = el("button", "", text);
    b.type = "button";
    b.addEventListener("click", () => show(vehicles, (index + step + vehicles.length) % vehicles.length));
    return b;
  };
  const picker = el("select", "picker", ...vehicles.map((item, i) =>
    new Option(`${i + 1}. ${item.model} (${item.body})`, i, false, i === index)));
  picker.setAttribute("aria-label", "Choose a vehicle");
  picker.addEventListener("change", () => show(vehicles, Number(picker.value)));

  // Large photo with small photos below it.
  const large = photo(v.images[0], name);
  const thumbs = el("div", "thumbs", ...(v.images.length > 1 ? v.images : []).map((file, i) => {
    const b = el("button", i ? "" : "active", photo(file, `${name} photo ${i + 1}`));
    b.type = "button";
    b.addEventListener("click", () => {
      large.src = `images/${file}`;
      thumbs.querySelector(".active").classList.remove("active");
      b.classList.add("active");
    });
    return b;
  }));

  const order = el("button", "btn", "Order Now");
  order.type = "button";
  order.disabled = true;
  order.title = "Ordering is a separate task";

  overview.replaceChildren(
    el("section", "panel overview-head",
      el("div", "",
        el("h1", "", "Vehicle Overview"),
        el("p", "", `${name} (${v.year}) • ${v.body} • Starting at ${price}`)),
      el("div", "steps-nav", button("‹ Prev", -1), picker, button("Next ›", 1))),

    el("section", "panel two",
      el("div", "",
        el("h2", "", "Vehicle Video"),
        videoBox(v.slug, name)),
      el("div", "colours",
        el("h2", "", "Colors"),
        el("h3", "", "Exterior Colors"), el("p", "", v.exterior.join(", ")),
        el("h3", "", "Interior Colors"), el("p", "", v.interior.join(", ")))),

    section("General Details", details([
      ["Model", v.model], ["Manufacturer", v.manufacturer], ["Year", String(v.year)],
      ["Body Style", v.body], ["Seating Capacity", `${v.seats} passengers`], ["Price Range", `Starting at ${price}`]])),

    el("div", "two",
      section("Overview", el("div", "photo", large), thumbs),
      el("section", "panel performance", el("h2", "", "Performance and Engine"), details([
        ["Horsepower", v.horsepower], ["Torque", v.torque], ["Transmission", v.transmission],
        ["Drivetrain", v.drivetrain], ["Fuel Economy", v.fuelEconomy], ["Towing Capacity", v.towing]]))),

    section("Features", el("ul", "features", ...v.features.map(feature => el("li", "", feature)))),

    section("Dimensions", details([
      ["Overall Length", v.length], ["Overall Width", v.width], ["Overall Height", v.height],
      ["Wheelbase", v.wheelbase], ["Ground Clearance", v.clearance], ["Curb Weight", v.weight]])),

    el("section", "panel actions-panel", order));
}

async function load() {
  try {
    const response = await fetch("/api/vehicles");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const vehicles = await response.json();
    const slug = new URLSearchParams(location.search).get("model");
    show(vehicles, Math.max(0, vehicles.findIndex(v => v.slug === slug)));
  } catch {
    document.getElementById("error").textContent = "Could not load vehicles. Please try again.";
  }
}

load();
