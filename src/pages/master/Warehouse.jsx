import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { warehouses } from '@/data/warehouses'
import { users } from '@/data/users'

const BLANK = { code: '', name: '', location: '', city: '', address: '', manager: '', capacity: '', status: 'Active', phone: '', email: '' }

export default function Warehouse() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const handleEdit = (w) => { setEditing(w); setForm({ ...w }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Warehouse updated successfully.' : 'New warehouse added.' })
    setTimeout(() => setAlert(null), 4000)
  }

  const managers = users.filter(u => ['Admin', 'Store Manager', 'Sales Manager'].includes(u.role))

  return (
    <>
      <PageHeader
        title="Warehouse Master"
        subtitle="Manage warehouse locations and storage facilities"
        breadcrumb={['Master Data', 'Warehouse']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ Add Warehouse</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`All Warehouses (${warehouses.length})`}
        footer={<span className="table-count">{warehouses.length} warehouse locations</span>}
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Location</th>
              <th>Manager</th>
              <th>Capacity</th>
              <th>Utilization</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {warehouses.map(w => {
              const pct = Math.round((w.used / w.capacity) * 100)
              const fill = pct > 85 ? 'high' : pct > 60 ? 'medium' : 'low'
              return (
                <tr key={w.id}>
                  <td className="td-primary">{w.code}</td>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{w.name}</td>
                  <td>{w.city}</td>
                  <td>{w.manager}</td>
                  <td>{w.capacity.toLocaleString()} units</td>
                  <td style={{ minWidth: 140 }}>
                    <div className="util-bar-wrap">
                      <div className="util-bar">
                        <div className={`util-bar-fill ${fill}`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-muted">{pct}%</span>
                    </div>
                  </td>
                  <td><Badge variant={statusVariant(w.status)}>{w.status}</Badge></td>
                  <td>
                    <div className="td-actions">
                      <IconButton variant="view" title="View">👁</IconButton>
                      <IconButton variant="edit" title="Edit" onClick={() => handleEdit(w)}>✏</IconButton>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </TableCard>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Warehouse — ${editing.name}` : 'Add New Warehouse'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>{editing ? 'Update' : 'Create'} Warehouse</ActionButton>
          </>
        }
      >
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Warehouse Code <span className="req">*</span></label>
            <input className="form-input" placeholder="WH-XXX" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option>Active</option><option>Inactive</option>
            </select>
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Warehouse Name <span className="req">*</span></label>
          <input className="form-input" placeholder="e.g. Lagos Central" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">City</label>
            <input className="form-input" placeholder="City" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Manager</label>
            <select className="form-select" value={form.manager} onChange={e => setForm(f => ({ ...f, manager: e.target.value }))}>
              <option value="">Select manager…</option>
              {managers.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Full Address</label>
          <input className="form-input" placeholder="Street address" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" placeholder="+234..." value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Capacity (units)</label>
            <input className="form-input" type="number" placeholder="5000" value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} />
          </div>
        </div>
      </Modal>
    </>
  )
}
