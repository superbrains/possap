import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { glAccounts } from '@/data/users'

const BLANK = {
  code: 'CUS-0009',
  name: '', contactPerson: '', phone: '', email: '', address: '', city: '', state: '',
  creditLimit: '', paymentTerms: 'Net 30', glAccount: 'GL-1002', currency: 'NGN',
  status: 'Active', type: 'Corporate', group: 'Enterprise', taxId: '',
}

export default function CustomerForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const upd = (field, val) => setForm(f => ({ ...f, [field]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name) {
      setAlert({ type: 'warn', message: 'Customer name is required.' })
      return
    }
    setAlert({ type: 'success', title: 'Customer Saved', message: `${form.name} has been saved successfully.` })
    setTimeout(() => { setAlert(null); navigate('/master/customers') }, 2500)
  }

  return (
    <>
      <PageHeader
        title="Customer Master Form"
        subtitle="Create or update customer account information"
        breadcrumb={['Master Data', 'Customer Master', 'New Customer']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <form onSubmit={handleSubmit}>
        <FormSection title="Basic Information" icon="👤">
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Customer Code <span className="req">*</span></label>
              <input className="form-input" placeholder="CUS-XXXX" value={form.code} onChange={e => upd('code', e.target.value)} />
              <span className="form-hint">Auto-generated — editable</span>
            </div>
            <div className="form-group">
              <label className="form-label">Customer Type</label>
              <select className="form-select" value={form.type} onChange={e => upd('type', e.target.value)}>
                <option>Corporate</option>
                <option>Individual</option>
              </select>
            </div>
          </div>
          <div className="form-group mb-16">
            <label className="form-label">Customer Name <span className="req">*</span></label>
            <input className="form-input" placeholder="Full company or individual name" value={form.name} onChange={e => upd('name', e.target.value)} />
          </div>
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Contact Person</label>
              <input className="form-input" placeholder="Primary contact name" value={form.contactPerson} onChange={e => upd('contactPerson', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Customer Group</label>
              <select className="form-select" value={form.group} onChange={e => upd('group', e.target.value)}>
                {['Enterprise', 'SME', 'Government', 'Retail', 'NGO'].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" placeholder="+234 8XX XXX XXXX" value={form.phone} onChange={e => upd('phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="name@company.com" value={form.email} onChange={e => upd('email', e.target.value)} />
            </div>
          </div>
          <div className="form-group mb-16">
            <label className="form-label">Address</label>
            <input className="form-input" placeholder="Street address" value={form.address} onChange={e => upd('address', e.target.value)} />
          </div>
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" placeholder="City" value={form.city} onChange={e => upd('city', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">State</label>
              <input className="form-input" placeholder="State" value={form.state} onChange={e => upd('state', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Tax ID / CAC Number</label>
            <input className="form-input" placeholder="RC-XXXXXX" value={form.taxId} onChange={e => upd('taxId', e.target.value)} />
          </div>
        </FormSection>

        <FormSection title="Credit & Account Settings" icon="💳">
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Credit Limit (₦)</label>
              <div className="form-input-group">
                <span className="form-input-prefix">₦</span>
                <input className="form-input" type="number" placeholder="0.00" value={form.creditLimit} onChange={e => upd('creditLimit', e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Payment Terms</label>
              <select className="form-select" value={form.paymentTerms} onChange={e => upd('paymentTerms', e.target.value)}>
                {['Cash on Delivery', 'Net 7', 'Net 15', 'Net 30', 'Net 45', 'Net 60'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">GL Account</label>
              <select className="form-select" value={form.glAccount} onChange={e => upd('glAccount', e.target.value)}>
                {glAccounts.map(g => <option key={g.id} value={g.code}>{g.code} — {g.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Currency</label>
              <select className="form-select" value={form.currency} onChange={e => upd('currency', e.target.value)}>
                <option>NGN</option><option>USD</option><option>EUR</option><option>GBP</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <div className="flex-center gap-8" style={{ paddingTop: 8 }}>
              <label className="toggle">
                <input type="checkbox" checked={form.status === 'Active'} onChange={e => upd('status', e.target.checked ? 'Active' : 'Inactive')} />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
              <span className="text-sm">{form.status}</span>
            </div>
          </div>
        </FormSection>

        <div className="flex-end gap-8">
          <ActionButton variant="ghost" to="/master/customers">Cancel</ActionButton>
          <ActionButton type="submit" variant="primary">Save Customer</ActionButton>
        </div>
      </form>
    </>
  )
}
