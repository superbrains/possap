import { Link } from 'react-router-dom'

export function ActionButton({ variant = 'primary', children, onClick, disabled, type = 'button', size = '', to, href }) {
  const cls = `btn btn-${variant}${size ? ` btn-${size}` : ''}`

  if (to) {
    return <Link to={to} className={cls}>{children}</Link>
  }

  if (href) {
    return <a href={href} className={cls}>{children}</a>
  }

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export function IconButton({ variant = 'view', onClick, title, children }) {
  return (
    <button
      type="button"
      className={`action-btn action-btn-${variant}`}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}
