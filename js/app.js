/* مقهى البن اليمني — منطق المتجر وبياناته */

"use strict";

/* ---------- بيانات المنتجات ---------- */
const IMG = (id) => `https://images.unsplash.com/${id}?q=80&w=1000&auto=format&fit=crop`;

const PRODUCTS = [
  {
    id: 1,
    name: "البن اليمني الحرازي",
    category: "بن فاخر",
    price: 7800,
    oldPrice: 9200,
    rating: 4.9,
    reviews: 214,
    bestSeller: true,
    origin: "جبال حراز — محافظة صنعاء",
    roast: "تحميص متوسط",
    short: "بن جبلي فاخر من مدرجات حراز الشاهقة، بنكهة غنية تجمع الشوكولاتة والتوابل.",
    description: "يأتي البن الحرازي من مدرجات حجرية شاهقة في جبال حراز غرب صنعاء، حيث تنضج الثمار ببطء في هواء جبلي نقي، ثم تُقطف يدوياً وتُجفّف كاملة تحت الشمس. يمنحك فنجاناً متوازناً غنياً بنكهات الشوكولاتة الداكنة والبهارات الدافئة مع حلاوة طبيعية ولمسة فاكهية خفيفة، وهو خيار مثالي للمجالس والضيافة الرفيعة.",
    images: [IMG("photo-1447933601403-0c6688de566e"), IMG("photo-1495474472287-4d71bcdd2085"), IMG("photo-1512568400610-62da28bc8a13")]
  },
  {
    id: 2,
    name: "البن اليمني المطري",
    category: "بن فاخر",
    price: 7200,
    oldPrice: null,
    rating: 4.8,
    reviews: 167,
    bestSeller: true,
    origin: "بني مطر — محافظة صنعاء",
    roast: "تحميص متوسط",
    short: "بن أصيل من بني مطر بمذاق ناعم متوازن وعبق يفوح مع أول رشفة.",
    description: "من مزارع بني مطر الجبلية يأتينا هذا البن المميز بمذاقه الناعم المتوازن وحموضته الخفيفة المنعشة. تُجفّف ثماره طبيعياً فتحتفظ بحلاوتها، وتظهر في الفنجان نكهات العسل والفواكه المجففة مع نهاية نظيفة طويلة. مناسب للقهوة العربية والتحضير اليومي على حد سواء.",
    images: [IMG("photo-1498804103079-a6351b050096"), IMG("photo-1459755486867-b55449bb39ff"), IMG("photo-1495774856032-8b90bbb32b32")]
  },
  {
    id: 3,
    name: "البن اليمني الخولاني",
    category: "بن فاخر",
    price: 6900,
    oldPrice: null,
    rating: 4.7,
    reviews: 132,
    bestSeller: false,
    origin: "خولان — محافظة صعدة",
    roast: "تحميص متوسط إلى داكن",
    short: "بن خولاني قوي الشخصية بنكهات ترابية وتوابل دافئة وقوام ممتلئ.",
    description: "يُزرع البن الخولاني في مرتفعات خولان شمال اليمن، ويشتهر بقوامه الممتلئ ونكهاته العميقة التي تجمع التوابل الدافئة والكاكاو ولمحة ترابية أصيلة. خيار محبي القهوة القوية التي تترك أثراً واضحاً في الفنجان، ويتألق خصوصاً في التحضير على الطريقة العربية التقليدية.",
    images: [IMG("photo-1514432324607-a09d9b4aefdd"), IMG("photo-1611854779393-1b2da9d400fe"), IMG("photo-1559496417-e7f25cb247f3")]
  },
  {
    id: 4,
    name: "البن اليمني الإسماعيلي",
    category: "بن فاخر",
    price: 7500,
    oldPrice: 8800,
    rating: 4.8,
    reviews: 149,
    bestSeller: false,
    origin: "إسماعيل — محافظة ذمار",
    roast: "تحميص متوسط",
    short: "بن راقٍ من مرتفعات إسماعيل بحلاوة طبيعية ونكهات فاكهية أنيقة.",
    description: "من مرتفعات إسماعيل في محافظة ذمار يأتينا بن راقٍ يتميز بحلاوته الطبيعية ونكهاته الفاكهية الأنيقة التي تذكّر بالتمر والزبيب، مع قوام حريري ونهاية عطرية طويلة. تُفرز حبوبه بعناية فائقة ليصلك في أفضل حالاته، وهو هدية مثالية لعشاق القهوة الفاخرة.",
    images: [IMG("photo-1509042239860-f550ce710b93"), IMG("photo-1511920170033-f8396924c348"), IMG("photo-1572442388796-11668a67e53d")]
  },
  {
    id: 5,
    name: "القهوة اليمنية المطحونة",
    category: "قهوة مطحونة",
    price: 4200,
    oldPrice: null,
    rating: 4.6,
    reviews: 286,
    bestSeller: true,
    origin: "خلطة من مزارع يمنية مختارة",
    roast: "تحميص متوسط — مطحونة جاهزة",
    short: "قهوة مطحونة طازجة جاهزة للتحضير مباشرة، بمذاق يومي متوازن وسعر مناسب.",
    description: "قهوة يمنية مطحونة بدرجة مناسبة للتحضير العربي والتركي، تُطحن عند الطلب من حبوب مختارة من عدة مزارع يمنية لتحافظ على عبقها. مذاق متوازن يناسب الاستهلاك اليومي في البيت والمكتب، مع تغليف محكم يحفظ النكهة حتى آخر ملعقة.",
    images: [IMG("photo-1497515114629-f71d768fd07c"), IMG("photo-1524350876685-274059332603"), IMG("photo-1517701550927-30cf4ba1dba5")]
  },
  {
    id: 6,
    name: "القهوة اليمنية المختصة",
    category: "قهوة مختصة",
    price: 9500,
    oldPrice: 11500,
    rating: 4.9,
    reviews: 98,
    bestSeller: true,
    origin: "محصول موسمي محدود — حراز ومطر",
    roast: "تحميص خفيف إلى متوسط",
    short: "محصول موسمي محدود بأعلى درجات الفرز، لتجربة قهوة مختصة استثنائية.",
    description: "أفخر ما نقدمه: محصول موسمي محدود يُختار من أفضل ثمار الموسم في حراز وبني مطر، ويُفرز حبةً حبة، ثم يُحمّص تحميصاً مدروساً يبرز تعقيد نكهاته من الياسمين والحمضيات إلى الشوكولاتة والحلاوة العسلية. كمية محدودة في كل موسم، وتجربة تليق بأصحاب الذوق الرفيع وطرق التقطير اليدوي.",
    images: [IMG("photo-1522992319-0365e5f11656"), IMG("photo-1442550528053-c431ecb55509"), IMG("photo-1504630083234-14187a9df0f5")]
  },
  {
    id: 7,
    name: "خلطة المخا الأصيلة",
    category: "خلطات يمنية",
    price: 5800,
    oldPrice: null,
    rating: 4.7,
    reviews: 176,
    bestSeller: false,
    origin: "خلطة مستوحاة من ميناء المخا التاريخي",
    roast: "تحميص متوسط إلى داكن",
    short: "خلطة متوازنة تستحضر عراقة ميناء المخا، غنية بالشوكولاتة والتوابل.",
    description: "خلطة صممناها استحضاراً لعراقة ميناء المخا الذي حمل اسم البن اليمني إلى العالم، تجمع حبوباً من عدة مناطق يمنية بنسب مدروسة لتمنحك فنجاناً غنياً بنكهات الشوكولاتة والتوابل الدافئة وقواماً ممتلئاً ونهاية حلوة. رفيق مثالي لأمسيات المجالس والضيوف.",
    images: [IMG("photo-1461023058943-07fcbe16d735"), IMG("photo-1554118811-1e0d58224f24"), IMG("photo-1501339847302-ac426a4a7cbb")]
  },
  {
    id: 8,
    name: "بن يمني محمّص داكن",
    category: "قهوة مختصة",
    price: 6400,
    oldPrice: null,
    rating: 4.6,
    reviews: 87,
    bestSeller: false,
    origin: "حبوب يمنية مختارة",
    roast: "تحميص داكن",
    short: "تحميص داكن جريء لقوام كثيف ونكهة قوية تناسب الإسبريسو والحليب.",
    description: "لمن يعشق القهوة القوية: حبوب يمنية مختارة تُحمّص تحميصاً داكناً يمنحها قواماً كثيفاً ونكهات الكاكاو المحمّص والمكسرات مع مرارة متوازنة لا تطغى. مثالية لتحضير الإسبريسو والمشروبات بالحليب، وتمنحك كوباً غنياً يوقظ الحواس.",
    images: [IMG("photo-1611854779393-1b2da9d400fe"), IMG("photo-1514432324607-a09d9b4aefdd"), IMG("photo-1495774856032-8b90bbb32b32")]
  },
  {
    id: 9,
    name: "قهوة يمنية بالهيل",
    category: "خلطات يمنية",
    price: 5200,
    oldPrice: 6200,
    rating: 4.5,
    reviews: 203,
    bestSeller: false,
    origin: "قهوة مطحونة مع هيل طبيعي",
    roast: "تحميص متوسط — مطحونة مع الهيل",
    short: "قهوة عربية مطحونة مع الهيل الطبيعي، عبق المجالس الأصيل جاهز في دقائق.",
    description: "قهوة يمنية مطحونة ممزوجة بالهيل الطبيعي بنسب متوازنة تمنحك عبق المجالس العربية الأصيل دون عناء التحضير. يكفي أن تغليها على نار هادئة لتفوح رائحة الهيل والبن في المكان، وتُقدّم مع التمر كما جرت العادة في الضيافة اليمنية الكريمة.",
    images: [IMG("photo-1572442388796-11668a67e53d"), IMG("photo-1511920170033-f8396924c348"), IMG("photo-1509042239860-f550ce710b93")]
  },
  {
    id: 10,
    name: "قشر البن اليمني",
    category: "خلطات يمنية",
    price: 3500,
    oldPrice: null,
    rating: 4.4,
    reviews: 64,
    bestSeller: false,
    origin: "قشر ثمار البن المجففة طبيعياً",
    roast: "مجفف طبيعياً — جاهز للغلي",
    short: "مشروب القشر التراثي الشهير بنكهة فاكهية خفيفة ومنعشة بعد الوجبات.",
    description: "قشر البن هو المشروب التراثي المحبوب في اليمن، يُحضّر بغلي قشر ثمار البن المجففة طبيعياً، وغالباً ما يُنكّه بالزنجبيل أو القرفة. نكهته فاكهية خفيفة منعشة، ويُقدّم عادة بعد الوجبات وفي الجلسات العائلية. قشرنا مختار من ثمار ناضجة ومجفف بعناية ليمنحك مذاقاً نقياً أصيلاً.",
    images: [IMG("photo-1517701550927-30cf4ba1dba5"), IMG("photo-1524350876685-274059332603"), IMG("photo-1447933601403-0c6688de566e")]
  }
];

const WEIGHTS = [
  { id: "250", label: "250 غراماً", factor: 1 },
  { id: "500", label: "500 غرام", factor: 1.9 },
  { id: "1000", label: "1 كيلوغرام", factor: 3.6 }
];

const GOVERNORATES = [
  "أمانة العاصمة", "صنعاء", "عدن", "تعز", "الحديدة", "إب", "ذمار", "حجة",
  "المحويت", "ريمة", "عمران", "صعدة", "الجوف", "مأرب", "البيضاء", "الضالع",
  "لحج", "أبين", "شبوة", "حضرموت", "المهرة", "سقطرى"
];

const DELIVERY_FEE = 1500;
const FREE_DELIVERY_FROM = 30000;
const CART_STORAGE_KEY = "yemeniCoffeeCart";

/* ---------- أدوات مساعدة ---------- */
const $ = (id) => document.getElementById(id);

function formatPrice(value) {
  const rounded = Math.round(value);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function priceWithCurrency(value) {
  return `${formatPrice(value)} ريال يمني`;
}

function weightById(weightId) {
  return WEIGHTS.find((w) => w.id === String(weightId)) || WEIGHTS[0];
}

function priceFor(product, weightId) {
  const raw = product.price * weightById(weightId).factor;
  return Math.round(raw / 50) * 50;
}

function oldPriceFor(product, weightId) {
  if (!product.oldPrice) return null;
  const raw = product.oldPrice * weightById(weightId).factor;
  return Math.round(raw / 50) * 50;
}

function productById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function starsHtml(rating) {
  const full = Math.round(rating);
  let stars = "";
  for (let i = 1; i <= 5; i += 1) stars += i <= full ? "★" : "☆";
  return `<span class="stars" aria-hidden="true">${stars}</span>`;
}

function normalizeArabic(text) {
  return String(text)
    .replace(/[\u064B-\u0652]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim()
    .toLowerCase();
}

/* ---------- التنبيهات ---------- */
function toast(message, type = "success") {
  const wrap = $("toast-wrap");
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  wrap.appendChild(el);
  window.setTimeout(() => {
    el.remove();
  }, 3600);
}

/* ---------- السلة ---------- */
let cart = loadCart();

function loadCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => productById(item.productId) && weightById(item.weight) && item.qty > 0
    );
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    /* التخزين غير متاح في هذا المتصفح */
  }
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = productById(item.productId);
    return sum + priceFor(product, item.weight) * item.qty;
  }, 0);
}

function deliveryFee(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

function updateCartBadge() {
  $("cart-count").textContent = String(cartCount());
}

function addToCart(productId, weightId = "250", qty = 1) {
  const product = productById(productId);
  if (!product) return;
  const existing = cart.find(
    (item) => item.productId === product.id && item.weight === String(weightId)
  );
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId: product.id, weight: String(weightId), qty });
  }
  saveCart();
  updateCartBadge();
  toast(`تمت إضافة «${product.name}» (${weightById(weightId).label}) إلى سلة المشتريات.`);
}

/* ---------- بطاقة منتج ---------- */
function productCardHtml(product) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;
  return `
    <article class="product-card">
      <a class="product-media" href="#/product/${product.id}" aria-label="عرض تفاصيل ${escapeHtml(product.name)}">
        <img src="${product.images[0]}" alt="صورة ${escapeHtml(product.name)}" loading="lazy">
        ${discount ? `<span class="discount-badge">خصم ${discount}٪</span>` : ""}
      </a>
      <div class="product-body">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <h3 class="product-name"><a href="#/product/${product.id}">${escapeHtml(product.name)}</a></h3>
        <p class="product-desc">${escapeHtml(product.short)}</p>
        <div class="product-rating">
          ${starsHtml(product.rating)}
          <span>${product.rating.toFixed(1)} (${product.reviews} تقييماً)</span>
        </div>
        <div class="product-price-row">
          <span class="price">${formatPrice(product.price)} <small>ريال يمني / 250 غراماً</small></span>
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn btn-gold btn-small" type="button" data-action="add-to-cart" data-id="${product.id}">أضف إلى السلة</button>
          <a class="btn btn-outline btn-small" href="#/product/${product.id}">التفاصيل</a>
        </div>
      </div>
    </article>`;
}

function renderGrid(elementId, products) {
  $(elementId).innerHTML = products.map(productCardHtml).join("");
}

/* ---------- الصفحة الرئيسية ---------- */
function renderHome() {
  renderGrid("best-sellers", PRODUCTS.filter((p) => p.bestSeller).slice(0, 4));
  renderGrid("offers-grid", PRODUCTS.filter((p) => p.oldPrice).slice(0, 4));
}

/* ---------- المتجر: بحث وتصفية وفرز ---------- */
let activeCategory = "الكل";

function renderCategories() {
  const categories = ["الكل", ...new Set(PRODUCTS.map((p) => p.category))];
  $("category-chips").innerHTML = categories
    .map(
      (cat) =>
        `<button class="chip${cat === activeCategory ? " active" : ""}" type="button" data-action="category" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
    )
    .join("");
}

function renderShop() {
  const query = normalizeArabic($("search-input").value);
  const sort = $("sort-select").value;

  let results = PRODUCTS.filter((product) => {
    const inCategory = activeCategory === "الكل" || product.category === activeCategory;
    const haystack = normalizeArabic(
      `${product.name} ${product.category} ${product.short} ${product.origin}`
    );
    return inCategory && (query === "" || haystack.includes(query));
  });

  if (sort === "price-asc") results = [...results].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results = [...results].sort((a, b) => b.price - a.price);
  if (sort === "rating-desc") results = [...results].sort((a, b) => b.rating - a.rating);

  renderGrid("shop-grid", results);
  $("shop-empty").hidden = results.length > 0;
  $("shop-grid").hidden = results.length === 0;
  $("results-count").textContent =
    results.length === PRODUCTS.length
      ? `يتم عرض جميع منتجاتنا وعددها ${PRODUCTS.length} من المنتجات.`
      : `يتم عرض ${results.length} من أصل ${PRODUCTS.length} من المنتجات.`;
  renderCategories();
}

/* ---------- تفاصيل المنتج ---------- */
let currentProductId = null;
let selectedWeight = "250";
let detailQty = 1;

function renderProduct(productId) {
  const product = productById(productId);
  if (!product) {
    window.location.hash = "#/shop";
    toast("المنتج المطلوب غير موجود، وتم تحويلك إلى المتجر.", "error");
    return;
  }
  currentProductId = product.id;
  selectedWeight = "250";
  detailQty = 1;
  $("breadcrumb-product").textContent = product.name;

  const thumbs = product.images
    .map(
      (src, index) => `
        <button type="button" data-action="thumb" data-index="${index}" class="${index === 0 ? "active" : ""}" aria-label="عرض الصورة رقم ${index + 1} من صور ${escapeHtml(product.name)}">
          <img src="${src}" alt="صورة إضافية لمنتج ${escapeHtml(product.name)}" loading="lazy">
        </button>`
    )
    .join("");

  const weightButtons = WEIGHTS.map(
    (w) =>
      `<button type="button" class="weight-option${w.id === selectedWeight ? " active" : ""}" data-action="weight" data-weight="${w.id}">${w.label}</button>`
    ).join("");

  $("product-detail").innerHTML = `
    <div class="product-detail-layout">
      <div class="gallery">
        <div class="gallery-main">
          <img id="gallery-main-img" src="${product.images[0]}" alt="صورة ${escapeHtml(product.name)}">
        </div>
        <div class="gallery-thumbs">${thumbs}</div>
      </div>
      <div class="detail-info">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="product-rating">
          ${starsHtml(product.rating)}
          <span>${product.rating.toFixed(1)} من 5 — بناءً على ${product.reviews} تقييماً من عملائنا</span>
        </div>
        <div class="detail-price">
          <span class="price" id="detail-price">${priceWithCurrency(priceFor(product, selectedWeight))}</span>
          ${product.oldPrice ? `<span class="old-price" id="detail-old-price">${priceWithCurrency(oldPriceFor(product, selectedWeight))}</span>` : ""}
        </div>
        <p class="detail-desc">${escapeHtml(product.description)}</p>
        <ul class="detail-meta">
          <li><strong>المنشأ:</strong> ${escapeHtml(product.origin)}</li>
          <li><strong>درجة التحميص:</strong> ${escapeHtml(product.roast)}</li>
          <li><strong>التغليف:</strong> كيس محكم الإغلاق يحفظ العطر والنكهة</li>
          <li><strong>التوصيل:</strong> لجميع المحافظات، ومجاني للطلبات من ${formatPrice(FREE_DELIVERY_FROM)} ريال يمني فأكثر</li>
        </ul>
        <div class="option-group">
          <span>اختر الوزن</span>
          <div class="weight-options">${weightButtons}</div>
        </div>
        <div class="qty-row">
          <span><strong>الكمية</strong></span>
          <div class="qty-control">
            <button type="button" data-action="detail-dec" aria-label="تقليل الكمية">−</button>
            <span class="qty-value" id="detail-qty-value">1</span>
            <button type="button" data-action="detail-inc" aria-label="زيادة الكمية">+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-gold btn-large" type="button" data-action="detail-add">أضف إلى السلة</button>
          <a class="btn btn-outline btn-large" href="#/cart">الذهاب إلى السلة</a>
        </div>
      </div>
    </div>`;

  const similar = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const fill = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  renderGrid("similar-grid", [...similar, ...fill].slice(0, 3));
}

function refreshDetailPrice() {
  const product = productById(currentProductId);
  if (!product) return;
  $("detail-price").textContent = priceWithCurrency(priceFor(product, selectedWeight));
  const oldEl = $("detail-old-price");
  if (oldEl && product.oldPrice) {
    oldEl.textContent = priceWithCurrency(oldPriceFor(product, selectedWeight));
  }
  document.querySelectorAll(".weight-option").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.weight === selectedWeight);
  });
}

/* ---------- عرض السلة ---------- */
function summaryHtml(includeItems) {
  const subtotal = cartSubtotal();
  const fee = deliveryFee(subtotal);
  const total = subtotal + fee;
  const remaining = FREE_DELIVERY_FROM - subtotal;

  let itemsHtml = "";
  if (includeItems) {
    itemsHtml = cart
      .map((item) => {
        const product = productById(item.productId);
        const lineTotal = priceFor(product, item.weight) * item.qty;
        return `<div class="summary-item-line">
            <span>${escapeHtml(product.name)} — ${weightById(item.weight).label} × ${item.qty}</span>
            <span>${priceWithCurrency(lineTotal)}</span>
          </div>`;
      })
      .join("");
  }

  return `
    <div class="summary-lines">
      ${itemsHtml}
      <div class="summary-line"><span>المجموع الفرعي</span><span>${priceWithCurrency(subtotal)}</span></div>
      <div class="summary-line"><span>رسوم التوصيل</span>${
        fee === 0
          ? '<span class="free">مجاني</span>'
          : `<span>${priceWithCurrency(fee)}</span>`
      }</div>
      ${
        fee > 0 && remaining > 0
          ? `<p class="summary-note">أضف منتجات بقيمة ${priceWithCurrency(remaining)} إضافية لتحصل على توصيل مجاني.</p>`
          : ""
      }
      <div class="summary-total"><span>الإجمالي المستحق عند الاستلام</span><span>${priceWithCurrency(total)}</span></div>
    </div>`;
}

function renderCart() {
  const isEmpty = cart.length === 0;
  $("cart-empty").hidden = !isEmpty;
  $("cart-layout").hidden = isEmpty;
  if (isEmpty) return;

  $("cart-items").innerHTML = cart
    .map((item) => {
      const product = productById(item.productId);
      const unitPrice = priceFor(product, item.weight);
      return `
      <article class="cart-item">
        <a href="#/product/${product.id}" aria-label="عرض تفاصيل ${escapeHtml(product.name)}">
          <img src="${product.images[0]}" alt="صورة ${escapeHtml(product.name)}" loading="lazy">
        </a>
        <div>
          <h3><a href="#/product/${product.id}">${escapeHtml(product.name)}</a></h3>
          <p class="item-meta">الوزن: ${weightById(item.weight).label} — سعر الوحدة: ${priceWithCurrency(unitPrice)}</p>
          <div class="qty-control">
            <button type="button" data-action="cart-dec" data-id="${product.id}" data-weight="${item.weight}" aria-label="تقليل كمية ${escapeHtml(product.name)}">−</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" data-action="cart-inc" data-id="${product.id}" data-weight="${item.weight}" aria-label="زيادة كمية ${escapeHtml(product.name)}">+</button>
          </div>
        </div>
        <div class="cart-item-side">
          <span class="item-total">${priceWithCurrency(unitPrice * item.qty)}</span>
          <button class="remove-btn" type="button" data-action="cart-remove" data-id="${product.id}" data-weight="${item.weight}">حذف من السلة</button>
        </div>
      </article>`;
    })
    .join("");

  $("cart-summary").innerHTML = summaryHtml(false);
}

function changeCartQty(productId, weightId, delta) {
  const item = cart.find(
    (i) => i.productId === Number(productId) && i.weight === String(weightId)
  );
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i !== item);
    toast("تم حذف المنتج من سلة المشتريات.");
  }
  saveCart();
  updateCartBadge();
  renderCart();
}

function removeCartItem(productId, weightId) {
  const product = productById(productId);
  cart = cart.filter(
    (i) => !(i.productId === Number(productId) && i.weight === String(weightId))
  );
  saveCart();
  updateCartBadge();
  renderCart();
  toast(`تم حذف «${product ? product.name : "المنتج"}» من سلة المشتريات.`);
}

/* ---------- إتمام الطلب ---------- */
let orderJustPlaced = false;

function renderCheckout() {
  const isEmpty = cart.length === 0;
  $("order-success").hidden = !orderJustPlaced;
  $("checkout-layout").hidden = isEmpty || orderJustPlaced;
  $("checkout-empty").hidden = !isEmpty || orderJustPlaced;
  if (!isEmpty) {
    $("checkout-summary").innerHTML = summaryHtml(true);
  }
}

function setFieldError(inputId, errorId, message) {
  const input = $(inputId);
  const errorEl = $(errorId);
  if (message) {
    errorEl.textContent = message;
    input.classList.add("invalid");
    return false;
  }
  errorEl.textContent = "";
  input.classList.remove("invalid");
  return true;
}

function normalizePhone(value) {
  const western = value.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  return western.replace(/[\s\-()]/g, "");
}

function isValidYemeniPhone(value) {
  return /^(\+967|00967|967)?7[01378]\d{7}$/.test(normalizePhone(value));
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  if (cart.length === 0) {
    toast("سلتك فارغة؛ أضف منتجاً واحداً على الأقل قبل إتمام الطلب.", "error");
    renderCheckout();
    return;
  }

  const name = $("field-name").value.trim();
  const phone = $("field-phone").value.trim();
  const governorate = $("field-governorate").value;
  const city = $("field-city").value.trim();
  const address = $("field-address").value.trim();

  const checks = [
    setFieldError("field-name", "error-name",
      name.length >= 3 ? "" : "يرجى إدخال اسمك الكامل."),
    setFieldError("field-phone", "error-phone",
      isValidYemeniPhone(phone) ? "" : "يرجى إدخال رقم هاتف يمني صحيح من تسعة أرقام يبدأ بالرقم سبعة."),
    setFieldError("field-governorate", "error-governorate",
      governorate ? "" : "يرجى اختيار المحافظة."),
    setFieldError("field-city", "error-city",
      city.length >= 2 ? "" : "يرجى إدخال المدينة أو المنطقة."),
    setFieldError("field-address", "error-address",
      address.length >= 6 ? "" : "يرجى إدخال عنوان تفصيلي واضح يسهّل الوصول إليك.")
  ];

  if (checks.includes(false)) {
    toast("يرجى تصحيح الحقول المميزة بالأحمر ثم إعادة المحاولة.", "error");
    const firstInvalid = document.querySelector(".checkout-form .invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const subtotal = cartSubtotal();
  const total = subtotal + deliveryFee(subtotal);
  const orderNumber = String(Date.now()).slice(-8);

  $("order-success-text").innerHTML =
    `شكراً لك يا <strong>${escapeHtml(name)}</strong>، تم استلام طلبك التجريبي برقم <strong>${orderNumber}</strong> ` +
    `بقيمة إجمالية <strong>${priceWithCurrency(total)}</strong> تُدفع نقداً عند الاستلام في محافظة ${escapeHtml(governorate)} — ${escapeHtml(city)}. ` +
    `سنتواصل معك على رقمك <strong dir="ltr">${escapeHtml(normalizePhone(phone))}</strong> لتأكيد الطلب وترتيب التوصيل.`;

  cart = [];
  saveCart();
  updateCartBadge();
  orderJustPlaced = true;
  $("checkout-form").reset();
  renderCheckout();
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast("تم تأكيد طلبك بنجاح. شكراً لتسوّقك من مقهى البن اليمني.");
}

/* ---------- نموذج التواصل ---------- */
function handleContactSubmit(event) {
  event.preventDefault();
  const name = $("contact-name").value.trim();
  const email = $("contact-email").value.trim();
  const subject = $("contact-subject").value.trim();
  const message = $("contact-message").value.trim();

  const checks = [
    setFieldError("contact-name", "error-contact-name",
      name.length >= 3 ? "" : "يرجى إدخال اسمك الكامل."),
    setFieldError("contact-email", "error-contact-email",
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "يرجى إدخال بريد إلكتروني صحيح."),
    setFieldError("contact-subject", "error-contact-subject",
      subject.length >= 3 ? "" : "يرجى إدخال موضوع الرسالة."),
    setFieldError("contact-message", "error-contact-message",
      message.length >= 10 ? "" : "يرجى كتابة رسالة لا تقل عن عشرة أحرف.")
  ];

  if (checks.includes(false)) {
    toast("يرجى تصحيح الحقول المميزة بالأحمر ثم إعادة المحاولة.", "error");
    const firstInvalid = document.querySelector(".contact-form .invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  $("contact-form").reset();
  toast(`شكراً لك يا ${name}، تم إرسال رسالتك بنجاح وسنرد عليك قريباً.`);
}

/* ---------- التوجيه بين العروض ---------- */
const VIEWS = ["home", "shop", "product", "cart", "checkout", "about", "contact"];

function router() {
  const hash = window.location.hash || "#/home";
  const parts = hash.replace(/^#\//, "").split("/");
  let view = parts[0] || "home";
  if (!VIEWS.includes(view)) view = "home";

  if (view !== "checkout") orderJustPlaced = false;

  VIEWS.forEach((name) => {
    $(`view-${name}`).hidden = name !== view;
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === view);
  });

  closeMenu();

  if (view === "shop") renderShop();
  if (view === "product") renderProduct(parts[1]);
  if (view === "cart") renderCart();
  if (view === "checkout") renderCheckout();

  window.scrollTo({ top: 0 });
}

/* ---------- قائمة الهاتف ---------- */
function closeMenu() {
  $("main-nav").classList.remove("open");
  $("menu-toggle").setAttribute("aria-expanded", "false");
  $("menu-toggle").setAttribute("aria-label", "فتح قائمة التنقل");
}

function toggleMenu() {
  const nav = $("main-nav");
  const isOpen = nav.classList.toggle("open");
  $("menu-toggle").setAttribute("aria-expanded", String(isOpen));
  $("menu-toggle").setAttribute("aria-label", isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل");
}

/* ---------- معالجة النقرات العامة ---------- */
function handleDocumentClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "add-to-cart") {
    addToCart(Number(target.dataset.id), "250", 1);
  } else if (action === "category") {
    activeCategory = target.dataset.category;
    renderShop();
  } else if (action === "reset-filters") {
    activeCategory = "الكل";
    $("search-input").value = "";
    $("sort-select").value = "default";
    renderShop();
  } else if (action === "clear-cart") {
    cart = [];
    saveCart();
    updateCartBadge();
    renderCart();
    toast("تم إفراغ سلة المشتريات بالكامل.");
  } else if (action === "cart-inc") {
    changeCartQty(target.dataset.id, target.dataset.weight, 1);
  } else if (action === "cart-dec") {
    changeCartQty(target.dataset.id, target.dataset.weight, -1);
  } else if (action === "cart-remove") {
    removeCartItem(target.dataset.id, target.dataset.weight);
  } else if (action === "weight") {
    selectedWeight = target.dataset.weight;
    refreshDetailPrice();
  } else if (action === "thumb") {
    const product = productById(currentProductId);
    if (!product) return;
    const index = Number(target.dataset.index);
    $("gallery-main-img").src = product.images[index];
    document.querySelectorAll(".gallery-thumbs button").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
    });
  } else if (action === "detail-inc") {
    detailQty = Math.min(detailQty + 1, 99);
    $("detail-qty-value").textContent = String(detailQty);
  } else if (action === "detail-dec") {
    detailQty = Math.max(detailQty - 1, 1);
    $("detail-qty-value").textContent = String(detailQty);
  } else if (action === "detail-add") {
    if (currentProductId) addToCart(currentProductId, selectedWeight, detailQty);
  } else if (action === "social") {
    toast(
      `صفحة «${target.dataset.name}» تجريبية في هذا العرض؛ يمكنك مراسلتنا عبر نموذج «اتصل بنا» وسنرد عليك قريباً.`,
      "success"
    );
  }
}

/* ---------- التهيئة ---------- */
function init() {
  const governorateSelect = $("field-governorate");
  GOVERNORATES.forEach((gov) => {
    const option = document.createElement("option");
    option.value = gov;
    option.textContent = gov;
    governorateSelect.appendChild(option);
  });

  renderHome();
  updateCartBadge();

  $("menu-toggle").addEventListener("click", toggleMenu);
  document.addEventListener("click", handleDocumentClick);
  $("search-input").addEventListener("input", renderShop);
  $("sort-select").addEventListener("change", renderShop);
  $("checkout-form").addEventListener("submit", handleCheckoutSubmit);
  $("contact-form").addEventListener("submit", handleContactSubmit);

  document.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("invalid"));
  });

  window.addEventListener("hashchange", router);
  router();
}

document.addEventListener("DOMContentLoaded", init);
