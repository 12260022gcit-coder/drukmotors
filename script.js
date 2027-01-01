// Draw the Lucide icons (skipped when offline)

if (window.lucide) lucide.createIcons();

// Hero banner: change every 10 seconds

const slides = document.querySelectorAll(".hero img");
const dots = document.getElementById("dots");
let current = 0;
let timer;

function showSlide(index) {
  current = index;
  slides.forEach((slide, i) => slide.classList.toggle("show", i === index));
  [...dots.children].forEach((dot, i) => dot.classList.toggle("on", i === index));

  // Restart the countdown so a selected banner stays for 10 seconds

  clearInterval(timer);
  timer = setInterval(() => showSlide((current + 1) % slides.length), 10000);
}

// Build one small button for each banner

if (dots) {
  slides.forEach((slide, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Show " + slide.alt);
    button.onclick = () => showSlide(i);
    dots.appendChild(button);
  });
  showSlide(0);
}
