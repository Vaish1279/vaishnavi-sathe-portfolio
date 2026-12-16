// INTRO ANIMATION
const intro = document.getElementById("intro");

window.addEventListener("load", () => {
  setTimeout(() => {
    intro.classList.add("finished");
  }, 1800);
});

// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuBtn.textContent = opened ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", String(opened));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// SCROLL REVEAL
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => {
  revealObserver.observe(item);
});

// SCROLL PROGRESS
const progress = document.getElementById("pageProgress");
const header = document.getElementById("header");

function updateScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  progress.style.width = `${percent}%`;
  header.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

// ACTIVE NAVIGATION
const pageSections = document.querySelectorAll("main section[id]");
const pageLinks = document.querySelectorAll('.nav a[href^="#"]');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      pageLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

pageSections.forEach(section => activeObserver.observe(section));

// ANIMATED CODE BACKGROUND
const canvas = document.getElementById("codeCanvas");
const ctx = canvas.getContext("2d");

const symbols = ["{ }", "</>", "01", "&&", "=>", "const", "[]", "++", "/* */", "();"];
let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * ratio;
  canvas.height = canvasHeight * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(38, Math.floor(canvasWidth / 28));

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    speed: 0.15 + Math.random() * 0.35,
    symbol: symbols[Math.floor(Math.random() * symbols.length)],
    opacity: 0.08 + Math.random() * 0.15,
    size: 9 + Math.random() * 5
  }));
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach(p => {
    ctx.fillStyle = `rgba(174, 145, 255, ${p.opacity})`;
    ctx.font = `${p.size}px monospace`;
    ctx.fillText(p.symbol, p.x, p.y);

    p.y -= p.speed;

    if (p.y < -30) {
      p.y = canvasHeight + 30;
      p.x = Math.random() * canvasWidth;
    }
  });

  requestAnimationFrame(drawCanvas);
}

resizeCanvas();
drawCanvas();

window.addEventListener("resize", resizeCanvas);

// GRADIENT COLOR CHANGE WHILE SCROLLING
const ambientOne = document.querySelector(".ambient-one");
const ambientTwo = document.querySelector(".ambient-two");

const colorThemes = [
  ["#7952ee", "#e05aaf"],
  ["#496de2", "#9a63db"],
  ["#c05b9c", "#7658d9"],
  ["#4d8c9c", "#a16bde"],
  ["#a26acb", "#dc7c91"]
];

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;

  const index = Math.min(
    colorThemes.length - 1,
    Math.floor(progressValue * colorThemes.length)
  );

  ambientOne.style.background = colorThemes[index][0];
  ambientTwo.style.background = colorThemes[index][1];
}, { passive: true });


// WORK ARCHIVE TOGGLE

const archiveToggle = document.getElementById("archiveToggle");
const workArchive = document.querySelector(".work-archive");
const archiveArrow = document.getElementById("archiveArrow");

archiveToggle.addEventListener("click", () => {
  const isOpen = workArchive.classList.toggle("open");

  archiveArrow.textContent = isOpen ? "−" : "↗";
  archiveToggle.setAttribute("aria-expanded", String(isOpen));
});