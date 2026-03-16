import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { currency, fmtDate } from '@/utils/format'
import { customers } from '@/data/customers'
import { orders } from '@/data/orders'

const today = new Date().toISOString().split('T')[0]

export default function Payment() {
  const [header, setHeader] = useState({
    refNo: 'PMT-0022',
    date: today,
    customer: '',
    method: 'Bank Transfer',
    amount: '',
    bankAccount: '',
    memo: '',
  })
  const [applied, setApplied] = useState({})
  const [alert, setAlert] = useState(null)

  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))

  const customerInvoices = orders.filter(o =>
    o.customer === header.customer && ['Invoiced', 'Confirmed', 'Delivered'].includes(o.status)
  )

  const totalApplied = Object.values(applied).reduce((s, v) => s + Number(v || 0), 0)
  const paymentAmount = Number(header.amount || 0)
  const outstanding = paymentAmount - totalApplied

  const handlePost = () => {
    if (!header.customer || !header.amount) {
      setAlert({ type: 'warn', message: 'Please fill in customer and payment amount.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    setAlert({ type: 'success', title: 'Payment Posted', message: `Payment ${header.refNo} of ${currency(paymentAmount)} posted for ${header.customer}.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Incoming Payment"
        subtitle="Record and apply customer payments against outstanding invoices"
        breadcrumb={['Transaction', 'Incoming Payment']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Payment Header" icon="💳">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Reference No.</label>
            <input className="form-input" value={header.refNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Payment Date <span className="req">*</span></label>
            <input className="form-input" type="date" value={header.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <select className="form-select" value={header.method} onChange={e => upd('method', e.target.value)}>
              {['Bank Transfer', 'Cash', 'Cheque', 'POS', 'Mobile Money'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          <div className="form-group">
            <label className="form-label">Customer <span className="req">*</span></label>
            <select className="form-select" value={header.customer} onChange={e => { upd('customer', e.target.value); setApplied({}) }}>
              <option value="">Select customer…</option>
              {customers.filter(c => c.status === 'Active').map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Amount Received (₦) <span className="req">*</span></label>
            <div className="form-input-group">
              <span className="form-input-prefix">₦</span>
              <input className="form-input" type="number" placeholder="0.00" value={header.amount} onChange={e => upd('amount', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Bank Account</label>
            <input className="form-input" placeholder="GTBank - KCG Main" value={header.bankAccount} onChange={e => upd('bankAccount', e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Memo</label>
          <input className="form-input" placeholder="Payment description…" value={header.memo} onChange={e => upd('memo', e.target.value)} />
        </div>
      </FormSection>

      {header.customer && (
        <FormSection title="Apply to Invoices" icon="🧾">
          {customerInvoices.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px' }}>
              <div className="empty-state-icon">📄</div>
              <div className="empty-state-title">No outstanding invoices</div>
              <div className="empty-state-desc">This customer has no open invoices to apply payment against.</div>
            </div>
          ) : (
            <>
              <table className="tbl" style={{ marginBottom: 12 }}>
                <thead>
                  <tr>
                    <th style={{ width: 40 }}>Apply</th>
                    <th>Invoice / Order No.</th>
                    <th>Date</th>
                    <th className="th-right">Invoice Total</th>
                    <th>Status</th>
                    <th className="th-right">Apply Amount (₦)</th>
                  </tr>
                </thead>
                <tbody>
                  {customerInvoices.map(o => (
                    <tr key={o.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={!!applied[o.id]}
                          onChange={e => {
                            if (e.target.checked) setApplied(a => ({ ...a, [o.id]: o.total }))
                            else setApplied(a => { const n = { ...a }; delete n[o.id]; return n })
                          }}
                          style={{ accentColor: 'var(--gold)', cursor: 'pointer', width: 15, height: 15 }}
                        />
                      </td>
                      <td className="td-primary">{o.orderNo}</td>
                      <td>{fmtDate(o.date)}</td>
                      <td className="td-right" style={{ fontWeight: 600 }}>{currency(o.total)}</td>
                      <td>
                        <Badge variant={o.status === 'Invoiced' ? 'gold' : 'info'}>{o.status}</Badge>
                      </td>
                      <td>
                        <input
                          className="form-input"
                          style={{ height: 30, fontSize: '12.5px', textAlign: 'right', width: 130, display: 'inline-block' }}
                          type="number"
                          max={o.total}
                          value={applied[o.id] || ''}
                          placeholder={currency(o.total)}
                          disabled={!applied[o.id] && applied[o.id] !== 0}
                          onChange={e => setApplied(a => ({ ...a, [o.id]: e.target.value }))}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex-end">
                <div className="li-total-box">
                  <div className="li-total-row"><span>Payment Amount</span><span>{currency(paymentAmount)}</span></div>
                  <div className="li-total-row"><span>Total Applied</span><span style={{ color: 'var(--success)' }}>({currency(totalApplied)})</span></div>
                  <div className={`li-total-row grand`} style={{ color: outstanding > 0 ? 'var(--warn)' : outstanding < 0 ? 'var(--danger)' : 'var(--success)' }}>
                    <span>{outstanding > 0 ? 'Unallocated' : outstanding < 0 ? 'Over-Applied' : 'Fully Applied ✓'}</span>
                    <span>{currency(Math.abs(outstanding))}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </FormSection>
      )}

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="primary" onClick={handlePost}>Post Payment</ActionButton>
      </div>
    </>
  )
}
