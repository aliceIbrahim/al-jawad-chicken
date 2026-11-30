const menuData = [
  {
    id: "coal",
    name: "الفروج على الفحم",
    items: [
      { name: "فروج كامل على الفحم", price: 1300000, description: "فروج كامل مشوي على الفحم." ,image:"assets/فروج كامل على الفحم.jpg"},
      { name: "فروج نصف على الفحم", price: 650000, description: "نصف فروج مشوي على الفحم." ,image:"assets/فروج نصف على الفحم.jpg"},
      { name: "نصف فروج سفاين على الفحم", price: 750000, description: "نصف فروج سفاين على الفحم." }
    ]
  },
  {
    id: "sandwiches",
    name: "السندويشات",
    items: [
      { name: "ساندويش دجاج كبير", price: 450000, description: "ساندويش دجاج بحجم كبير." ,image:"assets/ساندويش دجاج كبير.jpg"},
      { name: "ساندويش دجاج صغير", price: 300000, description: "ساندويش دجاج بحجم صغير." },
      { name: "ساندويش طاووق كبير", price: 450000, description: "ساندويش طاووق بحجم كبير." },
      { name: "ساندويش طاووق صغير", price: 300000, description: "ساندويش طاووق بحجم صغير." },
      { name: "ساندويش بطاطا كبير", price: 200000, description: "ساندويش بطاطا بحجم كبير." }
    ]
  },
  {
    id: "meals",
    name: "الوجبات",
    items: [
      { name: "وجبة دجاج كبيرة", price: 650000, description: "وجبة دجاج بحجم كبير." ,image:"assets/وجبة دجاج كبيرة.jpg"},
      { name: "وجبة دجاج صغيرة", price: 450000, description: "وجبة دجاج بحجم صغير." },
      { name: "وجبة طاووق كبيرة", price: 650000, description: "وجبة طاووق بحجم كبير." },
      { name: "وجبة طاووق صغيرة", price: 450000, description: "وجبة طاووق بحجم صغير." },
      { name: "صحن طاووق", price: 600000, description: "صحن طاووق." }
    ]
  },
  {
    id: "sides-drinks",
    name: "البطاطا والمشروبات",
    items: [
      { name: "علبة بطاطا كبيرة", price: 450000, description: "بطاطا مقلية بحجم كبير." ,image:"assets/علبة بطاطا كبيرة.jpg"},
      { name: "علبة بطاطا صغيرة", price: 300000, description: "بطاطا مقلية بحجم صغير." },
      { name: "فتوش", price: 350000, description: "فتوش طازج." },
      { name: "حمص", price: 200000, description: "حمص." },
      { name: "مرطبات كبير", price: 170000, description: "مشروب غازي كبير." },
      { name: "مرطبات صغير", price: 100000, description: "مشروب غازي صغير." },
      { name: "لبن", price: 100000, description: "لبن." }
    ]
  }
];

const categoryNav = document.querySelector("#categoryNav");
const menuContent = document.querySelector("#menuContent");

function formatPrice(price) {
  return new Intl.NumberFormat("en-US").format(price);
}

function createCategoryTabs() {
  categoryNav.innerHTML = menuData.map((category, index) => `
    <button
      class="category-tab ${index === 0 ? "active" : ""}"
      type="button"
      data-target="${category.id}">
      ${category.name}
    </button>
  `).join("");
}

function createItemCard(item) {
  const imageMarkup = item.image
    ? `<img src="${item.image}" alt="${item.name}" loading="lazy">`
    : `<div class="item-image" aria-hidden="true"></div>`;

  return `
    <article class="item-card">
      ${imageMarkup}
      <div class="item-info">
        <div>
          <h3 class="item-name">${item.name}</h3>
          ${item.description ? `<p class="item-description">${item.description}</p>` : ""}
        </div>
        <div class="price">
          <span>${formatPrice(item.price)}</span>
          <small>ل.ل</small>
        </div>
      </div>
    </article>
  `;
}

function createMenu() {
  menuContent.innerHTML = menuData.map(category => `
    <section class="menu-category" id="${category.id}">
      <div class="category-heading">
        <h2>${category.name}</h2>
        <span class="category-count">${category.items.length} أصناف</span>
      </div>
      <div class="item-grid">
        ${category.items.map(createItemCard).join("")}
      </div>
    </section>
  `).join("");
}

function setupCategoryNavigation() {
  const tabs = [...document.querySelectorAll(".category-tab")];
  const sections = [...document.querySelectorAll(".menu-category")];

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const section = document.getElementById(tab.dataset.target);
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.target === visible.target.id);
    });

    const activeTab = tabs.find(tab => tab.classList.contains("active"));
    activeTab?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, {
    rootMargin: "-150px 0px -55% 0px",
    threshold: [0.1, 0.35, 0.6]
  });

  sections.forEach(section => observer.observe(section));
}

createCategoryTabs();
createMenu();
setupCategoryNavigation();

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const metaThemeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#08090a" : "#f6f7f9");
  }

  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    setTheme(savedTheme);
} else {
    setTheme("dark");
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
});