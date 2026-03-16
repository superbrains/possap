import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { currency, fmtDate } from '@/utils/format'

const MOCK_REQUESTS = [
  { id: 1, requestNo: 'STR-0011', date: '2026-03-10', fromWarehouse: 'Lagos Central', toWarehouse: 'Abuja Branch', items: [{ itemCode: 'ITM-E001', name: 'Dell Latitude 5540 Laptop', qty: 5, uom: 'Unit' }, { itemCode: 'ITM-E004', name: 'Samsung 27" 4K Monitor', qty: 5, uom: 'Unit' }], status: 'Pending', requestedBy: 'Fatima Al-Hassan' },
  { id: 2, requestNo: 'STR-0012', date: '2026-03-12', fromWarehouse: 'Port Harcourt Depot', toWarehouse: 'Kano Outlet', items: [{ itemCode: 'ITM-O001', name: 'A4 Copier Paper', qty: 100, uom: 'Ream' }], status: 'Pending', requestedBy: 'Musa Ibrahim' },
  { id: 3, requestNo: 'STR-0013', date: '2026-03-14', fromWarehouse: 'Lagos Central', toWarehouse: 'Port Harcourt Depot', items: [{ itemCode: 'ITM-F001', name: 'Executive Office Chair', qty: 3, uom: 'Unit' }, { itemCode: 'ITM-F002', name: 'L-Shaped Office Desk', qty: 2, uom: 'Unit' }], status: 'Pending', requestedBy: 'Amina Yusuf' },
]

const today = new Date().toISOString().split('T')[0]

export default function StockReceipt() {
  const [selectedReqNo, setSelectedReqNo] = useState('')
  const [receiptNo] = useState('STC-0012')
  const [receiptDate, setReceiptDate] = useState(today)
  const [remarks, setRemarks] = useState('')
  const [alert, setAlert] = useState(null)

  const selectedReq = MOCK_REQUESTS.find(r => r.requestNo === selectedReqNo)

  const handleConfirm = () => {
    if (!selectedReq) { setAlert({ type: 'warn', message: 'Please select a transfer request to confirm.' }); setTimeout(() => setAlert(null), 3000); return }
    setAlert({ type: 'success', title: 'Receipt Confirmed', message: `Stock Transfer ${selectedReq.requestNo} confirmed. Inventory at ${selectedReq.toWarehouse} updated.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Stock Transfer Receipt"
        subtitle="Confirm receipt of transferred stock at the destination warehouse"
        breadcrumb={['Transaction', 'Stock Transfer Receipt']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Lookup Transfer Request" icon="🔍">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Transfer Request No. <span className="req">*</span></label>
            <select className="form-select" value={selectedReqNo} onChange={e => setSelectedReqNo(e.target.value)}>
              <option value="">Select request…</option>
              {MOCK_REQUESTS.filter(r => r.status === 'Pending').map(r => (
                <option key={r.id} value={r.requestNo}>{r.requestNo} — {r.fromWarehouse} → {r.toWarehouse}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Receipt Note No.</label>
            <input className="form-input" value={receiptNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Receipt Date</label>
            <input className="form-input" type="date" value={receiptDate} onChange={e => setReceiptDate(e.target.value)} />
          </div>
        </div>
      </FormSection>

      {selectedReq && (
        <>
          <FormSection title="Transfer Summary" icon="📦">
            <div className="grid-4 mb-16">
              <div><div className="label-sm mb-8">Request No.</div><div style={{ fontWeight: 600 }}>{selectedReq.requestNo}</div></div>
              <div><div className="label-sm mb-8">Request Date</div><div>{fmtDate(selectedReq.date)}</div></div>
              <div><div className="label-sm mb-8">From</div><div style={{ fontWeight: 600, color: 'var(--warn)' }}>{selectedReq.fromWarehouse}</div></div>
              <div><div className="label-sm mb-8">To</div><div style={{ fontWeight: 600, color: 'var(--success)' }}>{selectedReq.toWarehouse}</div></div>
            </div>

            <div className="card mb-16" style={{ padding: '12px 16px', background: 'var(--info-bg)', border: '0.5px solid var(--info-border)' }}>
              <span className="text-sm">Requested by: <strong>{selectedReq.requestedBy}</strong> &nbsp;|&nbsp; Status: <Badge variant="warn">{selectedReq.status}</Badge></span>
            </div>

            <table className="tbl">
              <thead>
                <tr>
                  <th>Item Code</th>
                  <th>Item Name</th>
                  <th className="th-right">Requested Qty</th>
                  <th>UOM</th>
                  <th>Condition</th>
                </tr>
              </thead>
              <tbody>
                {selectedReq.items.map((it, i) => (
                  <tr key={i}>
                    <td className="td-primary">{it.itemCode}</td>
                    <td>{it.name}</td>
                    <td className="td-right" style={{ fontWeight: 600 }}>{it.qty}</td>
                    <td>{it.uom}</td>
                    <td>
                      <select className="form-select" style={{ height: 30, fontSize: '12px', width: 130 }}>
                        <option>Good</option><option>Damaged</option><option>Partial</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FormSection>

          <FormSection title="Receiving Remarks" icon="📝">
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <textarea className="form-textarea" rows={3} placeholder="Any observations at time of receipt…" value={remarks} onChange={e => setRemarks(e.target.value)} />
            </div>
          </FormSection>

          <div className="flex-end gap-8 mt-16">
            <ActionButton variant="ghost" onClick={() => setSelectedReqNo('')}>← Back</ActionButton>
            <ActionButton variant="primary" onClick={handleConfirm}>✓ Confirm Receipt</ActionButton>
          </div>
        </>
      )}
    </>
  )
}
