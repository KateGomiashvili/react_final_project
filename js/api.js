const BASE_URL = "https://dummyjson.com";

// export async function getAllProducts(limit = 0, skip = 0) {
//   const url = limit
//     ? `${BASE_URL}/products?limit=${limit}&skip=${skip}`
//     : `${BASE_URL}/products`;
//   const res = await fetch(url);
//   const data = await res.json();
//   return data.products;
// }
export async function getAllProducts() {
  const url =`${BASE_URL}/products?limit=0`;
  const res = await fetch(url);
  const data = await res.json();
  return data.products;
}
export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  const data = await res.json();
  return data;
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${query}`);
  const data = await res.json();
  return data.products;
}
// export async function getProductsByCategory(category) {
//   const res = await fetch(`${BASE_URL}/products/category/${encodeURIComponent(category)}`);
//   console.log(`${BASE_URL}/products/category/${encodeURIComponent(category)}`);
//   const data = await res.json();
//   return data.products;
// }

export async function getProductsByCategory(category) {
  const formattedCategory = category.toLowerCase().replace(/\s+/g, '-');
  const response = await fetch(`https://dummyjson.com/products/category/${formattedCategory}`);
  const data = await response.json();
  return data.products;
}
export async function getAllCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  return await res.json();
}
export async function getTopProducts() {
  const res = await getAllProducts();
  const topProducts = res
    .sort((a, b) => b.rating - a.rating) // sort descending by rating
    .slice(0, 6);
    return await topProducts;
}
