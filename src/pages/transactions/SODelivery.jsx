import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { StatusTrail } from '@/components/ui/StatusTrail'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { currency, fmtDate } from '@/utils/format'
import { orders } from '@/data/orders'

const STEPS = [
  { label: 'Sales Order', description: 'Order confirmed & locked' },
  { label: 'Picking & Delivery', description: 'Items dispatched to customer' },
  { label: 'AR Invoice', description: 'Invoice raised & sent' },
]

const CONFIRMED = orders.filter(o => o.status === 'Confirmed')

export default function SODelivery() {
  const [currentStep, setCurrentStep] = useState(2)
  const [selectedOrder, setSelectedOrder] = useState(CONFIRMED[0] || null)
  const [delivery, setDelivery] = useState({
    deliveryDate: new Date().toISOString().split('T')[0],
    deliveryNoteNo: 'DN-0028',
    driver: '',
    carrier: '',
    notes: '',
  })
  const [alert, setAlert] = useState(null)

  const handleConfirm = () => {
    if (!delivery.deliveryNoteNo) {
      setAlert({ type: 'warn', message: 'Please enter a delivery note number.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    setCurrentStep(3)
    setAlert({ type: 'success', title: 'Delivery Confirmed', message: `Delivery for ${selectedOrder?.orderNo} confirmed. AR Invoice will be generated.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="SO + Delivery + AR Invoice"
        subtitle="Confirm delivery against a sales order and generate AR invoice"
        breadcrumb={['Transaction', 'SO + Delivery']}
      />

      <StatusTrail steps={STEPS} currentStep={currentStep} />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Select Sales Order" icon="📋">
        <div className="form-group mb-0">
          <label className="form-label">Reference Sales Order <span className="req">*</span></label>
          <select
            className="form-select"
            value={selectedOrder?.orderNo || ''}
            onChange={e => setSelectedOrder(CONFIRMED.find(o => o.orderNo === e.target.value) || null)}
            style={{ maxWidth: 360 }}
          >
            {CONFIRMED.length === 0 && <option value="">No confirmed orders available</option>}
            {CONFIRMED.map(o => (
              <option key={o.id} value={o.orderNo}>{o.orderNo} — {o.customer}</option>
            ))}
          </select>
        </div>
      </FormSection>

      {selectedOrder && (
        <>
          <FormSection title="Order Summary" icon="📦">
            <div className="grid-4 mb-16">
              <div>
                <div className="label-sm mb-8">Order No</div>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{selectedOrder.orderNo}</div>
              </div>
              <div>
                <div className="label-sm mb-8">Customer</div>
                <div style={{ fontWeight: 500 }}>{selectedOrder.customer}</div>
              </div>
              <div>
                <div className="label-sm mb-8">Order Date</div>
                <div>{fmtDate(selectedOrder.date)}</div>
              </div>
              <div>
                <div className="label-sm mb-8">Order Total</div>
                <div style={{ fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-heading)', fontSize: '16px' }}>{currency(selectedOrder.total)}</div>
              </div>
            </div>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Item Code</th>
                  <th>Description</th>
                  <th className="th-right">Qty</th>
                  <th className="th-right">Unit Price</th>
                  <th className="th-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedOrder.items.map((it, i) => (
                  <tr key={i}>
                    <td className="td-primary">{it.itemCode}</td>
                    <td>{it.name}</td>
                    <td className="td-right">{it.qty}</td>
                    <td className="td-right">{currency(it.unitPrice)}</td>
                    <td className="td-right" style={{ fontWeight: 600 }}>{currency(it.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FormSection>

          <FormSection title="Delivery Confirmation" icon="🚚">
            <div className="form-row cols-2">
              <div className="form-group">
                <label className="form-label">Delivery Date <span className="req">*</span></label>
                <input className="form-input" type="date" value={delivery.deliveryDate} onChange={e => setDelivery(d => ({ ...d, deliveryDate: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Delivery Note No. <span className="req">*</span></label>
                <input className="form-input" value={delivery.deliveryNoteNo} onChange={e => setDelivery(d => ({ ...d, deliveryNoteNo: e.target.value }))} placeholder="DN-XXXX" />
              </div>
            </div>
            <div className="form-row cols-2">
              <div className="form-group">
                <label className="form-label">Driver / Delivery Person</label>
                <input className="form-input" placeholder="Driver name" value={delivery.driver} onChange={e => setDelivery(d => ({ ...d, driver: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Carrier / Vehicle No.</label>
                <input className="form-input" placeholder="e.g. ABC-123LA" value={delivery.carrier} onChange={e => setDelivery(d => ({ ...d, carrier: e.target.value }))} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Delivery Notes</label>
              <textarea className="form-textarea" rows={2} placeholder="Any delivery remarks…" value={delivery.notes} onChange={e => setDelivery(d => ({ ...d, notes: e.target.value }))} />
            </div>
          </FormSection>

          <div className="flex-between mt-16">
            <ActionButton variant="ghost" onClick={() => setCurrentStep(1)}>← Back to Order</ActionButton>
            <div className="flex-center gap-8">
              <ActionButton variant="secondary" onClick={() => {}}>Save Draft</ActionButton>
              <ActionButton variant="primary" onClick={handleConfirm} disabled={currentStep === 3}>
                {currentStep === 3 ? '✓ Delivery Confirmed' : 'Confirm & Generate Invoice →'}
              </ActionButton>
            </div>
          </div>
        </>
      )}
    </>
  )
}
