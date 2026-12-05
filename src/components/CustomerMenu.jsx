import { useEffect, useMemo, useState } from 'react';
import { categories, initialMenuItems, formatPrice } from '../data/menuData.js';

function Header({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <button id="themeToggle" className="theme-toggle" aria-label="Toggle theme" onClick={onToggleTheme}>
        <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
      </button>
      <a className="brand" href="#/" aria-label="فروج الجواد">
        <img src={`${import.meta.env.BASE_URL}assets/logo.jpg`} alt="فروج الجواد - Al-Jawad Chicken" />
        <div className="brand-copy"><strong>فروج الجواد</strong><span>Al-Jawad Chicken</span></div>
      </a>
      <a className="phone-button" href="tel:+96179369988" aria-label="اتصل بنا"><span>☎</span><span className="phone-text">79 369 988</span></a>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero" aria-label="Al-Jawad Chicken">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="eyebrow">AL-JAWAD CHICKEN</span>
        <h1>فروج الجواد</h1>
        <p>طعم على أصوله، من الفروج إلى السندويشات.</p>
        <a className="hero-cta" href="#menu" onClick={event => { event.preventDefault(); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }}>The menu<span>↓</span></a>
      </div>
    </section>
  );
}

function CategoryNavigation({ activeCategory, onSelect }) {
  return <nav className="category-nav" aria-label="أقسام المنيو" id="categoryNav">
    {categories.map((category) => <button key={category.id} className={`category-tab ${activeCategory === category.id ? 'active' : ''}`} data-category={category.id} type="button" onClick={() => onSelect(category.id)}>{category.name}</button>)}
  </nav>;
}

function MenuItemCard({ item }) {
  const imageUrl = item.image ? `${import.meta.env.BASE_URL}${item.image.replace(/^\//, '')}` : null;
  return <article className="item-card">
    {imageUrl ? <img src={imageUrl} alt={item.name} loading="lazy" /> : <div className="item-image" aria-hidden="true" />}
    <div className="item-info"><div><h3 className="item-name">{item.name}</h3>{item.description && <p className="item-description">{item.description}</p>}</div>
      <div className="price"><span>{formatPrice(item.price)}</span><small>ل.ل</small></div>
    </div>
  </article>;
}

function MenuSection({ category, items }) {
  return <section className="menu-category" id={category.id}>
    <div className="category-heading"><h2>{category.name}</h2><span className="category-count">{items.length} أصناف</span></div>
    <div className="item-grid">{items.map(item => <MenuItemCard key={item.id} item={item} />)}</div>
  </section>;
}

export default function CustomerMenu() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const visibleItems = useMemo(() => initialMenuItems, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08090a' : '#f6f7f9');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const sections = categories.map(category => document.getElementById(category.id)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      setActiveCategory(visible.target.id);
      document.querySelector(`[data-category="${visible.target.id}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, { rootMargin: '-150px 0px -55% 0px', threshold: [0.1, 0.35, 0.6] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const selectCategory = (id) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <div className="app-shell">
    <Header theme={theme} onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} />
    <main><HeroSection /><CategoryNavigation activeCategory={activeCategory} onSelect={selectCategory} />
      <section className="menu-section" id="menu">
        {categories.map(category => <MenuSection key={category.id} category={category} items={visibleItems.filter(item => item.categoryId === category.id)} />)}
      </section>
    </main>
    <footer className="footer"><strong>فروج الجواد</strong><span>Al-Jawad Chicken</span><small>© 2026 Al-Jawad Chicken</small></footer>
  </div>;
}
