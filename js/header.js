import { getAllCategories } from "./api.js";
document.addEventListener('DOMContentLoaded', async () => {
  const dropdown = document.getElementById('dropdown');
  const categoriesGrid = document.getElementById('categories-grid');
  if (!dropdown || !categoriesGrid) return; // stop if header not found

  async function loadCategories() {
    try {
      const categories = await getAllCategories();
      categoriesGrid.innerHTML = categories
        .map(cat => `
          <div class="py-2 hover:bg-gray-100 cursor-pointer" data-category="${cat.name}">
            ${cat.name}
          </div>
        `).join('');

      categoriesGrid.querySelectorAll('[data-category]').forEach(item => {
        item.addEventListener('click', e => {
          const cat = e.target.getAttribute('data-category');
          window.location.href = `./products.html?category=${encodeURIComponent(cat)}`;
        });
      });
    } catch (err) {
      console.error('Error loading categories:', err);
    }
  }

  await loadCategories();

  // Dropdown open/close
  const productsMenu = document.getElementById('products-menu');
  let isOpen = false;

  productsMenu.addEventListener('mouseenter', () => {
    dropdown.classList.remove('hidden');
  });
  productsMenu.addEventListener('mouseleave', () => {
    dropdown.classList.add('hidden');
  });
});

// productsMenu.addEventListener('mouseenter', () => {
//   dropdown.classList.remove('hidden');
//   isOpen = true;
// });
// productsMenu.addEventListener('mouseleave', () => {
//   dropdown.classList.add('hidden');
//   isOpen = false;
// });
// document.addEventListener('click', (e) => {
//   if (!dropdown.contains(e.target) && !productsMenu.contains(e.target)) {
//     dropdown.classList.add('hidden');
//     isOpen = false;
//   }
// });
