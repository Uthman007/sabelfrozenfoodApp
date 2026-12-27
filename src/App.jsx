import React, { useEffect, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, Clock3, Eye, EyeOff,
  Fish, Instagram, LayoutDashboard, MapPin, Menu as MenuIcon, Minus, Package, Plus, Search, ShieldCheck,
  LogOut, ShoppingBag, Snowflake, Truck, Users, X,
} from 'lucide-react'

const productImages = {
  herring: 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/herring-3-363x137.png',
  titus: 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/mackrelfish-500x137.png',
  agentina: 'https://commons.wikimedia.org/wiki/Special:FilePath/Argentina_silus.JPG',
  'horse-mackerel': 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/hors-mackerel-1-676x338.jpeg',
  mullet: 'https://icedbybryren.com/assets/images/products/mullet_fish_d1000f95b9f57b94.jpg',
  croaker: 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/croakerfishimage-shutterstock-676x431.jpeg',
  'big-hake': 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/hake-fish-276x123.jpeg',
  'small-hake': 'https://icedbybryren.com/assets/images/products/panla-hake-fish_0ac84c61ba9f6a45.jpg',
  sardine: 'https://icedbybryren.com/assets/images/products/herring_fish_c68d3bcffc15faeb.jpg',
  'red-pacu': 'https://pub-6ba68a10a98a40c6a85e43fe65c9e11f.r2.dev/products/41/44fb6b04c88d4ad08397b23e807de4d4/original.jpeg',
  tilapia: 'https://baracudaseafoods.stalliongroup.com.ng/assets/images/tilapia-fish-shutterstock-676x367.jpeg',
  'rock-fish': 'https://content.hhfreshfish.com/products/b74c441a-63bf4de85e663a6d3210566d-img-6197.jpg',
  sausage: 'https://res.cloudinary.com/djcfx63mn/image/upload/f_auto,q_auto,c_limit,w_1200/v1780932483/chicken-fish/products/jjyzxjn5axuxeu8ijofq.jpg',
  beef: 'https://res.cloudinary.com/wqygf1pk/image/upload/v1786806813/products/bdac5eqxrhxnxqbetyad.jpg',
  'goat-meat': 'https://res.cloudinary.com/wqygf1pk/image/upload/v1786807694/products/xpfsosxo8bwc37txief9.jpg',
  'assorted-meat': 'https://cdn1.zohoecommerce.com/product-images/Assorted.jpg/2960189000039000065/400x400?storefront_domain=www.meatmadamng.com',
  chicken: 'https://fevilon.ng/storage/products/eUnYMmsCxEBLVRxVkUJb4VYrVpM11U35zwFt3pl0.jpg',
  turkey: 'https://res.cloudinary.com/djcfx63mn/image/upload/f_auto,q_auto,c_limit,w_1200/v1780100422/chicken-fish/products/bu2pe2et2j6xn7inyq3q.jpg',
  'chicken-head-feet': 'https://icedbybryren.com/assets/images/products/chicken-heads-and-feet-pre-packed_d109b47dc109d846.jpg',
  'chicken-gizzard': 'https://fevilon.ng/storage/products/NmSbBQw9cAMBldAdBI9ZlmsspiC3qFdrKzcrIvZT.jpg',
  'chicken-wings': 'https://res.cloudinary.com/djcfx63mn/image/upload/f_auto,q_auto,c_limit,w_1200/v1780076457/chicken-fish/products/epjy4zxgvay8uu7ux0od.jpg',
  'chicken-neck': 'https://icedbybryren.com/assets/images/products/1001138824_332339ed5f59a844.jpg',
  'turkey-midwings': 'https://www.damaco-group.com/sites/default/files/styles/product_teaser/public/images-src/products/2019-09/turkey_midwing.jpg?itok=SEeRDSq3',
  'turkey-gizzards': 'https://res.cloudinary.com/djcfx63mn/image/upload/f_auto,q_auto,c_limit,w_1200/v1780099186/chicken-fish/products/omcavbmwkrdog7mv8ol5.jpg',
  'turkey-finger': 'https://res.cloudinary.com/djcfx63mn/image/upload/f_auto,q_auto,c_limit,w_1200/v1780076412/chicken-fish/products/x8wklxlnxc8cpuuuuf08.jpg',
}

const productGroups = [
  {
    id: 'seafood', label: 'Frozen Seafood', tone: 'blue',
    products: [
      { id: 'herring', name: 'Herring (Shawa)', price: 3500 },
      { id: 'titus', name: 'Titus', price: 9000 },
      { id: 'agentina', name: 'Agentina', price: 4500 },
      { id: 'horse-mackerel', name: 'Horse Mackerel (Kote)', price: 5300 },
      { id: 'mullet', name: 'Mullet', price: 4000 },
      { id: 'croaker', name: 'Croaker', price: 5500 },
      { id: 'big-hake', name: 'Big Hake', price: 4600 },
      { id: 'small-hake', name: 'Small Hake (Panla)', price: 2800 },
      { id: 'sardine', name: 'Sardine', price: 2600 },
      { id: 'red-pacu', name: 'Red Pacu (owere)', price: 4000 },
      { id: 'tilapia', name: 'Tilapia', price: 4000 },
      { id: 'rock-fish', name: 'Rock Fish', price: 0 },
    ],
  },
  {
    id: 'processed-protein', label: 'Frozen Processed Protein', tone: 'peach',
    products: [{ id: 'sausage', name: 'Sausage (hot dog)', price: 2000 }],
  },
  {
    id: 'red-meat', label: 'Frozen Red Meat', tone: 'sand',
    products: [
      { id: 'beef', name: 'Beef', price: 0 },
      { id: 'goat-meat', name: 'Goat Meat', price: 0 },
      { id: 'assorted-meat', name: 'Assorted Meat', price: 0 },
    ],
  },
  {
    id: 'poultry', label: 'Frozen Poultry', tone: 'peach',
    products: [
      { id: 'chicken', name: 'Chicken', price: 4800 },
      { id: 'turkey', name: 'Turkey', price: 8500 },
      { id: 'chicken-head-feet', name: 'Chicken Head and Feet', price: 2200 },
      { id: 'chicken-gizzard', name: 'Chicken Gizzard', price: 5000 },
      { id: 'chicken-wings', name: 'Chicken Wings', price: 8000, badge: 'FAMILY FAVOURITE' },
      { id: 'chicken-neck', name: 'Chicken Neck', price: 2500 },
      { id: 'turkey-midwings', name: 'Turkey Midwings', price: 9500 },
      { id: 'turkey-gizzards', name: 'Turkey Gizzards', price: 0 },
      { id: 'turkey-finger', name: 'Turkey Finger', price: 7500 },
    ],
  },
].map((group) => ({
  ...group,
  products: group.products.map((product) => ({
    ...product,
    groupId: group.id,
    group: group.label,
    tone: group.tone,
    image: productImages[product.id],
  })),
}))

const baseProducts = productGroups.flatMap((group) => group.products)
const productGroupFilters = [{ id: 'all', label: 'All products' }, ...productGroups.map(({ id, label }) => ({ id, label }))]

const naira = (value) => `₦${value.toLocaleString('en-NG')}`

function Brand() {
  return <a className="brand" href="#home" aria-label="Sabel Frozen Foods home">
    <img className="brand-logo" src="/images/sabel-main-logo.png" alt="Sabel Frozen Foods" />
    <span className="brand-name">sabel<span>frozen foods</span></span>
  </a>
}

function CustomerAuth({ mode, onModeChange, onSignIn }) {
  const isSignup = mode === 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)
    const form = new FormData(event.currentTarget)
    const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')
    const request = async (path, body) => {
      const response = await fetch(`${apiUrl}/api/auth/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        const validationMessage = data.errors && Object.values(data.errors).flat().join(' ')
        throw new Error(validationMessage || (response.status === 401 ? 'Email or password is incorrect.' : data.detail || data.title || 'We could not complete your request. Please try again.'))
      }
      return data
    }

    try {
      const email = String(form.get('email') || '').trim()
      const password = String(form.get('password') || '')
      if (isSignup) {
        await request('signup', {
          fullName: String(form.get('name') || '').trim(),
          email,
          password,
          phoneNumber: String(form.get('phone') || '').trim() || null,
        })
      }
      const login = await request('login', { email, password, useCookies: false })
      if (login.accessToken) localStorage.setItem('sabel.accessToken', login.accessToken)
      const profileResponse = await fetch(`${apiUrl}/api/auth/me`, {
        headers: login.accessToken ? { Authorization: `Bearer ${login.accessToken}` } : {},
      })
      const profile = await profileResponse.json().catch(() => ({}))
      if (!profileResponse.ok) throw new Error(profile.detail || profile.title || 'Signed in, but we could not verify your account role.')
      onSignIn(login, profile, isSignup)
    } catch (error) {
      setMessage(error instanceof TypeError ? 'Could not reach the Sabel API. Make sure the backend is running, then try again.' : error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return <main className="auth-page">
    <div className="auth-topbar"><Brand /><a className="auth-back" href="#home">Back to shopping <ArrowRight size={15} /></a></div>
    <div className="auth-layout">
      <section className="auth-story" aria-label="Sabel Frozen Foods">
        <div className="auth-story-content">
          <span className="auth-kicker"><span /> GOOD FOOD, ON YOUR TIME</span>
          <h1>{isSignup ? <>A little more<br /><em>good in your day.</em></> : <>Welcome back<br /><em>to the good stuff.</em></>}</h1>
          <p>Keep your favourites close and make your next order in just a few clicks.</p>
          <div className="auth-perks"><span><Snowflake size={15} /> Carefully frozen</span><span><Truck size={15} /> Delivered to your door</span></div>
        </div>
        <div className="auth-story-note"><span>FROM OUR FREEZER</span><strong>to your kitchen.</strong></div>
      </section>

      <section className="auth-form-panel" aria-labelledby="auth-heading">
        <div className="auth-form-wrap">
          <div className="auth-eyebrow">CUSTOMER ACCOUNT</div>
          <h2 id="auth-heading">{isSignup ? 'Create your account' : 'Sign in to Sabel'}</h2>
          <p className="auth-intro">{isSignup ? 'Join us for a simpler way to shop your frozen favourites.' : 'Your favourite frozen foods are just a few clicks away.'}</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && <label>Full name<input name="name" type="text" autoComplete="name" placeholder="e.g. Ada Okafor" required /></label>}
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            {isSignup && <label>Phone number <span className="auth-optional">OPTIONAL</span><input name="phone" type="tel" autoComplete="tel" placeholder="e.g. 0801 234 5678" /></label>}
            <label>Password<span className="password-field"><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'} minLength={isSignup ? 8 : undefined} required /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
            {isSignup && <label className="auth-terms"><input type="checkbox" required /><span>I agree to receive order updates and accept the <a href="#terms" onClick={(event) => event.preventDefault()}>Terms of Service</a>.</span></label>}
            {!isSignup && <label className="auth-remember"><input type="checkbox" name="remember" /><span>Remember me</span><button type="button" onClick={() => setMessage('Password reset will be available when customer accounts are connected.')}>Forgot password?</button></label>}
            {message && <p className="auth-message" role="status">{message}</p>}
            <button className="auth-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
          </form>

          <p className="auth-switch">{isSignup ? 'Already have an account?' : 'New to Sabel?'} <a href={isSignup ? '#login' : '#signup'} onClick={() => onModeChange(isSignup ? 'login' : 'signup')}>{isSignup ? 'Sign in' : 'Create an account'}</a></p>
          <div className="auth-secure"><ShieldCheck size={15} /> Your account details stay private and secure.</div>
        </div>
      </section>
    </div>
    <footer className="auth-footer"><span>© 2025 Sabel Frozen Foods</span><span>From our freezer to your kitchen.</span></footer>
  </main>
}

const adminRoles = [
  { id: 'catalog-admin', name: 'Catalog Admin', detail: 'Update product details and prices' },
  { id: 'order-admin', name: 'Order Admin', detail: 'View and manage customer orders' },
  { id: 'viewer', name: 'Read Only', detail: 'View the dashboard without making changes' },
]

function AdminDashboard({ products, onPriceSave }) {
  const [filter, setFilter] = useState('')
  const [draftPrices, setDraftPrices] = useState(() => Object.fromEntries(products.map((product) => [product.id, String(product.price || '')])))
  const [team, setTeam] = useState([
    { id: 'staff-1', name: 'Team member 01', email: 'catalog.admin@example.com', role: 'catalog-admin' },
    { id: 'staff-2', name: 'Team member 02', email: 'orders.admin@example.com', role: 'order-admin' },
    { id: 'staff-3', name: 'Team member 03', email: 'staff.viewer@example.com', role: 'viewer' },
  ])
  const [message, setMessage] = useState('')
  const visibleProducts = products.filter((product) => `${product.name} ${product.group}`.toLowerCase().includes(filter.toLowerCase()))

  const savePrice = (product) => {
    const amount = Number(draftPrices[product.id])
    if (!Number.isFinite(amount) || amount < 0) {
      setMessage('Enter a valid price of zero or more.')
      return
    }
    onPriceSave(product.id, amount)
    setMessage(`${product.name} price updated for this preview.`)
  }

  const updateRole = (userId, roleId) => {
    setTeam((current) => current.map((member) => member.id === userId ? { ...member, role: roleId } : member))
    setMessage('Team role updated for this preview.')
  }

  return <div className="admin-app">
    <aside className="admin-sidebar">
      <Brand />
      <div className="admin-sidebar-label">WORKSPACE</div>
      <a className="admin-nav-item active" href="#admin"><LayoutDashboard size={17} /> Overview</a>
      <a className="admin-nav-item" href="#admin-prices"><Package size={17} /> Product prices</a>
      <a className="admin-nav-item" href="#admin-team"><Users size={17} /> Team access</a>
      <div className="admin-sidebar-bottom"><span className="admin-avatar">SA</span><span><strong>Store Admin</strong><small>Super Admin</small></span><a href="#home" aria-label="Return to the storefront"><ArrowRight size={16} /></a></div>
    </aside>
    <main className="admin-main">
      <header className="admin-topbar"><div><span>ADMINISTRATION / OVERVIEW</span><h1>Good day, Admin</h1></div><a href="#home">View storefront <ArrowUpRight size={15} /></a></header>
      <div className="admin-preview-alert"><ShieldCheck size={17} /><span><strong>Admin preview</strong> — changes are temporary in this browser. Connect the ASP.NET API to add secure sign in, permissions, and shared storage.</span></div>
      {message && <div className="admin-toast" role="status"><Check size={15} />{message}<button aria-label="Dismiss message" onClick={() => setMessage('')}><X size={15} /></button></div>}
      <section className="admin-welcome"><span>STORE MANAGEMENT</span><h2>Everything in one place.</h2><p>Review the catalog and manage your team's access to Sabel Frozen Foods.</p></section>
      <section className="admin-stats" aria-label="Store summary">
        <article><span className="admin-stat-icon green"><Package size={18} /></span><small>PRODUCTS</small><strong>{products.length}</strong><span>Across 4 product groups</span></article>
        <article><span className="admin-stat-icon peach"><Users size={18} /></span><small>TEAM MEMBERS</small><strong>{team.length}</strong><span>With assigned access roles</span></article>
        <article><span className="admin-stat-icon gold"><ShieldCheck size={18} /></span><small>ACCESS LEVELS</small><strong>4</strong><span>One owner and three staff roles</span></article>
      </section>

      <section className="admin-panel" id="admin-prices">
        <div className="admin-panel-heading"><div><span>CATALOG MANAGEMENT</span><h2>Product prices</h2><p>Set the current selling price per kilogram.</p></div><label className="admin-search"><Search size={16} /><input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search products" aria-label="Search products" /></label></div>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>GROUP</th><th>PRICE / KG</th><th>ACTION</th></tr></thead><tbody>
          {visibleProducts.map((product) => <tr key={product.id}><td><span className="admin-product-cell"><img src={product.image} alt="" /><strong>{product.name}</strong></span></td><td><span className="admin-group-pill">{product.group}</span></td><td><label className="admin-price-input"><span>₦</span><input aria-label={`${product.name} price in naira`} type="number" min="0" step="50" value={draftPrices[product.id] ?? ''} placeholder="Price on request" onChange={(event) => setDraftPrices((current) => ({ ...current, [product.id]: event.target.value }))} /></label></td><td><button className="admin-save-button" onClick={() => savePrice(product)}><Check size={14} /> Save</button></td></tr>)}
        </tbody></table></div>
        {!visibleProducts.length && <p className="admin-no-results">No products match that search.</p>}
      </section>

      <section className="admin-panel" id="admin-team">
        <div className="admin-panel-heading"><div><span>PEOPLE & PERMISSIONS</span><h2>Team access</h2><p>Assign limited roles to staff. Super Admin access can’t be granted here.</p></div><span className="admin-owner-badge"><ShieldCheck size={14} /> OWNER CONTROLS</span></div>
        <div className="admin-table-wrap"><table className="admin-table team-table"><thead><tr><th>TEAM MEMBER</th><th>ROLE</th><th>ACCESS</th></tr></thead><tbody>
          {team.map((member) => {
            const role = adminRoles.find((item) => item.id === member.role)
            return <tr key={member.id}><td><span className="admin-member-cell"><span className="admin-member-avatar">{member.name.split(' ').slice(-1)[0].slice(-2)}</span><span><strong>{member.name}</strong><small>{member.email}</small></span></span></td><td><select aria-label={`Role for ${member.name}`} value={member.role} onChange={(event) => updateRole(member.id, event.target.value)}>{adminRoles.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}</select></td><td><span className="admin-role-detail">{role.detail}</span></td></tr>
          })}
        </tbody></table></div>
        <p className="admin-team-footnote"><ShieldCheck size={14} /> Assign only the access each team member needs. Changes here are a visual preview until the API is connected.</p>
      </section>
      <footer className="admin-footer">Sabel Frozen Foods · Admin workspace <a href="#home">Return to storefront</a></footer>
    </main>
  </div>
}

function App() {
  const [quantities, setQuantities] = useState({})
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('all')
  const [notice, setNotice] = useState('')
  const [authMode, setAuthMode] = useState(() => ['#signup', '#login', '#admin'].includes(window.location.hash) ? window.location.hash.slice(1) : '')
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('sabel.isAdmin') === 'true')
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(localStorage.getItem('sabel.accessToken')))
  const [priceOverrides, setPriceOverrides] = useState({})
  const products = baseProducts.map((product) => ({ ...product, price: priceOverrides[product.id] ?? product.price }))
  const count = Object.values(quantities).reduce((sum, qty) => sum + qty, 0)
  const cartItems = products.filter((product) => quantities[product.id])
  const total = cartItems.reduce((sum, product) => sum + product.price * quantities[product.id], 0)
  const visibleGroups = productGroups
    .filter((group) => selectedGroup === 'all' || group.id === selectedGroup)
    .map((group) => ({
      ...group,
      products: group.products.map((product) => ({ ...product, price: priceOverrides[product.id] ?? product.price })).filter((product) => `${product.name} ${product.group}`.toLowerCase().includes(query.toLowerCase())),
    }))
    .filter((group) => group.products.length > 0)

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

  useEffect(() => {
    const syncAuthView = () => {
      const nextView = ['#signup', '#login', '#admin'].includes(window.location.hash) ? window.location.hash.slice(1) : ''
      if (nextView === 'admin' && localStorage.getItem('sabel.isAdmin') !== 'true') {
        window.location.hash = '#login'
        return
      }
      setAuthMode(nextView)
    }
    window.addEventListener('hashchange', syncAuthView)
    return () => window.removeEventListener('hashchange', syncAuthView)
  }, [])

  useEffect(() => {
    const accessToken = localStorage.getItem('sabel.accessToken')
    if (!accessToken) return
    const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')
    fetch(`${apiUrl}/api/auth/me`, { headers: { Authorization: `Bearer ${accessToken}` } })
      .then((response) => response.ok ? response.json() : null)
      .then((profile) => {
        if (!profile) return
        const signedInAsAdmin = (Array.isArray(profile.roles) ? profile.roles : [profile.role]).some((role) => typeof role === 'string' && role.toLowerCase().includes('admin'))
        localStorage.setItem('sabel.isAdmin', String(signedInAsAdmin))
        setIsAdmin(signedInAsAdmin)
        setIsAuthenticated(true)
      })
      .catch(() => {})
  }, [])

  if (authMode === 'admin' && isAdmin) return <AdminDashboard products={products} onPriceSave={(id, price) => setPriceOverrides((current) => ({ ...current, [id]: price }))} />
  if (authMode === 'login' || authMode === 'signup') return <CustomerAuth mode={authMode} onModeChange={setAuthMode} onSignIn={(login, profile, isSignup) => {
    const roleValues = [profile.role, ...(Array.isArray(profile.roles) ? profile.roles : []), login.role, ...(Array.isArray(login.roles) ? login.roles : [])]
    const signedInAsAdmin = roleValues.flatMap((role) => Array.isArray(role) ? role : [role]).some((role) => typeof role === 'string' && role.toLowerCase().includes('admin'))
    localStorage.setItem('sabel.isAdmin', String(signedInAsAdmin))
    setIsAdmin(signedInAsAdmin)
    setIsAuthenticated(Boolean(login.accessToken))
    setAuthMode('')
    setNotice(isSignup ? 'Your account is ready. You are now signed in.' : 'You are now signed in.')
    window.location.hash = '#home'
  }} />

  const signOut = () => {
    localStorage.removeItem('sabel.accessToken')
    localStorage.removeItem('sabel.isAdmin')
    setIsAuthenticated(false)
    setIsAdmin(false)
    setMobileOpen(false)
    setAuthMode('login')
    window.location.hash = '#login'
  }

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
          {isAdmin && <a className="admin-nav-link" href="#admin" onClick={closeMobile}><LayoutDashboard size={14} /> Dashboard</a>}
          <a className="sign-in" href="#login" onClick={(event) => {
            if (isAuthenticated) {
              event.preventDefault()
              signOut()
            } else {
              closeMobile()
            }
          }}>{isAuthenticated ? 'Sign out' : 'Sign in'} {isAuthenticated ? <LogOut size={14} /> : <ArrowUpRight size={14} />}</a>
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
          <div><div className="eyebrow"><span className="eyebrow-line" /> A FEW GOOD THINGS</div><h2>From our freezer<br className="mobile-break" /> to your kitchen.</h2></div>
          <div className="shop-tools"><label className="search-box"><Search size={17} /><input aria-label="Search products" placeholder="Find your favourite..." value={query} onChange={(event) => setQuery(event.target.value)} /><span>⌘ K</span></label><button className="view-all" onClick={() => { setSelectedGroup('all'); setQuery('') }}>View all <ArrowRight size={15} /></button></div>
        </div>
        <div className="category-row"><span>SHOP BY GROUP</span><div>{productGroupFilters.map((group) => {
          const count = group.id === 'all' ? products.length : productGroups.find((item) => item.id === group.id).products.length
          return <button key={group.id} className={`category-chip ${selectedGroup === group.id ? 'active' : ''}`} aria-pressed={selectedGroup === group.id} onClick={() => setSelectedGroup(group.id)}>{group.label} <span>{count}</span></button>
        })}</div></div>
        {visibleGroups.length ? visibleGroups.map((group) => <section className="product-group" key={group.id} aria-labelledby={`group-${group.id}`}>
          {selectedGroup === 'all' && <div className="product-group-heading"><h3 id={`group-${group.id}`}>{group.label}</h3><span>{group.products.length} products</span></div>}
          <div className="product-grid">
            {group.products.map((product) => <article className="product-card" key={product.id}>
              <div className={`product-image ${product.tone}`}><img src={product.image} alt={product.name} loading="lazy" />{product.badge && <span className="product-badge">{product.badge}</span>}{product.price > 0 && <button className="quick-add" aria-label={`Add ${product.name} to basket`} onClick={() => changeQuantity(product.id, 1)}><Plus size={19} /></button>}</div>
              <div className="product-info"><h3>{product.name}</h3><div className="product-price"><strong>{product.price > 0 ? naira(product.price) : 'Price on request'}</strong>{product.price > 0 && <span>/kg</span>}</div></div>
              <div className="product-bottom"><span><Snowflake size={13} /> {product.group}</span>{product.price > 0
                ? <button onClick={() => changeQuantity(product.id, 1)}>{quantities[product.id] ? <><Check size={14} /> Added ({quantities[product.id]})</> : <>Add to basket <Plus size={14} /></>}</button>
                : null}</div>
            </article>)}
          </div>
        </section>) : <div className="empty-search"><Fish size={24} /><strong>No matches just yet</strong><span>Try another search, or explore all our products.</span><button onClick={() => setQuery('')}>Clear search</button></div>}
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
