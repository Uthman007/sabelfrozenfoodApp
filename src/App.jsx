import React, { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3,
  Fish, Instagram, MapPin, Menu as MenuIcon, Minus, Plus, Search, ShieldCheck,
  ShoppingBag, Snowflake, Truck, X,
} from 'lucide-react'

const products = [
  {
    id: 1, name: 'Whole Tilapia', detail: 'Cleaned & ready to cook', weight: '1 kg', price: 7800,
    image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=820&q=85',
    badge: 'BESTSELLER', tone: 'sand',
  },
  {
    id: 2, name: 'Chicken Wings', detail: 'Plump, tender & juicy', weight: '1 kg', price: 6500,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=820&q=85',
    badge: 'FAMILY FAVOURITE', tone: 'peach',
  },
  {
    id: 3, name: 'Jumbo Prawns', detail: 'Responsibly sourced', weight: '500 g', price: 9500,
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=820&q=85',
    badge: 'A LITTLE LUXURY', tone: 'blue',
  },
]

const naira = (value) => `₦${value.toLocaleString('en-NG')}`

function Brand() {
  return <a className="brand" href="#home" aria-label="Sabel Frozen Foods home">
    <img className="brand-logo" src="/images/sabel-main-logo.png" alt="Sabel Frozen Foods" />
    <span className="brand-name">sabel<span>frozen foods</span></span>
  </a>
}

function App() {
  const [quantities, setQuantities] = useState({})
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const count = Object.values(quantities).reduce((sum, qty) => sum + qty, 0)
  const cartItems = products.filter((product) => quantities[product.id])
  const total = cartItems.reduce((sum, product) => sum + product.price * quantities[product.id], 0)
  const filtered = products.filter((product) => `${product.name} ${product.detail}`.toLowerCase().includes(query.toLowerCase()))

  const changeQuantity = (id, delta) => {
    setQuantities((current) => {
      const next = Math.max(0, (current[id] || 0) + delta)
      const updated = { ...current }
      if (next) updated[id] = next
      else delete updated[id]
      return updated
    })
    if (delta > 0) {
      setNotice('Added to your basket')
      window.setTimeout(() => setNotice(''), 1800)
    }
  }

  const closeMobile = () => setMobileOpen(false)

  return <div id="home" className="app-shell">
    <div className="announcement"><span className="announcement-snow"><Snowflake size={13} /></span> Freshly frozen. Delivered to your door. <a href="#shop">Shop the collection <ArrowRight size={13} /></a></div>

    <header className="site-header">
      <div className="nav-inner">
        <Brand />
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>
          {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className="nav-order" href="#shop" onClick={closeMobile}>Order now <ArrowUpRight size={14} /></a>
          <a href="#shop" onClick={closeMobile}>Menu</a>
          <a href="#deals" onClick={closeMobile}>Deals <span className="nav-dot" /></a>
          <a href="#stores" onClick={closeMobile}>Stores</a>
          <button className="sign-in" onClick={() => setNotice('Sign in is coming soon')}>Sign in <ArrowUpRight size={14} /></button>
          <button className="mobile-cart" onClick={() => { setCartOpen(true); closeMobile() }}><ShoppingBag size={18} /> Your basket <span>{count}</span></button>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Open basket, ${count} items`}>
          <ShoppingBag size={19} strokeWidth={1.8} /><span className="cart-label">Basket</span><span className="cart-count">{count}</span>
        </button>
      </div>
    </header>

    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> GOOD FOOD, ON YOUR TIME</div>
          <h1 id="hero-title">Good food.<br /><em>Ready when</em><br />you are.</h1>
          <p>Carefully selected frozen favourites, delivered straight to your door. More time for the moments that matter.</p>
          <div className="hero-actions"><a className="button-primary" href="#shop">Shop the collection <ArrowRight size={17} /></a><a className="text-link" href="#about">Our promise <ArrowDownRight size={15} /></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>F</span><span>A</span><span>M</span></div><div><div className="proof-stars">★★★★★ <strong>4.9</strong></div><small>Loved by 2,000+ homes</small></div></div>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src="https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=1500&q=90" alt="Fresh fish ready to prepare for a meal" />
          <div className="hero-photo-wash" />
          <div className="hero-sticker"><span>FRESHNESS<br />LOCKED IN</span><Snowflake size={22} /></div>
          <div className="hero-note"><span className="note-icon"><Truck size={17} /></span><span><strong>At your door in 24 hrs</strong><small>Cold chain, all the way</small></span><ArrowUpRight size={15} /></div>
          <span className="photo-caption">A good meal starts here <span>01 — 03</span></span>
        </div>
      </section>

      <section className="trust-strip" id="about" aria-label="Our service benefits">
        <div><span className="trust-icon"><Snowflake size={18} /></span><span><strong>Freshness, frozen in</strong><small>From source to freezer, fast</small></span></div>
        <span className="trust-divider" />
        <div><span className="trust-icon"><ShieldCheck size={18} /></span><span><strong>Quality you can trust</strong><small>Every cut, carefully chosen</small></span></div>
        <span className="trust-divider" />
        <div><span className="trust-icon"><Truck size={18} /></span><span><strong>Right to your doorstep</strong><small>Cold delivery, every time</small></span></div>
        <a href="#stores" className="find-store">Find your nearest store <ArrowRight size={15} /></a>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> A FEW GOOD THINGS</div><h2>From our freezer<br className="mobile-break" /> to your table.</h2></div>
          <div className="shop-tools"><label className="search-box"><Search size={17} /><input aria-label="Search products" placeholder="Find your favourite..." value={query} onChange={(event) => setQuery(event.target.value)} /><span>⌘ K</span></label><a href="#shop" className="view-all">View all <ArrowRight size={15} /></a></div>
        </div>
        <div className="category-row"><span>POPULAR RIGHT NOW</span><div><button className="category-chip active">All favourites <span>03</span></button><button className="category-chip">Seafood <ChevronDown size={13} /></button><button className="category-chip">Meat & poultry <ChevronDown size={13} /></button></div></div>
        <div className="product-grid">
          {filtered.length ? filtered.map((product) => <article className="product-card" key={product.id}>
            <div className={`product-image ${product.tone}`}><img src={product.image} alt={product.name} loading="lazy" /><span className="product-badge">{product.badge}</span><button className="quick-add" aria-label={`Add ${product.name} to basket`} onClick={() => changeQuantity(product.id, 1)}><Plus size={19} /></button></div>
            <div className="product-info"><div><h3>{product.name}</h3><p>{product.detail}</p></div><div className="product-price"><strong>{naira(product.price)}</strong><span>/{product.weight}</span></div></div>
            <div className="product-bottom"><span><Snowflake size={13} /> Frozen fresh</span><button onClick={() => changeQuantity(product.id, 1)}>{quantities[product.id] ? <><Check size={14} /> Added ({quantities[product.id]})</> : <>Add to basket <Plus size={14} /></>}</button></div>
          </article>) : <div className="empty-search"><Fish size={24} /><strong>No matches just yet</strong><span>Try another search, or explore all our favourites.</span><button onClick={() => setQuery('')}>Clear search</button></div>}
        </div>
      </section>

      <section className="deal-banner" id="deals"><div className="deal-spark">✳</div><div><span>GOOD THINGS COME IN THREES</span><h2>Make it a freezer<br />full of favourites.</h2><p>Pick any three products and get <strong>10% off</strong> your order.</p></div><a href="#shop">Shop the offer <ArrowRight size={16} /></a><div className="deal-orbit" aria-hidden="true"><span>10%</span><small>JUST FOR YOU</small></div></section>

      <section className="store-note" id="stores"><span className="store-icon"><MapPin size={19} /></span><p><strong>Prefer to say hello in person?</strong><span>Find a Sabel store near you and see what’s fresh today.</span></p><a href="#stores">Find a store <ArrowUpRight size={15} /></a><span className="store-hours"><Clock3 size={14} /> Open today, 9am–7pm</span></section>
    </main>

    <footer className="site-footer"><Brand /><span>Good food. Good days. © 2025 Sabel Frozen Foods</span><a href="#home"><Instagram size={17} /> Follow along</a></footer>

    {notice && <div className="toast"><Check size={15} /> {notice}</div>}
    {cartOpen && <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
      <aside className="cart-drawer" aria-label="Your basket"><div className="drawer-heading"><div><span className="eyebrow">SABEL FROZEN FOODS</span><h2>Your basket <span>{count}</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="Close basket"><X size={21} /></button></div>
        {cartItems.length ? <><div className="drawer-items">{cartItems.map((product) => <div className="drawer-item" key={product.id}><img src={product.image} alt="" /><div className="drawer-item-copy"><strong>{product.name}</strong><span>{naira(product.price)} / {product.weight}</span><div className="quantity-control"><button aria-label={`Remove one ${product.name}`} onClick={() => changeQuantity(product.id, -1)}><Minus size={13} /></button><span>{quantities[product.id]}</span><button aria-label={`Add one ${product.name}`} onClick={() => changeQuantity(product.id, 1)}><Plus size={13} /></button></div></div><strong className="item-subtotal">{naira(product.price * quantities[product.id])}</strong></div>)}</div><div className="drawer-footer"><div className="delivery-hint"><Truck size={16} /> Cold delivery, right to your door</div><div className="total-row"><span>Subtotal</span><strong>{naira(total)}</strong></div><button className="checkout-button" onClick={() => setNotice('Checkout is coming soon')}>Continue to checkout <ArrowRight size={16} /></button><small>Shipping calculated at checkout</small></div></> : <div className="cart-empty"><span><ShoppingBag size={22} /></span><h3>Good things await.</h3><p>Your basket is taking a little breather. Let’s fill it with something good.</p><button className="button-primary" onClick={() => setCartOpen(false)}>Explore the menu <ArrowRight size={16} /></button></div>}
      </aside>
    </div>}
  </div>
}

export default App
