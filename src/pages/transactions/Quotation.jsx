import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { currency } from '@/utils/format'
import { customers } from '@/data/customers'
import { items } from '@/data/items'
import { warehouses } from '@/data/warehouses'
import { users } from '@/data/users'

const today = new Date().toISOString().split('T')[0]
const validUntil = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]

export default function Quotation() {
  const [header, setHeader] = useState({
    docNo: 'QT-0046',
    date: today,
    customer: '',
    warehouse: '',
    validUntil,
    salesRep: 'Chukwuemeka Obi',
    terms: 'Net 30',
    notes: '',
  })

  const [lines, setLines] = useState([
    { id: 1, itemCode: '', name: '', qty: 1, price: 0, disc: 0 }
  ])

  const [alert, setAlert] = useState(null)
  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))

  const addLine = () => setLines(prev => [...prev, { id: Date.now(), itemCode: '', name: '', qty: 1, price: 0, disc: 0 }])
  const removeLine = (id) => setLines(prev => prev.filter(l => l.id !== id))
  const updateLine = (id, field, value) => setLines(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l))

  const handleItemSelect = (id, itemCode) => {
    const item = items.find(it => it.code === itemCode)
    if (item) {
      setLines(prev => prev.map(l => l.id === id ? { ...l, itemCode: item.code, name: item.name, price: item.salePrice } : l))
    } else {
      setLines(prev => prev.map(l => l.id === id ? { ...l, itemCode, name: '' } : l))
    }
  }

  const lineTotal = (l) => Number(l.qty) * Number(l.price) * (1 - Number(l.disc) / 100)
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0)
  const tax = subtotal * 0.075
  const grandTotal = subtotal + tax

  const handleSave = (type) => {
    if (!header.customer) { setAlert({ type: 'warn', message: 'Please select a customer.' }); setTimeout(() => setAlert(null), 3000); return }
    setAlert({ type: 'success', message: `Quotation ${header.docNo} ${type === 'draft' ? 'saved as draft' : 'submitted'} successfully.` })
    setTimeout(() => setAlert(null), 4000)
  }

  const salesReps = users.filter(u => ['Sales Rep', 'Sales Manager'].includes(u.role))

  return (
    <>
      <PageHeader
        title="Sales Quotation"
        subtitle="Create and submit price quotations for customers"
        breadcrumb={['Transaction', 'Sales Quotation']}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Quotation Header" icon="📝">
        <div className="form-row cols-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Document No.</label>
            <input className="form-input" value={header.docNo} readOnly style={{ background: 'var(--muted)', cursor: 'not-allowed' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Date <span className="req">*</span></label>
            <input className="form-input" type="date" value={header.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Valid Until</label>
            <input className="form-input" type="date" value={header.validUntil} onChange={e => upd('validUntil', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Payment Terms</label>
            <select className="form-select" value={header.terms} onChange={e => upd('terms', e.target.value)}>
              {['Cash on Delivery', 'Net 7', 'Net 15', 'Net 30', 'Net 45', 'Net 60'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row cols-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Customer <span className="req">*</span></label>
            <select className="form-select" value={header.customer} onChange={e => upd('customer', e.target.value)}>
              <option value="">Select customer…</option>
              {customers.filter(c => c.status === 'Active').map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Warehouse <span className="req">*</span></label>
            <select className="form-select" value={header.warehouse} onChange={e => upd('warehouse', e.target.value)}>
              <option value="">Select warehouse…</option>
              {warehouses.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Sales Rep</label>
            <select className="form-select" value={header.salesRep} onChange={e => upd('salesRep', e.target.value)}>
              {salesReps.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Notes / Terms</label>
          <textarea className="form-textarea" rows={2} placeholder="Any additional notes or terms…" value={header.notes} onChange={e => upd('notes', e.target.value)} />
        </div>
      </FormSection>

      <FormSection title="Line Items" icon="📦">
        <div className="line-items mb-16">
          <div className="line-items-header">
            <span className="li-col-no li-header-label">#</span>
            <span className="li-col-item li-header-label">Item Code</span>
            <span className="li-col-desc li-header-label">Description</span>
            <span className="li-col-qty li-header-label">Qty</span>
            <span className="li-col-price li-header-label">Unit Price</span>
            <span className="li-col-disc li-header-label">Disc %</span>
            <span className="li-col-total li-header-label">Total</span>
            <span className="li-col-del" />
          </div>
          {lines.map((l, i) => (
            <div key={l.id} className="line-items-row">
              <span className="li-col-no">{i + 1}</span>
              <div className="li-col-item">
                <select
                  className="form-select"
                  style={{ height: 32, fontSize: '12.5px' }}
                  value={l.itemCode}
                  onChange={e => handleItemSelect(l.id, e.target.value)}
                >
                  <option value="">Select item…</option>
                  {items.map(it => <option key={it.id} value={it.code}>{it.code}</option>)}
                </select>
              </div>
              <div className="li-col-desc">
                <input
                  className="form-input"
                  style={{ height: 32, fontSize: '12.5px' }}
                  placeholder="Description"
                  value={l.name}
                  onChange={e => updateLine(l.id, 'name', e.target.value)}
                />
              </div>
              <div className="li-col-qty">
                <input
                  className="form-input"
                  style={{ height: 32, fontSize: '12.5px' }}
                  type="number"
                  min={1}
                  value={l.qty}
                  onChange={e => updateLine(l.id, 'qty', e.target.value)}
                />
              </div>
              <div className="li-col-price">
                <input
                  className="form-input"
                  style={{ height: 32, fontSize: '12.5px' }}
                  type="number"
                  min={0}
                  value={l.price}
                  onChange={e => updateLine(l.id, 'price', e.target.value)}
                />
              </div>
              <div className="li-col-disc">
                <input
                  className="form-input"
                  style={{ height: 32, fontSize: '12.5px' }}
                  type="number"
                  min={0}
                  max={100}
                  value={l.disc}
                  onChange={e => updateLine(l.id, 'disc', e.target.value)}
                />
              </div>
              <span className="li-col-total" style={{ fontWeight: 600, color: 'var(--text)', fontSize: '13px' }}>
                {currency(lineTotal(l))}
              </span>
              <div className="li-col-del">
                {lines.length > 1 && (
                  <button
                    type="button"
                    className="action-btn action-btn-delete"
                    onClick={() => removeLine(l.id)}
                    title="Remove line"
                  >✕</button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex-between">
          <ActionButton variant="ghost" size="sm" onClick={addLine}>+ Add Line</ActionButton>
          <div className="li-total-box">
            <div className="li-total-row">
              <span>Subtotal</span>
              <span>{currency(subtotal)}</span>
            </div>
            <div className="li-total-row">
              <span>VAT (7.5%)</span>
              <span>{currency(tax)}</span>
            </div>
            <div className="li-total-row grand">
              <span>Grand Total</span>
              <span>{currency(grandTotal)}</span>
            </div>
          </div>
        </div>
      </FormSection>

      <div className="flex-end gap-8 mt-24">
        <ActionButton variant="ghost" onClick={() => handleSave('draft')}>Save Draft</ActionButton>
        <ActionButton variant="navy" onClick={() => handleSave('submit')}>Submit Quotation →</ActionButton>
      </div>
    </>
  )
}
