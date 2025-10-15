// import { getProductById } from "./api.js";

// const product_box = document.getElementById("product_box");
// const params = new URLSearchParams(window.location.search);
// const idNumber = params.get('id');
// const product = await getProductById(idNumber);
// console.log(product);
// product_box.innerHTML = `<div class="w-[40%]"><img class="w-full" src="${product.images[0]}"></div>
// <div class="w-[45%] flex flex-col gap-[20px] relative">
// <h3 class="text-[24px] font-bold">${product.title}</h3>
// <p>$${product.price}</p>
// <p>${product.description}</p>
// <p>Brand: ${product.brand}</p>
// <p>Warranty: ${product.warrantyInformation}</p>
// <p></p>
// </div>`;

// import { getProductById } from "./api.js";

// const product_box = document.getElementById("product_box");
// const params = new URLSearchParams(window.location.search);
// const idNumber = params.get('id');

// async function showProduct() {
//   const product = await getProductById(idNumber);
//   console.log(product);

//   let currentImage = 0;

//   // Create the structure
//   product_box.innerHTML = `
//     <div class="flex flex-col md:flex-row gap-10">
//       <!-- Image Slider -->
//       <div class="relative w-full md:w-[40%] flex items-center justify-center">
//         <button id="prevBtn" class="absolute left-2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 z-10">&#10094;</button>
//         <img id="mainImage" src="${product.images[0]}" alt="${product.title}" class="w-full h-[400px] object-cover rounded-lg transition-all duration-300">
//         <button id="nextBtn" class="absolute right-2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 z-10">&#10095;</button>
//       </div>

//       <!-- Product Info -->
//       <div class="w-full md:w-[45%] flex flex-col gap-4">
//         <h3 class="text-2xl font-bold">${product.title}</h3>
//         <p class="text-xl font-semibold text-green-700">$${product.price}</p>
//         <p class="text-gray-700">${product.description}</p>
//         <p><span class="font-semibold">Brand:</span> ${product.brand}</p>
//         <p><span class="font-semibold">Warranty:</span> ${product.warrantyInformation ?? "No info"}</p>
//       </div>
//     </div>
//   `;

//   // Get buttons and image element
//   const mainImage = document.getElementById("mainImage");
//   const prevBtn = document.getElementById("prevBtn");
//   const nextBtn = document.getElementById("nextBtn");

//   // Change images on button click
//   prevBtn.addEventListener("click", () => {
//     currentImage = (currentImage - 1 + product.images.length) % product.images.length;
//     mainImage.src = product.images[currentImage];
//   });

//   nextBtn.addEventListener("click", () => {
//     currentImage = (currentImage + 1) % product.images.length;
//     mainImage.src = product.images[currentImage];
//   });
// }

// showProduct();




import { getProductById } from "./api.js";

const product_box = document.getElementById("product_box");
const params = new URLSearchParams(window.location.search);
const idNumber = params.get("id");

const product = await getProductById(idNumber);

// --- HTML structure with Tailwind ---
// product_box.innerHTML = `
//   <div class="w-full md:w-1/2 flex flex-col items-center">
//     <!-- Main Image -->
//     <div class="relative w-full overflow-hidden rounded-xl">
//       <img id="mainImage" 
//            src="${product.images[0]}" 
//            alt="${product.title}" 
//            class="w-full h-[400px] object-cover rounded-xl transition-all duration-300" />

//       <!-- Arrows -->
//       <button id="prevBtn" 
//         class="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black/70">
//         &#10094;
//       </button>
//       <button id="nextBtn" 
//         class="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black/70">
//         &#10095;
//       </button>
//     </div>

//     <!-- Thumbnail previews -->
//     <div id="thumbContainer" 
//          class="flex flex-wrap justify-center gap-3 mt-4">
//     </div>
//   </div>

//   <div class="w-full md:w-1/2 flex flex-col gap-4 px-4">
//     <h3 class="text-3xl font-semibold">${product.title}</h3>
//     <p class="text-gray-600 text-lg">$${product.price}</p>
//     <p class="text-gray-700">${product.description}</p>
//     <p><span class="font-semibold">Brand:</span> ${product.brand}</p>
//     <p><span class="font-semibold">Warranty:</span> ${product.warrantyInformation || "N/A"}</p>
//   </div>
// `;

product_box.innerHTML = `
  <div class="w-full md:w-1/2 flex flex-col items-center">
    <!-- Main Image -->
    <div class="relative w-full overflow-hidden rounded-xl">
      <img id="mainImage" 
           src="${product.images[0]}" 
           alt="${product.title}" 
           class="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover rounded-xl transition-all duration-300" />

      <!-- Arrows -->
      <button id="prevBtn" 
        class="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black/70">
        &#10094;
      </button>
      <button id="nextBtn" 
        class="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full hover:bg-black/70">
        &#10095;
      </button>
    </div>

    <!-- Thumbnail previews -->
    <div id="thumbContainer" 
         class="flex flex-wrap justify-center gap-3 mt-4">
    </div>
  </div>

  <div class="w-full md:w-1/2 flex flex-col gap-4 px-4 text-center md:text-left">
    <h3 class="text-3xl font-semibold">${product.title}</h3>
    <p class="text-gray-600 text-lg">$${product.price}</p>
    <p class="text-gray-700">${product.description}</p>
    <p><span class="font-semibold">Brand:</span> ${product.brand}</p>
    <p><span class="font-semibold">Warranty:</span> ${product.warrantyInformation || "N/A"}</p>
  </div>
`;


// --- Image switching logic ---
let currentIndex = 0;
const mainImage = document.getElementById("mainImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbContainer = document.getElementById("thumbContainer");

// Create thumbnails
product.images.forEach((img, index) => {
  const thumb = document.createElement("img");
  thumb.src = img;
  thumb.className =
    "w-[70px] h-[70px] object-cover rounded-md cursor-pointer border-2 border-transparent hover:border-blue-500 transition";
  if (index === 0) thumb.classList.add("border-blue-500");
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateMainImage();
  });
  thumbContainer.appendChild(thumb);
});

function updateMainImage() {
  mainImage.src = product.images[currentIndex];
  const thumbs = thumbContainer.querySelectorAll("img");
  thumbs.forEach((t, i) => {
    t.classList.toggle("border-blue-500", i === currentIndex);
  });
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + product.images.length) % product.images.length;
  updateMainImage();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % product.images.length;
  updateMainImage();
});

