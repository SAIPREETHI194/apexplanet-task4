const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, rating: 4.5 },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 3999, rating: 4.2 },
  { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 1799, rating: 4.3 },
  { id: 4, name: "Running Shoes", category: "Fashion", price: 2999, rating: 4.6 },
  { id: 5, name: "Denim Jacket", category: "Fashion", price: 2199, rating: 4.0 },
  { id: 6, name: "Backpack", category: "Fashion", price: 1299, rating: 4.4 },
  { id: 7, name: "Coffee Mug Set", category: "Home", price: 599, rating: 4.1 },
  { id: 8, name: "Table Lamp", category: "Home", price: 899, rating: 3.9 },
  { id: 9, name: "Wall Clock", category: "Home", price: 749, rating: 4.2 },
  { id: 10, name: "JavaScript Book", category: "Books", price: 499, rating: 4.8 },
  { id: 11, name: "Notebook Pack", category: "Books", price: 199, rating: 4.0 },
  { id: 12, name: "Web Design Guide", category: "Books", price: 699, rating: 4.7 }
];

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const priceLabel = document.getElementById("priceLabel");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");

function showProducts() {
  const category = categoryFilter.value;
  const maxPrice = Number(priceFilter.value);
  const sortBy = sortSelect.value;

  priceLabel.textContent = "\u20B9" + maxPrice;

  // Filter
  let list = products.filter(function (p) {
    const categoryMatch = category === "all" || p.category === category;
    const priceMatch = p.price <= maxPrice;
    return categoryMatch && priceMatch;
  });

  // Sort
  list.sort(function (a, b) {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    return b.rating - a.rating;
  });

  // Display
  productGrid.innerHTML = "";
  resultCount.textContent = list.length + " product(s) found";

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No products match your filters.";
    productGrid.appendChild(empty);
    return;
  }

  list.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = "https://picsum.photos/seed/apex" + p.id + "/300/200";
    img.alt = p.name;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = p.name;

    const cat = document.createElement("p");
    cat.className = "product-category";
    cat.textContent = p.category;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = "\u20B9" + p.price;

    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.textContent = "\u2605 " + p.rating;

    info.appendChild(title);
    info.appendChild(cat);
    info.appendChild(price);
    info.appendChild(rating);

    card.appendChild(img);
    card.appendChild(info);
    productGrid.appendChild(card);
  });
}

categoryFilter.addEventListener("change", showProducts);
priceFilter.addEventListener("input", showProducts);
sortSelect.addEventListener("change", showProducts);

showProducts();