import { getAllCategories } from "./api.js";
import { getTopProducts } from "./api.js";
// get categories
async function showCategoriesOnHome() {
  const categories = await getAllCategories();

}
showCategoriesOnHome();

const tops = document.getElementById("top");
const topProducts = await getTopProducts(); // show 6 products
tops.innerHTML = topProducts
  .map(
    (product) => `
        <div class="bg-white w-[350px] mb-[20px] rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col items-center justify-between text-center relative">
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
          <div class="absolute top-[5px] right-[5px]">★${product.rating}</div>
        </div>
      `
  )
  .join("");


    
