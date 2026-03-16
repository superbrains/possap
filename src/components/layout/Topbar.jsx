import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Dropdown } from './Dropdown'
import { useAuth } from '@/context/AuthContext'

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    path: '/',
    exact: true,
  },
  {
    label: 'Administrator',
    dropdown: [
      { label: 'User Master', path: '/admin/users' },
      { label: 'Change Password', path: '/admin/change-password' },
      { label: 'Reset Password', path: '/admin/reset-password' },
      { label: 'Assign Permission', path: '/admin/assign-permission' },
      { label: 'Access Right', path: '/admin/access-right' },
      { label: 'User Linking Warehouse', path: '/admin/user-warehouse' },
      { label: 'User Linking GL Account', path: '/admin/user-gl' },
    ],
  },
  {
    label: 'Master Data',
    dropdown: [
      { label: 'Warehouse Master', path: '/master/warehouse' },
      { label: 'Item Master', path: '/master/items' },
      { label: 'Customer Master', path: '/master/customers' },
      { label: 'Document Series', path: '/master/document-series' },
      { label: 'Lead Master', path: '/master/leads' },
      { label: 'Service Call', path: '/master/service-calls' },
    ],
  },
  {
    label: 'Transaction',
    dropdown: [
      { label: 'Sales Opportunity', path: '/txn/opportunity' },
      { label: 'Sales Quotation', path: '/txn/quotation' },
      { label: 'SO + Delivery + AR Invoice', path: '/txn/so-delivery' },
      { label: 'AR Invoice + Payment Cash', path: '/txn/ar-invoice' },
      { label: 'Journal Entry', path: '/txn/journal' },
      { label: 'Incoming Payment', path: '/txn/payment' },
      { label: 'Sales Return', path: '/txn/return' },
      { label: 'Stock Transfer Request', path: '/txn/stock-request' },
      { label: 'Stock Transfer Receipt', path: '/txn/stock-receipt' },
      { label: 'End of Day', path: '/txn/end-of-day' },
    ],
  },
  {
    label: 'Reports',
    path: '/reports',
  },
]

function NavItem({ item }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()

  const isActive = item.exact
    ? pathname === item.path
    : item.path
    ? pathname.startsWith(item.path) && item.path !== '/'
    : item.dropdown?.some(d => pathname.startsWith(d.path))

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  if (!item.dropdown) {
    return (
      <div className="nav-item">
        <Link
          to={item.path}
          className={`nav-item-btn${isActive ? ' active' : ''}`}
        >
          {item.label}
        </Link>
      </div>
    )
  }

  return (
    <div className="nav-item" ref={ref}>
      <button
        className={`nav-item-btn${isActive ? ' active' : ''}${open ? ' open' : ''}`}
        onClick={() => setOpen(v => !v)}
      >
        {item.label}
        <span className="chevron">▾</span>
      </button>
      {open && (
        <Dropdown items={item.dropdown} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}

export function Topbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="topbar">
      {/* Brand */}
      <div className="topbar-brand">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div className="topbar-logo-mark">KCG</div>
          <div className="topbar-brand-text">
            <span className="topbar-brand-name">KCG</span>
            <span className="topbar-brand-sub">Kabeer Consulting Group</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="topbar-nav">
        {NAV_ITEMS.map((item, i) => (
          <NavItem key={i} item={item} />
        ))}
      </nav>

      {/* Right */}
      <div className="topbar-right">
        <div className="topbar-user">
          <div className="topbar-avatar">{user?.initials ?? 'KG'}</div>
          <div className="topbar-user-info">
            <span className="topbar-user-name">{user?.name ?? 'KCG User'}</span>
            <span className="topbar-user-role">{user?.role ?? 'User'}</span>
          </div>
        </div>
        <button className="topbar-logout" onClick={handleLogout}>
          ⎋ Logout
        </button>
      </div>
    </header>
  )
}
