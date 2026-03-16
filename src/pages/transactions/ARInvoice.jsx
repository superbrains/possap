import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { currency, fmtDate } from '@/utils/format'
import { customers } from '@/data/customers'
import { orders } from '@/data/orders'

const today = new Date().toISOString().split('T')[0]

export default function ARInvoice() {
  const [header, setHeader] = useState({
    invoiceNo: 'INV-2026-0035',
    date: today,
    dueDate: '',
    customer: '',
    refSO: '',
    notes: '',
  })
  const [payment, setPayment] = useState({
    method: 'Bank Transfer',
    amount: '',
    bankAccount: '',
    reference: '',
    paymentDate: today,
  })
  const [alert, setAlert] = useState(null)

  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))
  const updPay = (f, v) => setPayment(p => ({ ...p, [f]: v }))

  const selectedCustomer = customers.find(c => c.name === header.customer)
  const relatedOrders = orders.filter(o => o.customer === header.customer && ['Delivered', 'Confirmed'].includes(o.status))

  const selectedOrder = relatedOrders.find(o => o.orderNo === header.refSO)
  const invoiceTotal = selectedOrder?.total || 0
  const balance = invoiceTotal - Number(payment.amount || 0)

  const handlePost = () => {
    if (!header.customer) { setAlert({ type: 'warn', message: 'Please select a customer.' }); setTimeout(() => setAlert(null), 3000); return }
    setAlert({ type: 'success', title: 'Invoice Posted', message: `Invoice ${header.invoiceNo} posted successfully. Payment of ${currency(Number(payment.amount))} applied.` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="AR Invoice + Payment Cash"
        subtitle="Post accounts receivable invoice with cash payment"
        breadcrumb={['Transaction', 'AR Invoice']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Invoice Header" icon="🧾">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Invoice No.</label>
            <input className="form-input" value={header.invoiceNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Invoice Date <span className="req">*</span></label>
            <input className="form-input" type="date" value={header.date} onChange={e => upd('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input className="form-input" type="date" value={header.dueDate} onChange={e => upd('dueDate', e.target.value)} />
          </div>
        </div>
        <div className="form-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="form-group">
            <label className="form-label">Customer <span className="req">*</span></label>
            <select className="form-select" value={header.customer} onChange={e => { upd('customer', e.target.value); upd('refSO', '') }}>
              <option value="">Select customer…</option>
              {customers.filter(c => c.status === 'Active').map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Reference Sales Order</label>
            <select className="form-select" value={header.refSO} onChange={e => upd('refSO', e.target.value)} disabled={!header.customer}>
              <option value="">Select order…</option>
              {relatedOrders.map(o => <option key={o.id} value={o.orderNo}>{o.orderNo} — {currency(o.total)}</option>)}
            </select>
          </div>
        </div>

        {selectedCustomer && (
          <div className="card" style={{ padding: '14px 16px', background: 'var(--muted2)', border: '0.5px solid var(--border)', marginTop: 4 }}>
            <div className="grid-4" style={{ gap: 16 }}>
              <div><div className="label-sm mb-4">Payment Terms</div><div className="text-sm">{selectedCustomer.paymentTerms}</div></div>
              <div><div className="label-sm mb-4">Credit Limit</div><div className="text-sm">{currency(selectedCustomer.creditLimit)}</div></div>
              <div><div className="label-sm mb-4">Outstanding Balance</div><div className="text-sm" style={{ color: selectedCustomer.balance > 0 ? 'var(--success)' : 'var(--danger)' }}>{currency(selectedCustomer.balance)}</div></div>
              <div><div className="label-sm mb-4">Invoice Total</div><div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--gold)', fontSize: 16 }}>{currency(invoiceTotal)}</div></div>
            </div>
          </div>
        )}

        <div className="form-group mt-16">
          <label className="form-label">Notes</label>
          <textarea className="form-textarea" rows={2} value={header.notes} onChange={e => upd('notes', e.target.value)} placeholder="Invoice notes or payment instructions…" />
        </div>
      </FormSection>

      <FormSection title="Cash Payment" icon="💵">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <select className="form-select" value={payment.method} onChange={e => updPay('method', e.target.value)}>
              {['Cash', 'Bank Transfer', 'Cheque', 'POS', 'Mobile Money'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Payment Date</label>
            <input className="form-input" type="date" value={payment.paymentDate} onChange={e => updPay('paymentDate', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Amount Received (₦) <span className="req">*</span></label>
            <div className="form-input-group">
              <span className="form-input-prefix">₦</span>
              <input className="form-input" type="number" value={payment.amount} onChange={e => updPay('amount', e.target.value)} placeholder="0.00" />
            </div>
          </div>
        </div>
        <div className="form-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="form-group">
            <label className="form-label">Bank Account</label>
            <input className="form-input" placeholder="e.g. GTBank - KCG Main Account" value={payment.bankAccount} onChange={e => updPay('bankAccount', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Reference / Teller No.</label>
            <input className="form-input" placeholder="Transaction reference" value={payment.reference} onChange={e => updPay('reference', e.target.value)} />
          </div>
        </div>

        {Number(payment.amount) > 0 && (
          <div className="li-total-box" style={{ marginTop: 12 }}>
            <div className="li-total-row"><span>Invoice Total</span><span>{currency(invoiceTotal)}</span></div>
            <div className="li-total-row"><span>Amount Received</span><span style={{ color: 'var(--success)' }}>({currency(Number(payment.amount))})</span></div>
            <div className={`li-total-row grand`} style={{ color: balance > 0 ? 'var(--warn)' : balance < 0 ? 'var(--danger)' : 'var(--success)' }}>
              <span>{balance > 0 ? 'Balance Due' : balance < 0 ? 'Overpayment' : 'Fully Settled ✓'}</span>
              <span>{currency(Math.abs(balance))}</span>
            </div>
          </div>
        )}
      </FormSection>

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="primary" onClick={handlePost}>Post Invoice & Payment</ActionButton>
      </div>
    </>
  )
}
