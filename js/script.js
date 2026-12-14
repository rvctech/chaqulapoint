/* ============================================================
   Chaqula Mixed Point — script.js (vanilla JavaScript, no deps)

   OWNER EDITING GUIDE (see README.md):
   - CONFIG below: phone numbers / WhatsApp number.
   - MENU: menu items, descriptions, prices, photos (shown on Home + Menu).
   - OFFERS: homepage promotions (shown on Home).
   - GALLERY: photos and categories (shown on Gallery).
   Everything on the site updates automatically from these lists.
   Items marked "sample" are placeholders until the owner supplies the
   real menu, prices and photos (plan §9 / §12).
   ============================================================ */
"use strict";

const CONFIG = {
  businessName: "Chaqula Mixed Point",
  // Plan §4.5: both supplied numbers, displayed as given.
  phoneDisplay1: "0736 666 666",
  phoneDisplay2: "0183 000 000",
  phoneHref1: "tel:+254736666666",
  phoneHref2: "tel:+254183000000",
  // TODO (plan §12.3): confirm which number is on WhatsApp.
  // Assumed here: the first/mobile number. Change this one line if different.
  whatsappNumber: "254736666666",
};

/* ---------- Data: menu (sample content — owner to confirm, plan §9) ---------- */
const MENU = [
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    category: "mains",
    price: 550,
    badge: "Popular",
    description: "Fragrant spiced rice layered with tender chicken, served with kachumbari and a mild raita-style yoghurt.",
    note: "Available daily · Lunch favourite",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=900&auto=format&fit=crop",
    alt: "Plate of chicken biryani with spiced rice",
  },
  {
    id: "beef-pilau",
    name: "Beef Pilau",
    category: "mains",
    price: 450,
    description: "Coastal-style beef pilau cooked with warm spices and onions, with a fresh kachumbari salad on the side.",
    note: "Available daily",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=900&auto=format&fit=crop",
    alt: "A plate of pilau rice with meat and vegetables",
  },
  {
    id: "tilapia-ugali",
    name: "Fried Tilapia & Ugali",
    category: "mains",
    price: 650,
    badge: "Coastal special",
    description: "Crispy whole fried tilapia with ugali, sukuma wiki and a wedge of lemon — a true taste of the coast.",
    note: "Ask about today's catch",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop",
    alt: "Plated fried fish dish with vegetables",
  },
  {
    id: "mixed-grill",
    name: "Mixed Grill Platter",
    category: "grill",
    price: 1200,
    badge: "Popular",
    description: "A sharing platter of nyama choma, grilled chicken and pork with ugali, kachumbari and pili pili sauce.",
    note: "Serves 2–3 · Made to order",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
    alt: "Grilled meat platter fresh off the barbecue",
  },
  {
    id: "nyama-choma",
    name: "Nyama Choma (Beef)",
    category: "grill",
    price: 600,
    description: "Slow-grilled beef with our house seasoning, served with ugali, sukuma wiki and kachumbari.",
    note: "From the grill · Allow 20 minutes",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop",
    alt: "Meat grilling over open flames on skewers",
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken (Quarter)",
    category: "grill",
    price: 450,
    description: "Char-grilled quarter chicken marinated in our house BBQ sauce, with chips or ugali.",
    note: "Available from lunch daily",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=900&auto=format&fit=crop",
    alt: "Grilled barbecue chicken pieces",
  },
  {
    id: "beef-burger",
    name: "Beef Burger & Chips",
    category: "snacks",
    price: 400,
    description: "Juicy beef patty in a toasted bun with fresh salad and sauce, served with golden chips.",
    note: "Quick bite · Takeaway friendly",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900&auto=format&fit=crop",
    alt: "Beef burger with salad and chips",
  },
  {
    id: "masala-chips",
    name: "Masala Chips",
    category: "snacks",
    price: 250,
    badge: "Popular",
    description: "Crispy chips tossed in a tangy, mildly spicy masala sauce — the perfect snack or side.",
    note: "Mild or hot, your choice",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=900&auto=format&fit=crop",
    alt: "Chips with sauce in a serving bowl",
  },
  {
    id: "fresh-coffee",
    name: "Freshly Brewed Coffee",
    category: "drinks",
    price: 150,
    description: "Hot, freshly brewed coffee — perfect on its own or with a slice of cake.",
    note: "Ask about today's fresh juice too",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=900&auto=format&fit=crop",
    alt: "Cup of freshly brewed coffee with latte art",
  },
  {
    id: "chocolate-cake",
    name: "Chocolate Cake Slice",
    category: "drinks",
    price: 250,
    description: "A rich slice of chocolate cake — a sweet finish to any meal. Ask about today's dessert.",
    note: "Baked fresh · Limited slices daily",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=900&auto=format&fit=crop",
    alt: "Slice of chocolate cake on a plate",
  },
  {
    id: "shawarma",
    name: "Shawarma",
    category: "snacks",
    price: 350,
    badge: "Popular",
    description: "Marinated chicken shawarma wrapped in warm flatbread with garlic sauce, chips and fresh salad.",
    note: "Quick bite · Takeaway friendly",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=900&auto=format&fit=crop",
    alt: "Wrapped shawarma served with fresh salad and lime",
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    category: "grill",
    price: 600,
    badge: "Popular",
    description: "Char-grilled chicken tikka in a smoky spice marinade, served with kachumbari, lemon and your choice of chapati or chips.",
    note: "From the grill · Allow 20 minutes",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=900&auto=format&fit=crop",
    alt: "Grilled chicken tikka pieces with sauce",
  },
  {
    id: "passion-juice",
    name: "Passion Juice",
    category: "drinks",
    price: 200,
    description: "Freshly blended passion fruit juice, lightly sweetened — ask for no sugar if you prefer it pure.",
    note: "Made fresh to order",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=900&auto=format&fit=crop",
    alt: "Glass of fresh passion juice served with citrus fruit",
  },
  {
    id: "mango-juice",
    name: "Mango Juice",
    category: "drinks",
    price: 200,
    description: "Freshly blended ripe mango juice — thick, sweet and refreshing. Ask what's in season today.",
    note: "Made fresh to order",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=900&auto=format&fit=crop",
    alt: "Tall glass of fresh mango juice with a straw",
  },
  {
    id: "chapati",
    name: "Chapati",
    category: "mains",
    price: 100,
    description: "Soft, flaky layered chapati made fresh through the day — perfect with maragwe, nyama choma or pilau.",
    note: "Per piece · Fresh off the pan",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=900&auto=format&fit=crop",
    alt: "Chapati flatbread served with a selection of dishes",
  },
  {
    id: "maragwe",
    name: "Maragwe",
    category: "mains",
    price: 250,
    description: "Slow-cooked maragwe (beans) in a rich coconut sauce, served with rice or chapati.",
    note: "Available daily · Vegan friendly",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=900&auto=format&fit=crop",
    alt: "Pot of slow-cooked maragwe bean stew",
  },
  {
    id: "mitai",
    name: "Mitai",
    category: "drinks",
    price: 150,
    description: "Sweet, soft mitai — a coastal favourite that goes perfectly with a hot cup of chai.",
    note: "Per serving · Perfect with chai",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=900&auto=format&fit=crop",
    alt: "Sweet mitai dessert served fresh",
  },
];

/* ---------- Data: offers / promotions (plan §4.6 owner to keep updated) ---------- */
const OFFERS = [
  {
    title: "Weekday Lunch Special",
    badge: "Mon – Fri",
    text: "Selected mains at a special lunch price, 12:00 PM – 3:00 PM. Call us to ask what's on today.",
  },
  {
    title: "Weekend Grill Platter",
    badge: "Sat – Sun",
    text: "Our mixed grill platter, made for sharing — perfect for family and friends on the weekend.",
  },
  {
    title: "Family Takeaway",
    badge: "Daily",
    text: "Call or WhatsApp your order ahead and collect it hot from the counter — no waiting in line.",
  },
];

/* ---------- Data: gallery (sample photos — replace with real premises photos, plan §6/§9) ---------- */
const GALLERY = [
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop", alt: "Meat grilling over open flames", label: "From the grill", category: "food" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop", alt: "Grilled meat platter ready to serve", label: "Mixed grill platter", category: "food" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop", alt: "Plated main dish with vegetables", label: "Today's mains", category: "food" },
  { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop", alt: "Fresh colourful vegetable and grain bowl", label: "Fresh & healthy options", category: "food" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop", alt: "Warm dining area set for guests", label: "Our dining space", category: "premises" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop", alt: "Restaurant interior with tables and chairs", label: "Inside Chaqula", category: "premises" },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop", alt: "Restaurant seating area with warm lighting", label: "Relax & enjoy", category: "premises" },
  { src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop", alt: "Table spread with a variety of freshly prepared dishes", label: "A table worth sharing", category: "experience" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop", alt: "Table full of food being shared", label: "Made to share", category: "experience" },
  { src: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1200&auto=format&fit=crop", alt: "Chef plating a dish with care", label: "Freshly prepared", category: "experience" },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop", alt: "Beef burger served with chips", label: "Snacks & fast bites", category: "food" },
  { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop", alt: "Dessert served to finish a meal", label: "Something sweet", category: "food" },
];

/* ---------- WhatsApp helpers ---------- */
function whatsappURL(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function enquiryMessage(itemName) {
  return `Hello ${CONFIG.businessName}, I'd like to enquire about the ${itemName}. Please share availability and how to order.`;
}

/* Static buttons: <a data-whatsapp="optional custom message"> */
function initWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const custom = link.getAttribute("data-whatsapp");
    const message = custom || `Hello ${CONFIG.businessName}, I'd like to make an enquiry.`;
    link.href = whatsappURL(message);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

/* ---------- Dynamic menu cards ---------- */
function formatPrice(price) {
  return `KSh ${price.toLocaleString("en-KE")}`;
}

function menuCardHTML(item) {
  const badge = item.badge ? `<span class="badge">${item.badge}</span>` : "";
  const note = item.note ? `<p class="menu-card__note">${item.note}</p>` : "";
  return `
    <article class="menu-card reveal" data-category="${item.category}">
      <div class="menu-card__media">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" width="900" height="563">
      </div>
      <div class="menu-card__body">
        ${badge}
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        ${note}
        <div class="menu-card__foot">
          <p class="price"><small>Price</small>${formatPrice(item.price)}</p>
          <a class="btn btn--whatsapp btn--sm" href="${whatsappURL(enquiryMessage(item.name))}" target="_blank" rel="noopener" aria-label="Enquire about ${item.name} on WhatsApp">Enquire on WhatsApp</a>
        </div>
      </div>
    </article>`;
}

function renderMenu() {
  const full = document.getElementById("menu-grid");
  if (full) full.innerHTML = MENU.map(menuCardHTML).join("");

  const featured = document.getElementById("featured-menu-grid");
  if (featured) featured.innerHTML = MENU.slice(0, 3).map(menuCardHTML).join("");
}

function renderOffers() {
  const grid = document.getElementById("offers-grid");
  if (!grid) return;
  grid.innerHTML = OFFERS.map((offer) => `
    <article class="offer-card reveal">
      <span class="badge">${offer.badge}</span>
      <h3>${offer.title}</h3>
      <p>${offer.text}</p>
    </article>`).join("");
}

/* ---------- Generic category filter (menu + gallery share the pattern) ---------- */
function initFilter(containerSelector, itemSelector) {
  const buttons = document.querySelectorAll(containerSelector + " .filter-btn");
  const scope = document.querySelector(containerSelector);
  if (!buttons.length || !scope) return;
  const items = scope.querySelectorAll(itemSelector);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      const category = button.dataset.filter;
      items.forEach((item) => {
        const match = category === "all" || item.dataset.category === category;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ---------- Gallery render + lightbox ---------- */
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = GALLERY.map((item, index) => `
    <button type="button" class="gallery-item reveal" data-category="${item.category}" data-index="${index}"
      aria-label="View photo: ${item.label}">
      <img src="${item.src}" alt="${item.alt}" loading="lazy" width="800" height="600">
      <span class="gallery-item__label">${item.label}</span>
    </button>`).join("");
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const img = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const counter = lightbox.querySelector(".lightbox__count");
  const btnClose = lightbox.querySelector(".lightbox__close");
  const btnPrev = lightbox.querySelector(".lightbox__prev");
  const btnNext = lightbox.querySelector(".lightbox__next");
  let current = 0;
  let lastFocused = null;

  const visibleItems = () =>
    [...document.querySelectorAll(".gallery-item:not(.is-hidden)")];

  function show(index) {
    const items = visibleItems();
    if (!items.length) return;
    current = (index + items.length) % items.length;
    const data = GALLERY[Number(items[current].dataset.index)];
    img.src = data.src;
    img.alt = data.alt;
    caption.textContent = data.label;
    counter.textContent = `${current + 1} of ${items.length}`;
  }

  function open(index) {
    lastFocused = document.activeElement;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    show(index);
    btnClose.focus();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.getElementById("gallery-grid").addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");
    if (!item) return;
    open(visibleItems().indexOf(item));
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", () => show(current - 1));
  btnNext.addEventListener("click", () => show(current + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
    if (event.key === "Tab") {
      const focusable = [btnClose, btnPrev, btnNext];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}

/* ---------- Mobile navigation ---------- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    nav.setAttribute("aria-hidden", window.innerWidth <= 880 ? String(!open) : "false");
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => setOpen(false))
  );

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880) setOpen(false);
  });
}

/* ---------- Contact form validation -> opens WhatsApp ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = {
    name: document.getElementById("field-name"),
    phone: document.getElementById("field-phone"),
    subject: document.getElementById("field-subject"),
    date: document.getElementById("field-date"),
    message: document.getElementById("field-message"),
  };
  const note = document.getElementById("form-note");

  const setError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    input.setAttribute("aria-invalid", "true");
    if (errorEl) { errorEl.textContent = message; errorEl.classList.add("is-visible"); }
    return false;
  };
  const clearError = (input, errorId) => {
    const errorEl = document.getElementById(errorId);
    input.removeAttribute("aria-invalid");
    if (errorEl) { errorEl.textContent = ""; errorEl.classList.remove("is-visible"); }
    return true;
  };

  function validateField(key) {
    const input = fields[key];
    const errorId = `error-${key}`;
    const value = input.value.trim();

    if (key === "name" && value.length < 2) return setError(input, errorId, "Please enter your name.");
    if (key === "phone") {
      const digits = value.replace(/[\s+\-()]/g, "");
      if (!/^\d{9,15}$/.test(digits)) return setError(input, errorId, "Please enter a valid phone number (at least 9 digits).");
    }
    if (key === "date" && value) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(value) < today) return setError(input, errorId, "Please pick a future date.");
    }
    if (key === "message" && value.length < 5) return setError(input, errorId, "Please tell us a little more (at least a few words).");
    return clearError(input, errorId);
  }

  Object.keys(fields).forEach((key) => {
    fields[key].addEventListener("blur", () => validateField(key));
    fields[key].addEventListener("input", () => {
      if (fields[key].getAttribute("aria-invalid") === "true") validateField(key);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = Object.entries(fields).map(([key]) => [key, validateField(key)]);
    const firstInvalid = results.find(([, ok]) => !ok);
    if (firstInvalid) {
      fields[firstInvalid[0]].focus();
      return;
    }

    const lines = [
      `Hello ${CONFIG.businessName}, I'd like to make an enquiry.`,
      `Subject: ${fields.subject.value}`,
      `Name: ${fields.name.value.trim()}`,
      `Phone: ${fields.phone.value.trim()}`,
    ];
    if (fields.date.value) lines.push(`Preferred date: ${fields.date.value}`);
    lines.push(`Message: ${fields.message.value.trim()}`);

    // Honest UX: nothing is saved server-side; WhatsApp is the enquiry channel.
    note.textContent = "Opening WhatsApp with your message — tap send there to reach us. Nothing is saved on this website.";
    note.classList.add("is-visible");
    window.open(whatsappURL(lines.join("\n")), "_blank", "noopener");
  });
}

/* ---------- Scroll animations ---------- */
function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !elements.length) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((el) => observer.observe(el));
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;
  const toggleVisibility = () =>
    button.classList.toggle("is-visible", window.scrollY > 500);
  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();
  button.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}

/* ---------- Active nav link ---------- */
function initActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

/* ---------- Footer year ---------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initWhatsAppLinks();
  renderMenu();
  renderOffers();
  renderGallery();
  initMobileNav();
  initFilter("#menu-filters", ".menu-card");
  initFilter("#gallery-filters", ".gallery-item");
  initLightbox();
  initContactForm();
  initReveal();
  initBackToTop();
  initActiveNav();
  initYear();
});
