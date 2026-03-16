import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { currency } from '@/utils/format'
import { customers } from '@/data/customers'
import { orders } from '@/data/orders'
import { items } from '@/data/items'

const today = new Date().toISOString().split('T')[0]
const REASONS = ['Defective / Damaged', 'Wrong Item Delivered', 'Customer Changed Mind', 'Duplicate Order', 'Quality Issue', 'Other']

export default function Return() {
  const [header, setHeader] = useState({
    returnNo: 'RET-0007',
    date: today,
    customer: '',
    refInvoice: '',
    reason: REASONS[0],
    notes: '',
  })
  const [lines, setLines] = useState([{ id: 1, itemCode: '', name: '', qty: 1, price: 0 }])
  const [alert, setAlert] = useState(null)

  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))
  const addLine = () => setLines(prev => [...prev, { id: Date.now(), itemCode: '', name: '', qty: 1, price: 0 }])
  const removeLine = (id) => { if (lines.length > 1) setLines(prev => prev.filter(l => l.id !== id)) }
  const updateLine = (id, f, v) => setLines(prev => prev.map(l => {
    if (l.id !== id) return l
    if (f === 'itemCode') {
      const it = items.find(i => i.code === v)
      return { ...l, itemCode: v, name: it?.name || '', price: it?.salePrice || 0 }
    }
    return { ...l, [f]: v }
  }))

  const custOrders = orders.filter(o => o.customer === header.customer && ['Invoiced', 'Delivered'].includes(o.status))
  const subtotal = lines.reduce((s, l) => s + Number(l.qty) * Number(l.price), 0)
  const vat = subtotal * 0.075
  const total = subtotal + vat

  const handleProcess = () => {
    if (!header.customer) { setAlert({ type: 'warn', message: 'Please select a customer.' }); setTimeout(() => setAlert(null), 3000); return }
    setAlert({ type: 'success', title: 'Return Processed', message: `Sales Return ${header.returnNo} processed. Credit note will be generated.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Sales Return"
        subtitle="Process customer returns and generate credit notes"
        breadcrumb={['Transaction', 'Sales Return']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Return Header" icon="↩">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Return No.</label>
            <input className="form-input" value={header.returnNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Return Date</label>
            <input className="form-input" type="date" value={header.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Customer <span className="req">*</span></label>
            <select className="form-select" value={header.customer} onChange={e => { upd('customer', e.target.value); upd('refInvoice', '') }}>
              <option value="">Select customer…</option>
              {customers.filter(c => c.status === 'Active').map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="form-group">
            <label className="form-label">Reference Invoice / Order</label>
            <select className="form-select" value={header.refInvoice} onChange={e => upd('refInvoice', e.target.value)} disabled={!header.customer}>
              <option value="">Select reference…</option>
              {custOrders.map(o => <option key={o.id} value={o.orderNo}>{o.orderNo} — {currency(o.total)}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Return Reason <span className="req">*</span></label>
            <select className="form-select" value={header.reason} onChange={e => upd('reason', e.target.value)}>
              {REASONS.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Notes</label>
          <textarea className="form-textarea" rows={2} value={header.notes} onChange={e => upd('notes', e.target.value)} placeholder="Additional details about the return…" />
        </div>
      </FormSection>

      <FormSection title="Return Items" icon="📦">
        <div className="line-items mb-16">
          <div className="line-items-header">
            <span className="li-col-no li-header-label">#</span>
            <span className="li-col-item li-header-label">Item</span>
            <span className="li-col-desc li-header-label">Description</span>
            <span className="li-col-qty li-header-label">Qty</span>
            <span className="li-col-price li-header-label">Unit Price</span>
            <span className="li-col-total li-header-label">Total</span>
            <span className="li-col-del" />
          </div>
          {lines.map((l, i) => (
            <div key={l.id} className="line-items-row">
              <span className="li-col-no">{i + 1}</span>
              <div className="li-col-item">
                <select className="form-select" style={{ height: 32, fontSize: '12.5px' }} value={l.itemCode} onChange={e => updateLine(l.id, 'itemCode', e.target.value)}>
                  <option value="">Select item…</option>
                  {items.map(it => <option key={it.id} value={it.code}>{it.code}</option>)}
                </select>
              </div>
              <div className="li-col-desc">
                <input className="form-input" style={{ height: 32, fontSize: '12.5px' }} value={l.name} placeholder="Item name" readOnly />
              </div>
              <div className="li-col-qty">
                <input className="form-input" style={{ height: 32, fontSize: '12.5px' }} type="number" min={1} value={l.qty} onChange={e => updateLine(l.id, 'qty', e.target.value)} />
              </div>
              <div className="li-col-price">
                <input className="form-input" style={{ height: 32, fontSize: '12.5px' }} type="number" value={l.price} onChange={e => updateLine(l.id, 'price', e.target.value)} />
              </div>
              <span className="li-col-total" style={{ fontWeight: 600 }}>{currency(Number(l.qty) * Number(l.price))}</span>
              <div className="li-col-del">
                {lines.length > 1 && <button type="button" className="action-btn action-btn-delete" onClick={() => removeLine(l.id)}>✕</button>}
              </div>
            </div>
          ))}
        </div>
        <div className="flex-between">
          <ActionButton variant="ghost" size="sm" onClick={addLine}>+ Add Item</ActionButton>
          <div className="li-total-box">
            <div className="li-total-row"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
            <div className="li-total-row"><span>VAT (7.5%)</span><span>{currency(vat)}</span></div>
            <div className="li-total-row grand"><span>Credit Note Total</span><span>{currency(total)}</span></div>
          </div>
        </div>
      </FormSection>

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="primary" onClick={handleProcess}>Process Return</ActionButton>
      </div>
    </>
  )
}
