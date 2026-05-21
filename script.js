const root = document.documentElement;
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
const parallaxItems = document.querySelectorAll("[data-depth]");
const magneticItems = document.querySelectorAll(".magnetic");
const tiltCards = document.querySelectorAll(".tilt-card");
const bubbles = document.querySelectorAll(".bubble-field span");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

function animateCursor() {
  ringX += (mouseX - ringX) * 0.18;
  ringY += (mouseY - ringY) * 0.18;

  if (dot && ring) {
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  }

  requestAnimationFrame(animateCursor);
}

animateCursor();

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const offsetX = (mouseX - centerX) / centerX;
  const offsetY = (mouseY - centerY) / centerY;

  parallaxItems.forEach((item) => {
    const depth = Number(item.dataset.depth || 0);
    item.style.transform = `translate3d(${offsetX * depth * 90}px, ${offsetY * depth * 70}px, 0)`;
  });

  bubbles.forEach((bubble, index) => {
    const rect = bubble.getBoundingClientRect();
    const bubbleX = rect.left + rect.width / 2;
    const bubbleY = rect.top + rect.height / 2;
    const distanceX = mouseX - bubbleX;
    const distanceY = mouseY - bubbleY;
    const distance = Math.max(Math.hypot(distanceX, distanceY), 1);
    const force = Math.max(0, 160 - distance) / 160;
    const drift = index % 2 === 0 ? 1 : -1;
    bubble.style.transform = `translate(${(-distanceX / distance) * force * 42 * drift}px, ${(-distanceY / distance) * force * 42}px)`;
  });
});

magneticItems.forEach((item) => {
  item.addEventListener("mouseenter", () => ring?.classList.add("is-hovering"));
  item.addEventListener("mouseleave", () => {
    ring?.classList.remove("is-hovering");
    item.style.transform = "";
  });

  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const localX = event.clientX - rect.left - rect.width / 2;
    const localY = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${localX * 0.12}px, ${localY * 0.12}px)`;
  });
});

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -9;
    const rotateY = (x / rect.width - 0.5) * 9;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    card.style.boxShadow = "0 26px 70px rgba(38, 59, 53, 0.18)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.boxShadow = "";
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    root.style.setProperty("scroll-behavior", "auto");
  }
});
