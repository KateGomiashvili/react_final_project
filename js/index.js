import { getAllCategories } from "./api.js";
import { getTopProducts } from "./api.js";
// get categories
async function showCategoriesOnHome() {
  const categories = await getAllCategories();
  console.log(categories);
  // const container = document.getElementById("category-container");
  // container.innerHTML = categories
  //   .map(cat => `<div class="p-4 bg-white rounded-xl shadow">${cat.name}</div>`)
  //   .join("");
}
showCategoriesOnHome();
// let slideIndex = 1;
// showSlides(slideIndex);

// // Next/previous controls
// function plusSlides(n) {
//   showSlides((slideIndex += n));
// }

// // Thumbnail image controls
// function currentSlide(n) {
//   showSlides((slideIndex = n));
// }

// function showSlides(n) {
//   let i;
//   let slides = document.getElementsByClassName("mySlides");
//   let dots = document.getElementsByClassName("dot");
//   if (n > slides.length) {
//     slideIndex = 1;
//   }
//   if (n < 1) {
//     slideIndex = slides.length;
//   }
//   for (i = 0; i < slides.length; i++) {
//     slides[i].style.display = "none";
//   }
//   for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" active", "");
//   }
//   slides[slideIndex - 1].style.display = "block";
//   dots[slideIndex - 1].className += " active";
// }
// window.currentSlide = currentSlide;
// window.plusSlides = plusSlides;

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

// const dropdown = document.getElementById('dropdown');
// const productsMenu = document.getElementById('products-menu');
// const categoriesGrid = document.getElementById('categories-grid');
// let isOpen = false;
// // Fetch categories from API
// async function loadCategories() {
//   try {
//     const categories = await getAllCategories();

//     // Map categories
//     const categoryItems = categories.map(cat => 
//       `<div class="py-2 hover:bg-gray-100 cursor-pointer" data-category="${cat.name}">${cat.name}</div>`
//     ).join('');

//     // Inject into dropdown
//     categoriesGrid.innerHTML = categoryItems;
//     categoriesGrid.querySelectorAll('[data-category]').forEach(item => {
//       item.addEventListener('click', (e) => {
//         const cat = e.target.getAttribute('data-category');
//           window.location.href = `./products.html?category=${encodeURIComponent(cat)}`;
//         }
//       );
//     });
    
//   } catch (err) {
//     console.error('Error loading categories:', err);
//   }
// }

// // Call function on load
// loadCategories();

// Optional: for click-to-toggle behavior
// productsMenu.addEventListener('click', () => {
//   e.stopPropagation();
//   dropdown.classList.toggle('hidden');
//   isOpen = !isOpen;
// });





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

