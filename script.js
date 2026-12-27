// 1. Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// 2. Typing effect in the hero prompt card
const typedEl = document.getElementById("typed");
const promptText = "Explain face recognition to a first-year student in simple words, with one real-life example.";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typedEl.textContent = promptText;
} else {
  let i = 0;
  const type = () => {
    if (i <= promptText.length) {
      typedEl.textContent = promptText.slice(0, i);
      i++;
      setTimeout(type, 45);
    }
  };
  type();
}

// 3. Highlight the nav link of the section currently on screen
const sections = document.querySelectorAll("main section[id]");
const links = navLinks.querySelectorAll("a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => observer.observe(s));
