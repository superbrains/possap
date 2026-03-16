export function StatCard({ label, value, delta, deltaLabel, icon, variant = 'gold' }) {
  const isPositive = delta > 0
  const isNeutral = delta === 0 || delta === undefined || delta === null

  return (
    <div className={`stat-card variant-${variant}`}>
      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        {icon && (
          <div className="stat-card-icon" style={{
            background: `var(--${variant === 'gold' ? 'gold-light' : variant + '-bg'})`,
            color: `var(--${variant === 'gold' ? 'gold' : variant})`,
          }}>
            {icon}
          </div>
        )}
      </div>
      <div className="stat-card-value">{value}</div>
      {(delta !== undefined && delta !== null) && (
        <div className={`stat-card-delta ${isNeutral ? 'neutral' : isPositive ? 'up' : 'down'}`}>
          <span className="delta-arrow">{isNeutral ? '—' : isPositive ? '↑' : '↓'}</span>
          <span>{Math.abs(delta)}% {deltaLabel || 'vs last month'}</span>
        </div>
      )}
    </div>
  )
}
