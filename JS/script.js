// script.js — unified for index.html, product.html and cart.html
// ==================================================================
// Configuration
const whatsappNumber = "94768309656";

// ------------------------------------------------------------------
// Central product catalog — added the products you provided exactly.
// Use the product IDs below when calling viewProductById(...) if you prefer.
const productCatalog = {
  "daisy-stack": {
    id: "daisy-stack",
    name: "Floral Daisy Beaded ring and Bracelet stack",
    price: 850,
    description: "A delicate beaded flower set worn on the hand, featuring a matching ring and bracelet with tiny white flower accents and a gold-tone chain. You can custormized colours and sizes.",
    images: [
      "./images/1.jpg"
    ]
  },

  "silver-chain": {
    id: "silver-chain",
    name: "Minimal Silver Chain Bracelet",
    price: 250,
    description: "An elegant double-strand bracelet with silver-tone chains, showcasing alternating larger faux pearls and smaller metallic silver beads on a rich black silk background.",
    images: [
      "./images/2.jpg",
      "./images/3.jpg"
    ]
  },

  "blue-white": {
    id: "blue-white",
    name: "Blue and White Beaded Bracelet",
    price: 350,
    description: "A colorful beaded flower bracelet in shades of blue and white, incorporating tiny seed beads and larger pearl accents, secured with a gold-tone clasp and butterfly charm.",
    images: [
      "./images/4.jpg"
    ]
  },

  "Layered-Necklace": {
    id: "Layered-Necklace",
    name: "Layered Necklace",
    price: 550,
    description: "Soft-blue daisy bracelet with delicate beading. A serene, subtle piece that adds a gentle pop of color to daily wear.",
    images: [
      "./images/21.jpg"
    ]
  },

    "Floral-Bracelets": {
    id: "Floral-Bracelets",
    name: "Floral Daisy Bracelets",
    price: 250,
    description: "A pair of charming beaded bracelets made of tiny pink and blue iridescent beads, forming flower patterns, with a gold-tone clasp and a hanging floral charm.",
    images: [
      "./images/5.jpg",
      "./images/6.jpg",
      "./images/7.jpg"
    ]
  },

  "pearl-bar": {
    id: "pearl-bar",
    name: "Pearl Bar Gold Chain Bracelet",
    price: 250,
    description: "A minimalist gold-tone chain bracelet centered with a row of five small faux pearls and featuring an adjustable length chain.",
    images: [
      "./images/8.jpg"
    ]
  },

    "Pearl-Crystal Chip": {
    id: "Pearl-Crystal Chip",
    name: "Pearl and Crystal Chip Bracelet",
    price: 350,
    description: "A striking two-tone bracelet featuring a mix of rough-cut, dark gray/black stone chips on one side and classic white pearls on the other, finished with a gold-tone clasp.",
    images: [
      "./images/9.jpg"
    ]
  },

  "Bow-charm": {
    id: "Bow-charm",
    name: "Bow Tie Sliver Chain phone charm",
    price: 650,
    description: "A sweet phone charm/wristlet made of a strand of smooth white pearls, accented with small pink bows made of seed beads, photographed against a white cloth and phone case.",
    images: [
      "./images/10.jpg"
    ]
  },

  "Floral-Daisy": {
    id: "Floral-Daisy",
    name: "Floral Daisy Chain Necklace",
    price: 350,
    description: "A dainty gold-tone chain necklace adorned with five evenly spaced small white beaded flowers, showcased on a light-wash denim background.",
    images: [
      "./images/11.jpg"
    ]
  },

  "Beaded-Scrunchies": {
    id: "Beaded-Scrunchies",
    name: "Beaded Scrunchies",
    price: 60,
    description: "A collection of five fabric flower-style hair scrunchies/accessories in rich, ruffled, and patterned fabrics, including blue, purple, maroon, brown/gold, and black/gray.",
    images: [
      "./images/12.jpg"
    ]
  },

  "Blue-Rose": {
    id: "Blue-Rose",
    name: "Blue and Rose Hair Clips",
    price: 150,
    description: "A pair of whimsical claws/hair clips adorned with sheer, sparkling tulle bows in soft pastel pink and light blue, set on clear plastic clips.",
    images: [
      "./images/13.jpg"
    ]
  },

  "Black-White": {
    id: "Black-White",
    name: "Black and White Hair Clips",
    price: 150,
    description: "A pair of elegant black claw clips topped with structured fabric bows in a stylish black and white floral print.",
    images: [
      "./images/14.jpg"
    ]
  },

    "Macaron-Clips": {
    id: "Macaron-Clips",
    name: "Macaron Flowers Hair Clips",
    price: 150,
    description: "A set of five vibrant flower-shaped matte plastic claw clips in assorted pastel shades: lavender, mint green, peach, dusty rose, and bright blue.",
    images: [
      "./images/15.jpg"
    ]
  },

  "Ribbon-Clips": {
    id: "Ribbon-Clips",
    name: "Ribbon Ruffle Hair Clips",
    price: 150,
    description: "A group of five medium-sized bow-shaped matte plastic mini-claw clips in a mix of bright and dusty colors: pink, turquoise, yellow, slate blue, and navy.",
    images: [
      "./images/16.jpg"
    ]
  },

  "Flower-Clips": {
    id: "Flower-Clips",
    name: "Flower Patch Hair Clips",
    price: 150,
    description: "Four colorful rectangular claw clips in pastel shades (blue, lilac, mint, and beige), each decorated with three raised matte flower designs.",
    images: [
      "./images/17.jpg"
    ]
  },

  "Wing-Clips": {
    id: "Wing-Clips",
    name: "The Gilded Wing Hair Clips",
    price: 150,
    description: "Three ornate gold-tone hair clips in a detailed butterfly/bird design embellished with rhinestones (blue, reddish-purple, and black) and adorned with hanging chains and pearl accents.",
    images: [
      "./images/18.jpg"
    ]
  },

  "Floral-Set": {
    id: "Floral-Set",
    name: "White Floral Daisy Jewelry Set",
    price: 1250,
    description: "A lovely beaded flower jewelry set featuring a dainty bracelet, ring, and necklace crafted from small white beads to form flowers, all set on gold-tone chains.",
    images: [
      "./images/19.jpg"
    ]
  },

  "Twisted-Bracelet": {
    id: "Twisted-Bracelet",
    name: "Whte and Gold Twisted Bracelet",
    price: 250,
    description: "A stylish double-strand bracelet combining a strand of small faux pearls and a strand of tiny gold-tone seed beads, finished with a delicate clasp.",
    images: [
      "./images/20.jpg"
    ]
  }
};

// ------------------ Defensive helper: safe JSON parse ------------------
function safeGetJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    console.warn("safeGetJSON failed for", key, e);
    return [];
  }
}

// ------------------ Expose clearCart early (so the button always finds it) ------------------
window.clearCart = function() {
  try {
    localStorage.removeItem('cart');
    // If renderCartPage exists, call it; otherwise make sure cart-count updates
    if (typeof renderCartPage === "function") {
      try { renderCartPage(); } catch (e) { console.warn("renderCartPage error after clearCart", e); }
    }
    try { updateCartCount(); } catch (e) { console.warn("updateCartCount error after clearCart", e); }
    alert("Your cart has been cleared.");
  } catch (err) {
    console.error("clearCart failed", err);
    alert("Could not clear the cart. See console for details.");
  }
};

// Helper: find product by name (case-insensitive)
function getProductByName(name) {
  if (!name) return null;
  const key = name.trim().toLowerCase();
  for (const id in productCatalog) {
    if (productCatalog[id].name.trim().toLowerCase() === key) return productCatalog[id];
  }
  // also try partial match
  for (const id in productCatalog) {
    const pName = productCatalog[id].name.trim().toLowerCase();
    if (pName.includes(key) || key.includes(pName)) return productCatalog[id];
  }
  return null;
}

// Store selected product id in localStorage
function setSelectedProductId(id) {
  if (!id) return;
  try { localStorage.setItem('selectedProductId', id); } catch (e) { console.warn("setSelectedProductId failed", e); }
}

// Get selected product object by id stored in localStorage
function getSelectedProduct() {
  try {
    const id = localStorage.getItem('selectedProductId');
    if (!id) return null;
    return productCatalog[id] || null;
  } catch (e) {
    console.warn("getSelectedProduct failed", e);
    return null;
  }
}

// Generic escape function
function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// ------------------ DOM ready ------------------
document.addEventListener("DOMContentLoaded", () => {
  try {
    initSearchIfPresent();
  } catch (e) { console.warn("initSearchIfPresent failed", e); }

  try {
    updateCartCount();
  } catch (e) { console.warn("updateCartCount failed", e); }

  try {
    if (window.location.pathname.includes("product.html")) {
      renderProductPage();
    }
  } catch (e) { console.warn("renderProductPage failed", e); }

  try {
    if (window.location.pathname.includes("cart.html")) {
      renderCartPage();
    }
  } catch (e) { console.warn("renderCartPage failed", e); }

  try {
    initScrollObserver();
  } catch (e) { /* non-fatal */ }
});

// ------------------ search ------------------
function initSearchIfPresent() {
  const searchInput = document.getElementById("search-bar");
  const products = document.querySelectorAll(".product");
  if (!searchInput || products.length === 0) return;
  searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    products.forEach(product => {
      try {
        const titleEl = product.querySelector("h3");
        const title = titleEl ? titleEl.textContent.toLowerCase() : "";
        product.style.display = title.includes(filter) ? "block" : "none";
      } catch (e) {
        console.warn("search filtering error for product", e);
      }
    });
  });
}

// ------------------ cart count ------------------
function updateCartCount() {
  try {
    const cart = safeGetJSON('cart');
    const count = cart.reduce((sum, item) => sum + (Number(item.qty) || Number(item.quantity) || 1), 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = count;
  } catch (e) {
    console.warn("updateCartCount failed", e);
  }
}

// ------------------ navigation ------------------
// Use this in index cards if you prefer: viewProductById('daisy-stack')
function viewProductById(id) {
  if (!id || !productCatalog[id]) { alert("Product not found"); return; }
  setSelectedProductId(id);
  window.location.href = 'product.html';
}

// Backwards-compatible function used currently in your index.html:
// viewProduct(name, price, image)
function viewProduct(name, price, image) {
  try {
    const found = getProductByName(name);
    if (found) {
      setSelectedProductId(found.id);
      window.location.href = 'product.html';
      return;
    }

    const tempId = `temp-${Date.now()}`;
    productCatalog[tempId] = {
      id: tempId,
      name: name || "Product",
      price: price || 0,
      description: "",
      images: [image || "./images/placeholder.jpg"]
    };
    setSelectedProductId(tempId);
    window.location.href = 'product.html';
  } catch (e) {
    console.warn("viewProduct failed", e);
  }
}

// ------------------ WhatsApp buy ------------------
function buyOnWhatsApp(name, price) {
  try {
    const message = `Hello! I'm interested in buying the ${name} priced at Rs. ${price}.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  } catch (e) {
    console.warn("buyOnWhatsApp failed", e);
  }
}

// ==================================================================
// PRODUCT PAGE: render selected product (only its own images)
function renderProductPage() {
  const product = getSelectedProduct();
  const container = document.getElementById('product-detail-container');
  if (!container) return;

  if (!product) {
    container.innerHTML = `<p>Sorry — no product selected. Please go back to the shop and choose a product.</p>`;
    return;
  }

  // Use product.images array; fallback to placeholder if empty
  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : ["./images/placeholder.jpg"];

  const slidesHTML = images.map((img, i) =>
    `<img src="${img}" alt="${escapeHtml(product.name)} ${i + 1}" ${i === 0 ? 'class="active"' : ''}>`
  ).join("");

  container.innerHTML = `
    <div class="slider">
      <div class="slides">${slidesHTML}</div>
      ${images.length > 1 ? `<button class="prev" aria-label="Previous">&#10094;</button>
      <button class="next" aria-label="Next">&#10095;</button>
      <div class="dots"></div>` : ''}
    </div>

    <h2 class="product-title">${escapeHtml(product.name)}</h2>
    <p class="product-price">Rs. ${Number(product.price).toFixed(2)}</p>
    <p class="product-description">${escapeHtml(product.description || "")}</p>

    <div class="quantity-section">
      <button id="qty-decrease">−</button>
      <span id="qty">1</span>
      <button id="qty-increase">+</button>
    </div>

    <div style="margin-top:8px;">
      <button id="add-to-cart">Add to Cart</button>
      <button id="buy-whatsapp" style="margin-left:8px;">Buy on WhatsApp</button>
    </div>

    <section class="reviews">
      <h2>Customer Reviews</h2>
      <div id="reviews-list" class="reviews-list"></div>
      <div class="add-review">
        <h3>Leave a Review</h3>
        <div class="star-rating" id="star-rating">
          <i class="fa-regular fa-star" data-value="1"></i>
          <i class="fa-regular fa-star" data-value="2"></i>
          <i class="fa-regular fa-star" data-value="3"></i>
          <i class="fa-regular fa-star" data-value="4"></i>
          <i class="fa-regular fa-star" data-value="5"></i>
        </div>
        <textarea id="review-comment" placeholder="Write your review..." rows="4"></textarea>
        <input type="file" id="review-image" accept="image/*">
        <button id="submit-review">Submit Review</button>
      </div>
    </section>
  `;

  // Quantity & add-to-cart
  let qty = 1;
  const qtyEl = document.getElementById('qty');
  const incBtn = document.getElementById('qty-increase');
  const decBtn = document.getElementById('qty-decrease');
  if (incBtn) incBtn.addEventListener('click', () => { qty++; if (qtyEl) qtyEl.textContent = qty; });
  if (decBtn) decBtn.addEventListener('click', () => { if (qty > 1) { qty--; if (qtyEl) qtyEl.textContent = qty; } });

  const addBtn = document.getElementById('add-to-cart');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      try {
        const cart = safeGetJSON('cart') || [];
        const existing = cart.find(item => item.id === product.id);
        if (existing) existing.qty = (existing.qty || 1) + qty;
        else cart.push({ id: product.id, name: product.name, price: Number(product.price), image: product.images[0], qty });
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added (${qty}x) to cart`);
      } catch (e) { console.error("add-to-cart failed", e); alert("Could not add to cart. See console."); }
    });
  }

  const buyBtn = document.getElementById('buy-whatsapp');
  if (buyBtn) buyBtn.addEventListener('click', () => buyOnWhatsApp(product.name, product.price));

  // initialize reviews and slider
  try { initProductReviews(product); } catch (e) { console.warn("initProductReviews failed", e); }
  if (images.length > 1) try { initSlider(); } catch (e) { console.warn("initSlider failed", e); }
}

// ==================================================================
// REVIEWS (per product stored under key reviews_<product.id>)
function initProductReviews(product) {
  if (!product) return;
  const reviewsList = document.getElementById("reviews-list");
  const starContainer = document.getElementById("star-rating");
  const submitBtn = document.getElementById("submit-review");
  const commentInput = document.getElementById("review-comment");
  const imageInput = document.getElementById("review-image");
  if (!reviewsList || !starContainer || !submitBtn || !commentInput) return;

  let selectedRating = 0;
  const productKey = `reviews_${product.id}`;

  function loadReviews() {
    const reviews = safeGetJSON(productKey);
    reviewsList.innerHTML = "";
    if (reviews.length === 0) {
      reviewsList.innerHTML = "<p>No reviews yet. Be the first to review this product!</p>";
      return;
    }
    reviews.forEach(r => {
      const reviewEl = document.createElement("div");
      reviewEl.className = "review";
      const stars = "⭐".repeat(r.rating);
      const imageHTML = r.image ? `<img src="${r.image}" alt="review image" class="review-img">` : "";
      reviewEl.innerHTML = `
        <div class="review-header"><p class="review-stars">${stars}</p></div>
        <p class="review-comment">${escapeHtml(r.comment)}</p>
        ${imageHTML}
      `;
      reviewsList.appendChild(reviewEl);
    });
  }

  starContainer.addEventListener("click", (e) => {
    if (e.target && e.target.dataset && e.target.dataset.value) {
      selectedRating = parseInt(e.target.dataset.value);
      const stars = starContainer.querySelectorAll("i");
      stars.forEach(star => { star.classList.remove("fa-solid"); star.classList.add("fa-regular"); });
      for (let i = 0; i < selectedRating; i++) if (stars[i]) stars[i].classList.add("fa-solid");
    }
  });

  submitBtn.addEventListener("click", () => {
    const comment = commentInput.value.trim();
    if (selectedRating === 0 || comment === "") { alert("Please select a rating and write a comment."); return; }
    const reader = new FileReader();
    const imageFile = imageInput.files && imageInput.files[0];
    reader.onloadend = function () {
      const newReview = { rating: selectedRating, comment, image: imageFile ? reader.result : null, date: new Date().toLocaleDateString() };
      const reviews = safeGetJSON(productKey);
      reviews.push(newReview);
      try { localStorage.setItem(productKey, JSON.stringify(reviews)); } catch (e) { console.warn("saving review failed", e); }
      commentInput.value = ""; if (imageInput) imageInput.value = ""; selectedRating = 0;
      const stars = starContainer.querySelectorAll("i"); stars.forEach(s => { s.classList.remove("fa-solid"); s.classList.add("fa-regular"); });
      loadReviews();
      alert("Thank you for your review!");
    };
    if (imageFile) reader.readAsDataURL(imageFile); else reader.onloadend();
  });

  loadReviews();
}

// ==================================================================
// CART PAGE (renderCartPage expects #cart-items and #total)
function renderCartPage() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  if (!container) return;
  let cart = safeGetJSON('cart') || [];
  container.innerHTML = "";
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty">Your cart is empty.</p>';
    if (totalEl) totalEl.textContent = "";
    return;
  }
  let total = 0;
  cart.forEach((item, index) => {
    const qty = Number(item.qty) || Number(item.quantity) || 1;
    const itemTotal = Number(item.price) * qty;
    total += itemTotal;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${item.image}" alt="${escapeHtml(item.name)}">
      <div class="info">
        <h3>${escapeHtml(item.name)}</h3>
        <p class="price">Rs. ${Number(item.price).toFixed(2)}</p>
        <div class="qty-controls">
          <button onclick="decreaseCartQty(${index})" class="qty-btn">−</button>
          <span class="qty">${qty}</span>
          <button onclick="increaseCartQty(${index})" class="qty-btn">+</button>
        </div>
        <p><strong>Total:</strong> Rs. ${itemTotal.toFixed(2)}</p>
        <button class="remove-btn" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i> Remove</button>
      </div>
    `;
    container.appendChild(el);
  });
  if (totalEl) totalEl.textContent = `Total: Rs. ${total.toFixed(2)}`;
  updateCartCount();
}

// Ensure these are global because the HTML uses inline onclicks (increaseCartQty etc.)
window.increaseCartQty = function(index) {
  try {
    let cart = safeGetJSON('cart') || [];
    if (!cart[index]) return;
    cart[index].qty = (Number(cart[index].qty) || 1) + 1;
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) { console.warn("saving cart failed", e); }
    renderCartPage();
    updateCartCount();
  } catch (e) { console.error("increaseCartQty error", e); }
};
window.decreaseCartQty = function(index) {
  try {
    let cart = safeGetJSON('cart') || [];
    if (!cart[index]) return;
    if ((Number(cart[index].qty) || 1) > 1) cart[index].qty = (Number(cart[index].qty) || 1) - 1;
    else cart.splice(index, 1);
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) { console.warn("saving cart failed", e); }
    renderCartPage();
    updateCartCount();
  } catch (e) { console.error("decreaseCartQty error", e); }
};
window.removeItem = function(index) {
  try {
    let cart = safeGetJSON('cart') || [];
    cart.splice(index, 1);
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) { console.warn("saving cart failed", e); }
    renderCartPage();
    updateCartCount();
  } catch (e) { console.error("removeItem error", e); }
};

window.sendToWhatsApp = function() {
  try {
    const cart = safeGetJSON('cart') || [];
    if (cart.length === 0) { alert("Your cart is empty!"); return; }
    let message = "Hello! I'd like to order:\n";
    cart.forEach(item => { const qty = Number(item.qty) || Number(item.quantity) || 1; message += `- ${item.name} x${qty}: Rs. ${(item.price * qty).toFixed(2)}\n`; });
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  } catch (e) { console.error("sendToWhatsApp error", e); alert("Unable to prepare WhatsApp message. See console."); }
};

// ==================================================================
// SLIDER (robust; only acts on markup injected for selected product)
function initSlider() {
  const slideEls = document.querySelectorAll('.slider .slides img');
  if (!slideEls || slideEls.length === 0) { console.warn("Slider: no slides found."); return; }

  const dotsContainer = document.querySelector('.slider .dots');
  const nextBtn = document.querySelector('.slider .next');
  const prevBtn = document.querySelector('.slider .prev');

  // Reset/hide all except first
  slideEls.forEach((s, i) => { s.classList.toggle('active', i === 0); s.style.display = (i === 0) ? 'block' : 'none'; });

  // Build dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slideEls.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.addEventListener('click', () => showSlide(i));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = dotsContainer ? dotsContainer.querySelectorAll('span') : [];
  let idx = 0;
  let autoId = null;

  function showSlide(n) {
    if (n < 0) n = 0;
    if (n >= slideEls.length) n = slideEls.length - 1;
    slideEls.forEach((s, i) => { s.classList.toggle('active', i === n); s.style.display = (i === n) ? 'block' : 'none'; });
    if (dots) dots.forEach((d, i) => d.classList.toggle('active', i === n));
    idx = n;
  }

  function next() { showSlide((idx + 1) % slideEls.length); }
  function prev() { showSlide((idx - 1 + slideEls.length) % slideEls.length); }

  if (nextBtn) nextBtn.onclick = next;
  if (prevBtn) prevBtn.onclick = prev;

  if (autoId) clearInterval(autoId);
  autoId = setInterval(next, 3000);

  // expose for debugging/control
  window._productSlider = { next, prev, showSlide, stop: () => clearInterval(autoId) };

  showSlide(0);
}

// ------------------ scroll animations ------------------
function initScrollObserver() {
  try {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
    }, { threshold: 0.18 });
    document.querySelectorAll('.scroll-animate, .scroll-left, .scroll-right, .fade-up, .fade-in, .slide-left, .slide-right').forEach(el => observer.observe(el));
  } catch (e) { /* ignore on older browsers */ }
}
