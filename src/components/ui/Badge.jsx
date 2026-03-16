export function Badge({ children, variant = 'neutral' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>
}

// Utility: map status strings to badge variants
export function statusVariant(status) {
  const map = {
    Active: 'success',
    Inactive: 'neutral',
    Suspended: 'danger',
    Confirmed: 'info',
    Delivered: 'success',
    Invoiced: 'gold',
    Draft: 'neutral',
    Cancelled: 'danger',
    Open: 'warn',
    Closed: 'neutral',
    'In Progress': 'info',
    Resolved: 'success',
    Pending: 'warn',
    High: 'danger',
    Medium: 'warn',
    Low: 'info',
    New: 'info',
    Qualified: 'gold',
    Proposal: 'warn',
    Negotiation: 'info',
    Won: 'success',
    Lost: 'danger',
    Prospecting: 'neutral',
  }
  return map[status] || 'neutral'
}
