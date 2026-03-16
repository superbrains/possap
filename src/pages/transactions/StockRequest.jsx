import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { currency } from '@/utils/format'
import { items } from '@/data/items'
import { warehouses } from '@/data/warehouses'

const today = new Date().toISOString().split('T')[0]

export default function StockRequest() {
  const [header, setHeader] = useState({
    requestNo: 'STR-0014',
    date: today,
    fromWarehouse: '',
    toWarehouse: '',
    notes: '',
  })
  const [lines, setLines] = useState([{ id: 1, itemCode: '', name: '', availableQty: 0, requestQty: 1, uom: '' }])
  const [alert, setAlert] = useState(null)

  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))
  const addLine = () => setLines(prev => [...prev, { id: Date.now(), itemCode: '', name: '', availableQty: 0, requestQty: 1, uom: '' }])
  const removeLine = (id) => { if (lines.length > 1) setLines(prev => prev.filter(l => l.id !== id)) }
  const updateLine = (id, f, v) => setLines(prev => prev.map(l => {
    if (l.id !== id) return l
    if (f === 'itemCode') {
      const it = items.find(i => i.code === v)
      return { ...l, itemCode: v, name: it?.name || '', availableQty: it?.stockQty || 0, uom: it?.uom || '' }
    }
    return { ...l, [f]: v }
  }))

  const sourceItems = items.filter(it => it.warehouseId === warehouses.find(w => w.name === header.fromWarehouse)?.id)

  const handleSubmit = () => {
    if (!header.fromWarehouse || !header.toWarehouse) {
      setAlert({ type: 'warn', message: 'Please select both source and destination warehouses.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    if (header.fromWarehouse === header.toWarehouse) {
      setAlert({ type: 'danger', message: 'Source and destination warehouses must be different.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    setAlert({ type: 'success', title: 'Request Submitted', message: `Stock Transfer Request ${header.requestNo} submitted for approval.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Stock Transfer Request"
        subtitle="Request stock movement between warehouse locations"
        breadcrumb={['Transaction', 'Stock Transfer Request']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Transfer Header" icon="🔄">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Request No.</label>
            <input className="form-input" value={header.requestNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Request Date</label>
            <input className="form-input" type="date" value={header.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">From Warehouse <span className="req">*</span></label>
            <select className="form-select" value={header.fromWarehouse} onChange={e => { upd('fromWarehouse', e.target.value); setLines([{ id: 1, itemCode: '', name: '', availableQty: 0, requestQty: 1, uom: '' }]) }}>
              <option value="">Select source…</option>
              {warehouses.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">To Warehouse <span className="req">*</span></label>
            <select className="form-select" value={header.toWarehouse} onChange={e => upd('toWarehouse', e.target.value)}>
              <option value="">Select destination…</option>
              {warehouses.filter(w => w.name !== header.fromWarehouse).map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Notes / Reason for Transfer</label>
          <textarea className="form-textarea" rows={2} value={header.notes} onChange={e => upd('notes', e.target.value)} placeholder="Reason for transfer…" />
        </div>
      </FormSection>

      <FormSection title="Items to Transfer" icon="📦">
        <div className="line-items mb-16">
          <div className="line-items-header">
            <span className="li-col-no li-header-label">#</span>
            <span className="li-col-item li-header-label">Item Code</span>
            <span className="li-col-desc li-header-label">Item Name</span>
            <span style={{ width: 80, flexShrink: 0 }} className="li-header-label">Avail.</span>
            <span className="li-col-qty li-header-label">Req. Qty</span>
            <span style={{ width: 60, flexShrink: 0 }} className="li-header-label">UOM</span>
            <span className="li-col-del" />
          </div>
          {lines.map((l, i) => (
            <div key={l.id} className="line-items-row">
              <span className="li-col-no">{i + 1}</span>
              <div className="li-col-item">
                <select className="form-select" style={{ height: 32, fontSize: '12.5px' }} value={l.itemCode} onChange={e => updateLine(l.id, 'itemCode', e.target.value)}>
                  <option value="">Select…</option>
                  {(header.fromWarehouse ? sourceItems : items).map(it => <option key={it.id} value={it.code}>{it.code}</option>)}
                </select>
              </div>
              <div className="li-col-desc">
                <span style={{ fontSize: '12.5px', color: 'var(--text2)' }}>{l.name || '—'}</span>
              </div>
              <div style={{ width: 80, flexShrink: 0 }}>
                <span style={{ fontSize: '12.5px', fontWeight: 600, color: l.availableQty > 0 ? 'var(--success)' : 'var(--danger)' }}>{l.availableQty}</span>
              </div>
              <div className="li-col-qty">
                <input className="form-input" style={{ height: 32, fontSize: '12.5px' }} type="number" min={1} max={l.availableQty || 9999} value={l.requestQty} onChange={e => updateLine(l.id, 'requestQty', e.target.value)} />
              </div>
              <span style={{ width: 60, flexShrink: 0, fontSize: '12.5px', color: 'var(--text3)' }}>{l.uom}</span>
              <div className="li-col-del">
                {lines.length > 1 && <button type="button" className="action-btn action-btn-delete" onClick={() => removeLine(l.id)}>✕</button>}
              </div>
            </div>
          ))}
        </div>
        <ActionButton variant="ghost" size="sm" onClick={addLine}>+ Add Item</ActionButton>
      </FormSection>

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="primary" onClick={handleSubmit}>Submit Transfer Request</ActionButton>
      </div>
    </>
  )
}
