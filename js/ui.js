import { getAllProducts, getProductsByCategory } from './api.js';

async function loadProducts() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');

  try {
    if (category) {
      console.log('Loading products for category:', category.toLowerCase());
      return await getProductsByCategory(category.toLowerCase());
    } else {
      console.log('Loading all products');
      return await getAllProducts();
    }
  } catch (err) {
    console.error('Error loading products:', err);
    return []; // Return empty array so page doesn't break
  }
}

async function showProducts() {
  const container = document.getElementById("products-container");

  try {
    const products = await loadProducts();
    if (!products) {
      container.innerHTML = `<p class="text-gray-500 text-center">No products found.</p>`;
      return;
    }

    container.innerHTML = products
    .map(product => `
        <div class="bg-white w-[350px] mb-[20px] mr-[20px]  rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col items-center justify-between text-center relative">
          <img 
            src="${product.thumbnail}" 
            alt="${product.title}" 
            class="w-40 h-40 object-cover rounded-lg mb-3"
          >
          <h3 class="text-lg font-semibold text-gray-800 mb-1">${product.title}</h3>
          <p class="text-sm text-gray-500 mb-2">${product.category}</p>
          <p class="text-blue-600 font-bold text-lg mb-3">$${product.price}</p>
          <a 
            href="product-details.html?id=${product.id}"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            View Details
          </a>
          <div class="absolute top-0 right-0">${product.rating}</div>
        </div>
      `)
      .join("");

  } catch (error) {
    console.error("Error loading products:", error);
    container.innerHTML = `<p class="text-red-500 text-center">Failed to load products.</p>`;
  }
}

document.addEventListener("DOMContentLoaded", showProducts);
