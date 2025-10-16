const BASE_URL = "https://dummyjson.com";

export async function getAllProducts() {
  const url = `${BASE_URL}/products?limit=0`;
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

export async function getProductsByCategory(category) {
  const formattedCategory = category.toLowerCase().replace(/\s+/g, "-");
  const response = await fetch(
    `${BASE_URL}/products/category/${formattedCategory}`
  );
  const data = await response.json();
  return data.products;
}
export async function getAllCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`);
  return await res.json();
}
export async function getTopProducts() {
  const res = await getAllProducts();
  const topProducts = res.sort((a, b) => b.rating - a.rating).slice(0, 6);
  return await topProducts;
}
