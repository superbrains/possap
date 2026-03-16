const ICONS = {
  success: '✓',
  danger: '✕',
  warn: '⚠',
  info: 'ℹ',
}

const TITLES = {
  success: 'Success',
  danger: 'Error',
  warn: 'Warning',
  info: 'Notice',
}

export function Alert({ type = 'info', title, message, onDismiss }) {
  return (
    <div className={`alert alert-${type}`} role="alert">
      <span className="alert-icon">{ICONS[type]}</span>
      <div className="alert-content">
        {title && <div className="alert-title">{title}</div>}
        {message && <div className="alert-message">{message}</div>}
        {!title && !message && <div className="alert-title">{TITLES[type]}</div>}
      </div>
      {onDismiss && (
        <button className="alert-dismiss" onClick={onDismiss} aria-label="Dismiss">×</button>
      )}
    </div>
  )
}
