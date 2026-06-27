/* ==========================================================================
   Kaafiya Restaurant — script.js
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initScrollReveal();
  initContactForm();
  loadMenu();

  document.getElementById("menuRetry")?.addEventListener("click", loadMenu);
});

/* ---------- Mobile nav toggle ---------- */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("show");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  // Close the menu after tapping a link (mobile UX)
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

/* ---------- Scroll-reveal animation ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll("[data-animate]");

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! We received your message.");
    form.reset();
  });
}

/* ---------- Menu: load 8 meals from TheMealDB via Fetch API ---------- */
const MEAL_API = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const PRICES = [12, 14, 16, 18, 20, 22, 25, 28]; // $12 – $28 spread across 8 cards

async function loadMenu() {
  const grid = document.getElementById("menuGrid");
  const errorBox = document.getElementById("menuError");

  errorBox.hidden = true;
  grid.innerHTML = skeletonMarkup(8);

  try {
    const response = await fetch(MEAL_API);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const data = await response.json();
    const meals = (data.meals || []).slice(0, 8);

    if (meals.length === 0) throw new Error("No meals returned");

    grid.innerHTML = meals.map((meal, i) => menuCardMarkup(meal, i)).join("");
    attachOrderHandlers();
  } catch (err) {
    console.error("Failed to load menu:", err);
    grid.innerHTML = "";
    errorBox.hidden = false;
  }
}

function skeletonMarkup(count) {
  return Array.from({ length: count })
    .map(() => '<div class="menu-card skeleton" aria-hidden="true"></div>')
    .join("");
}

function menuCardMarkup(meal, index) {
  const price = PRICES[index] ?? 15;
  const description = shortDescription(meal.strInstructions);

  return `
    <article class="menu-card" data-animate="fade-up">
      <div class="menu-card-img-wrap">
        <img src="${meal.strMealThumb}" alt="${escapeHTML(meal.strMeal)}" loading="lazy">
        <span class="menu-card-price">$${price}</span>
      </div>
      <div class="menu-card-body">
        <h3>${escapeHTML(meal.strMeal)}</h3>
        <p>${escapeHTML(description)}</p>
        <button class="order-btn" data-dish="${escapeHTML(meal.strMeal)}">Order Now</button>
      </div>
    </article>
  `;
}

function shortDescription(instructions) {
  if (!instructions) return "A delicious Somali-style favorite, fresh from our kitchen.";
  const clean = instructions.replace(/\s+/g, " ").trim();
  return clean.length > 90 ? clean.slice(0, 90).trim() + "…" : clean;
}

function attachOrderHandlers() {
  document.querySelectorAll(".order-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(`Thanks! Your order for "${btn.dataset.dish}" has been received.`);
    });
  });

  // Re-observe newly injected cards for the scroll-reveal animation
  initScrollReveal();
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
