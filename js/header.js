import { getAllCategories } from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.getElementById("dropdown");
  const categoriesGrid = document.getElementById("categories-grid");
  const productsMenu = document.getElementById("products-menu");

  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileGrid = document.getElementById("mobile-grid");
  const mobileProductsBtn = document.getElementById("mobileProductsBtn");
  const mobileDropdown = document.getElementById("mobile-dropdown");

  // Load categories for desktop
  if (dropdown && categoriesGrid && productsMenu) {
    loadCategories(categoriesGrid);

    productsMenu.addEventListener("mouseenter", () => dropdown.classList.remove("hidden"));
    productsMenu.addEventListener("mouseleave", () => dropdown.classList.add("hidden"));
  }

  // Toggle mobile menu
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      if (!mobileMenu.classList.contains("hidden") && mobileGrid) {
        loadCategories(mobileGrid);
      }
    });
  }

  // Toggle mobile products dropdown
  if (mobileProductsBtn && mobileDropdown) {
    mobileProductsBtn.addEventListener("click", () => {
      mobileDropdown.classList.toggle("hidden");
    });
  }

  // Load categories into given element
  async function loadCategories(target) {
    const categories = await getAllCategories();
    target.innerHTML = categories
      .map(
        (cat) => `
          <div class="py-1 cursor-pointer hover:text-blue-500" data-category="${cat}">
            ${cat}
          </div>
        `
      )
      .join("");

    target.querySelectorAll("[data-category]").forEach((item) => {
      item.addEventListener("click", (e) => {
        const cat = e.currentTarget.getAttribute("data-category");
        window.location.href = `./products.html?category=${encodeURIComponent(cat)}`;
      });
    });
  }
});
