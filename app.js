/* ============================================================
   طلای مشاهیر — ویترین، فیلتر، جست‌وجو، و اسکرول
   ============================================================ */

const products = [
  ["انگشتر «نی»",       "انگشتر",  "RING (1).jpg"],
  ["انگشتر «مه»",       "انگشتر",  "RING (2).jpg"],
  ["انگشتر «خاک»",      "انگشتر",  "RING (3).jpg"],
  ["انگشتر «سنگ»",      "انگشتر",  "RING (4).jpg"],
  ["انگشتر «ابر»",      "انگشتر",  "RING (5).jpg"],

  ["گردنبند «باران»",   "گردنبند", "necklace-01.jpg"],
  ["گردنبند «سایه»",    "گردنبند", "necklace-02.jpg"],
  ["گردنبند «نسیم»",    "گردنبند", "necklace-03.jpg"],
  ["گردنبند «دور»",     "گردنبند", "necklace-04.jpg"],
  ["گردنبند «کوچ»",     "گردنبند", "necklace-05.jpg"],

  ["دستبند «خط»",       "دستبند",  "bracelet-01.jpg"],
  ["دستبند «گره»",      "دستبند",  "bracelet-02.jpg"],
  ["دستبند «موج»",      "دستبند",  "bracelet-03.jpg"],
  ["دستبند «خم»",       "دستبند",  "bracelet-04.jpg"],
  ["دستبند «دایره»",    "دستبند",  "bracelet-05.jpg"],

  ["گوشواره «قطره»",    "گوشواره", "earring-01.jpg"],
  ["گوشواره «دانه»",    "گوشواره", "earring-02.jpg"],
  ["گوشواره «نور»",     "گوشواره", "earring-03.jpg"],
  ["گوشواره «برگ»",     "گوشواره", "earring-04.jpg"],
  ["گوشواره «باد»",     "گوشواره", "earring-05.jpg"]
];

const descriptions = [
  "دست‌ساز، ساده، ماندگار.",
  "طلا ۱۸ عیار، ساخت اهواز.",
  "یک خط، یک امضا.",
  "ساده، درست، برای تو.",
  "آرام و بی‌ادعا."
];

const grid         = document.querySelector("#product-grid");
const searchInput  = document.querySelector("#search-input");
const emptyMessage = document.querySelector("#empty-message");

let activeCategory = "همه";

/* ---------- Helpers ---------- */

function faDigits(value) {
  return Number(value).toLocaleString("fa-IR", {
    minimumIntegerDigits: 2,
    useGrouping: false
  });
}

function normalize(text) {
  return String(text)
    .toLocaleLowerCase("fa")
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/[\u200c\u200e\u200f\u064B-\u0652]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Render ---------- */

function renderProducts() {
  const query = normalize(searchInput.value);

  const visible = products.filter(([name, category]) => {
    const matchesCategory =
      activeCategory === "همه" || category === activeCategory;

    const haystack = normalize(`${name} ${category}`);
    return matchesCategory && haystack.includes(query);
  });

  grid.innerHTML = visible.map(([name, category, image], index) => `
    <article class="product" style="--i:${index % 8}">
      <figure class="product-media">
        <img src="images/products/${image}"
             alt="${name}"
             loading="lazy"
             onerror="this.style.opacity='0'">
      </figure>

      <div class="product-info">
        <span class="product-num">${faDigits(index + 1)}</span>
        <h3 class="product-name">${name}</h3>
        <p class="product-desc">${descriptions[index % descriptions.length]}</p>
        <a class="product-link"
           href="https://www.instagram.com/mashahirgold/"
           target="_blank" rel="noopener noreferrer">
          سفارش <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = visible.length > 0;
}

/* ---------- Filters ---------- */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

/* ---------- Search ---------- */

searchInput.addEventListener("input", renderProducts);

/* ---------- Reveal ---------- */

function setupReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Loader ---------- */

function hideLoader() {
  document.querySelector("#loader")?.classList.add("is-hidden");
}

/* ---------- Init ---------- */

renderProducts();
setupReveal();

window.addEventListener("load", () => {
  setTimeout(hideLoader, 600);
});

setTimeout(hideLoader, 3000);