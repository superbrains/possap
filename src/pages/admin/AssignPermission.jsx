import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { users } from '@/data/users'

const MODULES = [
  'Dashboard', 'User Master', 'Warehouse Master', 'Item Master', 'Customer Master',
  'Sales Opportunity', 'Sales Quotation', 'Sales Order', 'Delivery', 'AR Invoice',
  'Journal Entry', 'Incoming Payment', 'Sales Return', 'Stock Transfer', 'End of Day',
  'Reports',
]

const PERMS = ['View', 'Create', 'Edit', 'Delete']

function initPerms(uid) {
  // Pre-fill some permissions based on role
  const user = users.find(u => String(u.id) === uid)
  const defaults = {}
  MODULES.forEach(m => {
    defaults[m] = {}
    PERMS.forEach(p => {
      if (user?.role === 'Admin') defaults[m][p] = true
      else if (user?.role === 'Sales Manager') defaults[m][p] = p !== 'Delete'
      else if (user?.role === 'Accountant') defaults[m][p] = ['Journal Entry', 'Incoming Payment', 'AR Invoice', 'Reports', 'Dashboard'].includes(m) ? p === 'View' || p === 'Create' : p === 'View'
      else defaults[m][p] = ['Dashboard', 'Sales Quotation', 'Sales Order', 'Delivery'].includes(m) ? p === 'View' || p === 'Create' : p === 'View'
    })
  })
  return defaults
}

export default function AssignPermission() {
  const [selectedUser, setSelectedUser] = useState('')
  const [perms, setPerms] = useState({})
  const [alert, setAlert] = useState(null)

  const handleUserChange = (uid) => {
    setSelectedUser(uid)
    if (uid) setPerms(initPerms(uid))
    else setPerms({})
  }

  const toggle = (mod, perm) => {
    setPerms(p => ({ ...p, [mod]: { ...p[mod], [perm]: !p[mod]?.[perm] } }))
  }

  const toggleAll = (mod, val) => {
    const row = {}
    PERMS.forEach(p => { row[p] = val })
    setPerms(p => ({ ...p, [mod]: row }))
  }

  const handleSave = () => {
    setAlert({ type: 'success', message: 'Permissions updated successfully.' })
    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <>
      <PageHeader
        title="Assign Permission"
        subtitle="Configure module-level permissions for each user"
        breadcrumb={['Administrator', 'Assign Permission']}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="card mb-24" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px' }}>
        <label className="form-label" style={{ margin: 0, whiteSpace: 'nowrap' }}>Select User:</label>
        <select
          className="form-select"
          style={{ maxWidth: 340 }}
          value={selectedUser}
          onChange={e => handleUserChange(e.target.value)}
        >
          <option value="">Choose a user…</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name} — {u.role}</option>)}
        </select>
        {selectedUser && (
          <ActionButton variant="primary" size="sm" onClick={handleSave}>Save Permissions</ActionButton>
        )}
      </div>

      {selectedUser && (
        <div className="table-card">
          <div className="table-card-header">
            <span className="table-card-title">Module Permissions</span>
            <div className="flex-center gap-8">
              <ActionButton variant="ghost" size="sm" onClick={() => {
                const all = {}; MODULES.forEach(m => { all[m] = {}; PERMS.forEach(p => { all[m][p] = true }) }); setPerms(all)
              }}>Grant All</ActionButton>
              <ActionButton variant="ghost" size="sm" onClick={() => {
                const none = {}; MODULES.forEach(m => { none[m] = {}; PERMS.forEach(p => { none[m][p] = false }) }); setPerms(none)
              }}>Revoke All</ActionButton>
            </div>
          </div>
          <div className="table-card-body">
            <table className="perm-table">
              <thead>
                <tr>
                  <th>Module</th>
                  {PERMS.map(p => <th key={p}>{p}</th>)}
                  <th>All</th>
                </tr>
              </thead>
              <tbody>
                {MODULES.map(mod => {
                  const allChecked = PERMS.every(p => perms[mod]?.[p])
                  return (
                    <tr key={mod}>
                      <td>{mod}</td>
                      {PERMS.map(p => (
                        <td key={p}>
                          <input
                            type="checkbox"
                            checked={!!perms[mod]?.[p]}
                            onChange={() => toggle(mod, p)}
                            style={{ accentColor: 'var(--gold)', cursor: 'pointer', width: 15, height: 15 }}
                          />
                        </td>
                      ))}
                      <td>
                        <input
                          type="checkbox"
                          checked={allChecked}
                          onChange={e => toggleAll(mod, e.target.checked)}
                          style={{ accentColor: 'var(--navy)', cursor: 'pointer', width: 15, height: 15 }}
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!selectedUser && (
        <div className="empty-state card">
          <div className="empty-state-icon">🔐</div>
          <div className="empty-state-title">Select a User</div>
          <div className="empty-state-desc">Choose a user above to view and edit their permissions</div>
        </div>
      )}
    </>
  )
}
