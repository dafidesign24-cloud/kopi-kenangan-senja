const products = [
  {
    id: 1,
    name: "Espresso",
    price: 15000,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700",
    description: "Kopi espresso dengan cita rasa kuat dan aroma khas.",
    flavors: ["Original", "Extra Shot"]
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 20000,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700",
    description: "Perpaduan espresso, susu, dan foam yang lembut.",
    flavors: ["Original", "Vanilla", "Caramel"]
  },
  {
    id: 3,
    name: "Caffe Latte",
    price: 22000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    description: "Kopi susu dengan tekstur lembut dan rasa seimbang.",
    flavors: ["Original", "Vanilla", "Hazelnut"]
  },
  {
    id: 4,
    name: "Americano",
    price: 18000,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700",
    description: "Espresso dengan air untuk rasa kopi yang ringan.",
    flavors: ["Original", "Extra Shot"]
  },
  {
    id: 5,
    name: "Kopi Gula Aren",
    price: 19000,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700",
    description: "Kopi susu dengan manis alami gula aren.",
    flavors: ["Original", "Extra Aren"]
  },
  {
    id: 6,
    name: "Caramel Macchiato",
    price: 24000,
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=700",
    description: "Kopi susu dengan sentuhan karamel yang nikmat.",
    flavors: ["Original", "Extra Caramel"]
  }
];

let cart = [];
let selectedProduct = null;
let selectedFlavor = "";
let selectedTemperature = "Ice";
let selectedSugar = "Normal";

const rupiah = value =>
  "IDR " + value.toLocaleString("id-ID");

const menuGrid = document.getElementById("menu-grid");
const modal = document.getElementById("variant-modal");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");

// TAMPILKAN MENU
function renderProducts() {
  menuGrid.innerHTML = products.map(product => `
    <article class="menu-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${rupiah(product.price)}</p>
      <button class="primary-button choose-product" data-id="${product.id}">
        Pilih Varian
      </button>
    </article>
  `).join("");

  document.querySelectorAll(".choose-product").forEach(button => {
    button.addEventListener("click", () => {
      openVariant(Number(button.dataset.id));
    });
  });
}

// BUKA MODAL VARIAN
function openVariant(id) {
  selectedProduct = products.find(product => product.id === id);
  selectedFlavor = selectedProduct.flavors[0];
  selectedTemperature = "Ice";
  selectedSugar = "Normal";

  document.getElementById("modal-name").textContent =
    selectedProduct.name;

  document.getElementById("modal-description").textContent =
    selectedProduct.description;

  document.getElementById("modal-price").textContent =
    rupiah(selectedProduct.price);

  const flavorContainer = document.getElementById("flavor-options");

  flavorContainer.innerHTML = selectedProduct.flavors.map((flavor, index) => `
    <button type="button"
      class="option-button flavor-button ${index === 0 ? "active" : ""}"
      data-flavor="${flavor}">
      ${flavor}
    </button>
  `).join("");

  document.querySelectorAll(".flavor-button").forEach(button => {
    button.addEventListener("click", () => {
      selectedFlavor = button.dataset.flavor;

      document.querySelectorAll(".flavor-button").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
    });
  });

  document.querySelectorAll("[data-temperature]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.temperature === "Ice"
    );
  });

  document.querySelectorAll("[data-sugar]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.sugar === "Normal"
    );
  });

  modal.classList.add("active");
}

// PILIH SUHU
document.querySelectorAll("[data-temperature]").forEach(button => {
  button.addEventListener("click", () => {
    selectedTemperature = button.dataset.temperature;

    document.querySelectorAll("[data-temperature]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
  });
});

// PILIH GULA
document.querySelectorAll("[data-sugar]").forEach(button => {
  button.addEventListener("click", () => {
    selectedSugar = button.dataset.sugar;

    document.querySelectorAll("[data-sugar]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
  });
});

// TUTUP MODAL
document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.remove("active");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("active");
  }
});

// TAMBAH KE PESANAN
document.getElementById("add-order").addEventListener("click", () => {
  if (!selectedProduct) return;

  const key = [
    selectedProduct.id,
    selectedFlavor,
    selectedTemperature,
    selectedSugar
  ].join("-");

  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      key,
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      flavor: selectedFlavor,
      temperature: selectedTemperature,
      sugar: selectedSugar,
      quantity: 1
    });
  }

  updateCart();
  modal.classList.remove("active");
  openCart();
});

// HITUNG TOTAL
function getTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// UPDATE KERANJANG
function updateCart() {
  const container = document.getElementById("cart-items");

  container.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${rupiah(item.price)} × ${item.quantity}</p>
        <small>
          ${item.flavor} • ${item.temperature} • ${item.sugar}
        </small>
        <div class="quantity-controls">
          <button type="button" data-action="minus" data-index="${index}">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="plus" data-index="${index}">+</button>
          <button type="button" class="remove" data-action="remove" data-index="${index}">
            Hapus
          </button>
        </div>
      </div>
    </div>
  `).join("");

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cart-count").textContent = totalQuantity;
  document.getElementById("cart-total").textContent = rupiah(getTotal());

  document.getElementById("empty-cart").style.display =
    cart.length === 0 ? "block" : "none";

  document.getElementById("checkout-form").style.display =
    cart.length === 0 ? "none" : "grid";
}

// KONTROL JUMLAH KERANJANG
document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.action;

  if (action === "plus") {
    cart[index].quantity++;
  }

  if (action === "minus") {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }

  if (action === "remove") {
    cart.splice(index, 1);
  }

  updateCart();
});

// BUKA KERANJANG
function openCart() {
  cartPanel.classList.add("active");
  overlay.classList.add("active");
}

function closeCart() {
  cartPanel.classList.remove("active");
  overlay.classList.remove("active");
}

document.getElementById("cart-button").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// PENCARIAN
const searchButton = document.getElementById("search-button");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");

searchButton.addEventListener("click", () => {
  searchBox.classList.toggle("active");

  if (searchBox.classList.contains("active")) {
    searchInput.focus();
  }
});

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  document.querySelectorAll(".menu-card").forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(keyword) ? "" : "none";
  });

  document.getElementById("menu").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// CHECKOUT DEMO
document.getElementById("checkout-form").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) return;

  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();

  if (!name || !email || !phone) {
    alert("Mohon lengkapi detail pemesan.");
    return;
  }

  let details = cart.map(item =>
    `${item.name} (${item.flavor}, ${item.temperature}, ${item.sugar}) x ${item.quantity}`
  ).join("\n");

  alert(
    "PESANAN BERHASIL DICATAT\n\n" +
    "Nama: " + name + "\n" +
    "Email: " + email + "\n" +
    "No. HP: " + phone + "\n\n" +
    "Pesanan:\n" + details + "\n\n" +
    "Total: " + rupiah(getTotal()) +
    "\n\nTerima kasih telah memesan di Kopi Kenangan Senja."
  );

  cart = [];
  updateCart();
  event.target.reset();
  closeCart();
});

// FORM KONTAK DEMO
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("contact-name").value.trim();

  alert("Terima kasih, " + name + ". Pesan Anda berhasil dicatat.");
  event.target.reset();
});

// TOMBOL ESCAPE
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("active");
    closeCart();
    searchBox.classList.remove("active");
  }
});

// JALANKAN
renderProducts();
updateCart();

if (typeof feather !== "undefined") {
  feather.replace();
}

// Hamburger Menu
const hamburger = document.querySelector("#hamburger-menu");
const navbarNav = document.querySelector(".navbar-nav");

if (hamburger && navbarNav) {
    hamburger.addEventListener("click", function (e) {
        e.preventDefault();

        navbarNav.classList.toggle("active");

        const isOpen = navbarNav.classList.contains("active");
        hamburger.setAttribute("aria-expanded", isOpen);
    });
}
