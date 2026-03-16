export function FormSection({ title, icon, children }) {
  return (
    <div className="form-section">
      {title && (
        <div className="form-section-header">
          {icon && <span style={{ fontSize: '15px' }}>{icon}</span>}
          <h3 className="form-section-title">{title}</h3>
        </div>
      )}
      <div className="form-section-body">
        {children}
      </div>
    </div>
  )
}
