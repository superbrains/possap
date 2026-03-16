export function TableCard({ title, actions, children, footer }) {
  return (
    <div className="table-card">
      {(title || actions) && (
        <div className="table-card-header">
          {title && <span className="table-card-title">{title}</span>}
          {actions && <div className="table-card-actions">{actions}</div>}
        </div>
      )}
      <div className="table-card-body">
        {children}
      </div>
      {footer && (
        <div className="table-card-footer">
          {footer}
        </div>
      )}
    </div>
  )
}
