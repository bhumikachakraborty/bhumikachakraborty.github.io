const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.getElementById("site-nav");
const menuLabel = document.querySelector(".menu-toggle-text");
const progressBar = document.querySelector("[data-progress]");
const mobileQuery = window.matchMedia("(max-width: 700px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const navItems = [...document.querySelectorAll('.site-nav a[href^="#"]')]
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute("href")),
  }))
  .filter((item) => item.section);

let menuOpen = false;
let scrollFrame = null;

function updateOnScroll() {
  scrollFrame = null;

  header.classList.toggle("is-scrolled", window.scrollY > 24);

  if (progressBar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = `scaleY(${progress})`;
  }

  if (navItems.length) {
    const threshold = window.scrollY + window.innerHeight * 0.45;
    let active = null;

    navItems.forEach((item) => {
      if (item.section.offsetTop <= threshold) active = item;
    });

    navItems.forEach((item) => {
      item.link.classList.toggle("is-active", Boolean(active && active.link === item.link));
    });
  }
}

function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateOnScroll);
}

updateOnScroll();
window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);

function setMenu(nextOpen, moveFocus = true) {
  menuOpen = nextOpen;
  document.body.classList.toggle("nav-open", menuOpen);
  menuToggle.setAttribute("aria-expanded", String(menuOpen));
  menuLabel.textContent = menuOpen ? "Close" : "Menu";

  if (mobileQuery.matches) {
    nav.inert = !menuOpen;
  }

  if (moveFocus) {
    if (menuOpen) {
      nav.querySelector("a")?.focus();
    } else {
      menuToggle.focus();
    }
  }
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => setMenu(!menuOpen));

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (menuOpen) setMenu(false, false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenu(false);
    }
  });

  function syncNavigationMode() {
    if (mobileQuery.matches) {
      nav.inert = !menuOpen;
    } else {
      if (menuOpen) setMenu(false, false);
      nav.inert = false;
    }
  }

  syncNavigationMode();
  mobileQuery.addEventListener("change", syncNavigationMode);
}

/* Scroll reveals, staggered within each content group. */
const revealTargets = [
  ...document.querySelectorAll("[data-reveal], [data-reveal-group]"),
];

revealTargets.forEach((target) => {
  if (target.hasAttribute("data-reveal-group")) {
    [...target.children].forEach((child, index) => {
      child.style.setProperty("--i", index);
    });
  }
});

if (
  document.documentElement.classList.contains("io") &&
  revealTargets.length
) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-inview"));
}

/* The emission glow follows the pointer across the lattice. */
const cluster = document.querySelector(".cluster");
const clusterGlow = document.querySelector(".cluster-glow");

if (
  cluster &&
  clusterGlow &&
  window.matchMedia("(pointer: fine)").matches &&
  !reduceMotion.matches
) {
  cluster.addEventListener("pointermove", (event) => {
    const bounds = cluster.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    clusterGlow.style.setProperty("--gx", `${x}%`);
    clusterGlow.style.setProperty("--gy", `${y}%`);
  });

  cluster.addEventListener("pointerleave", () => {
    clusterGlow.style.removeProperty("--gx");
    clusterGlow.style.removeProperty("--gy");
  });
}

/* A restrained pointer parallax on the lattice, desktop pointers only. */
const hero = document.querySelector(".hero");
const lattice = document.querySelector("[data-parallax]");

if (
  hero &&
  lattice &&
  window.matchMedia("(pointer: fine)").matches &&
  !reduceMotion.matches
) {
  const strength = 12;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = null;

  function animateLattice() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    lattice.style.transform = `translate3d(${(-currentX * strength).toFixed(
      2
    )}px, ${(-currentY * strength).toFixed(2)}px, 0)`;

    if (
      Math.abs(targetX - currentX) > 0.0005 ||
      Math.abs(targetY - currentY) > 0.0005
    ) {
      frame = requestAnimationFrame(animateLattice);
    } else {
      frame = null;
    }
  }

  function queueFrame() {
    if (!frame) frame = requestAnimationFrame(animateLattice);
  }

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    targetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    targetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    queueFrame();
  });

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    queueFrame();
  });
}
