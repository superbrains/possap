export function PageHeader({ title, subtitle, breadcrumb, actions }) {
  return (
    <div className="page-header">
      <div>
        {breadcrumb && (
          <div className="breadcrumb">
            {breadcrumb.map((b, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {i > 0 && <span className="breadcrumb-sep">›</span>}
                <span className={`breadcrumb-item${i === breadcrumb.length - 1 ? ' current' : ''}`}>
                  {b}
                </span>
              </span>
            ))}
          </div>
        )}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </div>
  )
}
