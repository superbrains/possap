import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { users } from '@/data/users'

const SCREENS = [
  { screen: 'Dashboard', menu: 'Main Menu' },
  { screen: 'User Master', menu: 'Administrator' },
  { screen: 'Change Password', menu: 'Administrator' },
  { screen: 'Reset Password', menu: 'Administrator' },
  { screen: 'Assign Permission', menu: 'Administrator' },
  { screen: 'Access Right', menu: 'Administrator' },
  { screen: 'Warehouse Master', menu: 'Master Data' },
  { screen: 'Item Master', menu: 'Master Data' },
  { screen: 'Customer Master', menu: 'Master Data' },
  { screen: 'Lead Master', menu: 'Master Data' },
  { screen: 'Service Call', menu: 'Master Data' },
  { screen: 'Sales Opportunity', menu: 'Transaction' },
  { screen: 'Sales Quotation', menu: 'Transaction' },
  { screen: 'SO + Delivery', menu: 'Transaction' },
  { screen: 'AR Invoice', menu: 'Transaction' },
  { screen: 'Journal Entry', menu: 'Transaction' },
  { screen: 'Incoming Payment', menu: 'Transaction' },
  { screen: 'Sales Return', menu: 'Transaction' },
  { screen: 'Stock Transfer', menu: 'Transaction' },
  { screen: 'End of Day', menu: 'Transaction' },
  { screen: 'Reports Hub', menu: 'Reports' },
]

export default function AccessRight() {
  const [selectedUser, setSelectedUser] = useState('')
  const [access, setAccess] = useState({})
  const [alert, setAlert] = useState(null)

  const handleUserChange = (uid) => {
    setSelectedUser(uid)
    if (!uid) { setAccess({}); return }
    const user = users.find(u => String(u.id) === uid)
    const a = {}
    SCREENS.forEach(s => {
      a[s.screen] = user?.role === 'Admin' ? true : !['Assign Permission', 'Access Right', 'Reset Password'].includes(s.screen)
    })
    setAccess(a)
  }

  const toggle = (screen) => setAccess(a => ({ ...a, [screen]: !a[screen] }))

  const handleSave = () => {
    setAlert({ type: 'success', message: 'Access rights saved successfully.' })
    setTimeout(() => setAlert(null), 4000)
  }

  const menus = [...new Set(SCREENS.map(s => s.menu))]

  return (
    <>
      <PageHeader
        title="Access Right"
        subtitle="Control screen-level access for each user"
        breadcrumb={['Administrator', 'Access Right']}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="card mb-24" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px' }}>
        <label className="form-label" style={{ margin: 0, whiteSpace: 'nowrap' }}>Select User:</label>
        <select className="form-select" style={{ maxWidth: 340 }} value={selectedUser} onChange={e => handleUserChange(e.target.value)}>
          <option value="">Choose a user…</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name} — {u.role}</option>)}
        </select>
        {selectedUser && (
          <ActionButton variant="primary" size="sm" onClick={handleSave}>Save Access Rights</ActionButton>
        )}
      </div>

      {selectedUser ? (
        <div className="table-card">
          <div className="table-card-header">
            <span className="table-card-title">Screen Access</span>
            <span className="text-sm text-muted">
              {Object.values(access).filter(Boolean).length} / {SCREENS.length} screens accessible
            </span>
          </div>
          <div className="table-card-body">
            <table className="perm-table">
              <thead>
                <tr>
                  <th>Screen</th>
                  <th>Menu</th>
                  <th>Access</th>
                </tr>
              </thead>
              <tbody>
                {menus.map(menu => {
                  const rows = SCREENS.filter(s => s.menu === menu)
                  return rows.map((s, i) => (
                    <tr key={s.screen}>
                      {i === 0 && (
                        <td rowSpan={rows.length} style={{ background: 'var(--muted2)', fontWeight: 600, color: 'var(--text3)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', verticalAlign: 'top', paddingTop: 14 }} className="td-primary">
                          {menu}
                        </td>
                      )}
                      <td>{s.screen}</td>
                      <td>
                        <label className="toggle">
                          <input type="checkbox" checked={!!access[s.screen]} onChange={() => toggle(s.screen)} />
                          <span className="toggle-track" />
                          <span className="toggle-thumb" />
                        </label>
                      </td>
                    </tr>
                  ))
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="empty-state card">
          <div className="empty-state-icon">🖥</div>
          <div className="empty-state-title">Select a User</div>
          <div className="empty-state-desc">Choose a user above to configure screen access rights</div>
        </div>
      )}
    </>
  )
}
