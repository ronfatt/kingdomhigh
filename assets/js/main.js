"use strict";

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

function setHeaderState() {
  header?.classList.toggle("scrolled", window.scrollY > 24);
}

function closeMenu() {
  if (!menuButton || !nav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav?.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    document.querySelectorAll("[data-category]").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((faqItem) => {
      faqItem.classList.remove("open");
      faqItem.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

const advisor = document.querySelector("[data-advisor]");
const advisorButton = document.querySelector("[data-advisor-button]");
const advisorPanel = document.querySelector("[data-advisor-panel]");

function setAdvisor(open) {
  advisor?.classList.toggle("open", open);
  advisorButton?.setAttribute("aria-expanded", String(open));
  advisorPanel?.setAttribute("aria-hidden", String(!open));
}

advisorButton?.addEventListener("click", () => setAdvisor(!advisor.classList.contains("open")));
document.querySelector("[data-advisor-close]")?.addEventListener("click", () => setAdvisor(false));
advisorPanel?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setAdvisor(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    setAdvisor(false);
  }
});

document.querySelector("[data-tour-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const age = String(data.get("age") || "").trim();
  const programme = String(data.get("programme") || "").trim();
  const date = String(data.get("date") || "").trim();
  const time = String(data.get("time") || "").trim();
  const note = String(data.get("message") || "").trim();

  const lines = [
    "Hello KINGDOMhigh Academy, I would like to arrange a school tour.",
    "",
    `Parent / guardian: ${name}`,
    `Child's age: ${age}`,
    `Interested in: ${programme}`,
  ];
  if (date) lines.push(`Preferred visit date: ${date}`);
  if (time) lines.push(`Preferred visit time: ${time}`);
  if (note) lines.push(`Additional note: ${note}`);

  const url = `https://wa.me/60129055069?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.querySelectorAll("[data-year]").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const visitDate = document.querySelector("#visit-date");
if (visitDate) visitDate.min = new Date().toISOString().split("T")[0];

const mobileActions = document.querySelector("[data-mobile-actions]");
const actionBlockers = new Set();

function updateMobileActions() {
  if (!mobileActions) return;
  mobileActions.classList.toggle("is-ready", window.scrollY > 220);
  mobileActions.classList.toggle("is-hidden", actionBlockers.size > 0);
}

if (mobileActions && "IntersectionObserver" in window) {
  const actionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) actionBlockers.add(entry.target);
      else actionBlockers.delete(entry.target);
    });
    updateMobileActions();
  }, { threshold: 0.08 });

  ["#tour", "#contact"].forEach((selector) => {
    const section = document.querySelector(selector);
    if (section) actionObserver.observe(section);
  });
}

window.addEventListener("scroll", updateMobileActions, { passive: true });
updateMobileActions();
