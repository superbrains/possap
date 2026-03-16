import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { StatCard } from '@/components/shared/StatCard'
import { Modal } from '@/components/ui/Modal'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { currency, fmtDate } from '@/utils/format'
import { orders } from '@/data/orders'
import { warehouses } from '@/data/warehouses'

const today = new Date().toISOString().split('T')[0]

// Simulate today's transactions
const todayOrders = orders.slice(0, 5) // Use first 5 as "today's"
const totalSales = todayOrders.reduce((s, o) => s + o.total, 0)
const cashReceived = totalSales * 0.6
const invoicesIssued = todayOrders.filter(o => ['Invoiced', 'Delivered'].includes(o.status)).length
const returnsProcessed = 1

export default function EndOfDay() {
  const [form, setForm] = useState({
    date: today,
    warehouse: '',
    closedBy: 'Adebayo Kabeer',
    remarks: '',
  })
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [alert, setAlert] = useState(null)
  const [closed, setClosed] = useState(false)

  const upd = (f, v) => setForm(s => ({ ...s, [f]: v }))

  const handleConfirm = () => {
    setConfirmOpen(false)
    setClosed(true)
    setAlert({ type: 'success', title: 'End of Day Completed', message: `Business day ${fmtDate(form.date)} has been closed for ${form.warehouse || 'all warehouses'}.` })
    setTimeout(() => setAlert(null), 8000)
  }

  return (
    <>
      <PageHeader
        title="End of Day"
        subtitle="Review daily summary and close business operations for the day"
        breadcrumb={['Transaction', 'End of Day']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      {/* Summary Cards */}
      <div className="grid-4 mb-32">
        <StatCard label="Total Sales Today" value={currency(totalSales)} variant="gold" icon="₦" />
        <StatCard label="Cash Received" value={currency(cashReceived)} variant="success" icon="💵" />
        <StatCard label="Invoices Issued" value={invoicesIssued} variant="info" icon="🧾" />
        <StatCard label="Returns Processed" value={returnsProcessed} variant="warn" icon="↩" />
      </div>

      {/* Today's Transactions */}
      <FormSection title={`Today's Transactions — ${fmtDate(today)}`} icon="📋">
        <table className="tbl">
          <thead>
            <tr>
              <th>Order No</th>
              <th>Customer</th>
              <th>Warehouse</th>
              <th>Sales Rep</th>
              <th className="th-right">Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {todayOrders.map(o => (
              <tr key={o.id}>
                <td className="td-primary">{o.orderNo}</td>
                <td>{o.customer}</td>
                <td>{o.warehouse}</td>
                <td>{o.salesRep}</td>
                <td className="td-right" style={{ fontWeight: 600 }}>{currency(o.total)}</td>
                <td>
                  <Badge variant={o.status === 'Invoiced' ? 'gold' : o.status === 'Confirmed' ? 'info' : o.status === 'Delivered' ? 'success' : 'neutral'}>
                    {o.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '12px 16px', background: 'var(--muted2)', borderRadius: 'var(--radius)', border: '0.5px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="label-sm">Daily Total</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700, color: 'var(--gold)' }}>{currency(totalSales)}</span>
        </div>
      </FormSection>

      {/* Closing Form */}
      <FormSection title="Closing Confirmation" icon="🔒">
        <Alert type="warn" title="Important" message="Closing the business day will lock all transactions for this date. This action cannot be undone. Please verify all entries before proceeding." />
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 12 }}>
          <div className="form-group">
            <label className="form-label">Closing Date <span className="req">*</span></label>
            <input className="form-input" type="date" value={form.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Warehouse</label>
            <select className="form-select" value={form.warehouse} onChange={e => upd('warehouse', e.target.value)}>
              <option value="">All Warehouses</option>
              {warehouses.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Closed By</label>
            <input className="form-input" value={form.closedBy} readOnly style={{ background: 'var(--muted)' }} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Remarks</label>
          <textarea className="form-textarea" rows={3} placeholder="Any end-of-day remarks or notes…" value={form.remarks} onChange={e => upd('remarks', e.target.value)} />
        </div>
      </FormSection>

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="danger" onClick={() => setConfirmOpen(true)} disabled={closed}>
          {closed ? '✓ Day Closed' : '🔒 Confirm End of Day'}
        </ActionButton>
      </div>

      {/* Confirmation Modal */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm End of Day"
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="danger" onClick={handleConfirm}>Yes, Close Business Day</ActionButton>
          </>
        }
      >
        <Alert type="warn" title="This action cannot be undone" message="You are about to close the business day. All transactions for this period will be locked and cannot be modified." />
        <div className="card" style={{ padding: '14px 16px', background: 'var(--muted2)', marginTop: 8 }}>
          <div className="grid-2" style={{ gap: 12 }}>
            <div><div className="label-sm mb-4">Date</div><div style={{ fontWeight: 600 }}>{fmtDate(form.date)}</div></div>
            <div><div className="label-sm mb-4">Warehouse</div><div style={{ fontWeight: 600 }}>{form.warehouse || 'All Warehouses'}</div></div>
            <div><div className="label-sm mb-4">Total Sales</div><div style={{ fontWeight: 700, color: 'var(--gold)' }}>{currency(totalSales)}</div></div>
            <div><div className="label-sm mb-4">Transactions</div><div style={{ fontWeight: 600 }}>{todayOrders.length} orders</div></div>
          </div>
        </div>
      </Modal>
    </>
  )
}
