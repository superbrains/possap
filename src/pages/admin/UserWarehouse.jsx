import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { users } from '@/data/users'
import { warehouses } from '@/data/warehouses'

const INITIAL_LINKS = [
  { id: 1, userId: 1, userName: 'Adebayo Kabeer', warehouseId: 1, warehouseName: 'Lagos Central', access: 'Full' },
  { id: 2, userId: 1, userName: 'Adebayo Kabeer', warehouseId: 2, warehouseName: 'Abuja Branch', access: 'Read-only' },
  { id: 3, userId: 2, userName: 'Fatima Al-Hassan', warehouseId: 2, warehouseName: 'Abuja Branch', access: 'Full' },
  { id: 4, userId: 3, userName: 'Chukwuemeka Obi', warehouseId: 1, warehouseName: 'Lagos Central', access: 'Full' },
  { id: 5, userId: 4, userName: 'Amina Yusuf', warehouseId: 3, warehouseName: 'Port Harcourt Depot', access: 'Full' },
  { id: 6, userId: 7, userName: 'Musa Ibrahim', warehouseId: 4, warehouseName: 'Kano Outlet', access: 'Full' },
]

export default function UserWarehouse() {
  const [links, setLinks] = useState(INITIAL_LINKS)
  const [form, setForm] = useState({ userId: '', warehouseId: '', access: 'Full' })
  const [alert, setAlert] = useState(null)

  const handleLink = (e) => {
    e.preventDefault()
    if (!form.userId || !form.warehouseId) {
      setAlert({ type: 'warn', message: 'Please select both a user and a warehouse.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    const user = users.find(u => String(u.id) === form.userId)
    const wh = warehouses.find(w => String(w.id) === form.warehouseId)
    const exists = links.find(l => String(l.userId) === form.userId && String(l.warehouseId) === form.warehouseId)
    if (exists) {
      setAlert({ type: 'warn', message: 'This user is already linked to that warehouse.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    setLinks(prev => [...prev, { id: Date.now(), userId: Number(form.userId), userName: user?.name, warehouseId: Number(form.warehouseId), warehouseName: wh?.name, access: form.access }])
    setForm({ userId: '', warehouseId: '', access: 'Full' })
    setAlert({ type: 'success', message: `${user?.name} linked to ${wh?.name} successfully.` })
    setTimeout(() => setAlert(null), 4000)
  }

  const handleRemove = (id) => {
    setLinks(prev => prev.filter(l => l.id !== id))
    setAlert({ type: 'info', message: 'Warehouse link removed.' })
    setTimeout(() => setAlert(null), 3000)
  }

  return (
    <>
      <PageHeader
        title="User Linking Warehouse"
        subtitle="Assign warehouse access to system users"
        breadcrumb={['Administrator', 'User Linking Warehouse']}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="grid-2 mb-24" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 className="section-title mb-16">Link User to Warehouse</h3>
          <form onSubmit={handleLink}>
            <div className="form-group mb-16">
              <label className="form-label">User <span className="req">*</span></label>
              <select className="form-select" value={form.userId} onChange={e => setForm(f => ({ ...f, userId: e.target.value }))}>
                <option value="">Select user…</option>
                {users.filter(u => u.status === 'Active').map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
              </select>
            </div>
            <div className="form-group mb-16">
              <label className="form-label">Warehouse <span className="req">*</span></label>
              <select className="form-select" value={form.warehouseId} onChange={e => setForm(f => ({ ...f, warehouseId: e.target.value }))}>
                <option value="">Select warehouse…</option>
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name} — {w.city}</option>)}
              </select>
            </div>
            <div className="form-group mb-20">
              <label className="form-label">Access Level</label>
              <select className="form-select" value={form.access} onChange={e => setForm(f => ({ ...f, access: e.target.value }))}>
                <option>Full</option>
                <option>Read-only</option>
                <option>Post Only</option>
              </select>
            </div>
            <ActionButton type="submit" variant="primary">Link Warehouse</ActionButton>
          </form>
        </div>

        <TableCard title={`Linked Records (${links.length})`}>
          <table className="tbl">
            <thead>
              <tr>
                <th>User</th>
                <th>Warehouse</th>
                <th>Access</th>
                <th className="th-right">Remove</th>
              </tr>
            </thead>
            <tbody>
              {links.map(l => (
                <tr key={l.id}>
                  <td className="td-primary">{l.userName}</td>
                  <td>{l.warehouseName}</td>
                  <td><Badge variant={l.access === 'Full' ? 'success' : l.access === 'Read-only' ? 'info' : 'warn'}>{l.access}</Badge></td>
                  <td>
                    <div className="td-actions">
                      <IconButton variant="delete" title="Remove" onClick={() => handleRemove(l.id)}>🗑</IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>
      </div>
    </>
  )
}
