/* =========================
   MENU SAMPING
========================= */
const sideMenuButton = document.querySelector("#sideMenuButton");
const sideMenu = document.querySelector("#sideMenu");

sideMenuButton.addEventListener("click", function () {
  sideMenu.classList.toggle("active");
});

document.querySelectorAll(".side-menu a").forEach(link => {
  link.addEventListener("click", function () {
    sideMenu.classList.remove("active");
  });
});

document.addEventListener("click", function (event) {
  if (
    !sideMenuButton.contains(event.target) &&
    !sideMenu.contains(event.target)
  ) {
    sideMenu.classList.remove("active");
  }
});


/* =========================
   MODAL PILIHAN PRODUK
========================= */
const modal = document.querySelector("#product-modal");
const modalTitle = document.querySelector("#modal-title");
const closeModal = document.querySelector("#close-modal");
const addToCartButton = document.querySelector("#add-to-cart");

let selectedProduct = null;
let cart = [];

document.querySelectorAll(".order-button").forEach(button => {
  button.addEventListener("click", function () {
    selectedProduct = {
      name: this.dataset.name,
      price: Number(this.dataset.price)
    };

    modalTitle.textContent = selectedProduct.name;
    modal.classList.add("show");
  });
});

function closeProductModal() {
  modal.classList.remove("show");
}

closeModal.addEventListener("click", closeProductModal);

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeProductModal();
  }
});


/* =========================
   KERANJANG BELANJA
========================= */
const cartButton = document.querySelector("#cart-button");
const cartDrawer = document.querySelector("#cart-drawer");
const cartOverlay = document.querySelector("#cart-overlay");
const closeCart = document.querySelector("#close-cart");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartItemCount = document.querySelector("#cart-item-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");
const checkoutButton = document.querySelector("#checkout-button");
const continueShopping = document.querySelector("#continue-shopping");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

continueShopping.addEventListener("click", function () {
  closeCartDrawer();
  document.querySelector("#menu").scrollIntoView({
    behavior: "smooth"
  });
});


/* =========================
   FORMAT RUPIAH
========================= */
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}


/* =========================
   TAMBAHKAN PRODUK
========================= */
addToCartButton.addEventListener("click", function () {
  if (!selectedProduct) return;

  const flavor = document.querySelector("#flavor").value;
  const temperature = document.querySelector("#temperature").value;
  const sugar = document.querySelector("#sugar").value;

  // Produk dengan nama dan varian sama akan digabung.
  const existingItem = cart.find(item =>
    item.name === selectedProduct.name &&
    item.flavor === flavor &&
    item.temperature === temperature &&
    item.sugar === sugar
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: selectedProduct.name,
      price: selectedProduct.price,
      flavor: flavor,
      temperature: temperature,
      sugar: sugar,
      quantity: 1
    });
  }

  closeProductModal();
  updateCart();
  openCart();
});


/* =========================
   TAMPILKAN KERANJANG
========================= */
function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let totalQuantity = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;

    total += itemTotal;
    totalQuantity += item.quantity;

    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";

    const itemInfo = document.createElement("div");
    itemInfo.className = "cart-item-info";

    const itemName = document.createElement("div");
    itemName.className = "cart-item-name";
    itemName.textContent = item.name;

    const itemDetails = document.createElement("div");
    itemDetails.className = "cart-item-details";
    itemDetails.textContent =
      `${item.flavor} • ${item.temperature} • ${item.sugar}`;

    itemInfo.append(itemName, itemDetails);

    const itemPrice = document.createElement("div");
    itemPrice.className = "cart-item-price";
    itemPrice.textContent = formatRupiah(itemTotal);

    const itemActions = document.createElement("div");
    itemActions.className = "cart-item-actions";

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.textContent = "−";
    minusButton.setAttribute("aria-label", "Kurangi jumlah");

    const quantityText = document.createElement("span");
    quantityText.textContent = item.quantity;

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.textContent = "+";
    plusButton.setAttribute("aria-label", "Tambah jumlah");

    minusButton.addEventListener("click", function () {
      item.quantity -= 1;

      if (item.quantity <= 0) {
        cart.splice(index, 1);
      }

      updateCart();
    });

    plusButton.addEventListener("click", function () {
      item.quantity += 1;
      updateCart();
    });

    quantityControl.append(
      minusButton,
      quantityText,
      plusButton
    );

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.textContent = "Hapus";

    removeButton.addEventListener("click", function () {
      cart.splice(index, 1);
      updateCart();
    });

    itemActions.append(quantityControl, removeButton);
    itemElement.append(itemInfo, itemPrice, itemActions);
    cartItems.appendChild(itemElement);
  });

  // Perbarui jumlah produk dan harga.
  cartCount.textContent = totalQuantity;
  cartItemCount.textContent = totalQuantity;

  cartSubtotal.textContent = formatRupiah(total);
  cartTotal.textContent = formatRupiah(total);

  // Tampilkan pesan jika keranjang kosong.
  const isEmpty = cart.length === 0;

  cartEmpty.hidden = !isEmpty;
  cartItems.style.display = isEmpty ? "none" : "grid";
  checkoutButton.disabled = isEmpty;
}


/* =========================
   PENCARIAN MENU
========================= */
const searchMenu = document.querySelector("#search-menu");
const emptySearch = document.querySelector("#empty-search");

searchMenu.addEventListener("input", function () {
  const keyword = this.value.toLowerCase().trim();
  const menuCards = document.querySelectorAll(".menu-card");

  let visibleCount = 0;

  menuCards.forEach(card => {
    const productName = card.dataset.name.toLowerCase();
    const isMatch = productName.includes(keyword);

    card.style.display = isMatch ? "" : "none";

    if (isMatch) {
      visibleCount++;
    }
  });

  emptySearch.hidden = visibleCount !== 0;
});


/* =========================
   CHECKOUT
========================= */
checkoutButton.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Keranjang masih kosong.");
    return;
  }

  const total = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  const confirmation = confirm(
    "Apakah Anda yakin ingin melanjutkan checkout?\n\n" +
    "Jumlah produk: " +
    cart.reduce((sum, item) => sum + item.quantity, 0) +
    "\nTotal pembayaran: " +
    formatRupiah(total)
  );

  if (!confirmation) return;

  alert(
    "Pesanan berhasil disiapkan!\n" +
    "Silakan hubungi kedai melalui email untuk konfirmasi pesanan."
  );

  cart = [];
  updateCart();
  closeCartDrawer();
});


/* =========================
   FORM KONTAK
========================= */
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert(
    "Terima kasih! Pesan Anda sudah diisi.\n" +
    "Formulir ini masih berupa demo dan belum mengirim email."
  );

  contactForm.reset();
});


/* =========================
   TOMBOL ESCAPE
========================= */
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProductModal();
    closeCartDrawer();
    sideMenu.classList.remove("active");
  }
});


/* TAMPILAN AWAL */
updateCart();
