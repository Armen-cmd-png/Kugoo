const btn = document.getElementById("catalog-btn");
const menu = document.getElementById("catalog-menu");

btn.addEventListener("click", () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".order").forEach((button) => {
  button.addEventListener("click", function (e) {
    if (!this.classList.contains("animate")) {
      this.classList.add("animate");
      setTimeout(() => {
        this.classList.remove("animate");
      }, 10000);
    }
  });
});

document.addEventListener("click", function (e) {
  if (e.target.closest(".child-2") || e.target.closest(".btn-2")) {
    e.preventDefault();
    window.open("https://instagram.com", "_blank");
  }
  if (e.target.closest(".child-1") || e.target.closest(".btn-1")) {
    e.preventDefault();
    window.open("https://twitter.com", "_blank");
  }
  if (e.target.closest(".child-4") || e.target.closest(".btn-4")) {
    e.preventDefault();
    window.open("https://facebook.com", "_blank");
  }
});

const cooperationModal = document.getElementById("cooperation-modal");
const closeCooperation = document.querySelector(".close-cooperation");
const cooperationSubmit = document.querySelector(".cooperation-submit");

document.addEventListener("click", (e) => {
  if (e.target.closest("a")?.textContent === "Сотрудничество") {
    e.preventDefault();
    cooperationModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
});

closeCooperation.addEventListener("click", () => {
  cooperationModal.style.display = "none";
  document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
  if (e.target === cooperationModal) {
    cooperationModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

cooperationSubmit.addEventListener("click", () => {
  const name = document.getElementById("coop-name").value;
  const phone = document.getElementById("coop-phone").value;
  const email = document.getElementById("coop-email").value;
  const type = document.getElementById("coop-type").value;
  const message = document.getElementById("coop-message").value;
  const agree = document.getElementById("coop-agree").checked;

  if (!name || !phone || !type || !agree) {
    alert("Пожалуйста, заполните обязательные поля");
    return;
  }
  alert(
    "Заявка на сотрудничество отправлена! Мы свяжемся с вами в ближайшее время."
  );
  cooperationModal.style.display = "none";
  document.body.style.overflow = "auto";

  document.getElementById("coop-name").value = "";
  document.getElementById("coop-phone").value = "";
  document.getElementById("coop-email").value = "";
  document.getElementById("coop-type").value = "";
  document.getElementById("coop-message").value = "";
  document.getElementById("coop-agree").checked = false;
});

let cart = [];
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const checkBtn = document.getElementById("checkout-btn");
const closeCart = document.querySelector(".close");

cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
  document.body.style.overflow = "auto";
});

function showAddToCartAnimation() {
  cartCount.classList.add("cart-pulse");
  setTimeout(() => {
    cartCount.classList.remove("cart-pulse");
  }, 500);
}

function addToCart(product) {
  const existingItem = cart.find((item) => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCartCount();
  updateCartModal();
  showAddToCartAnimation();
  saveCartToLocalStorage();
}

function updateCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;
}

document.querySelectorAll(".cart-icon").forEach((icon, index) => {
  icon.addEventListener("click", function () {
    const card = this.closest(".card");
    const productName = card.querySelector("h4").textContent;
    const cardImage = card.querySelector("img").src;
    const cardPriceText = card.querySelector(".price .new").textContent;
    const cardPrice = parseFloat(cardPriceText.replace(/[^\d.]/g, ""));

    const product = {
      id: index + 1,
      name: productName,
      image: cardImage,
      price: cardPrice,
    };
    addToCart(product);
  });
});

function updateCartModal() {
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart-message">
        <i class="fa-solid fa-cart-shopping"></i>
        <p>Ваша корзина пуста</p>
      </div>
    `;
    totalPrice.textContent = "0";
    return;
  }

  let totalPriceValue = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    totalPriceValue += itemTotal;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}₽</div>
        <div class="cart-item-quantity">
          <span class="quantity-value">Количество: ${item.quantity}</span>
        </div>
      </div>
      <div class="cart-item-total">${itemTotal}₽</div>
      <button class="remove-btn">Удалить</button>
    `;
    cartItems.appendChild(cartItem);

    const removeBtn = cartItem.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
      removeFromCart(item.id);
    });
  });

  totalPrice.textContent = totalPriceValue;
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartCount();
  updateCartModal();
  saveCartToLocalStorage();
}

checkBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Ваша корзина пуста");
  } else {
    alert("Спасибо за заказ!");
    cart = [];
    updateCartCount();
    updateCartModal();
    cartModal.style.display = "none";
    document.body.style.overflow = "auto";
    saveCartToLocalStorage();
  }
});

document.querySelector(".cart").addEventListener("click", () => {
  cartModal.style.display = "flex";
  document.body.style.overflow = "hidden";
});

function saveCartToLocalStorage() {
  localStorage.setItem("userCart", JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
  const savedCart = localStorage.getItem("userCart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartCount();
    updateCartModal();
  }
}

loadCartFromLocalStorage();

const filterButtons = document.querySelectorAll(".options button");
const allCards = document.querySelectorAll(".products .container .card");

const hitProducts = Array.from(allCards).slice(0, 8);
const cityProducts = Array.from(allCards).slice(8, 16);
const adultProducts = Array.from(allCards).slice(16, 24);
const kidsProducts = Array.from(allCards).slice(24, 32);

function showHitProducts() {
  allCards.forEach((card) => (card.style.display = "none"));
  hitProducts.forEach((card) => (card.style.display = "block"));
}

showHitProducts();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.textContent;

    allCards.forEach((card) => (card.style.display = "none"));

    if (filter === "Хиты продаж") {
      hitProducts.forEach((card) => (card.style.display = "block"));
    } else if (filter === "Для города") {
      cityProducts.forEach((card) => (card.style.display = "block"));
    } else if (filter === "Для взрослых") {
      adultProducts.forEach((card) => (card.style.display = "block"));
    } else if (filter === "Для детей") {
      kidsProducts.forEach((card) => (card.style.display = "block"));
    }
  });
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("darkMode");
if (savedTheme === "true") {
  document.body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const isDarkMode = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDarkMode);
});

const phoneModal = document.getElementById("phone-modal");
const phoneCall = document.querySelector(".fa-solid.fa-plus");
const phoneClose = document.querySelector(".close-phone");

phoneCall.addEventListener("click", () => {
  phoneModal.style.display = "block";
  document.body.style.overflow = "hidden";
});

phoneClose.addEventListener("click", () => {
  phoneModal.style.display = "none";
  document.body.style.overflow = "auto";
});

document.addEventListener("click", function (e) {
  if (e.target.id === "call-phone" || e.target.closest("#call-phone")) {
    e.preventDefault();
    phoneModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
});

window.addEventListener("click", (e) => {
  if (e.target === phoneModal) {
    phoneModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

const viewModal = document.getElementById("view-modal");
const viewClose = document.querySelector(".view-close");
const giftBtn = document.querySelector(".view-btn.gift");

giftBtn.addEventListener("click", () => {
  viewModal.style.display = "block";
  document.body.style.overflow = "hidden";
});

viewClose.addEventListener("click", () => {
  viewModal.style.display = "none";
  document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
  if (e.target === viewModal) {
    viewModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

const searchInput = document.getElementById("search");
const searchIcon = document.querySelector(".search-icon");

function performSearch() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  if (searchTerm === "") {
    document.querySelectorAll(".card").forEach((card) => {
      card.style.display = "flex";
    });
    const noResultsMsg = document.querySelector(".no-results-message");
    if (noResultsMsg) {
      noResultsMsg.remove();
    }
    return;
  }

  let foundResults = false;

  document.querySelectorAll(".card").forEach((card) => {
    const productName = card.querySelector("h4").textContent.toLowerCase();
    const productDetails = card
      .querySelector(".details")
      .textContent.toLowerCase();

    if (
      productName.includes(searchTerm) ||
      productDetails.includes(searchTerm)
    ) {
      card.style.display = "flex";
      foundResults = true;
    } else {
      card.style.display = "none";
    }
  });

  const container = document.querySelector(".container");
  let noResultsMsg = container.querySelector(".no-results-message");

  if (!foundResults) {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement("div");
      noResultsMsg.className = "no-results-message";
      noResultsMsg.innerHTML = `
        <i class="fa-solid fa-search"></i>
        <h3>Ничего не найдено</h3>
        <p>Попробуйте изменить запрос</p>
      `;
      container.appendChild(noResultsMsg);
    }
  } else {
    if (noResultsMsg) {
      noResultsMsg.remove();
    }
  }
}

if (searchIcon) {
  searchIcon.addEventListener("click", () => {
    performSearch();
  });
}

if (searchInput) {
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch();
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    if (searchInput.value === "") {
      performSearch();
    }
  });
}

const appButtons = document.querySelectorAll(".app-buttons .app-btn");

appButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const icon = this.querySelector("i");
    if (icon.classList.contains("fa-google-play")) {
      window.open(
        "https://play.google.com/store/apps/details?id=com.kugoo.russia",
        "_blank"
      );
    } else if (icon.classList.contains("fa-apple")) {
      window.open(
        "https://apps.apple.com/ru/app/kugoo-russia/id1234567890",
        "_blank"
      );
    }
  });
});

function closeAllModals() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.style.display = "none";
  });
  document.body.style.overflow = "auto";
}

document.querySelectorAll(".bottom-header a").forEach((link) => {
  link.onclick = function (e) {
    e.preventDefault();
    const text = this.textContent.trim();

    closeAllModals();
    document.body.style.overflow = "hidden";

    if (text === "О магазине") {
      document.getElementById("about-modal").style.display = "block";
    } else if (text === "Доставка и оплата") {
      document.getElementById("delivery-modal").style.display = "block";
    } else if (text === "Тест-драйв") {
      document.getElementById("testdrive-modal").style.display = "block";
    } else if (text === "Блог") {
      document.getElementById("blog-modal").style.display = "block";
    } else if (text === "Контакты") {
      document.getElementById("contacts-modal").style.display = "block";
    } else if (text === "Акции") {
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
      document.body.style.overflow = "auto";
    }
  };
});

document.querySelectorAll('[class*="close-"]').forEach((btn) => {
  btn.onclick = closeAllModals;
});

window.onclick = function (e) {
  if (e.target.classList.contains("modal")) {
    closeAllModals();
  }
};

document.onkeydown = function (e) {
  if (e.key === "Escape") {
    closeAllModals();
  }
};

document
  .querySelector(".submit-testdrive")
  ?.addEventListener("click", function () {
    const name = document.getElementById("testdrive-name").value;
    const phone = document.getElementById("testdrive-phone").value;

    if (name && phone) {
      alert("Спасибо! Мы свяжемся с вами для подтверждения тест-драйва.");
      closeAllModals();
    } else {
      alert("Пожалуйста, заполните все поля.");
    }
  });

document
  .querySelector(".subscribe-blog button")
  ?.addEventListener("click", function () {
    const email = document.getElementById("blog-email").value;

    if (email) {
      alert("Спасибо за подписку!");
      closeAllModals();
    } else {
      alert("Пожалуйста, введите email.");
    }
  });

const guaranteeModal = document.getElementById("guarantee-modal");
const closeGuarantee = document.querySelector(".close-guarantee");

const installmentModal = document.getElementById("installment-modal");
const closeInstallment = document.querySelector(".close-installment");

document
  .querySelector(".garante .title:first-child .view-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    guaranteeModal.style.display = "block";
    document.body.style.overflow = "hidden";
  });

document
  .querySelector(".garante .title:nth-child(2) .view-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    installmentModal.style.display = "block";
    document.body.style.overflow = "hidden";
  });

closeGuarantee.addEventListener("click", function () {
  guaranteeModal.style.display = "none";
  document.body.style.overflow = "auto";
});

closeInstallment.addEventListener("click", function () {
  installmentModal.style.display = "none";
  document.body.style.overflow = "auto";
});

window.addEventListener("click", function (e) {
  if (e.target === guaranteeModal) {
    guaranteeModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
  if (e.target === installmentModal) {
    installmentModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

document
  .querySelector(".submit-installment")
  .addEventListener("click", function () {
    const name = document.getElementById("installment-name").value;
    const phone = document.getElementById("installment-phone").value;

    if (name && phone) {
      alert("Заявка на рассрочку отправлена!");
      installmentModal.style.display = "none";
      document.body.style.overflow = "auto";
    } else {
      alert("Заполните все поля");
    }
  });

// translations.js - Файл с переводами
const translations = {
  en: {
    // Meta и заголовки
    pageTitle: "KUGOO - Electric Scooters",
    cooperation: "Cooperation",
    orderCall: "Order a call",

    // Сервисное обслуживание
    "service.title": "SERVICE MAINTENANCE",
    "service.tech.title": "Technical maintenance",
    "service.tech.item1": "Diagnostics of electric scooters",
    "service.tech.item2": "Battery replacement",
    "service.tech.item3": "Electronics repair",
    "service.tech.item4": "Tire and brake replacement",
    "service.warranty.title": "Warranty service",
    "service.warranty.item1": "1 year warranty on all products",
    "service.warranty.item2": "Free diagnostics",
    "service.warranty.item3": "Service support",
    "service.warranty.item4": "Operation consultations",
    "service.mobile.title": "Mobile service",
    "service.mobile.item1": "Repair at home or office",
    "service.mobile.item2": "Urgent master visit",
    "service.mobile.item3": "On-site diagnostics",
    "service.mobile.item4": "Minor repair in 30 minutes",
    "service.hours": "Mon-Sun: 9:00 - 21:00",
    "service.address": "Moscow, Tashkentskaya st., 5",
    "service.book.title": "BOOK A SERVICE",
    "service.book.button": "Submit application",

    // Сотрудничество
    "cooperation.title": "COOPERATION WITH KUGOO",
    "cooperation.dealer.title": "Dealership",
    "cooperation.dealer.description":
      "Become an official Kugoo dealer in your region",
    "cooperation.dealer.item1": "Favorable prices from manufacturer",
    "cooperation.dealer.item2": "Marketing support",
    "cooperation.dealer.item3": "Staff training",
    "cooperation.dealer.item4": "Service support",
    "cooperation.partner.title": "Partnership",
    "cooperation.partner.description": "Joint projects and loyalty programs",
    "cooperation.partner.item1": "Corporate orders",
    "cooperation.partner.item2": "Electric scooter rental",
    "cooperation.partner.item3": "Programs for hotels and resorts",
    "cooperation.partner.item4": "Special conditions",
    "cooperation.supply.title": "Supplies",
    "cooperation.supply.description": "Wholesale supplies of Kugoo products",
    "cooperation.supply.item1": "Minimum batches from 10 units",
    "cooperation.supply.item2": "Discounts up to 25%",
    "cooperation.supply.item3": "Free delivery",
    "cooperation.supply.item4": "Warranty support",
    "cooperation.form.title": "SUBMIT A COOPERATION APPLICATION",
    "cooperation.form.type.placeholder": "Select cooperation type",
    "cooperation.form.type.default": "Select type of cooperation",
    "cooperation.form.type.dealer": "Dealership",
    "cooperation.form.type.partner": "Partnership",
    "cooperation.form.type.wholesale": "Wholesale supplies",
    "cooperation.form.type.other": "Other",

    // Формы
    "form.name.placeholder": "Your name",
    "form.phone.placeholder": "+7 (___) ___-__-__",
    "form.email.placeholder": "Email",
    "form.message.placeholder": "Comment or questions",
    "form.agree": "I agree with",
    "form.privacy": "privacy policy",
    "form.and": "and",
    "form.dataProcessing": "personal data processing",
    "form.submit": "Submit application",

    // Телефонный модал
    "phoneModal.title":
      "LEAVE YOUR NUMBER AND CONSULTANT WILL CONTACT YOU WITHIN 5 MINUTES",
    "phoneModal.subtitle": "and make a special offer",
    "phoneModal.button": "Get special offer",
    "phoneModal.agree":
      "By clicking the button, you agree to the privacy policy",

    // Хедер
    "header.catalog": "Catalog",
    "header.catalogItems.scooters": "Electric scooters",
    "header.catalogItems.parts": "Spare parts",
    "header.catalogItems.helmets": "Helmets and protection",
    "header.catalogItems.accessories": "Accessories",
    "header.catalogItems.service": "Service maintenance",
    "header.search.placeholder": "Search Kugoo scooter",
    "header.cart": "Cart",
    "header.about": "About store",
    "header.delivery": "Delivery and payment",
    "header.testDrive": "Test drive",
    "header.blog": "Blog",
    "header.contacts": "Contacts",
    "header.sales": "Sales",

    // Корзина
    "cart.title": "Your cart",
    "cart.total": "Total:",
    "cart.checkout": "Checkout",

    // О магазине
    "about.title": "ABOUT OUR STORE",
    "about.subtitle": "KUGOO-RUSSIA - FIRST OFFICIAL DEALER",
    "about.description":
      "We have been the official dealer of Kugoo Kirin in Russia since 2018",
    "about.stats.customers": "Satisfied customers",
    "about.stats.scooters": "Sold scooters",
    "about.stats.stores": "Stores in Russia",
    "about.advantages.title": "OUR ADVANTAGES",
    "about.advantages.warranty.title": "Official warranty",
    "about.advantages.warranty.description": "1 year warranty on all products",
    "about.advantages.delivery.title": "Free delivery",
    "about.advantages.delivery.description": "Across Russia from 1 day",
    "about.advantages.service.title": "Service center",
    "about.advantages.service.description": "Own service center in Moscow",

    // Доставка и оплата
    "delivery.title": "DELIVERY AND PAYMENT",
    "delivery.shipping.title": "🚚 Delivery across Russia",
    "delivery.shipping.courier.title": "Courier delivery",
    "delivery.shipping.courier.description":
      "Free door-to-door delivery across Russia",
    "delivery.shipping.courier.item1": "Delivery time: 1-5 days",
    "delivery.shipping.courier.item2": "Free for orders from 10,000 ₽",
    "delivery.shipping.courier.item3": "Online order tracking",
    "delivery.shipping.pickup.title": "Store pickup",
    "delivery.shipping.pickup.description":
      "Pick up your order from our Moscow store",
    "delivery.shipping.pickup.item1": "Address: Tashkentskaya st., 5",
    "delivery.shipping.pickup.item2": "Working hours: 10:00 - 20:00",
    "delivery.shipping.pickup.item3": "Free assembly upon pickup",
    "delivery.payment.title": "💳 Payment methods",
    "delivery.payment.card": "Bank card",
    "delivery.payment.cash": "Cash on delivery",
    "delivery.payment.installment": "Installment for 6 months",

    // Тест-драйв
    "testDrive.title": "BOOK A TEST DRIVE",
    "testDrive.why.title": "Why should you test?",
    "testDrive.why.item1": "✅ Assess comfort and control",
    "testDrive.why.item2": "✅ Check all speed modes",
    "testDrive.why.item3": "✅ Get specialist consultation",
    "testDrive.why.item4": "✅ Choose the perfect model for yourself",
    "testDrive.location.title": "📍 Location:",
    "testDrive.location.address": "Moscow, Tashkentskaya st., 5",
    "testDrive.location.hours": "Daily from 10:00 to 20:00",
    "testDrive.form.title": "Test drive booking",
    "testDrive.form.model.placeholder": "Select model",
    "testDrive.form.model.default": "Select model",
    "testDrive.form.model.m4": "Kugoo Kirin M4",
    "testDrive.form.model.c2": "Kugoo Kirin C2 Pro",
    "testDrive.form.model.ec2": "Kugoo Kirin EC 02",
    "testDrive.form.button": "Book now",

    // Контакты
    "contacts.title": "CONTACTS",
    "contacts.phones.title": "📞 Phones",
    "contacts.phones.callCenter": "Call center:",
    "contacts.phones.hours": "Mon-Sun: 9:00 - 21:00",
    "contacts.phones.service": "Service center:",
    "contacts.phones.serviceHours": "Mon-Sat: 10:00 - 19:00",
    "contacts.stores.title": "🏪 Stores",
    "contacts.stores.moscow": "Moscow",
    "contacts.stores.moscowAddress": "Tashkentskaya st., 5 bld. 16",
    "contacts.stores.spb": "Saint Petersburg",
    "contacts.stores.spbAddress": "Frunze st., 2",
    "contacts.feedback.title": "✉️ Feedback",
    "contacts.feedback.email": "Email:",

    // Блог
    "blog.title": "KUGOO BLOG",
    "blog.announcement.title": "📝 Blog in development",
    "blog.announcement.description":
      "Soon there will be interesting articles about electric scooters, reviews of new models and operation tips.",
    "blog.subscribe.title": "Subscribe to newsletter to be first:",
    "blog.subscribe.button": "Subscribe",

    // Баннер
    "banner.new": "New",
    "banner.title": "KUGOO KIRIN ELECTRIC SCOOTERS FROM OFFICIAL DEALER",
    "banner.subtitle": "with free delivery across Russia from 1 day",
    "banner.button": "Go to catalog",
    "banner.testDrive": "Test drive and training",

    // Гарантии
    "garantee.title": "1 Year warranty",
    "garantee.subtitle": "on all assortment",
    "garantee.button": "View",
    "installment.title": "Installment",
    "installment.subtitle": "from 6 months",
    "gifts.title": "Gifts",
    "gifts.subtitle": "and bonuses for purchases",
    "yandex.reviews": "Yandex reviews",

    // Модалы гарантий и рассрочки
    "garanteeModal.title": "1 YEAR WARRANTY",
    "garanteeModal.includes.title": "✅ What's included in warranty:",
    "garanteeModal.includes.item1": "Free repair within 1 year",
    "garanteeModal.includes.item2": "Replacement of faulty components",
    "garanteeModal.includes.item3": "Diagnostics and setup",
    "garanteeModal.includes.item4": "24/7 technical support",
    "garanteeModal.conditions.title": "📋 Warranty conditions:",
    "garanteeModal.conditions.item1": "Warranty covers all components",
    "garanteeModal.conditions.item2": "Free delivery to service center",
    "garanteeModal.conditions.item3": "Repair within 3-5 working days",
    "garanteeModal.conditions.item4": "Replacement scooter during repair",
    "garanteeModal.service.title": "🏪 Service centers:",
    "garanteeModal.service.moscow": "Moscow",
    "garanteeModal.service.moscowAddress": "Tashkentskaya st., 5",
    "garanteeModal.service.spb": "Saint Petersburg",
    "garanteeModal.service.spbAddress": "Frunze st., 2",

    "installmentModal.title": "INSTALLMENT FOR 6 MONTHS",
    "installmentModal.conditions.title": "💳 Installment conditions:",
    "installmentModal.conditions.item1": "0% down payment",
    "installmentModal.conditions.item2": "6 months installment term",
    "installmentModal.conditions.item3": "No overpayments and hidden fees",
    "installmentModal.conditions.item4": "Approval in 15 minutes",
    "installmentModal.calculation.title": "📊 Calculation example:",
    "installmentModal.calculation.price": "Scooter cost:",
    "installmentModal.calculation.monthly": "Monthly payment:",
    "installmentModal.calculation.total": "Total amount:",
    "installmentModal.banks.title": "🏦 Partner banks:",
    "installmentModal.banks.tinkoff": "Tinkoff Bank",
    "installmentModal.banks.sber": "SberBank",
    "installmentModal.banks.alfa": "Alfa-Bank",
    "installmentModal.form.title": "Apply for installment",
    "installmentModal.form.model.default": "Select model",
    "installmentModal.form.model.m4": "Kugoo Kirin M4",
    "installmentModal.form.model.c2": "Kugoo Kirin C2 Pro",
    "installmentModal.form.model.ec2": "Kugoo Kirin EC 02",
    "installmentModal.form.button": "Apply for installment",

    // Модал подарков
    "giftsModal.title": "RESERVE GIFTS<br/>FOR YOUR NUMBER",
    "giftsModal.description":
      "even if you buy a product from us in six months, and the promotion with gifts will be inactive",
    "giftsModal.social.title": "How is it convenient to contact you?",
    "giftsModal.button": "Submit application for video show",

    // Продукты
    "products.title": "ELECTRIC SCOOTERS",
    "products.filter.bestsellers": "Bestsellers",
    "products.filter.city": "For city",
    "products.filter.adults": "For adults",
    "products.filter.kids": "For kids",
    "products.label.hit": "HIT",
    "products.label.new": "NEW",
    "products.buy": "Buy in 1 click",
    "products.ordered": "Order placed",

    // Нижний баннер
    "bottomBanner.selection.title": "SELECTION OF ELECTRIC SCOOTER MODEL",
    "bottomBanner.selection.description":
      "Take the test and choose an electric scooter according to your criteria",
    "bottomBanner.selection.button": "Select model",
    "bottomBanner.service.title": "SERVICE MAINTENANCE",
    "bottomBanner.service.description":
      "Largest service center in Russia for Kugoo products",

    // Баннер доставки
    "deliveryBanner.sale": "Sale",
    "deliveryBanner.title":
      "Free delivery of electric scooters across Russia until 09/01",
    "deliveryBanner.button": "Details",

    // Популярные категории
    "popular.title": "POPULAR CATEGORIES",
    "popular.manager.text":
      "Manager will answer any of your questions about Kugoo products",
    "popular.manager.button": "Ask question",
    "popular.category.vacuum": "Robot vacuum cleaners from 29,900 ₽",

    // О компании
    "aboutSection.testDrive.title": "Test drive in Moscow",
    "aboutSection.testDrive.description":
      "Evaluate all scooter advantages personally",
    "aboutSection.testDrive.button": "Details",
    "aboutSection.title":
      "KUGOO-RUSSIA - FIRST OFFICIAL KUGOO KIRIN DEALER IN RUSSIA",
    "aboutSection.description":
      "Our goal is to provide a full range of modern Kugoo Kirin products that improve and simplify life. We strive to give comfort and emotions, so we help with selection and carefully approach service maintenance.",
    "aboutSection.benefits.title":
      "We specialize exclusively in Kugoo brand, so you will get:",
    "aboutSection.benefits.item1": "prices from Jilong manufacturer;",
    "aboutSection.benefits.item2": "free Test drive of scooters;",
    "aboutSection.benefits.item3": "brand warranty 1 year;",
    "aboutSection.benefits.item4":
      "repair and maintenance from 1 day in our own service center;",
    "aboutSection.benefits.item5":
      "more than 1,000 spare parts and accessories in stock",

    // Часто покупают
    "mostBought.title": "FREQUENTLY BOUGHT",

    // Рассылка
    "newsletter.title":
      "LEAVE YOUR EMAIL AND BE FIRST TO GET DISCOUNT ON NEW SCOOTERS",
    "newsletter.placeholder": "Enter your email",
    "newsletter.button": "Subscribe",

    // Футер
    "footer.catalog.title": "Product catalog",
    "footer.catalog.scooters": "Electric scooters",
    "footer.catalog.bikes": "Electric bikes",
    "footer.catalog.scooters2": "Electric scooters",
    "footer.catalog.accessories": "Accessories",
    "footer.catalog.parts": "Spare parts",
    "footer.customers.title": "For customers",
    "footer.customers.delivery": "Delivery and payment",
    "footer.customers.installment": "Installment",
    "footer.customers.testDrive": "Test drive",
    "footer.customers.sales": "Sales",
    "footer.customers.blog": "Blog",
    "footer.contacts.title": "Contacts",
    "footer.contacts.callCenter": "Call center",
    "footer.contacts.hours": "Mon-Sun: 10:00 - 20:00",
    "footer.contacts.service": "Service center",
    "footer.contacts.serviceHours": "Mon-Sun: 10:00 - 20:00",
    "footer.stores.title": "Stores",
    "footer.stores.moscow": "Moscow store",
    "footer.stores.moscowAddress": "Tashkentskaya st., 5 bld. 16",
    "footer.stores.spb": "Saint Petersburg store",
    "footer.stores.spbAddress": "Frunze st., 2",
    "footer.stores.krasnodar": "Krasnodar store",
    "footer.stores.krasnodarAddress": "Vosstaniya st., 8",
    "footer.brand": "Official Kugoo Kirin dealer in Russia",
    "footer.apps.title": "Download our app",
    "footer.apps.available": "Available on",
    "footer.apps.google": "Google Play",
    "footer.apps.download": "Download on",
    "footer.apps.apple": "App Store",
    "footer.social.title": "We on social networks",
    "footer.links.details": "Details",
    "footer.links.privacy": "Privacy policy",
    "footer.links.agreement": "User agreement",
    "footer.copyright": "All rights reserved.",
    "footer.payment": "We accept:",
  },

  hy: {
    // Meta и заголовки
    pageTitle: "KUGOO - Էլեկտրական Սքութերներ",
    cooperation: "Համագործակցություն",
    orderCall: "Զանգ պատվիրել",

    // Сервисное обслуживание
    "service.title": "ՍԵՐՎԻՍԱՅԻՆ ՍՊԱՍԱՐԿՈՒՄ",
    "service.tech.title": "Տեխնիկական սպասարկում",
    "service.tech.item1": "Էլեկտրական սքութերների ախտորոշում",
    "service.tech.item2": "Մարտկոցների փոխարինում",
    "service.tech.item3": "Էլեկտրոնիկայի վերանորոգում",
    "service.tech.item4": "Անվադողերի և արգելակների փոխարինում",
    "service.warranty.title": "Երաշխիքային սպասարկում",
    "service.warranty.item1": "1 տարի երաշխիք բոլոր ապրանքների համար",
    "service.warranty.item2": "Անվճար ախտորոշում",
    "service.warranty.item3": "Սերվիսային աջակցություն",
    "service.warranty.item4": "Օգտագործման խորհրդատվություն",
    "service.mobile.title": "Տեղում սպասարկում",
    "service.mobile.item1": "Վերանորոգում տանը կամ գրասենյակում",
    "service.mobile.item2": "Վարպետի արտակարգ այց",
    "service.mobile.item3": "Տեղում ախտորոշում",
    "service.mobile.item4": "Փոքր վերանորոգում 30 րոպեում",
    "service.hours": "Երկ-Կիր: 9:00 - 21:00",
    "service.address": "Մոսկվա, Տաշքենդի փող., 5",
    "service.book.title": "ԳՐԱՆՑՎԵՔ ՍԵՐՎԻՍ",
    "service.book.button": "Դիմում ուղարկել",

    // Сотрудничество
    "cooperation.title": "ՀԱՄԱԳՈՐԾԱԿՑՈՒԹՅՈՒՆ KUGOO-ՈՒՄ",
    "cooperation.dealer.title": "Դիլերություն",
    "cooperation.dealer.description":
      "Դարձեք Kugoo-ի պաշտոնական դիլեր ձեր տարածաշրջանում",
    "cooperation.dealer.item1": "Շահավետ գներ արտադրողից",
    "cooperation.dealer.item2": "Մարքեթինգային աջակցություն",
    "cooperation.dealer.item3": "Աշխատակազմի ուսուցում",
    "cooperation.dealer.item4": "Սերվիսային աջակցություն",
    "cooperation.partner.title": "Գործընկերություն",
    "cooperation.partner.description":
      "Համատեղ նախագծեր և հավատարմության ծրագրեր",
    "cooperation.partner.item1": "Կորպորատիվ պատվերներ",
    "cooperation.partner.item2": "Էլեկտրական սքութերների վարձակալություն",
    "cooperation.partner.item3": "Ծրագրեր հյուրանոցների և առողջարանների համար",
    "cooperation.partner.item4": "Հատուկ պայմաններ",
    "cooperation.supply.title": "Մատակարարումներ",
    "cooperation.supply.description":
      "Kugoo ապրանքների մեծածախ մատակարարումներ",
    "cooperation.supply.item1": "Նվազագույն խմբաքանակ 10 միավորից",
    "cooperation.supply.item2": "Զեղչեր մինչև 25%",
    "cooperation.supply.item3": "Անվճար առաքում",
    "cooperation.supply.item4": "Երաշխիքային աջակցություն",
    "cooperation.form.title": "ՈՒՂԱՐԿԵՔ ՀԱՄԱԳՈՐԾԱԿՑՈՒԹՅԱՆ ԴԻՄՈՒՄ",
    "cooperation.form.type.placeholder": "Ընտրեք համագործակցության տեսակը",
    "cooperation.form.type.default": "Ընտրեք համագործակցության տեսակը",
    "cooperation.form.type.dealer": "Դիլերություն",
    "cooperation.form.type.partner": "Գործընկերություն",
    "cooperation.form.type.wholesale": "Մեծածախ մատակարարումներ",
    "cooperation.form.type.other": "Այլ",

    // Формы
    "form.name.placeholder": "Ձեր անունը",
    "form.phone.placeholder": "+7 (___) ___-__-__",
    "form.email.placeholder": "Էլ․ փոստ",
    "form.message.placeholder": "Մեկնաբանություն կամ հարցեր",
    "form.agree": "Համաձայն եմ",
    "form.privacy": "գաղտնիության քաղաքականությանը",
    "form.and": "և",
    "form.dataProcessing": "անձնական տվյալների մշակմանը",
    "form.submit": "Ուղարկել դիմումը",

    // Телефонный модал
    "phoneModal.title":
      "ԹՈՂՆԵՔ ՁԵՐ ՀԵՌԱԽՈՍԻ ՀԱՄԱՐԸ, ԵՎ ԿՈՆՍՈՒԼՏԱՆՏԸ ԿԱՊ ԿՀԱՍՏԱՏԻ ՁԵԶ ՀԵՏ 5 ԱՐՏԻ ՈՒՄ",
    "phoneModal.subtitle": "և կկատարի հատուկ առաջարկ",
    "phoneModal.button": "Ստանալ հատուկ առաջարկ",
    "phoneModal.agree":
      "Կոճակը սեղմելով՝ դուք համաձայնվում եք գաղտնիության քաղաքականությանը",

    // Хедер
    "header.catalog": "Կատալոգ",
    "header.catalogItems.scooters": "Էլեկտրական սքութերներ",
    "header.catalogItems.parts": "Պահեստամասեր",
    "header.catalogItems.helmets": "Դիմակներ և պաշտպանություն",
    "header.catalogItems.accessories": "Աքսեսուարներ",
    "header.catalogItems.service": "Սերվիսային սպասարկում",
    "header.search.placeholder": "Փնտրել Kugoo սքութեր",
    "header.cart": "Զամբյուղ",
    "header.about": "Խանութի մասին",
    "header.delivery": "Առաքում և վճարում",
    "header.testDrive": "Թեստ-վարել",
    "header.blog": "Բլոգ",
    "header.contacts": "Կոնտակտներ",
    "header.sales": "Ակցիաներ",

    // Корзина
    "cart.title": "Ձեր զամբյուղը",
    "cart.total": "Ընդհանուր՝",
    "cart.checkout": "Պատվիրել",

    // О магазине
    "about.title": "ՄԵՐ ԽԱՆՈՒԹԻ ՄԱՍԻՆ",
    "about.subtitle": "KUGOO-RUSSIA - ԱՌԱՋԻՆ ՊԱՇՏՈՆԱԿԱՆ ԴԻԼԵՐ",
    "about.description":
      "Մենք Kugoo Kirin-ի պաշտոնական դիլերն ենք Ռուսաստանում 2018 թվականից",
    "about.stats.customers": "Բավարարված հաճախորդներ",
    "about.stats.scooters": "Վաճառված սքութերներ",
    "about.stats.stores": "Խանութներ Ռուսաստանում",
    "about.advantages.title": "ՄԵՐ ԸՆՏՐՈՒԹՅՈՒՆՆԵՐԸ",
    "about.advantages.warranty.title": "Պաշտոնական երաշխիք",
    "about.advantages.warranty.description":
      "1 տարի երաշխիք բոլոր ապրանքների վրա",
    "about.advantages.delivery.title": "Անվճար առաքում",
    "about.advantages.delivery.description": "Ամբողջ Ռուսաստանում 1 օրից",
    "about.advantages.service.title": "Սերվիսային կենտրոն",
    "about.advantages.service.description": "Սեփական ՍԿ Մոսկվայում",

    // Доставка и оплата
    "delivery.title": "ԱՌԱՔՈՒՄ ԵՎ ՎՃԱՐՈՒՄ",
    "delivery.shipping.title": "🚚 Առաքում Ռուսաստանով",
    "delivery.shipping.courier.title": "Սուրհանդակային առաքում",
    "delivery.shipping.courier.description":
      "Անվճար դռան առաքում ամբողջ Ռուսաստանում",
    "delivery.shipping.courier.item1": "Առաքման ժամկետ՝ 1-5 օր",
    "delivery.shipping.courier.item2": "Անվճար 10,000 ₽-ից պատվերների համար",
    "delivery.shipping.courier.item3": "Օնլայն պատվերի հետևում",
    "delivery.shipping.pickup.title": "Ինքնաբերում խանութից",
    "delivery.shipping.pickup.description":
      "Վերցրեք ձեր պատվերը մեր Մոսկվայի խանութից",
    "delivery.shipping.pickup.item1": "Հասցե՝ Տաշքենդի փող., 5",
    "delivery.shipping.pickup.item2": "Աշխատանքային ժամեր՝ 10:00 - 20:00",
    "delivery.shipping.pickup.item3": "Անվճար հավաքում ինքնաբերման ժամանակ",
    "delivery.payment.title": "💳 Վճարման եղանակներ",
    "delivery.payment.card": "Բանկային քարտ",
    "delivery.payment.cash": "Կանխիկ ստացման ժամանակ",
    "delivery.payment.installment": "Ազատում 6 ամսվա ընթացքում",

    // Тест-драйв
    "testDrive.title": "ԳՐԱՆՑՎԵՔ ԹԵՍՏ-ՎԱՐՄԱՆ",
    "testDrive.why.title": "Ինչու՞ պետք է փորձարկեք",
    "testDrive.why.item1": "✅ Գնահատեք հարմարավետությունը և կառավարումը",
    "testDrive.why.item2": "✅ Ստուգեք բոլոր արագության ռեժիմները",
    "testDrive.why.item3": "✅ Ստացեք մասնագետի խորհրդատվություն",
    "testDrive.why.item4": "✅ Ընտրեք իդեալական մոդելը ձեզ համար",
    "testDrive.location.title": "📍 Վայր՝",
    "testDrive.location.address": "Մոսկվա, Տաշքենդի փող., 5",
    "testDrive.location.hours": "Ամեն օր 10:00-ից 20:00",
    "testDrive.form.title": "Թեստ-վարման գրանցում",
    "testDrive.form.model.placeholder": "Ընտրեք մոդելը",
    "testDrive.form.model.default": "Ընտրեք մոդելը",
    "testDrive.form.model.m4": "Kugoo Kirin M4",
    "testDrive.form.model.c2": "Kugoo Kirin C2 Pro",
    "testDrive.form.model.ec2": "Kugoo Kirin EC 02",
    "testDrive.form.button": "Գրանցվել",

    // Контакты
    "contacts.title": "ԿՈՆՏԱԿՏՆԵՐ",
    "contacts.phones.title": "📞 Հեռախոսներ",
    "contacts.phones.callCenter": "Կոլ-կենտրոն՝",
    "contacts.phones.hours": "Երկ-Կիր: 9:00 - 21:00",
    "contacts.phones.service": "Սերվիսային կենտրոն՝",
    "contacts.phones.serviceHours": "Երկ-Շաբ: 10:00 - 19:00",
    "contacts.stores.title": "🏪 Խանութներ",
    "contacts.stores.moscow": "Մոսկվա",
    "contacts.stores.moscowAddress": "Տաշքենդի փող., 5 շեն. 16",
    "contacts.stores.spb": "Սանկտ Պետերբուրգ",
    "contacts.stores.spbAddress": "Ֆրունզեի փող., 2",
    "contacts.feedback.title": "✉️ Հետադարձ կապ",
    "contacts.feedback.email": "Էլ․ փոստ՝",

    // Блог
    "blog.title": "KUGOO ԲԼՈԳ",
    "blog.announcement.title": "📝 Բլոգը մշակման փուլում է",
    "blog.announcement.description":
      "Շուտով կհայտնվեն հետաքրքիր հոդվածներ էլեկտրական սքութերների մասին, նոր մոդելների վերանայումներ և օգտագործման խորհուրդներ։",
    "blog.subscribe.title": "Բաժանորդագրվեք տեղեկագրին՝ առաջինը լինելու համար՝",
    "blog.subscribe.button": "Բաժանորդագրվել",

    // Баннер
    "banner.new": "Նորույթ",
    "banner.title": "KUGOO KIRIN ԷԼԵԿՏՐԱԿԱՆ ՍՔՈՒԹԵՐՆԵՐ ՊԱՇՏՈՆԱԿԱՆ ԴԻԼԵՐԻՑ",
    "banner.subtitle": "անվճար առաքումով Ռուսաստանով 1 օրից",
    "banner.button": "Անցնել կատալոգ",
    "banner.testDrive": "Թեստ-վարել և ուսուցում",

    // Гарантии
    "garantee.title": "1 Տարի երաշխիք",
    "garantee.subtitle": "ամբողջ տեսականու վրա",
    "garantee.button": "Դիտել",
    "installment.title": "Ազատում",
    "installment.subtitle": "6 ամսից",
    "gifts.title": "Նվերներ",
    "gifts.subtitle": "և բոնուսներ գնումների համար",
    "yandex.reviews": "Yandex ակնարկներ",

    // Модалы гарантий и рассрочки
    "garanteeModal.title": "1 ՏԱՐԻ ԵՐԱՇԽԻՔ",
    "garanteeModal.includes.title": "✅ Ինչ է ներառվում երաշխիքում՝",
    "garanteeModal.includes.item1": "Անվճար վերանորոգում 1 տարվա ընթացքում",
    "garanteeModal.includes.item2": "Խափանված բաղադրիչների փոխարինում",
    "garanteeModal.includes.item3": "Ախտորոշում և կարգավորում",
    "garanteeModal.includes.item4": "24/7 տեխնիկական աջակցություն",
    "garanteeModal.conditions.title": "📋 Երաշխիքի պայմաններ՝",
    "garanteeModal.conditions.item1":
      "Երաշխիքը տարածվում է բոլոր բաղադրիչների վրա",
    "garanteeModal.conditions.item2": "Անվճար առաքում սերվիսային կենտրոն",
    "garanteeModal.conditions.item3": "Վերանորոգում 3-5 աշխատանքային օրում",
    "garanteeModal.conditions.item4": "Փոխարինող սքութեր վերանորոգման ժամանակ",
    "garanteeModal.service.title": "🏪 Սերվիսային կենտրոններ՝",
    "garanteeModal.service.moscow": "Մոսկվա",
    "garanteeModal.service.moscowAddress": "Տաշքենդի փող., 5",
    "garanteeModal.service.spb": "Սանկտ Պետերբուրգ",
    "garanteeModal.service.spbAddress": "Ֆրունզեի փող., 2",

    "installmentModal.title": "ԱԶԱՏՈՒՄ 6 ԱՄՍՎԱ ԸՆԹԱՑՔՈՒՄ",
    "installmentModal.conditions.title": "💳 Ազատման պայմաններ՝",
    "installmentModal.conditions.item1": "0% նախնական վճար",
    "installmentModal.conditions.item2": "6 ամիս ազատման ժամկետ",
    "installmentModal.conditions.item3":
      "Առանց գերավճարների և թաքնված միջնորդավճարների",
    "installmentModal.conditions.item4": "Հաստատում 15 րոպեում",
    "installmentModal.calculation.title": "📊 Հաշվարկի օրինակ՝",
    "installmentModal.calculation.price": "Սքութերի արժեքը՝",
    "installmentModal.calculation.monthly": "Ամսական վճար՝",
    "installmentModal.calculation.total": "Ընդհանուր գումար՝",
    "installmentModal.banks.title": "🏦 Գործընկեր բանկեր՝",
    "installmentModal.banks.tinkoff": "Տինկոֆֆ Բանկ",
    "installmentModal.banks.sber": "Սբերբանկ",
    "installmentModal.banks.alfa": "Ալֆա-Բանկ",
    "installmentModal.form.title": "Դիմել ազատման համար",
    "installmentModal.form.model.default": "Ընտրեք մոդելը",
    "installmentModal.form.model.m4": "Kugoo Kirin M4",
    "installmentModal.form.model.c2": "Kugoo Kirin C2 Pro",
    "installmentModal.form.model.ec2": "Kugoo Kirin EC 02",
    "installmentModal.form.button": "Դիմել ազատման համար",

    // Модал подарков
    "giftsModal.title": "ԱՐՏԱՐԿԵՔ ՆՎԵՐՆԵՐԸ<br/>ՁԵՐ ՀԱՄԱՐՈՎ",
    "giftsModal.description":
      "նույնիսկ եթե դուք գնեք մեր ապրանքը կես տարի հետո, և ակցիան նվերներով ակտիվ չի լինի",
    "giftsModal.social.title": "Ինչպե՞ս հարմար է կապվել ձեզ հետ",
    "giftsModal.button": "Դիմում ուղարկել տեսահոլովակի ցուցադրման համար",

    // Продукты
    "products.title": "ԷԼԵԿՏՐԱԿԱՆ ՍՔՈՒԹԵՐՆԵՐ",
    "products.filter.bestsellers": "Վաճառքի հիթեր",
    "products.filter.city": "Քաղաքի համար",
    "products.filter.adults": "Մեծահասակների համար",
    "products.filter.kids": "Երեխաների համար",
    "products.label.hit": "ՀԻՏ",
    "products.label.new": "ՆՈՐՈՒՅԹ",
    "products.buy": "Գնել 1 կտտոցով",
    "products.ordered": "Պատվերը ձևակերպված է",

    // Нижний баннер
    "bottomBanner.selection.title": "ԷԼԵԿՏՐԱԿԱՆ ՍՔՈՒԹԵՐԻ ՄՈԴԵԼԻ ԸՆՏՐՈՒԹՅՈՒՆ",
    "bottomBanner.selection.description":
      "Անցեք թեստը և ընտրեք էլեկտրական սքութեր ձեր չափանիշներով",
    "bottomBanner.selection.button": "Ընտրել մոդել",
    "bottomBanner.service.title": "ՍԵՐՎԻՍԱՅԻՆ ՍՊԱՍԱՐԿՈՒՄ",
    "bottomBanner.service.description":
      "Ռուսաստանում ամենամեծ սերվիսային կենտրոնը Kugoo ապրանքների համար",

    // Баннер доставки
    "deliveryBanner.sale": "Ակցիա",
    "deliveryBanner.title":
      "Էլեկտրական սքութերների անվճար առաքում Ռուսաստանով մինչև 01.09",
    "deliveryBanner.button": "Մանրամասն",

    // Популярные категории
    "popular.title": "ՀԱՅՏՆԻ ԿԱՏԵԳՈՐԻԱՆԵՐ",
    "popular.manager.text":
      "Մենեջերը կպատասխանի ձեր ցանկացած հարցին Kugoo ապրանքների մասին",
    "popular.manager.button": "Հարց տալ",
    "popular.category.vacuum": "Ռոբոտ-пылесосներ 29,900 ₽-ից",

    // О компании
    "aboutSection.testDrive.title": "Թեստ-վարել Մոսկվայում",
    "aboutSection.testDrive.description":
      "Անձամբ գնահատեք սքութերների բոլոր առավելությունները",
    "aboutSection.testDrive.button": "Մանրամասն",
    "aboutSection.title":
      "KUGOO-RUSSIA - KUGOO KIRIN-Ի ԱՌԱՋԻՆ ՊԱՇՏՈՆԱԿԱՆ ԴԻԼԵՐ ՌՈՒՍԱՍՏԱՆՈՒՄ",
    "aboutSection.description":
      "Մեր նպատակն է տրամադրել Kugoo Kirin ժամանակակից ապրանքների ամբողջական տեսականին, որը բարելավում և պարզեցնում է կյանքը։ Մենք ձգտում ենք տալ հարմարավետություն և էմոցիաներ, ուստի օգնում ենք ընտրության հարցում և ուշադիր ենք մոտենում սերվիսային սպասարկմանը։",
    "aboutSection.benefits.title":
      "Մենք մասնագիտանում ենք բացառապես Kugoo ապրանքանիշի վրա, ուստի դուք կստանաք՝",
    "aboutSection.benefits.item1": "գներ Jilong արտադրողից;",
    "aboutSection.benefits.item2": "անվճար Թեստ-վարել սքութերներ;",
    "aboutSection.benefits.item3": "ֆիրմային երաշխիք 1 տարի;",
    "aboutSection.benefits.item4":
      "վերանորոգում և սպասարկում 1 օրից սեփական սերվիսային կենտրոնում;",
    "aboutSection.benefits.item5":
      "ավելի քան 1,000 պահեստամաս և աքսեսուար պահեստում",

    // Часто покупают
    "mostBought.title": "ՀԱՋՈՂ ՕԳՏԱԳՈՐԾՈՒՄՆԵՐ",

    // Рассылка
    "newsletter.title":
      "ԹՈՂՆԵՁ ԷԼ․ ՓՈՍՏԸ ԵՎ ԴԱՌՆԱՔ ԱՌԱՋԻՆԸ, ՈՐ ՍՏԱՆԱՔ ԶԵՂՉ ՆՈՐ ՍՔՈՒԹԵՐՆԵՐԻ ՀԱՄԱՐ",
    "newsletter.placeholder": "Մուտքագրեք ձեր էլ․ փոստը",
    "newsletter.button": "Բաժանորդագրվել",

    // Футер
    "footer.catalog.title": "Ապրանքների կատալոգ",
    "footer.catalog.scooters": "Էլեկտրական սքութերներ",
    "footer.catalog.bikes": "Էլեկտրահեծանիվներ",
    "footer.catalog.scooters2": "Էլեկտրական սքութերներ",
    "footer.catalog.accessories": "Աքսեսուարներ",
    "footer.catalog.parts": "Պահեստամասեր",
    "footer.customers.title": "Հաճախորդների համար",
    "footer.customers.delivery": "Առաքում և վճարում",
    "footer.customers.installment": "Ազատում",
    "footer.customers.testDrive": "Թեստ-վարել",
    "footer.customers.sales": "Ակցիաներ",
    "footer.customers.blog": "Բլոգ",
    "footer.contacts.title": "Կոնտակտներ",
    "footer.contacts.callCenter": "Կոլ-կենտրոն",
    "footer.contacts.hours": "Երկ-Կիր: 10:00 - 20:00",
    "footer.contacts.service": "Սերվիսային կենտրոն",
    "footer.contacts.serviceHours": "Երկ-Կիր: 10:00 - 20:00",
    "footer.stores.title": "Խանութներ",
    "footer.stores.moscow": "Մոսկվայի խանութ",
    "footer.stores.moscowAddress": "Տաշքենդի փող., 5 շեն. 16",
    "footer.stores.spb": "Սանկտ Պետերբուրգի խանութ",
    "footer.stores.spbAddress": "Ֆրունզեի փող., 2",
    "footer.stores.krasnodar": "Կրասնոդարի խանութ",
    "footer.stores.krasnodarAddress": "Վոսստանի փող., 8",
    "footer.brand": "Kugoo Kirin-ի պաշտոնական դիլեր Ռուսաստանում",
    "footer.apps.title": "Ներբեռնեք մեր հավելվածը",
    "footer.apps.available": "Հասանելի է",
    "footer.apps.google": "Google Play-ում",
    "footer.apps.download": "Ներբեռնեք",
    "footer.apps.apple": "App Store-ից",
    "footer.social.title": "Մենք սոցցանցերում",
    "footer.links.details": "Մանրամասներ",
    "footer.links.privacy": "Գաղտնիության քաղաքականություն",
    "footer.links.agreement": "Օգտագործողի համաձայնագիր",
    "footer.copyright": "Բոլոր իրավունքները պաշտպանված են։",
    "footer.payment": "Վճարում ենք ընդունում՝",
  },

  ru: {
    // Meta и заголовки
    pageTitle: "KUGOO - Электросамокаты",
    cooperation: "Сотрудничество",
    orderCall: "Заказать звонок",

    // Сервисное обслуживание
    "service.title": "СЕРВИСНОЕ ОБСЛУЖИВАНИЕ",
    "service.tech.title": "Техническое обслуживание",
    "service.tech.item1": "Диагностика электросамокатов",
    "service.tech.item2": "Замена аккумуляторов",
    "service.tech.item3": "Ремонт электроники",
    "service.tech.item4": "Замена шин и тормозов",
    "service.warranty.title": "Гарантийное обслуживание",
    "service.warranty.item1": "Гарантия 1 год на все товары",
    "service.warranty.item2": "Бесплатная диагностика",
    "service.warranty.item3": "Сервисное сопровождение",
    "service.warranty.item4": "Консультации по эксплуатации",
    "service.mobile.title": "Выездной сервис",
    "service.mobile.item1": "Ремонт на дому или в офисе",
    "service.mobile.item2": "Срочный выезд мастера",
    "service.mobile.item3": "Диагностика на месте",
    "service.mobile.item4": "Мелкий ремонт за 30 минут",
    "service.hours": "Пн-Вс: 9:00 - 21:00",
    "service.address": "Москва, ул. Ташкентская, 5",
    "service.book.title": "ЗАПИСАТЬСЯ НА СЕРВИС",
    "service.book.button": "Оставить заявку",

    // Сотрудничество
    "cooperation.title": "СОТРУДНИЧЕСТВО С KUGOO",
    "cooperation.dealer.title": "Дилерство",
    "cooperation.dealer.description":
      "Станьте официальным дилером Kugoo в вашем регионе",
    "cooperation.dealer.item1": "Выгодные цены от производителя",
    "cooperation.dealer.item2": "Маркетинговая поддержка",
    "cooperation.dealer.item3": "Обучение персонала",
    "cooperation.dealer.item4": "Сервисное сопровождение",
    "cooperation.partner.title": "Партнерство",
    "cooperation.partner.description":
      "Совместные проекты и программы лояльности",
    "cooperation.partner.item1": "Корпоративные заказы",
    "cooperation.partner.item2": "Аренда электросамокатов",
    "cooperation.partner.item3": "Программы для отелей и курортов",
    "cooperation.partner.item4": "Специальные условия",
    "cooperation.supply.title": "Поставки",
    "cooperation.supply.description": "Оптовые поставки продукции Kugoo",
    "cooperation.supply.item1": "Минимальные партии от 10 единиц",
    "cooperation.supply.item2": "Скидки до 25%",
    "cooperation.supply.item3": "Бесплатная доставка",
    "cooperation.supply.item4": "Гарантийная поддержка",
    "cooperation.form.title": "ОСТАВЬТЕ ЗАЯВКУ НА СОТРУДНИЧЕСТВО",
    "cooperation.form.type.placeholder": "Выберите тип сотрудничества",
    "cooperation.form.type.default": "Выберите тип сотрудничества",
    "cooperation.form.type.dealer": "Дилерство",
    "cooperation.form.type.partner": "Партнерство",
    "cooperation.form.type.wholesale": "Оптовые поставки",
    "cooperation.form.type.other": "Другое",

    // Формы
    "form.name.placeholder": "Ваше имя",
    "form.phone.placeholder": "+7 (___) ___-__-__",
    "form.email.placeholder": "Email",
    "form.message.placeholder": "Комментарий или вопросы",
    "form.agree": "Соглашаюсь с",
    "form.privacy": "политикой конфиденциальности",
    "form.and": "и",
    "form.dataProcessing": "обработкой персональных данных",
    "form.submit": "Отправить заявку",

    // Телефонный модал
    "phoneModal.title":
      "ОСТАВТЕ НОМЕР, И КОНСУЛТАНТ СВЯЖЕТСЯ С ВАМИ В ТЕЧЕНИЕ 5 МИНУТ",
    "phoneModal.subtitle": "и сделает спецпредложение",
    "phoneModal.button": "Получить спецпредложение",
    "phoneModal.agree":
      "Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности",

    // Хедер
    "header.catalog": "Каталог",
    "header.catalogItems.scooters": "Электросамокаты",
    "header.catalogItems.parts": "Запчасти",
    "header.catalogItems.helmets": "Шлемы и защита",
    "header.catalogItems.accessories": "Аксессуары",
    "header.catalogItems.service": "Сервисное обслуживание",
    "header.search.placeholder": "Искать самокат KUGO",
    "header.cart": "Корзина",
    "header.about": "О магазине",
    "header.delivery": "Доставка и оплата",
    "header.testDrive": "Тест-драйв",
    "header.blog": "Блог",
    "header.contacts": "Контакты",
    "header.sales": "Акции",

    // Корзина
    "cart.title": "Ваша корзина",
    "cart.total": "Сумма:",
    "cart.checkout": "Оформить заказ",

    // О магазине
    "about.title": "О НАШЕМ МАГАЗИНЕ",
    "about.subtitle": "KUGOO-RUSSIA - ПЕРВЫЙ ОФИЦИАЛЬНЫЙ ДИЛЕР",
    "about.description":
      "Мы являемся официальным дилером Kugoo Kirin в России с 2018 года",
    "about.stats.customers": "Довольных клиентов",
    "about.stats.scooters": "Проданных самокатов",
    "about.stats.stores": "Магазина в России",
    "about.advantages.title": "НАШИ ПРЕИМУЩЕСТВА",
    "about.advantages.warranty.title": "Официальная гарантия",
    "about.advantages.warranty.description": "Гарантия 1 год на всю продукцию",
    "about.advantages.delivery.title": "Бесплатная доставка",
    "about.advantages.delivery.description": "По всей России от 1 дня",
    "about.advantages.service.title": "Сервисный центр",
    "about.advantages.service.description": "Собственный СЦ в Москве",

    // Доставка и оплата
    "delivery.title": "ДОСТАВКА И ОПЛАТА",
    "delivery.shipping.title": "🚚 Доставка по России",
    "delivery.shipping.courier.title": "Курьерская доставка",
    "delivery.shipping.courier.description":
      "Бесплатная доставка до двери по всей России",
    "delivery.shipping.courier.item1": "Срок доставки: 1-5 дней",
    "delivery.shipping.courier.item2": "Бесплатно при заказе от 10,000 ₽",
    "delivery.shipping.courier.item3": "Отслеживание заказа онлайн",
    "delivery.shipping.pickup.title": "Самовывоз из магазина",
    "delivery.shipping.pickup.description":
      "Заберите заказ из нашего магазина в Москве",
    "delivery.shipping.pickup.item1": "Адрес: ул. Ташкентская, 5",
    "delivery.shipping.pickup.item2": "Время работы: 10:00 - 20:00",
    "delivery.shipping.pickup.item3": "Бесплатная сборка при самовывозе",
    "delivery.payment.title": "💳 Способы оплаты",
    "delivery.payment.card": "Банковской картой",
    "delivery.payment.cash": "Наличными при получении",
    "delivery.payment.installment": "Рассрочка на 6 месяцев",

    // Тест-драйв
    "testDrive.title": "ЗАПИСАТЬСЯ НА ТЕСТ-ДРАЙВ",
    "testDrive.why.title": "Почему стоит протестировать?",
    "testDrive.why.item1": "✅ Оцените комфорт и управление",
    "testDrive.why.item2": "✅ Проверьте все режимы скорости",
    "testDrive.why.item3": "✅ Получите консультацию специалиста",
    "testDrive.why.item4": "✅ Выберите идеальную модель для себя",
    "testDrive.location.title": "📍 Место проведения:",
    "testDrive.location.address": "Москва, ул. Ташкентская, 5",
    "testDrive.location.hours": "Ежедневно с 10:00 до 20:00",
    "testDrive.form.title": "Запись на тест-драйв",
    "testDrive.form.model.placeholder": "Выберите модель",
    "testDrive.form.model.default": "Выберите модель",
    "testDrive.form.model.m4": "Kugoo Kirin M4",
    "testDrive.form.model.c2": "Kugoo Kirin C2 Pro",
    "testDrive.form.model.ec2": "Kugoo Kirin EC 02",
    "testDrive.form.button": "Записаться",

    // Контакты
    "contacts.title": "КОНТАКТЫ",
    "contacts.phones.title": "📞 Телефоны",
    "contacts.phones.callCenter": "Call-центр:",
    "contacts.phones.hours": "Пн-Вс: 9:00 - 21:00",
    "contacts.phones.service": "Сервисный центр:",
    "contacts.phones.serviceHours": "Пн-Сб: 10:00 - 19:00",
    "contacts.stores.title": "🏪 Магазины",
    "contacts.stores.moscow": "Москва",
    "contacts.stores.moscowAddress": "ул. Ташкентская, 5 стр. 16",
    "contacts.stores.spb": "Санкт-Петербург",
    "contacts.stores.spbAddress": "ул. Фрунзе, 2",
    "contacts.feedback.title": "✉️ Обратная связь",
    "contacts.feedback.email": "Email:",

    // Блог
    "blog.title": "БЛОГ KUGOO",
    "blog.announcement.title": "📝 Блог в разработке",
    "blog.announcement.description":
      "Скоро здесь появятся интересные статьи об электросамокатах, обзоры новых моделей и советы по эксплуатации.",
    "blog.subscribe.title": "Подпишитесь на рассылку, чтобы быть первым:",
    "blog.subscribe.button": "Подписаться",

    // Баннер
    "banner.new": "Новинка",
    "banner.title": "ЭЛЕКТРОСАМОКАТЫ KUGOO KIRIN ОТ ОФИЦИАЛЬНОГО ДИЛЕРА",
    "banner.subtitle": "с бесплатной доставкой по РФ от 1 дня",
    "banner.button": "Перейти в каталог",
    "banner.testDrive": "Тест-драйв и обучения",

    // Гарантии
    "garantee.title": "Гарантия 1 год",
    "garantee.subtitle": "на весь ассортимент",
    "garantee.button": "Посмотреть",
    "installment.title": "Рассрочка",
    "installment.subtitle": "от 6 месяцев",
    "gifts.title": "подарки",
    "gifts.subtitle": "и бонусам к покупкам",
    "yandex.reviews": "Яндекс отзывы",

    // Модалы гарантий и рассрочки
    "garanteeModal.title": "ГАРАНТИЯ 1 ГОД",
    "garanteeModal.includes.title": "✅ Что входит в гарантию:",
    "garanteeModal.includes.item1": "Бесплатный ремонт в течение 1 года",
    "garanteeModal.includes.item2": "Замена неисправных компонентов",
    "garanteeModal.includes.item3": "Диагностика и настройка",
    "garanteeModal.includes.item4": "Техническая поддержка 24/7",
    "garanteeModal.conditions.title": "📋 Условия гарантии:",
    "garanteeModal.conditions.item1":
      "Гарантия распространяется на все компоненты",
    "garanteeModal.conditions.item2": "Бесплатная доставка в сервисный центр",
    "garanteeModal.conditions.item3": "Ремонт в течение 3-5 рабочих дней",
    "garanteeModal.conditions.item4": "Подменный самокат на время ремонта",
    "garanteeModal.service.title": "🏪 Сервисные центры:",
    "garanteeModal.service.moscow": "Москва",
    "garanteeModal.service.moscowAddress": "ул. Ташкентская, 5",
    "garanteeModal.service.spb": "Санкт-Петербург",
    "garanteeModal.service.spbAddress": "ул. Фрунзе, 2",

    "installmentModal.title": "РАССРОЧКА НА 6 МЕСЯЦЕВ",
    "installmentModal.conditions.title": "💳 Условия рассрочки:",
    "installmentModal.conditions.item1": "Первоначальный взнос 0%",
    "installmentModal.conditions.item2": "Срок рассрочки 6 месяцев",
    "installmentModal.conditions.item3": "Без переплат и скрытых комиссий",
    "installmentModal.conditions.item4": "Одобрение за 15 минут",
    "installmentModal.calculation.title": "📊 Пример расчета:",
    "installmentModal.calculation.price": "Стоимость самоката:",
    "installmentModal.calculation.monthly": "Ежемесячный платеж:",
    "installmentModal.calculation.total": "Общая сумма:",
    "installmentModal.banks.title": "🏦 Банки-партнеры:",
    "installmentModal.banks.tinkoff": "Тинькофф Банк",
    "installmentModal.banks.sber": "СберБанк",
    "installmentModal.banks.alfa": "Альфа-Банк",
    "installmentModal.form.title": "Оформить рассрочку",
    "installmentModal.form.model.default": "Выберите модель",
    "installmentModal.form.model.m4": "Kugoo Kirin M4",
    "installmentModal.form.model.c2": "Kugoo Kirin C2 Pro",
    "installmentModal.form.model.ec2": "Kugoo Kirin EC 02",
    "installmentModal.form.button": "Оформить рассрочку",

    // Модал подарков
    "giftsModal.title": "ЗАКРЕПИТЕ ПОДАРКИ<br/>ЗА СВОИМ НОМЕРОМ",
    "giftsModal.description":
      "даже если вы приобретете у нас товар через полгода, и акция с подарками будет не активна",
    "giftsModal.social.title": "Как с вами удобнее связаться?",
    "giftsModal.button": "Оставить заявку на видеопоказ",

    // Продукты
    "products.title": "ЭЛЕКТРОСАМОКАТЫ",
    "products.filter.bestsellers": "Хиты продаж",
    "products.filter.city": "Для города",
    "products.filter.adults": "Для взрослых",
    "products.filter.kids": "Для детей",
    "products.label.hit": "ХИТ",
    "products.label.new": "Новинка",
    "products.buy": "Купить в 1 клик",
    "products.ordered": "Заказ оформлен",

    // Нижний баннер
    "bottomBanner.selection.title": "ПОДБОР МОДЕЛИ ЭЛЕКТРОСАМОКАТА",
    "bottomBanner.selection.description":
      "Пройдите тест и выберите электросамокат по своим критериям",
    "bottomBanner.selection.button": "Подобрать модель",
    "bottomBanner.service.title": "СЕРВИСНОЕ ОБСЛУЖИВАНИЕ",
    "bottomBanner.service.description":
      "Крупнейший сервисный центр в России для продуктов Kugoo",

    // Баннер доставки
    "deliveryBanner.sale": "Акция",
    "deliveryBanner.title":
      "Бесплатная доставка электросамокатов по России до 01.09",
    "deliveryBanner.button": "Подробнее",

    // Популярные категории
    "popular.title": "ПОПУЛЯРНЫЕ КАТЕГОРИИ",
    "popular.manager.text":
      "Менеджер ответит на любой ваш вопрос о продуктах Kugoo",
    "popular.manager.button": "Задать вопрос",
    "popular.category.vacuum": "Робот-пылесосы от 29 900 ₽",

    // О компании
    "aboutSection.testDrive.title": "Тест-драйв в Москве",
    "aboutSection.testDrive.description":
      "Оцените все преимущества самокатов лично",
    "aboutSection.testDrive.button": "Подробнее",
    "aboutSection.title":
      "KUGOO-RUSSIA - ПЕРВЫЙ ОФИЦИАЛЬНЫЙ ДИЛЕР KUGOO KIRIN В РОССИИ",
    "aboutSection.description":
      "Наша цель предоставить полный ассортимент современной продукции Kugoo Kirin, которая улучшает и упрощает жизнь. Стремимся подарить комфорт и эмоции, поэтому помогаем с выбором и внимательно относимся к сервисному обслуживанию.",
    "aboutSection.benefits.title":
      "Специализируемся исключительно на бренде Kugoo, поэтому вы получите:",
    "aboutSection.benefits.item1": "цены от завода-изготовителя Jilong ;",
    "aboutSection.benefits.item2": "бесплатный Тест-драйв самокатов;",
    "aboutSection.benefits.item3": "фирменную гарантию 1 год;",
    "aboutSection.benefits.item4":
      "ремонт и обслуживание от 1 дня в собственном сервисном центре;",
    "aboutSection.benefits.item5":
      "более 1 000 запчастей и аксессуаров в наличии",

    // Часто покупают
    "mostBought.title": "ЧАСТО ПОКУПАЮТ",

    // Рассылка
    "newsletter.title":
      "ОСТАВЬТЕ СВОЮ ПОЧТУ И СТАНЬТЕ ПЕРВЫМ, КТО ПОЛУЧИТ СКИДКУ НА НОВЫЕ САМОКАТЫ",
    "newsletter.placeholder": "Введите Ваш email",
    "newsletter.button": "Подписаться",

    // Футер
    "footer.catalog.title": "Каталог товаров",
    "footer.catalog.scooters": "Электросамокаты",
    "footer.catalog.bikes": "Электровелосипеды",
    "footer.catalog.scooters2": "Электроскутеры",
    "footer.catalog.accessories": "Аксессуары",
    "footer.catalog.parts": "Запчасти",
    "footer.customers.title": "Покупателям",
    "footer.customers.delivery": "Доставка и оплата",
    "footer.customers.installment": "Рассрочка",
    "footer.customers.testDrive": "Тест-драйв",
    "footer.customers.sales": "Акции",
    "footer.customers.blog": "Блог",
    "footer.contacts.title": "Контакты",
    "footer.contacts.callCenter": "Call-центр",
    "footer.contacts.hours": "Пн-Вс: 10:00 - 20:00",
    "footer.contacts.service": "Сервисный центр",
    "footer.contacts.serviceHours": "Пн-Вс: 10:00 - 20:00",
    "footer.stores.title": "Магазины",
    "footer.stores.moscow": "Магазин в Москве",
    "footer.stores.moscowAddress": "ул. Ташкентская, 5 стр. 16",
    "footer.stores.spb": "Магазин в Санкт-Петербурге",
    "footer.stores.spbAddress": "ул. Фрунзе, 2",
    "footer.stores.krasnodar": "Магазин в Краснодаре",
    "footer.stores.krasnodarAddress": "ул. Восстания, 8",
    "footer.brand": "Официальный дилер Kugoo Kirin в России",
    "footer.apps.title": "Скачайте наше приложение",
    "footer.apps.available": "Доступно в",
    "footer.apps.google": "Google Play",
    "footer.apps.download": "Загрузите в",
    "footer.apps.apple": "App Store",
    "footer.social.title": "Мы в соцсетях",
    "footer.links.details": "Реквизиты",
    "footer.links.privacy": "Политика конфиденциальности",
    "footer.links.agreement": "Пользовательское соглашение",
    "footer.copyright": "Все права защищены.",
    "footer.payment": "Принимаем к оплате:",
  },
};

document.addEventListener("DOMContentLoaded", function () {
  initTranslation();

  setupLanguageSwitchers();
});

function initTranslation() {
  const savedLang = localStorage.getItem("preferredLanguage");
  const browserLang = navigator.language.split("-")[0];
  const defaultLang =
    savedLang ||
    (["en", "hy", "ru"].includes(browserLang) ? browserLang : "ru");

  setLanguage(defaultLang);
}

function setLanguage(lang) {
  localStorage.setItem("preferredLanguage", lang);

  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.value = lang;
  }

  document.querySelectorAll(".flag-btn").forEach((btn) => {
    if (btn.dataset.lang === lang) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  applyTranslations(lang);
}

function applyTranslations(lang) {
  const translation = translations[lang];

  if (!translation) {
    console.error(`Переводы для языка ${lang} не найдены`);
    return;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translation[key]) {
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.value = translation[key];
      } else if (element.tagName === "OPTION") {
        element.textContent = translation[key];
      } else {
        element.innerHTML = translation[key];
      }
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (translation[key]) {
      element.placeholder = translation[key];
    }
  });
  if (translation["pageTitle"]) {
    document.timeline = translation["pageTitle"];
  }
  updateProductFilterBUttons();
}

function updateProductFilterBUttons(lang) {
  const translation = translations[lang];
  const filterButtons = document.querySelectorAll(".options button");

  if (filterButtons.length > 0 && translation) {
    const filterTexts = [
      "products.filter.bestsellers",
      "products.filter.city",
      "products.filter.adults",
      "products.filter.kids",
    ];
    filterButtons.forEach((button, index) => {
      if (translation[filterTexts[index]]) {
        button.textContent = translation[filterTexts[index]];
      }
    });
  }
}

function setupLanguageSwitchers() {
  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.addEventListener("change", function () {
      setLanguage(this.value);
    });
  }
  document.querySelectorAll(".flag-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const lang = this.dataset.lang;
      setLanguage(lang);
    });
  });
}
