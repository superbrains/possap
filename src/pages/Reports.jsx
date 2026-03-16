import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { Alert } from '@/components/ui/Alert'
import { ActionButton } from '@/components/ui/ActionButton'

const REPORTS = [
  {
    id: 'sales',
    icon: '₦',
    title: 'Sales Report',
    desc: 'Detailed breakdown of sales by customer, product, warehouse, and sales rep. Includes month-to-date and year-to-date comparisons.',
    color: 'var(--gold)',
    bg: 'var(--gold-light)',
  },
  {
    id: 'inventory',
    icon: '📦',
    title: 'Inventory Report',
    desc: 'Current stock levels, valuation, reorder alerts, and movement history across all warehouse locations.',
    color: 'var(--info)',
    bg: 'var(--info-bg)',
  },
  {
    id: 'ar-aging',
    icon: 'AR',
    title: 'AR Aging Report',
    desc: 'Accounts receivable analysis by age bucket: current, 30, 60, 90+ days outstanding. Identifies overdue accounts.',
    color: 'var(--danger)',
    bg: 'var(--danger-bg)',
  },
  {
    id: 'warehouse',
    icon: '🏭',
    title: 'Warehouse Report',
    desc: 'Utilization, capacity analysis, and inbound/outbound stock movement summary per warehouse location.',
    color: 'var(--success)',
    bg: 'var(--success-bg)',
  },
  {
    id: 'eod',
    icon: '🔒',
    title: 'End of Day Summary',
    desc: 'Daily operational report showing all transactions, cash movements, and closing balances for each business day.',
    color: 'var(--navy)',
    bg: 'var(--muted)',
  },
  {
    id: 'customer-stmt',
    icon: '👤',
    title: 'Customer Statement',
    desc: 'Full transaction history, invoice, payment, and outstanding balance statement for any customer or period.',
    color: 'var(--warn)',
    bg: 'var(--warn-bg)',
  },
]

export default function Reports() {
  const [alert, setAlert] = useState(null)

  const handleRun = (report) => {
    setAlert({ type: 'info', title: 'Report Generation', message: `${report.title} is being prepared. This feature will be available with backend integration.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Reports Hub"
        subtitle="Generate and export business reports and analytics"
        breadcrumb={['Reports']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="grid-3">
        {REPORTS.map(r => (
          <div key={r.id} className="report-card" onClick={() => handleRun(r)}>
            <div className="report-card-icon" style={{ background: r.bg, color: r.color }}>
              {r.icon}
            </div>
            <div>
              <div className="report-card-title">{r.title}</div>
            </div>
            <div className="report-card-desc">{r.desc}</div>
            <ActionButton variant="secondary" size="sm" onClick={(e) => { e.stopPropagation(); handleRun(r) }}>
              Run Report →
            </ActionButton>
          </div>
        ))}
      </div>

      {/* Filter Panel */}
      <div className="card mt-24">
        <h3 className="section-title mb-16">Report Filters</h3>
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Date From</label>
            <input className="form-input" type="date" defaultValue="2026-03-01" />
          </div>
          <div className="form-group">
            <label className="form-label">Date To</label>
            <input className="form-input" type="date" defaultValue="2026-03-31" />
          </div>
          <div className="form-group">
            <label className="form-label">Warehouse</label>
            <select className="form-select">
              <option>All Warehouses</option>
              <option>Lagos Central</option>
              <option>Abuja Branch</option>
              <option>Port Harcourt Depot</option>
              <option>Kano Outlet</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Format</label>
            <select className="form-select">
              <option>PDF</option>
              <option>Excel (XLSX)</option>
              <option>CSV</option>
            </select>
          </div>
        </div>
        <div className="flex-end gap-8">
          <ActionButton variant="ghost">Reset Filters</ActionButton>
          <ActionButton variant="primary" onClick={() => handleRun({ title: 'Selected Report' })}>
            Generate Report
          </ActionButton>
        </div>
      </div>
    </>
  )
}
