import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { currency } from '@/utils/format'
import { glAccounts } from '@/data/users'

const today = new Date().toISOString().split('T')[0]

const INIT_LINES = [
  { id: 1, glCode: 'GL-1001', glName: 'Cash & Cash Equivalents', description: '', type: 'Dr', amount: 0 },
  { id: 2, glCode: 'GL-3001', glName: 'Sales Revenue', description: '', type: 'Cr', amount: 0 },
]

export default function Journal() {
  const [header, setHeader] = useState({
    journalNo: 'JNL-0088',
    postingDate: today,
    memo: '',
    currency: 'NGN',
  })
  const [lines, setLines] = useState(INIT_LINES)
  const [alert, setAlert] = useState(null)

  const upd = (f, v) => setHeader(h => ({ ...h, [f]: v }))

  const addLine = () => setLines(prev => [...prev, { id: Date.now(), glCode: '', glName: '', description: '', type: 'Dr', amount: 0 }])
  const removeLine = (id) => { if (lines.length > 2) setLines(prev => prev.filter(l => l.id !== id)) }
  const updateLine = (id, field, value) => {
    setLines(prev => prev.map(l => {
      if (l.id !== id) return l
      if (field === 'glCode') {
        const gl = glAccounts.find(g => g.code === value)
        return { ...l, glCode: value, glName: gl?.name || '' }
      }
      return { ...l, [field]: value }
    }))
  }

  const totalDebit = lines.filter(l => l.type === 'Dr').reduce((s, l) => s + Number(l.amount), 0)
  const totalCredit = lines.filter(l => l.type === 'Cr').reduce((s, l) => s + Number(l.amount), 0)
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01 && totalDebit > 0

  const handlePost = () => {
    if (!isBalanced) {
      setAlert({ type: 'danger', message: 'Journal entry is not balanced. Total debits must equal total credits.' })
      setTimeout(() => setAlert(null), 4000)
      return
    }
    setAlert({ type: 'success', title: 'Journal Posted', message: `Journal ${header.journalNo} posted successfully. Total: ${currency(totalDebit)}` })
    setTimeout(() => setAlert(null), 5000)
  }

  return (
    <>
      <PageHeader
        title="Journal Entry"
        subtitle="Post manual journal entries to the general ledger"
        breadcrumb={['Transaction', 'Journal Entry']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <FormSection title="Journal Header" icon="📒">
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="form-group">
            <label className="form-label">Journal No.</label>
            <input className="form-input" value={header.journalNo} readOnly style={{ background: 'var(--muted)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Posting Date <span className="req">*</span></label>
            <input className="form-input" type="date" value={header.postingDate} onChange={e => upd('postingDate', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Currency</label>
            <select className="form-select" value={header.currency} onChange={e => upd('currency', e.target.value)}>
              <option>NGN</option><option>USD</option><option>EUR</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Memo / Description</label>
          <input className="form-input" placeholder="Journal entry description…" value={header.memo} onChange={e => upd('memo', e.target.value)} />
        </div>
      </FormSection>

      <FormSection title="Journal Lines" icon="⚖">
        <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className={`balanced-indicator ${isBalanced ? 'ok' : 'bad'}`}>
            {isBalanced ? '✓ Balanced' : totalDebit > 0 || totalCredit > 0 ? `✕ Out of balance — ${currency(Math.abs(totalDebit - totalCredit))}` : '— Enter amounts'}
          </div>
          <ActionButton variant="ghost" size="sm" onClick={addLine}>+ Add Line</ActionButton>
        </div>

        <table className="tbl" style={{ tableLayout: 'fixed' }}>
          <thead>
            <tr>
              <th style={{ width: 150 }}>GL Account</th>
              <th>Account Name</th>
              <th>Description</th>
              <th style={{ width: 60 }}>Dr/Cr</th>
              <th style={{ width: 140 }} className="th-right">Amount (₦)</th>
              <th style={{ width: 40 }} />
            </tr>
          </thead>
          <tbody>
            {lines.map(l => (
              <tr key={l.id}>
                <td>
                  <select className="form-select" style={{ height: 32, fontSize: '12.5px' }} value={l.glCode} onChange={e => updateLine(l.id, 'glCode', e.target.value)}>
                    <option value="">Select GL…</option>
                    {glAccounts.map(g => <option key={g.id} value={g.code}>{g.code}</option>)}
                  </select>
                </td>
                <td style={{ fontSize: 12.5, color: 'var(--text3)' }}>{l.glName || '—'}</td>
                <td>
                  <input className="form-input" style={{ height: 32, fontSize: '12.5px' }} placeholder="Line description" value={l.description} onChange={e => updateLine(l.id, 'description', e.target.value)} />
                </td>
                <td>
                  <select className="form-select" style={{ height: 32, fontSize: '12.5px' }} value={l.type} onChange={e => updateLine(l.id, 'type', e.target.value)}>
                    <option value="Dr">Dr</option>
                    <option value="Cr">Cr</option>
                  </select>
                </td>
                <td>
                  <input className="form-input" style={{ height: 32, fontSize: '12.5px', textAlign: 'right' }} type="number" min={0} value={l.amount || ''} onChange={e => updateLine(l.id, 'amount', e.target.value)} />
                </td>
                <td>
                  {lines.length > 2 && (
                    <button className="action-btn action-btn-delete" onClick={() => removeLine(l.id)} title="Remove">✕</button>
                  )}
                </td>
              </tr>
            ))}
            <tr style={{ background: 'var(--muted2)' }}>
              <td colSpan={4} style={{ textAlign: 'right', fontWeight: 600, fontSize: '12px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Totals</td>
              <td>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '4px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                    <span style={{ color: 'var(--text3)' }}>Dr:</span>
                    <span style={{ fontWeight: 600 }}>{currency(totalDebit)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                    <span style={{ color: 'var(--text3)' }}>Cr:</span>
                    <span style={{ fontWeight: 600 }}>{currency(totalCredit)}</span>
                  </div>
                </div>
              </td>
              <td />
            </tr>
          </tbody>
        </table>
      </FormSection>

      <div className="flex-end gap-8 mt-16">
        <ActionButton variant="ghost">Cancel</ActionButton>
        <ActionButton variant="primary" onClick={handlePost} disabled={!isBalanced}>Post Journal Entry</ActionButton>
      </div>
    </>
  )
}
