import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories as initialCategories, initialMenuItems, formatPrice } from '../data/menuData.js';
import './admin.css';

const base = import.meta.env.BASE_URL;

function ItemCell({ item }) {
  return <div className="item"><div className="thumb">🍗</div><div><b>{item.name}</b><span>{item.description || ''}</span></div></div>;
}
function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{status === 'available' ? 'Available' : 'Unavailable'}</span>;
}
function PageHeading({ eyebrow, title, description, children }) {
  return <div className="heading"><div><em>{eyebrow}</em><h1>{title}</h1><p>{description}</p></div>{children}</div>;
}

function ItemModal({ open, item, onClose, onSave, cats }) {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('coal');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('available');
  const [image, setImage] = useState('');
  const [imageName, setImageName] = useState('');

  // Reset form when opening a different item.
  useEffect(() => {
    if (open) {
      setName(item?.name || ''); setCategoryId(item?.categoryId || 'coal');
      setDescription(item?.description || ''); setPrice(item?.price ?? '');
      setStatus(item?.status || 'available'); setImage(item?.image || ''); setImageName('');
    }
  }, [open, item]);

  if (!open) return null;
  const submit = (event) => {
    event.preventDefault();
    onSave({ id: item?.id || Date.now(), name: name.trim(), categoryId, description: description.trim(), price: Number(price), status, image });
  };

  return <><div className="overlay open" onClick={onClose} />
    <div className="modal open" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div className="modalhead"><div><em>MENU ITEM</em><h2 id="modalTitle">{item ? 'Edit Item' : 'Add Item'}</h2></div><button type="button" onClick={onClose}>×</button></div>
      <form onSubmit={submit}>
        <div className="upload"><div>＋</div><b>{imageName || 'Upload food image'}</b><span>PNG, JPG or WEBP</span>
          <label className="secondary">Choose Image<input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={event => { const file = event.target.files?.[0]; if (file) { setImage(URL.createObjectURL(file)); setImageName(file.name); } }} /></label>
        </div>
        <div className="formgrid">
          <label>Arabic Name<input required value={name} onChange={e => setName(e.target.value)} placeholder="مثلاً: ساندويش دجاج كبير" /></label>
          <label>Category<select value={categoryId} onChange={e => setCategoryId(e.target.value)}>{cats.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select></label>
          <label className="full">Description<textarea rows="3" value={description} onChange={e => setDescription(e.target.value)} /></label>
          <label>Price<input type="number" min="0" required value={price} onChange={e => setPrice(e.target.value)} /></label>
          <label>Status<select value={status} onChange={e => setStatus(e.target.value)}><option value="available">Available</option><option value="unavailable">Unavailable</option></select></label>
        </div>
        <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary">Save Item</button></div>
      </form>
    </div>
  </>;
}

export default function AdminApp() {
  const [items, setItems] = useState(initialMenuItems.map(item => ({ ...item })));
  const [cats] = useState(initialCategories.map(cat => ({ ...cat })));
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState('');
  const [settings, setSettings] = useState({ arabicName: 'فروج الجواد', englishName: 'Al-Jawad Chicken', phone: '79369988', currency: 'ل.ل' });

  const filteredItems = useMemo(() => items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()) && (categoryFilter === 'all' || item.categoryId === categoryFilter) && (statusFilter === 'all' || item.status === statusFilter)), [items, search, categoryFilter, statusFilter]);
  const categoryName = id => cats.find(cat => cat.id === id)?.name || '';
  const available = items.filter(item => item.status === 'available').length;
  const unavailable = items.length - available;

  const notify = message => { setToast(message); window.clearTimeout(window.__jawadToast); window.__jawadToast = window.setTimeout(() => setToast(''), 2200); };
  const go = next => { setPage(next); setSidebarOpen(false); window.scrollTo(0, 0); };
  const openAdd = () => { setEditingItem(null); setModalOpen(true); };
  const openEdit = item => { setEditingItem(item); setModalOpen(true); };
  const saveItem = item => { setItems(current => editingItem ? current.map(entry => entry.id === item.id ? item : entry) : [...current, item]); setModalOpen(false); notify(editingItem ? 'Item updated' : 'Item added'); };
  const toggleStatus = item => { setItems(current => current.map(entry => entry.id === item.id ? { ...entry, status: entry.status === 'available' ? 'unavailable' : 'available' } : entry)); notify('Availability updated'); };

  const renderRows = rows => rows.map(item => <tr key={item.id}><td><ItemCell item={item} /></td><td>{categoryName(item.categoryId)}</td><td>{formatPrice(item.price)} ل.ل</td><td><StatusBadge status={item.status} /></td><td><div className="actions"><button className="icon edit" aria-label={`Edit ${item.name}`} onClick={() => openEdit(item)}>✎</button>{page === 'menu' && <button className="icon toggle" aria-label="Toggle availability" onClick={() => toggleStatus(item)}>{item.status === 'available' ? '×' : '✓'}</button>}</div></td></tr>);

  return <div className="admin-root" dir="ltr">
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand"><img src={`${base}assets/logo.jpg`} alt="Al-Jawad Chicken" /><div><b>فروج الجواد</b><span>Al-Jawad Chicken</span></div></div>
        <nav>
          {[['dashboard', '▦', 'Dashboard'], ['menu', '☷', 'Menu Items'], ['categories', '▤', 'Categories'], ['settings', '⚙', 'Settings']].map(([id, icon, label]) => <button key={id} className={`nav ${page === id ? 'active' : ''}`} onClick={() => go(id)}>{icon}<span>{label}</span></button>)}
        </nav>
        <div className="side-bottom"><Link to="/">↗ View Customer Menu</Link><button onClick={() => notify('Logout will be connected when authentication is added.')}>↪ Logout</button></div>
      </aside>
      <div className="main">
        <header className="topbar"><button className="hamb" onClick={() => setSidebarOpen(value => !value)}>☰</button><div><small id="mobileBrand">فروج الجواد</small><strong>{page === 'menu' ? 'Menu Items' : page[0].toUpperCase() + page.slice(1)}</strong></div><div className="profile"><i>A</i><div><b>Admin</b><span>Restaurant Manager</span></div></div></header>
        <main className="content">
          {page === 'dashboard' && <section className="page active">
            <PageHeading eyebrow="OVERVIEW" title="Dashboard" description="Manage your restaurant menu from one place."><button className="primary add" onClick={openAdd}>+ Add Item</button></PageHeading>
            <div className="stats"><div><article>☷<div><span>Total Items</span><b>{items.length}</b></div></article></div><div><article>▤<div><span>Categories</span><b>{cats.length}</b></div></article></div><div><article>✓<div><span>Available</span><b>{available}</b></div></article></div><div><article>×<div><span>Unavailable</span><b>{unavailable}</b></div></article></div></div>
            <div className="card"><div className="card-head"><div><h2>Recent Menu Items</h2><p>Quick overview of your latest items.</p></div><button onClick={() => go('menu')}>View all →</button></div><div className="table"><table><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Status</th><th /></tr></thead><tbody>{renderRows(items.slice(-5).reverse())}</tbody></table></div></div>
          </section>}
          {page === 'menu' && <section className="page active">
            <PageHeading eyebrow="MENU MANAGEMENT" title="Menu Items" description="Add, edit and manage the items shown to customers."><button className="primary add" onClick={openAdd}>+ Add Item</button></PageHeading>
            <div className="card"><div className="toolbar"><label>⌕ <input placeholder="Search items..." value={search} onChange={e => setSearch(e.target.value)} /></label><select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}><option value="all">All Categories</option>{cats.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="all">All Status</option><option value="available">Available</option><option value="unavailable">Unavailable</option></select></div><div className="table"><table><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filteredItems.length ? renderRows(filteredItems) : <tr><td colSpan="5" style={{ textAlign: 'center', color: '#777' }}>No items found.</td></tr>}</tbody></table></div></div>
          </section>}
          {page === 'categories' && <section className="page active">
            <PageHeading eyebrow="MENU STRUCTURE" title="Categories" description="Organize the sections customers see in the menu."><button className="primary" onClick={() => notify('Category creation will be connected later.')}>+ Add Category</button></PageHeading>
            <div className="categories">{cats.map((cat, index) => <div className="category" key={cat.id}><div className="category-main"><div className="number">{String(index + 1).padStart(2, '0')}</div><div><h3>{cat.name}</h3><p>{items.filter(item => item.categoryId === cat.id).length} menu items</p></div></div><div><button className="icon" onClick={() => notify('Category editing will be connected later.')}>✎</button><button className="icon" onClick={() => notify('Category deletion will be connected later.')}>×</button></div></div>)}</div>
          </section>}
          {page === 'settings' && <section className="page active">
            <PageHeading eyebrow="RESTAURANT" title="Settings" description="Basic restaurant information used across the menu." />
            <div className="settings card"><h2>Restaurant Information</h2><div className="formgrid">
              <label>Arabic Name<input value={settings.arabicName} onChange={e => setSettings({ ...settings, arabicName: e.target.value })} /></label><label>English Name<input value={settings.englishName} onChange={e => setSettings({ ...settings, englishName: e.target.value })} /></label><label>Phone Number<input value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></label><label>Currency<input value={settings.currency} onChange={e => setSettings({ ...settings, currency: e.target.value })} /></label>
            </div><hr /><h2>Branding</h2><div className="logo-row"><img src={`${base}assets/logo.jpg`} alt="Restaurant logo" /><div><b>Restaurant Logo</b><p>Change the restaurant logo later from the admin panel.</p><button className="secondary" onClick={() => notify('Logo upload will be connected later.')}>Change Logo</button></div></div><div className="save"><button className="primary" onClick={() => notify('Settings saved')}>Save Changes</button></div></div>
          </section>}
        </main>
      </div>
    </div>
    <ItemModal open={modalOpen} item={editingItem} cats={cats} onClose={() => setModalOpen(false)} onSave={saveItem} />
    <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
  </div>;
}
