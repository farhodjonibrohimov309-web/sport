/* ==========================================================================
   SOG‘LOMLIK SARI YETAKLOVCHI — Interactive Sport Store Engine
   ========================================================================== */

const STORAGE_KEYS = {
  CART: "soglomlik_sari_cart_v1",
  WISHLIST: "soglomlik_sari_wishlist_v1"
};

const DELIVERY_FEE = 25000;
const FREE_DELIVERY_THRESHOLD = 500000;

/* Fallback SVG tasvir generatori — rasm yuklanmasa har doim chiroyli ko‘rinadi */
function createFallbackSvg(title, badge = "SPORT GEAR") {
  const safeTitle = String(title || "Sport jihozi").slice(0, 26);
  const safeBadge = String(badge || "SPORT").slice(0, 14);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#064e3b"/>
      </linearGradient>
    </defs>
    <rect width="800" height="560" fill="url(#g)"/>
    <circle cx="670" cy="95" r="130" fill="#10b981" fill-opacity="0.16"/>
    <circle cx="130" cy="470" r="150" fill="#22c55e" fill-opacity="0.12"/>
    <rect x="64" y="64" width="170" height="36" rx="18" fill="#10b981" fill-opacity="0.22" stroke="#34d399"/>
    <text x="149" y="88" fill="#6ee7b7" font-family="Arial,sans-serif" font-size="14" font-weight="bold" text-anchor="middle">${safeBadge}</text>
    <text x="64" y="275" fill="#f8fafc" font-family="Arial,sans-serif" font-size="36" font-weight="bold">${safeTitle}</text>
    <text x="64" y="325" fill="#10b981" font-family="Arial,sans-serif" font-size="20" font-weight="bold">SOG‘LOMLIK SARI YETAKLOVCHI</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(imgElement, title, badge) {
  if (!imgElement) return;
  const fallbackSrc = createFallbackSvg(title, badge);
  imgElement.addEventListener("error", function onErr() {
    if (imgElement.dataset.fallbackApplied) return;
    imgElement.dataset.fallbackApplied = "1";
    imgElement.src = fallbackSrc;
  });
}

/* ==========================================================================
   Kategoriyalar (5 ta asosiy yo‘nalish + barcha kichik bo‘limlar)
   ========================================================================== */
const CATEGORIES = [
  {
    id: "fitness-bodybuilding",
    name: "Fitness va bodibilding",
    count: 11,
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSLl4yLVfjbU6AWnl_mSpB-wHAYeCh95Y28a5TnsMetxOEFNU1qD5rWEzuUgw6WxxR6LjmpNC5aFATL5Nw",
    subitems: [
      "Gantel va dumbbelllar, shtanga va disklari",
      "Kettlebell, giryalar, turnik va gimnastika halqalari",
      "Rezina ekspander, fitness gilam, kamar, bandaj, shaker"
    ]
  },
  {
    id: "boxing-combat",
    name: "Boks va jangovar sportlar",
    count: 9,
    image: "https://olcha.uz/image/675x900/products/cdn_1/supplier/stores/1/2025-03-20/EDUfT7FFSOzvof7GjiALhu8rjX85Vganf9fS414UsK8iCrW7CaxUhtKj3qmz.jpg",
    subitems: [
      "Boks qo‘lqoplari, perchatkalari va MMA qo‘lqoplari",
      "Boks bintlari, boks qoplari va himoya shlemlari",
      "Tish himoyasi, tizza/tirsak himoyasi va boks oyoq kiyimi"
    ]
  },
  {
    id: "helmets-protection",
    name: "Shlemlar va himoya vositalari",
    count: 6,
    image: "https://asset.openshop.uz/storage/uploads/products/thumbnail/202506/2VFDGFSaWIN5or43SH0nRXdW4bfBiS4PVp4JP9mv.png",
    subitems: [
      "Velosiped shlemlari, mototsikl sport va boks shlemlari",
      "Futbol va boshqa sport turlari uchun himoya vositalari",
      "Tizza/tirsak himoyalari va sport ko‘zoynaklari"
    ]
  },
  {
    id: "apparel-footwear",
    name: "Sport kiyimlari va poyabzallar",
    count: 8,
    image: "https://img.umedia.uz/wp-content/uploads/2024/08/kak-vybrat-krossovki-1838x810.jpg",
    subitems: [
      "Sport futbolkalari, shimlari va sport kostyumlari",
      "Yugurish krossovkalari va fitness poyabzallari",
      "Sport paypoqlari, qo‘lqoplar, kepkalar va bosh kiyimlar"
    ]
  },
  {
    id: "other-sports",
    name: "Boshqa sport mahsulotlari",
    count: 10,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
    subitems: [
      "Futbol, basketbol va voleybol to‘plari",
      "Tennis va badminton raketkalari, velosipedlar",
      "Sport sumkalari, yoga/pilates jihozlari va sport soatlari"
    ]
  }
];

/* ==========================================================================
   Reklama Karuseli Bannerlari (5 ta banner)
   ========================================================================== */
const PROMO_SLIDES = [
  {
    tag: "Yangi Kolleksiya",
    title: "Yangi sport jihozlari kolleksiyasi",
    desc: "Zal, trek va ochiq maydon uchun yangilangan professional aksessuarlar.",
    ctaText: "Mahsulotlarni ko‘rish",
    targetSection: "productsSection",
    filterCategory: "all",
    onlyDiscount: false,
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSLl4yLVfjbU6AWnl_mSpB-wHAYeCh95Y28a5TnsMetxOEFNU1qD5rWEzuUgw6WxxR6LjmpNC5aFATL5Nw"
  },
  {
    tag: "Ring va Tatami",
    title: "Boks va jangovar sport aksessuarlari",
    desc: "Everlast va Venum qo‘lqoplari, bintlar, shlemlar va himoya vositalari.",
    ctaText: "Boks bo‘limiga o‘tish",
    targetSection: "productsSection",
    filterCategory: "boxing-combat",
    onlyDiscount: false,
    image: "https://olcha.uz/image/675x900/products/cdn_1/supplier/stores/1/2025-03-20/EDUfT7FFSOzvof7GjiALhu8rjX85Vganf9fS414UsK8iCrW7CaxUhtKj3qmz.jpg"
  },
  {
    tag: "Kuch va Bardosh",
    title: "Fitness va bodibilding mahsulotlari",
    desc: "Gantellar, kettlebell, turnik, rezina ekspander va og‘irlik kamarlari.",
    ctaText: "Fitness jihozlari",
    targetSection: "productsSection",
    filterCategory: "fitness-bodybuilding",
    onlyDiscount: false,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
  },
  {
    tag: "Harakat Erkinligi",
    title: "Sport kiyimlari va poyabzallar",
    desc: "Nike, Adidas, Puma va Under Armour yugurish krossovkalari hamda liboslari.",
    ctaText: "Kiyim va poyabzallar",
    targetSection: "productsSection",
    filterCategory: "apparel-footwear",
    onlyDiscount: false,
    image: "https://img.umedia.uz/wp-content/uploads/2024/08/kak-vybrat-krossovki-1838x810.jpg"
  },
  {
    tag: "Foydali Taklif",
    title: "Maxsus chegirmalar va aksiyalar",
    desc: "Tanlangan sport mahsulotlariga 30% gacha chegirmalar bilan xarid qiling.",
    ctaText: "Chegirmalarni ko‘rish",
    targetSection: "productsSection",
    filterCategory: "all",
    onlyDiscount: true,
    image: "https://asset.openshop.uz/storage/uploads/products/thumbnail/202506/2VFDGFSaWIN5or43SH0nRXdW4bfBiS4PVp4JP9mv.png"
  }
];

/* ==========================================================================
   Mahsulotlar Katalogi (Har bir mahsulotga mos rasm va real xususiyatlar)
   ========================================================================== */
const PRODUCTS = [
  {
    id: "p-01",
    name: "Six-Star Altiburchak Gantel (2 x 12.5 kg)",
    brand: "Decathlon",
    category: "fitness-bodybuilding",
    price: 540000,
    oldPrice: 650000,
    rating: 4.9,
    popularity: 98,
    isNew: true,
    description: "Polga tushganda dumalab ketmaydigan rezina qoplamali juft dumbbell.",
    features: ["Rezina qoplamali mustahkam korpus", "Sirpanmaydigan ergonomik dasta", "Uy va zal mashg‘ulotlariga mos"],
    sizes: ["2x7.5 kg", "2x12.5 kg", "2x17.5 kg"],
    colors: ["Qora / Yashil", "To‘q kulrang"],
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-02",
    name: "Pro Leather Boks Qo‘lqoplari (12 oz)",
    brand: "Everlast",
    category: "boxing-combat",
    price: 780000,
    oldPrice: 950000,
    rating: 4.9,
    popularity: 96,
    isNew: false,
    description: "Zarbani samarali yutuvchi ko‘p qatlamli ko‘pikli professional boks qo‘lqopi.",
    features: ["Bilakni mahkam ushlovchi keng velcro", "Nafas oluvchi ichki astar", "Sparring va qop bilan ishlash uchun"],
    sizes: ["10 oz", "12 oz", "14 oz", "16 oz"],
    colors: ["Qora / Oltin", "Qora / Yashil", "Qizil"],
    image: "https://olcha.uz/image/675x900/products/cdn_1/supplier/stores/1/2025-03-20/EDUfT7FFSOzvof7GjiALhu8rjX85Vganf9fS414UsK8iCrW7CaxUhtKj3qmz.jpg"
  },
  {
    id: "p-03",
    name: "AeroVent Velosiped Shlemi",
    brand: "Decathlon",
    category: "helmets-protection",
    price: 420000,
    oldPrice: 510000,
    rating: 4.8,
    popularity: 89,
    isNew: true,
    description: "Yengil va shamollatish kanallariga ega shahar hamda trassa velosiped shlemi.",
    features: ["18 ta havo o‘tkazuvchi kanal", "Bosh o‘lchamiga sozlanuvchi tizim", "Yechib yuviladigan ichki yostiqcha"],
    sizes: ["M (55-58 sm)", "L (58-61 sm)"],
    colors: ["Mat qora", "Oq / Yashil"],
    image: "https://asset.openshop.uz/storage/uploads/products/thumbnail/202506/2VFDGFSaWIN5or43SH0nRXdW4bfBiS4PVp4JP9mv.png"
  },
  {
    id: "p-04",
    name: "Pegasus Tempo Yugurish Krossovkasi",
    brand: "Nike",
    category: "apparel-footwear",
    price: 1350000,
    oldPrice: 1620000,
    rating: 4.9,
    popularity: 99,
    isNew: true,
    description: "Asfalt va yugurish yo‘lakchalari uchun yumshoq amortizatsiyali krossovka.",
    features: ["Yengil to‘rli havo o‘tkazuvchi ustki qism", "Zarbani qaytaruvchi taglik", "Uzoq masofali yugurishga qulay"],
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Qora / Oq", "Yashil / Qora"],
    image: "https://img.umedia.uz/wp-content/uploads/2024/08/kak-vybrat-krossovki-1838x810.jpg"
  },
  {
    id: "p-05",
    name: "Challenger MMA Qo‘lqoplari",
    brand: "Venum",
    category: "boxing-combat",
    price: 590000,
    oldPrice: null,
    rating: 4.7,
    popularity: 85,
    isNew: true,
    description: "Aralash jang san’atlari uchun barmoqlar harakatini cheklamaydigan qo‘lqop.",
    features: ["Yuqori zichlikdagi himoya qatlami", "Ikki qavatli bilak mahkamlagichi", "Mustahkam sintetik charmdan"],
    sizes: ["S/M", "L/XL"],
    colors: ["Qora / Kumush"],
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-06",
    name: "Cast Iron Kettlebell (16 kg)",
    brand: "Reebok",
    category: "fitness-bodybuilding",
    price: 480000,
    oldPrice: 560000,
    rating: 4.8,
    popularity: 87,
    isNew: false,
    description: "Funksional kuch mashqlari va svinglar uchun quyma temir girya.",
    features: ["Tekis pastki asos", "Silliq ishlov berilgan tutqich", "Kilo ko‘rsatkichi aniq belgilangan"],
    sizes: ["12 kg", "16 kg", "20 kg"],
    colors: ["Qora"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-07",
    name: "TechFit Kompressiya Sport Futbolkasi",
    brand: "Under Armour",
    category: "apparel-footwear",
    price: 360000,
    oldPrice: 430000,
    rating: 4.8,
    popularity: 91,
    isNew: false,
    description: "Terni tez bug‘latuvchi, mashg‘ulotda tanani quruq saqlovchi sport futbolkasi.",
    features: ["4 yo‘nalishda cho‘ziluvchan mato", "Yassi choklar (ishqalanishni kamaytiradi)", "Zallarga va yugurishga mos"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Qora", "Kulrang", "Yashil"],
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-08",
    name: "Pro Competition Basketbol To‘pi (№7)",
    brand: "Adidas",
    category: "other-sports",
    price: 440000,
    oldPrice: null,
    rating: 4.7,
    popularity: 84,
    isNew: true,
    description: "Zal va ochiq maydonlar uchun chuqur kanalli yuqori ilashuvchan to‘p.",
    features: ["№7 standart o‘lcham", "Aniq uchish va aylanish balansi", "Chidamli tashqi qoplama"],
    sizes: ["№7"],
    colors: ["Sariq / Qora"],
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-09",
    name: "Match Pro Futbol To‘pi (№5)",
    brand: "Puma",
    category: "other-sports",
    price: 390000,
    oldPrice: 470000,
    rating: 4.6,
    popularity: 82,
    isNew: false,
    description: "Tabiiy va sun’iy maysa uchun barqaror trayektoriyali futbol to‘pi.",
    features: ["№5 rasmiy o‘lcham", "Havo saqlovchi mustahkam kamera", "Namlikka chidamli qoplama"],
    sizes: ["№5"],
    colors: ["Oq / Yashil / Qora"],
    image: "https://images.unsplash.com/photo-1575361204480-a贸易?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-10",
    name: "Yoga & Pilates Sirpanmaydigan Gilam (8 mm)",
    brand: "Reebok",
    category: "other-sports",
    price: 260000,
    oldPrice: 320000,
    rating: 4.8,
    popularity: 90,
    isNew: false,
    description: "Bo‘g‘imlarni himoya qiluvchi 8 mm qalinlikdagi yoga va cho‘zilish gilami.",
    features: ["8 mm yumshoq amortizatsiya", "Ikki tomonlama sirpanishga qarshi tekstura", "Tashish kamari bilan birga"],
    sizes: ["183 x 61 sm"],
    colors: ["Yashil", "Ko‘mir rang"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-11",
    name: "PowerLift Og‘irlik Ko‘tarish Kamari",
    brand: "Everlast",
    category: "fitness-bodybuilding",
    price: 310000,
    oldPrice: null,
    rating: 4.7,
    popularity: 79,
    isNew: true,
    description: "Prisedaniya va tortish mashqlarida belni ishonchli qo‘llab-quvvatlovchi kamar.",
    features: ["Keng bel tayanchi", "Metall ikki tishli to‘g‘nog‘ich", "Havo o‘tkazuvchi ichki qism"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Qora"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p-12",
    name: "Velocity Sport Quyosh Ko‘zoynagi (UV400)",
    brand: "Adidas",
    category: "helmets-protection",
    price: 295000,
    oldPrice: 350000,
    rating: 4.6,
    popularity: 77,
    isNew: false,
    description: "Yugurish, velosport va ochiq havodagi mashg‘ulotlar uchun yengil ko‘zoynak.",
    features: ["UV400 quyosh nurlaridan himoya", "Sirpanmaydigan burun tayanchi", "Yengil polikarbonat linza"],
    sizes: ["Universal"],
    colors: ["Qora / Yashil linza"],
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80"
  }
];

/* ==========================================================================
   Holat (State) va LocalStorage
   ========================================================================== */
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage cheklovlarida xato bermaslik uchun
  }
}

const state = {
  cart: loadFromStorage(STORAGE_KEYS.CART, []),
  wishlist: loadFromStorage(STORAGE_KEYS.WISHLIST, []),
  searchQuery: "",
  category: "all",
  brand: "all",
  maxPrice: 3000000,
  minRating: 0,
  discountOnly: false,
  newOnly: false,
  sortBy: "popular",
  carouselIndex: 0,
  carouselTimer: null
};

function formatSom(amount) {
  return `${Number(amount || 0).toLocaleString("uz-UZ")} so‘m`;
}

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

/* ==========================================================================
   Toast xabarnoma
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  const toastEl = document.getElementById("toastNotification");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

/* ==========================================================================
   Modal boshqaruvi
   ========================================================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  const anyOpen = document.querySelector(".modal-backdrop.open");
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

function bindModalEvents() {
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.getAttribute("data-close-modal"));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openBackdrop = document.querySelector(".modal-backdrop.open");
      if (openBackdrop) closeModal(openBackdrop.id);
    }
  });
}

/* ==========================================================================
   Navbar, Qidiruv va Mobil Menyu
   ========================================================================== */
function initNavbarAndSearch() {
  const navbar = document.getElementById("navbar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const closeSearchBtn = document.getElementById("closeSearchBtn");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchDrawer = document.getElementById("searchDrawer");
  const navbarSearchInput = document.getElementById("navbarSearchInput");
  const catalogSearchInput = document.getElementById("catalogSearchInput");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  openSearchBtn.addEventListener("click", () => {
    const willOpen = !searchDrawer.classList.contains("open");
    searchDrawer.classList.toggle("open", willOpen);
    if (willOpen) {
      setTimeout(() => navbarSearchInput.focus(), 50);
    }
  });

  closeSearchBtn.addEventListener("click", () => {
    searchDrawer.classList.remove("open");
  });

  function syncSearch(val) {
    state.searchQuery = val.trim().toLowerCase();
    if (navbarSearchInput.value !== val) navbarSearchInput.value = val;
    if (catalogSearchInput.value !== val) catalogSearchInput.value = val;
    renderProducts();
  }

  navbarSearchInput.addEventListener("input", (e) => {
    syncSearch(e.target.value);
    if (e.target.value.trim().length > 0) {
      document.getElementById("productsSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  catalogSearchInput.addEventListener("input", (e) => {
    syncSearch(e.target.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    syncSearch("");
    navbarSearchInput.focus();
  });

  document.getElementById("openWishlistBtn").addEventListener("click", () => {
    renderWishlistModal();
    openModal("wishlistModal");
  });

  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCartModal();
    openModal("cartModal");
  });
}

/* ==========================================================================
   Reklama Karuseli
   ========================================================================== */
function renderCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");

  track.innerHTML = PROMO_SLIDES.map(
    (slide, idx) => `
      <div class="carousel-slide" data-slide-index="${idx}">
        <img src="${slide.image}" alt="${slide.title}" class="carousel-slide-img" />
        <div class="carousel-overlay">
          <span class="slide-tag">${slide.tag}</span>
          <h2>${slide.title}</h2>
          <p>${slide.desc}</p>
          <button type="button" class="btn btn-primary carousel-cta-btn" data-slide-idx="${idx}">${slide.ctaText}</button>
        </div>
      </div>
    `
  ).join("");

  track.querySelectorAll(".carousel-slide-img").forEach((img, idx) => {
    attachImageFallback(img, PROMO_SLIDES[idx].title, PROMO_SLIDES[idx].tag);
  });

  dotsContainer.innerHTML = PROMO_SLIDES.map(
    (_, idx) =>
      `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-dot-idx="${idx}" aria-label="${idx + 1}-banner"></button>`
  ).join("");

  track.querySelectorAll(".carousel-cta-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-slide-idx"));
      const slide = PROMO_SLIDES[idx];
      if (!slide) return;
      state.category = slide.filterCategory || "all";
      state.discountOnly = Boolean(slide.onlyDiscount);
      document.getElementById("categoryFilter").value = state.category;
      document.getElementById("discountOnlyFilter").checked = state.discountOnly;
      renderProducts();
      document.getElementById(slide.targetSection || "productsSection").scrollIntoView({ behavior: "smooth" });
    });
  });

  dotsContainer.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.getAttribute("data-dot-idx")));
    });
  });

  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    goToSlide(state.carouselIndex - 1);
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    goToSlide(state.carouselIndex + 1);
  });

  // Touch-swipe qo‘llab-quvvatlash
  const wrapper = document.getElementById("promoCarousel");
  let touchStartX = 0;
  let touchEndX = 0;

  wrapper.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopCarouselAutoplay();
    },
    { passive: true }
  );

  wrapper.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) goToSlide(state.carouselIndex + 1);
        else goToSlide(state.carouselIndex - 1);
      }
      startCarouselAutoplay();
    },
    { passive: true }
  );

  wrapper.addEventListener("mouseenter", stopCarouselAutoplay);
  wrapper.addEventListener("mouseleave", startCarouselAutoplay);

  goToSlide(0);
  startCarouselAutoplay();
}

function goToSlide(index) {
  const total = PROMO_SLIDES.length;
  state.carouselIndex = ((index % total) + total) % total;
  const track = document.getElementById("carouselTrack");
  track.style.transform = `translateX(-${state.carouselIndex * 100}%)`;

  document.querySelectorAll(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === state.carouselIndex);
  });
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  state.carouselTimer = setInterval(() => {
    goToSlide(state.carouselIndex + 1);
  }, 4800);
}

function stopCarouselAutoplay() {
  if (state.carouselTimer) {
    clearInterval(state.carouselTimer);
    state.carouselTimer = null;
  }
}

/* ==========================================================================
   Kategoriyalar Renderi
   ========================================================================== */
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="category-card reveal" data-cat-id="${cat.id}">
        <div class="category-thumb">
          <img src="${cat.image}" alt="${cat.name}" class="cat-img" />
          <span class="category-count-pill">${cat.count} ta yo‘nalish</span>
        </div>
        <div class="category-body">
          <h3>${cat.name}</h3>
          <ul class="category-sublist">
            ${cat.subitems.map((sub) => `<li>• ${sub}</li>`).join("")}
          </ul>
          <span class="category-link-hint">Mahsulotlarni ko‘rish &rarr;</span>
        </div>
      </button>
    `
  ).join("");

  grid.querySelectorAll(".cat-img").forEach((img, idx) => {
    attachImageFallback(img, CATEGORIES[idx].name, "KATEGORIYA");
  });

  grid.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const catId = card.getAttribute("data-cat-id");
      state.category = catId;
      document.getElementById("categoryFilter").value = catId;
      renderProducts();
      document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ==========================================================================
   Filtrlar, Saralash va Katalog Renderi
   ========================================================================== */
function initFiltersAndSort() {
  const categorySelect = document.getElementById("categoryFilter");
  const brandSelect = document.getElementById("brandFilter");
  const maxPriceRange = document.getElementById("maxPriceFilter");
  const maxPriceLabel = document.getElementById("maxPriceLabel");
  const ratingSelect = document.getElementById("ratingFilter");
  const discountOnlyCb = document.getElementById("discountOnlyFilter");
  const newOnlyCb = document.getElementById("newOnlyFilter");
  const sortSelect = document.getElementById("sortSelect");

  CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.name;
    categorySelect.appendChild(opt);
  });

  const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
  brands.forEach((brand) => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    brandSelect.appendChild(opt);
  });

  categorySelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    renderProducts();
  });

  brandSelect.addEventListener("change", (e) => {
    state.brand = e.target.value;
    renderProducts();
  });

  maxPriceRange.addEventListener("input", (e) => {
    state.maxPrice = Number(e.target.value);
    maxPriceLabel.textContent = formatSom(state.maxPrice);
    renderProducts();
  });

  ratingSelect.addEventListener("change", (e) => {
    state.minRating = Number(e.target.value);
    renderProducts();
  });

  discountOnlyCb.addEventListener("change", (e) => {
    state.discountOnly = e.target.checked;
    renderProducts();
  });

  newOnlyCb.addEventListener("change", (e) => {
    state.newOnly = e.target.checked;
    renderProducts();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  function resetAllFilters() {
    state.searchQuery = "";
    state.category = "all";
    state.brand = "all";
    state.maxPrice = 3000000;
    state.minRating = 0;
    state.discountOnly = false;
    state.newOnly = false;
    state.sortBy = "popular";

    document.getElementById("navbarSearchInput").value = "";
    document.getElementById("catalogSearchInput").value = "";
    categorySelect.value = "all";
    brandSelect.value = "all";
    maxPriceRange.value = "3000000";
    maxPriceLabel.textContent = formatSom(3000000);
    ratingSelect.value = "0";
    discountOnlyCb.checked = false;
    newOnlyCb.checked = false;
    sortSelect.value = "popular";

    renderProducts();
    showToast("Filtrlar tozalandi");
  }

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);
}

function getFilteredAndSortedProducts() {
  const q = state.searchQuery;
  const filtered = PRODUCTS.filter((p) => {
    const catObj = CATEGORIES.find((c) => c.id === p.category);
    const catName = catObj ? catObj.name.toLowerCase() : "";
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      catName.includes(q) ||
      p.description.toLowerCase().includes(q);

    const matchesCategory = state.category === "all" || p.category === state.category;
    const matchesBrand = state.brand === "all" || p.brand === state.brand;
    const matchesPrice = p.price <= state.maxPrice;
    const matchesRating = p.rating >= state.minRating;
    const matchesDiscount = !state.discountOnly || getDiscountPercent(p) > 0;
    const matchesNew = !state.newOnly || Boolean(p.isNew);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesBrand &&
      matchesPrice &&
      matchesRating &&
      matchesDiscount &&
      matchesNew
    );
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      break;
    case "popular":
    default:
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
  }

  return sorted;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyProductsState");
  const summary = document.getElementById("resultsSummary");
  const items = getFilteredAndSortedProducts();

  summary.textContent = `${items.length} ta mahsulot topildi`;

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = items
    .map((product) => {
      const discount = getDiscountPercent(product);
      const isLiked = state.wishlist.includes(product.id);
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}" class="prod-img" />
            <div class="product-badges">
              ${discount > 0 ? `<span class="tag-badge tag-discount">-${discount}%</span>` : ""}
              ${product.isNew ? `<span class="tag-badge tag-new">Yangi</span>` : ""}
            </div>
            <button
              type="button"
              class="wishlist-toggle-btn ${isLiked ? "active" : ""}"
              data-wish-id="${product.id}"
              aria-label="${isLiked ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}"
              title="Sevimlilar"
            >${isLiked ? "♥" : "♡"}</button>
          </div>

          <div class="product-body">
            <div class="product-meta-top">
              <span class="product-brand">${product.brand}</span>
              <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-price-row">
              <span class="price-current">${formatSom(product.price)}</span>
              ${product.oldPrice ? `<span class="price-old">${formatSom(product.oldPrice)}</span>` : ""}
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-primary btn-sm add-cart-btn" data-add-id="${product.id}">Savatchaga qo‘shish</button>
              <button type="button" class="btn btn-ghost btn-sm detail-open-btn" data-detail-id="${product.id}">Batafsil</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".prod-img").forEach((img, idx) => {
    attachImageFallback(img, items[idx].name, items[idx].brand);
  });

  grid.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add-id");
      const prod = PRODUCTS.find((p) => p.id === id);
      if (prod) {
        addToCart(prod, {
          quantity: 1,
          size: prod.sizes[0] || "Standart",
          color: prod.colors[0] || "Standart"
        });
      }
    });
  });

  grid.querySelectorAll(".detail-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProductDetailModal(btn.getAttribute("data-detail-id"));
    });
  });

  grid.querySelectorAll(".wishlist-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleWishlist(btn.getAttribute("data-wish-id"));
    });
  });
}

/* ==========================================================================
   Chegirmalar bo‘limi
   ========================================================================== */
function renderDealsSection() {
  const miniContainer = document.getElementById("dealsMiniCards");
  const discounted = PRODUCTS.filter((p) => getDiscountPercent(p) > 0).slice(0, 4);

  miniContainer.innerHTML = discounted
    .map((item) => {
      const pct = getDiscountPercent(item);
      return `
        <button type="button" class="deal-mini-card" data-deal-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" class="deal-mini-img" />
          <strong>${item.name}</strong>
          <span>${formatSom(item.price)} (-${pct}%)</span>
        </button>
      `;
    })
    .join("");

  miniContainer.querySelectorAll(".deal-mini-img").forEach((img, idx) => {
    attachImageFallback(img, discounted[idx].name, "AKSIYA");
  });

  miniContainer.querySelectorAll(".deal-mini-card").forEach((card) => {
    card.addEventListener("click", () => {
      openProductDetailModal(card.getAttribute("data-deal-id"));
    });
  });

  document.getElementById("viewDealsBtn").addEventListener("click", () => {
    state.discountOnly = true;
    document.getElementById("discountOnlyFilter").checked = true;
    renderProducts();
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
  });
}

/* ==========================================================================
   Sevimlilar (Wishlist)
   ========================================================================== */
function updateBadges() {
  const totalCartQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = String(totalCartQty);
  document.getElementById("wishlistCount").textContent = String(state.wishlist.length);
}

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find((p) => p.id === productId);
  if (index === -1) {
    state.wishlist.push(productId);
    showToast(`${product ? product.name : "Mahsulot"} sevimlilarga qo‘shildi`);
  } else {
    state.wishlist.splice(index, 1);
    showToast("Sevimlilardan olib tashlandi");
  }
  saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateBadges();
  renderProducts();
  if (document.getElementById("wishlistModal").classList.contains("open")) {
    renderWishlistModal();
  }
}

function renderWishlistModal() {
  const body = document.getElementById("wishlistBody");
  const likedProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

  if (likedProducts.length === 0) {
    body.innerHTML = `<p>Sevimlilar ro‘yxati hozircha bo‘sh. Mahsulot kartasidagi yurakcha tugmasini bosing.</p>`;
    return;
  }

  body.innerHTML = likedProducts
    .map(
      (prod) => `
        <div class="cart-item">
          <img src="${prod.image}" alt="${prod.name}" class="wish-thumb" />
          <div>
            <div class="cart-item-title">${prod.name}</div>
            <div class="cart-item-meta">${prod.brand} • ${formatSom(prod.price)}</div>
            <div class="qty-controls">
              <button type="button" class="btn btn-primary btn-sm wish-add-btn" data-wish-add="${prod.id}">Savatchaga</button>
              <button type="button" class="remove-item-btn wish-rm-btn" data-wish-rm="${prod.id}">O‘chirish</button>
            </div>
          </div>
          <strong>${formatSom(prod.price)}</strong>
        </div>
      `
    )
    .join("");

  body.querySelectorAll(".wish-thumb").forEach((img, idx) => {
    attachImageFallback(img, likedProducts[idx].name, likedProducts[idx].brand);
  });

  body.querySelectorAll(".wish-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTS.find((p) => p.id === btn.getAttribute("data-wish-add"));
      if (prod) {
        addToCart(prod, {
          quantity: 1,
          size: prod.sizes[0] || "Standart",
          color: prod.colors[0] || "Standart"
        });
      }
    });
  });

  body.querySelectorAll(".wish-rm-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleWishlist(btn.getAttribute("data-wish-rm"));
    });
  });
}

/* ==========================================================================
   Mahsulot Tafsilotlari Modal
   ========================================================================== */
function openProductDetailModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let selectedSize = product.sizes[0] || "Standart";
  let selectedColor = product.colors[0] || "Standart";
  let selectedQty = 1;

  const body = document.getElementById("productDetailBody");
  document.getElementById("detailModalTitle").textContent = product.name;

  body.innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-box">
        <img src="${product.image}" alt="${product.name}" id="detailProductImg" />
      </div>
      <div>
        <div class="product-meta-top">
          <span class="product-brand">${product.brand}</span>
          <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
        </div>
        <h4 style="font-size:1.25rem;margin-top:4px;">${product.name}</h4>
        <div class="product-price-row">
          <span class="price-current">${formatSom(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatSom(product.oldPrice)}</span>` : ""}
        </div>
        <p style="margin-top:10px;font-size:0.9rem;color:#4b5563;">${product.description}</p>

        <ul class="features-list">
          ${product.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>

        <div class="option-group">
          <label>O‘lcham</label>
          <div class="option-chips" id="detailSizeChips">
            ${product.sizes
              .map(
                (sz, i) =>
                  `<button type="button" class="choice-chip ${i === 0 ? "selected" : ""}" data-size="${sz}">${sz}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="option-group">
          <label>Rang</label>
          <div class="option-chips" id="detailColorChips">
            ${product.colors
              .map(
                (col, i) =>
                  `<button type="button" class="choice-chip ${i === 0 ? "selected" : ""}" data-color="${col}">${col}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="option-group">
          <label>Miqdor</label>
          <div class="qty-controls">
            <button type="button" class="qty-btn" id="detailQtyMinus">−</button>
            <strong id="detailQtyValue">1</strong>
            <button type="button" class="qty-btn" id="detailQtyPlus">+</button>
          </div>
        </div>

        <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="detailAddCartBtn">Savatchaga qo‘shish</button>
          <button type="button" class="btn btn-ghost" id="detailWishBtn">${
            state.wishlist.includes(product.id) ? "♥ Sevimlilarda" : "♡ Sevimlilarga"
          }</button>
        </div>
      </div>
    </div>
  `;

  attachImageFallback(document.getElementById("detailProductImg"), product.name, product.brand);

  body.querySelectorAll("#detailSizeChips .choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      body.querySelectorAll("#detailSizeChips .choice-chip").forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      selectedSize = chip.getAttribute("data-size");
    });
  });

  body.querySelectorAll("#detailColorChips .choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      body.querySelectorAll("#detailColorChips .choice-chip").forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      selectedColor = chip.getAttribute("data-color");
    });
  });

  const qtyLabel = document.getElementById("detailQtyValue");
  document.getElementById("detailQtyMinus").addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      qtyLabel.textContent = String(selectedQty);
    }
  });

  document.getElementById("detailQtyPlus").addEventListener("click", () => {
    if (selectedQty < 20) {
      selectedQty += 1;
      qtyLabel.textContent = String(selectedQty);
    }
  });

  document.getElementById("detailAddCartBtn").addEventListener("click", () => {
    addToCart(product, {
      quantity: selectedQty,
      size: selectedSize,
      color: selectedColor
    });
    closeModal("productDetailModal");
  });

  document.getElementById("detailWishBtn").addEventListener("click", () => {
    toggleWishlist(product.id);
    const wishBtn = document.getElementById("detailWishBtn");
    if (wishBtn) {
      wishBtn.textContent = state.wishlist.includes(product.id) ? "♥ Sevimlilarda" : "♡ Sevimlilarga";
    }
  });

  openModal("productDetailModal");
}

/* ==========================================================================
   Savatcha va Buyurtma Berish (Demo)
   ========================================================================== */
function addToCart(product, options = {}) {
  const size = options.size || (product.sizes && product.sizes[0]) || "Standart";
  const color = options.color || (product.colors && product.colors[0]) || "Standart";
  const quantity = Math.max(1, Number(options.quantity || 1));

  const existing = state.cart.find(
    (item) => item.id === product.id && item.size === size && item.color === color
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      key: `${product.id}__${size}__${color}`,
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      size,
      color,
      quantity
    });
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  showToast(`${product.name} (${quantity} dona) savatchaga qo‘shildi`);
}

function updateCartItemQty(itemKey, delta) {
  const idx = state.cart.findIndex((i) => i.key === itemKey);
  if (idx === -1) return;
  const nextQty = state.cart[idx].quantity + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    state.cart[idx].quantity = nextQty;
  }
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartModal();
}

function removeCartItem(itemKey) {
  state.cart = state.cart.filter((i) => i.key !== itemKey);
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartModal();
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  return { subtotal, delivery, total };
}

function renderCartModal() {
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    body.innerHTML = `<p>Savatchangiz bo‘sh. Katalogdan sport mahsulotlarini tanlang.</p>`;
    footer.innerHTML = `<button type="button" class="btn btn-primary btn-full" id="cartGoShopBtn">Xaridni boshlash</button>`;
    document.getElementById("cartGoShopBtn").addEventListener("click", () => {
      closeModal("cartModal");
      document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
    });
    return;
  }

  body.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-thumb" />
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">${item.brand} • ${item.size} • ${item.color}</div>
            <div class="cart-item-meta">${formatSom(item.price)} / dona</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn cart-dec-btn" data-key="${item.key}" aria-label="Miqdorni kamaytirish">−</button>
              <strong>${item.quantity}</strong>
              <button type="button" class="qty-btn cart-inc-btn" data-key="${item.key}" aria-label="Miqdorni oshirish">+</button>
              <button type="button" class="remove-item-btn cart-rm-btn" data-key="${item.key}">O‘chirish</button>
            </div>
          </div>
          <strong>${formatSom(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");

  body.querySelectorAll(".cart-thumb").forEach((img, idx) => {
    attachImageFallback(img, state.cart[idx].name, state.cart[idx].brand);
  });

  body.querySelectorAll(".cart-dec-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateCartItemQty(btn.getAttribute("data-key"), -1));
  });

  body.querySelectorAll(".cart-inc-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateCartItemQty(btn.getAttribute("data-key"), 1));
  });

  body.querySelectorAll(".cart-rm-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeCartItem(btn.getAttribute("data-key")));
  });

  const { subtotal, delivery, total } = calculateCartTotals();

  footer.innerHTML = `
    <div class="cart-summary-lines">
      <div class="cart-summary-line">
        <span>Mahsulotlar summasi:</span>
        <strong>${formatSom(subtotal)}</strong>
      </div>
      <div class="cart-summary-line">
        <span>Yetkazib berish (${subtotal >= FREE_DELIVERY_THRESHOLD ? "Bepul aksiya" : "Standart"}):</span>
        <strong>${delivery === 0 ? "Bepul" : formatSom(delivery)}</strong>
      </div>
      <div class="cart-summary-line cart-total-line">
        <span>Yakuniy summa:</span>
        <span>${formatSom(total)}</span>
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-full" id="proceedCheckoutBtn">Buyurtma berish</button>
  `;

  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    closeModal("cartModal");
    openCheckoutModal();
  });
}

function openCheckoutModal() {
  const { subtotal, delivery, total } = calculateCartTotals();
  const form = document.getElementById("checkoutForm");
  const successBox = document.getElementById("orderSuccessBox");
  const summaryBox = document.getElementById("checkoutSummaryBox");

  form.classList.remove("hidden");
  successBox.classList.add("hidden");

  summaryBox.innerHTML = `
    <div>Mahsulotlar: <strong>${formatSom(subtotal)}</strong></div>
    <div>Yetkazib berish: <strong>${delivery === 0 ? "Bepul" : formatSom(delivery)}</strong></div>
    <div>Jami (Demo buyurtma): <strong>${formatSom(total)}</strong></div>
  `;

  openModal("checkoutModal");
}

function initCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  const successBox = document.getElementById("orderSuccessBox");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const regionInput = document.getElementById("customerRegion");
    const addressInput = document.getElementById("customerAddress");
    const paymentInput = document.getElementById("paymentMethod");

    const nameErr = document.getElementById("nameError");
    const phoneErr = document.getElementById("phoneError");
    const regionErr = document.getElementById("regionError");
    const addressErr = document.getElementById("addressError");

    nameErr.textContent = "";
    phoneErr.textContent = "";
    regionErr.textContent = "";
    addressErr.textContent = "";

    let valid = true;

    if (nameInput.value.trim().length < 3) {
      nameErr.textContent = "Ism va familiyani kiriting (kamida 3 ta belgi).";
      valid = false;
    }

    const digitsOnly = phoneInput.value.replace(/\D/g, "");
    if (digitsOnly.length < 9) {
      phoneErr.textContent = "To‘g‘ri telefon raqamini kiriting.";
      valid = false;
    }

    if (!regionInput.value) {
      regionErr.textContent = "Viloyat yoki shaharni tanlang.";
      valid = false;
    }

    if (addressInput.value.trim().length < 5) {
      addressErr.textContent = "Yetkazib berish manzilini kiriting.";
      valid = false;
    }

    if (!valid) return;

    const { total } = calculateCartTotals();
    const orderCode = `DEMO-${Math.floor(100000 + Math.random() * 900000)}`;

    form.classList.add("hidden");
    successBox.classList.remove("hidden");
    successBox.innerHTML = `
      <h4>Demo buyurtma qabul qilindi!</h4>
      <p><strong>Buyurtma raqami:</strong> ${orderCode}</p>
      <p><strong>Mijoz:</strong> ${nameInput.value.trim()} (${phoneInput.value.trim()})</p>
      <p><strong>Manzil:</strong> ${regionInput.value}, ${addressInput.value.trim()}</p>
      <p><strong>To‘lov usuli:</strong> ${paymentInput.value}</p>
      <p><strong>Jami summa:</strong> ${formatSom(total)}</p>
      <small>Haqiqiy moliyaviy to‘lov tizimi ulanmagan — buyurtma o‘quv/demo rejimida rasmiylashtirildi.</small>
      <button type="button" class="btn btn-primary btn-sm" id="finishDemoOrderBtn">Yopish</button>
    `;

    state.cart = [];
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateBadges();
    form.reset();

    document.getElementById("finishDemoOrderBtn").addEventListener("click", () => {
      closeModal("checkoutModal");
    });
  });
}

/* ==========================================================================
   Footer Ma'lumot Modallari va Scroll Animatsiyasi
   ========================================================================== */
const INFO_CONTENT = {
  about: {
    title: "Biz haqimizda",
    text: "SOG‘LOMLIK SARI YETAKLOVCHI — sportchilar, fitness ixlosmandlari va faol hayot tarafdorlari uchun zamonaviy sport aksessuarlari do‘koni."
  },
  contact: {
    title: "Aloqa ma’lumotlari",
    text: "Telefon: +998 (90) 123-45-67 | Email: info@soglomliksari.uz | Ish vaqti: Dushanba – Shanba, 09:00 – 20:00."
  },
  delivery: {
    title: "Yetkazib berish shartlari",
    text: "O‘zbekiston bo‘ylab kurerlik xizmati orqali yetkazib beriladi. 500 000 so‘mdan yuqori buyurtmalarga yetkazib berish bepul (demo shart)."
  },
  payment: {
    title: "To‘lov usullari (Demo)",
    text: "Sayt namoyish (demo) rejimida ishlaydi. Naqd, karta yoki Click/Payme variantlarini tanlab buyurtma oqimini sinab ko‘rishingiz mumkin."
  },
  returns: {
    title: "Mahsulotlarni qaytarish",
    text: "Ishlatilmagan, plombasi va qadog‘i saqlangan mahsulotlarni qabul qilingan kundan boshlab 7 kun ichida qaytarish yoki almashtirish mumkin."
  },
  privacy: {
    title: "Maxfiylik siyosati",
    text: "Savatcha va sevimlilar ma’lumotlari brauzeringizdagi localStorage xotirasida saqlanadi. Demo buyurtma shakli ma’lumotlari tashqi serverga yuborilmaydi."
  },
  terms: {
    title: "Foydalanish shartlari",
    text: "Katalogdagi narxlar, aksiyalar va mavjudlik ma’lumotlari namoyish maqsadida keltirilgan."
  },
  telegram: {
    title: "Telegram kanal (Demo)",
    text: "Yangi sport kolleksiyalari va aksiyalar haqida tezkor xabarlar: @soglomlik_sari_uz"
  },
  instagram: {
    title: "Instagram sahifa (Demo)",
    text: "Mashg‘ulot g‘oyalari va jihoz sharhlari: @soglomliksari.official"
  },
  youtube: {
    title: "YouTube kanal (Demo)",
    text: "Texnika, xavfsizlik va sport jihozlarini tanlash bo‘yicha video qo‘llanmalar."
  }
};

function initFooterModals() {
  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-info-modal");
      const info = INFO_CONTENT[key];
      if (!info) return;
      document.getElementById("infoModalTitle").textContent = info.title;
      document.getElementById("infoModalBody").innerHTML = `<p>${info.text}</p>`;
      openModal("infoModal");
    });
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Dasturni ishga tushirish
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  attachImageFallback(
    document.getElementById("heroMainImage"),
    "Sport zalida mashg‘ulot",
    "FITNESS"
  );
  attachImageFallback(
    document.getElementById("heroSecondaryImage"),
    "Yugurish krossovkalari",
    "RUNNING"
  );

  bindModalEvents();
  initNavbarAndSearch();
  renderCarousel();
  renderCategories();
  initFiltersAndSort();
  renderProducts();
  renderDealsSection();
  initCheckoutForm();
  initFooterModals();
  updateBadges();
  initScrollReveal();
});