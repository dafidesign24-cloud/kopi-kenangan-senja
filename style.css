:root {
  --bg: #160f0b;
  --surface: #211711;
  --surface-light: #302219;
  --gold: #c99a62;
  --gold-light: #e0b77e;
  --text: #f5eee5;
  --muted: #b9a998;
  --border: rgba(201,154,98,.25);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: "DM Sans", sans-serif;
}

button, input, textarea {
  font: inherit;
}

button, a {
  -webkit-tap-highlight-color: transparent;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  cursor: pointer;
}

.section {
  padding: 95px 8%;
}

.section-heading {
  text-align: center;
  max-width: 680px;
  margin: 0 auto 42px;
}

.eyebrow {
  color: var(--gold);
  letter-spacing: 3px;
  font-size: .72rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.section-heading h2 {
  font: 700 2.7rem "Playfair Display", serif;
  margin-bottom: 15px;
}

.section-heading h2 span,
.logo span {
  color: var(--gold);
}

.section-heading > p:last-child {
  color: var(--muted);
  line-height: 1.8;
}

/* NAVBAR */
.header {
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(22,15,11,.96);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(12px);
}

.navbar {
  max-width: 1400px;
  min-height: 76px;
  margin: auto;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
}

.logo {
  font: 700 1.55rem "Playfair Display", serif;
  white-space: nowrap;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.navbar-nav a {
  color: var(--text);
  font-size: .92rem;
  transition: .2s;
}

.navbar-nav a:hover {
  color: var(--gold);
}

.navbar-extra {
  display: flex;
  align-items: center;
  gap: 20px;
}

.navbar-extra button {
  position: relative;
  background: transparent;
  color: var(--text);
  padding: 5px;
}

.navbar-extra button:hover {
  color: var(--gold);
}

.navbar-extra svg {
  width: 21px;
  height: 21px;
}

#cart-count {
  position: absolute;
  top: -7px;
  right: -8px;
  background: var(--gold);
  color: #1b120b;
  font-size: 10px;
  font-weight: 700;
  min-width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.search-box {
  display: none;
  position: absolute;
  right: 7%;
  top: 76px;
  width: 320px;
  padding: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 5px;
}

.search-box.active {
  display: block;
}

.search-box input {
  width: 100%;
  padding: 12px;
  background: #120c08;
  border: 1px solid var(--border);
  color: white;
  border-radius: 4px;
}

/* HERO */
.hero {
  min-height: 720px;
  height: 100vh;
  display: flex;
  align-items: center;
  padding: 110px 9% 50px;
  background:
    linear-gradient(90deg, rgba(12,8,5,.92), rgba(12,8,5,.35)),
    url("https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1800")
    center/cover no-repeat;
}

.hero-content {
  max-width: 720px;
}

.hero h1 {
  font: 700 clamp(2.8rem, 6vw, 5.2rem)/1.15 "Playfair Display", serif;
  margin-bottom: 22px;
}

.hero h1 span {
  color: var(--gold-light);
}

.hero-description {
  color: #e0d5c8;
  line-height: 1.9;
  max-width: 560px;
  margin-bottom: 30px;
}

.primary-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 13px 25px;
  background: var(--gold);
  color: #1a1009;
  border-radius: 4px;
  font-weight: 700;
  border: 0;
  transition: .2s;
}

.primary-button:hover {
  background: var(--gold-light);
  transform: translateY(-2px);
}

/* ABOUT */
.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 45px;
  align-items: center;
}

.about-content img {
  width: 100%;
  height: 380px;
  object-fit: cover;
  border-radius: 8px;
}

.about-content h3 {
  font: 700 1.8rem "Playfair Display", serif;
  color: var(--gold-light);
  margin-bottom: 18px;
}

.about-content p {
  color: var(--muted);
  line-height: 1.9;
  margin-bottom: 15px;
}

/* MENU */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.menu-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  text-align: center;
  padding-bottom: 22px;
  transition: .25s;
}

.menu-card:hover {
  transform: translateY(-6px);
  border-color: var(--gold);
}

.menu-card img {
  width: 100%;
  height: 225px;
  object-fit: cover;
}

.menu-card h3 {
  font: 700 1.4rem "Playfair Display", serif;
  margin: 19px 10px 8px;
}

.menu-card .price {
  color: var(--gold-light);
  font-weight: 700;
  margin-bottom: 16px;
}

.menu-card .primary-button {
  font-size: .88rem;
  padding: 10px 18px;
}

/* CONTACT */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}

.contact-info,
.contact-form {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 25px;
}

.contact-info h3,
.contact-form h3 {
  font: 700 1.5rem "Playfair Display", serif;
  color: var(--gold-light);
  margin-bottom: 20px;
}

.contact-info p {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  line-height: 1.7;
  color: var(--muted);
  margin-bottom: 17px;
  overflow-wrap: anywhere;
}

.contact-info p svg {
  flex-shrink: 0;
  color: var(--gold);
}

.map {
  height: 260px;
  margin-top: 22px;
  overflow: hidden;
  border-radius: 5px;
}

.map iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.contact-form input,
.contact-form textarea,
#checkout-form input {
  width: 100%;
  padding: 13px;
  background: #160f0b;
  border: 1px solid var(--border);
  color: white;
  border-radius: 4px;
}

.contact-form textarea {
  min-height: 140px;
  resize: vertical;
}

.contact-form .primary-button {
  align-self: flex-start;
}

/* FOOTER */
footer {
  padding: 40px 7%;
  text-align: center;
  background: #100b08;
  border-top: 1px solid var(--border);
}

.footer-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 25px;
  margin: 22px 0;
}

.footer-links a,
footer p {
  color: var(--muted);
  font-size: .9rem;
}

.footer-links a:hover {
  color: var(--gold);
}

.copyright {
  margin-top: 12px;
}

/* PANEL KERANJANG */
.overlay,
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.65);
  opacity: 0;
  visibility: hidden;
  transition: .25s;
  z-index: 200;
}

.overlay.active,
.modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.cart-panel {
  position: fixed;
  z-index: 201;
  top: 0;
  right: -450px;
  width: min(420px, 100%);
  height: 100vh;
  overflow-y: auto;
  background: #f8f4ee;
  color: #30251c;
  padding: 25px;
  transition: .3s;
}

.cart-panel.active {
  right: 0;
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 18px;
  border-bottom: 1px solid #ddd2c5;
}

.panel-heading h2 {
  font: 700 1.4rem "Playfair Display", serif;
}

.panel-heading button,
.modal-close {
  font-size: 2rem;
  background: transparent;
  color: #30251c;
}

.empty-cart {
  padding: 35px 0;
  text-align: center;
  color: #897b6e;
}

.cart-row {
  display: grid;
  grid-template-columns: 65px 1fr;
  gap: 12px;
  padding: 17px 0;
  border-bottom: 1px solid #e3d9cf;
}

.cart-row img {
  width: 65px;
  height: 65px;
  object-fit: cover;
  border-radius: 5px;
}

.cart-row h4 {
  font-size: .95rem;
  margin-bottom: 5px;
}

.cart-row p {
  font-size: .85rem;
  color: #806348;
  margin-bottom: 7px;
}

.cart-row small {
  display: block;
  color: #77695d;
  margin-bottom: 8px;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-controls button {
  width: 25px;
  height: 25px;
  border-radius: 3px;
  background: #e8ded2;
  color: #30251c;
}

.quantity-controls .remove {
  width: auto;
  padding: 0 8px;
  margin-left: auto;
  background: #f0d8d2;
  color: #8b2d20;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  margin-top: 10px;
  border-top: 1px solid #ddd2c5;
  font-size: 1.1rem;
}

#checkout-form {
  border-top: 1px solid #ddd2c5;
  padding-top: 20px;
  display: grid;
  gap: 12px;
}

#checkout-form h3 {
  font: 700 1.2rem "Playfair Display", serif;
  margin-bottom: 5px;
}

#checkout-form .primary-button {
  width: 100%;
}

/* MODAL VARIAN */
.modal-overlay {
  z-index: 300;
  display: grid;
  place-items: center;
  padding: 15px;
  overflow-y: auto;
}

.variant-modal {
  width: min(500px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  background: #f8f4ee;
  color: #30251c;
  border-radius: 9px;
  padding: 30px;
  position: relative;
  transform: translateY(15px);
  transition: .25s;
}

.modal-overlay.active .variant-modal {
  transform: translateY(0);
}

.modal-close {
  position: absolute;
  right: 18px;
  top: 12px;
}

.variant-modal h2 {
  font: 700 1.8rem "Playfair Display", serif;
  margin-bottom: 7px;
}

.variant-modal > p:not(.eyebrow) {
  color: #897b6e;
  margin-bottom: 20px;
}

.option-group {
  margin: 20px 0;
}

.option-group h3 {
  font-size: 1rem;
  margin-bottom: 10px;
}

.option-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.option-button {
  padding: 9px 13px;
  border: 1px solid #d7c8b8;
  background: white;
  color: #554537;
  border-radius: 4px;
  font-size: .85rem;
}

.option-button.active {
  background: #9b673b;
  border-color: #9b673b;
  color: white;
}

.modal-total {
  display: flex;
  justify-content: space-between;
  padding: 18px 0;
  border-top: 1px solid #ddd2c5;
  font-size: 1.1rem;
}

.modal-total strong {
  color: #9b673b;
}

.add-order {
  width: 100%;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .navbar {
    padding: 0 4%;
    gap: 15px;
  }

  .navbar-nav {
    gap: 15px;
  }

  .navbar-nav a {
    font-size: .82rem;
  }

  .logo {
    font-size: 1.3rem;
  }

  .menu-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 650px) {
  .navbar {
    min-height: 70px;
    flex-wrap: wrap;
    padding: 12px 5%;
    row-gap: 12px;
  }

  .navbar-nav {
    order: 3;
    width: 100%;
    justify-content: center;
    gap: 16px;
    padding-bottom: 5px;
  }

  .navbar-nav a {
    font-size: .78rem;
  }

  .logo {
    font-size: 1.25rem;
  }

  .search-box {
    top: 105px;
    right: 5%;
    width: 90%;
  }

  .hero {
    min-height: 680px;
    padding: 150px 7% 50px;
    background-position: 60% center;
  }

  .section {
    padding: 75px 6%;
  }

  .section-heading h2 {
    font-size: 2.2rem;
  }

  .about-content,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .about-content img {
    height: 270px;
  }

  .menu-grid {
    grid-template-columns: 1fr;
  }

  .menu-card img {
    height: 240px;
  }

  .variant-modal {
    padding: 25px 20px;
  }
}
