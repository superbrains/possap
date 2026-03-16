import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'

const INIT = [
  { id: 1, code: 'SQ', type: 'Sales Quotation', prefix: 'QT-', nextNo: 46, active: true },
  { id: 2, code: 'SO', type: 'Sales Order', prefix: 'SO-2026-', nextNo: 41, active: true },
  { id: 3, code: 'DLV', type: 'Delivery Note', prefix: 'DN-', nextNo: 28, active: true },
  { id: 4, code: 'INV', type: 'AR Invoice', prefix: 'INV-2026-', nextNo: 35, active: true },
  { id: 5, code: 'PMT', type: 'Incoming Payment', prefix: 'PMT-', nextNo: 22, active: true },
  { id: 6, code: 'JNL', type: 'Journal Entry', prefix: 'JNL-', nextNo: 88, active: true },
  { id: 7, code: 'RET', type: 'Sales Return', prefix: 'RET-', nextNo: 7, active: true },
  { id: 8, code: 'STR', type: 'Stock Transfer Request', prefix: 'STR-', nextNo: 14, active: true },
  { id: 9, code: 'STC', type: 'Stock Transfer Confirm', prefix: 'STC-', nextNo: 12, active: true },
  { id: 10, code: 'EOD', type: 'End of Day', prefix: 'EOD-', nextNo: 62, active: true },
]

const TYPES = ['Sales Quotation', 'Sales Order', 'Delivery Note', 'AR Invoice', 'Incoming Payment', 'Journal Entry', 'Sales Return', 'Stock Transfer Request', 'Stock Transfer Confirm', 'End of Day']
const BLANK = { code: '', type: TYPES[0], prefix: '', nextNo: 1, active: true }

export default function DocumentSeries() {
  const [series, setSeries] = useState(INIT)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const handleEdit = (s) => { setEditing(s); setForm({ ...s }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    if (editing) {
      setSeries(prev => prev.map(s => s.id === editing.id ? { ...form, id: editing.id } : s))
    } else {
      setSeries(prev => [...prev, { ...form, id: Date.now() }])
    }
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Document series updated.' : 'New document series created.' })
    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <>
      <PageHeader
        title="Document Series"
        subtitle="Configure document numbering sequences for all transaction types"
        breadcrumb={['Master Data', 'Document Series']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ Add Series</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard title={`Document Series (${series.length})`}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Series Code</th>
              <th>Document Type</th>
              <th>Prefix</th>
              <th className="th-right">Next Number</th>
              <th>Preview</th>
              <th>Active</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {series.map(s => (
              <tr key={s.id}>
                <td className="td-primary">{s.code}</td>
                <td>{s.type}</td>
                <td style={{ fontFamily: 'monospace', color: 'var(--gold)', fontWeight: 600 }}>{s.prefix}</td>
                <td className="td-right" style={{ fontFamily: 'monospace', fontWeight: 600 }}>{String(s.nextNo).padStart(4, '0')}</td>
                <td style={{ fontFamily: 'monospace', fontSize: '12.5px', color: 'var(--text3)' }}>
                  {s.prefix}{String(s.nextNo).padStart(4, '0')}
                </td>
                <td>
                  <Badge variant={s.active ? 'success' : 'neutral'}>{s.active ? 'Active' : 'Inactive'}</Badge>
                </td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(s)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete" onClick={() => {
                      setSeries(prev => prev.filter(x => x.id !== s.id))
                      setAlert({ type: 'info', message: `Series ${s.code} removed.` })
                      setTimeout(() => setAlert(null), 3000)
                    }}>🗑</IconButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Document Series' : 'Add Document Series'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>Save Series</ActionButton>
          </>
        }
      >
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Series Code <span className="req">*</span></label>
            <input className="form-input" placeholder="e.g. SO" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Prefix</label>
            <input className="form-input" placeholder="e.g. SO-2026-" value={form.prefix} onChange={e => setForm(f => ({ ...f, prefix: e.target.value }))} />
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Document Type <span className="req">*</span></label>
          <select className="form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Next Number</label>
            <input className="form-input" type="number" min={1} value={form.nextNo} onChange={e => setForm(f => ({ ...f, nextNo: Number(e.target.value) }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <div className="flex-center gap-8" style={{ paddingTop: 8 }}>
              <label className="toggle">
                <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
              <span className="text-sm">{form.active ? 'Active' : 'Inactive'}</span>
            </div>
          </div>
        </div>
        {form.prefix && form.nextNo && (
          <div className="card" style={{ padding: '12px 16px', background: 'var(--gold-light)', border: '0.5px solid var(--warn-border)', marginTop: 4 }}>
            <span className="label-sm">Preview: </span>
            <span style={{ fontFamily: 'monospace', color: 'var(--gold)', fontWeight: 700, fontSize: 15, marginLeft: 8 }}>
              {form.prefix}{String(form.nextNo).padStart(4, '0')}
            </span>
          </div>
        )}
      </Modal>
    </>
  )
}
