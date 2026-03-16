import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { users, glAccounts } from '@/data/users'

const INITIAL_LINKS = [
  { id: 1, userId: 1, userName: 'Adebayo Kabeer', glCode: 'GL-1002', glName: 'Accounts Receivable' },
  { id: 2, userId: 2, userName: 'Fatima Al-Hassan', glCode: 'GL-3001', glName: 'Sales Revenue' },
  { id: 3, userId: 5, userName: 'Babatunde Adeyemi', glCode: 'GL-1001', glName: 'Cash & Cash Equivalents' },
  { id: 4, userId: 5, userName: 'Babatunde Adeyemi', glCode: 'GL-2001', glName: 'Accounts Payable' },
]

export default function UserGL() {
  const [links, setLinks] = useState(INITIAL_LINKS)
  const [form, setForm] = useState({ userId: '', glId: '' })
  const [alert, setAlert] = useState(null)

  const handleLink = (e) => {
    e.preventDefault()
    if (!form.userId || !form.glId) {
      setAlert({ type: 'warn', message: 'Please select both a user and a GL account.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    const user = users.find(u => String(u.id) === form.userId)
    const gl = glAccounts.find(g => String(g.id) === form.glId)
    const exists = links.find(l => String(l.userId) === form.userId && l.glCode === gl?.code)
    if (exists) {
      setAlert({ type: 'warn', message: 'This user is already linked to that GL account.' })
      setTimeout(() => setAlert(null), 3000)
      return
    }
    setLinks(prev => [...prev, { id: Date.now(), userId: Number(form.userId), userName: user?.name, glCode: gl?.code, glName: gl?.name }])
    setForm({ userId: '', glId: '' })
    setAlert({ type: 'success', message: `${user?.name} linked to ${gl?.name}.` })
    setTimeout(() => setAlert(null), 4000)
  }

  const handleRemove = (id) => {
    setLinks(prev => prev.filter(l => l.id !== id))
  }

  return (
    <>
      <PageHeader
        title="User Linking GL Account"
        subtitle="Assign GL account access to system users"
        breadcrumb={['Administrator', 'User Linking GL Account']}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="grid-2 mb-24" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 className="section-title mb-16">Link User to GL Account</h3>
          <form onSubmit={handleLink}>
            <div className="form-group mb-16">
              <label className="form-label">User <span className="req">*</span></label>
              <select className="form-select" value={form.userId} onChange={e => setForm(f => ({ ...f, userId: e.target.value }))}>
                <option value="">Select user…</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
              </select>
            </div>
            <div className="form-group mb-20">
              <label className="form-label">GL Account <span className="req">*</span></label>
              <select className="form-select" value={form.glId} onChange={e => setForm(f => ({ ...f, glId: e.target.value }))}>
                <option value="">Select GL account…</option>
                {glAccounts.map(g => <option key={g.id} value={g.id}>{g.code} — {g.name}</option>)}
              </select>
            </div>
            <ActionButton type="submit" variant="primary">Link GL Account</ActionButton>
          </form>
        </div>

        <TableCard title={`Linked GL Accounts (${links.length})`}>
          <table className="tbl">
            <thead>
              <tr>
                <th>User</th>
                <th>GL Code</th>
                <th>GL Account</th>
                <th className="th-right">Remove</th>
              </tr>
            </thead>
            <tbody>
              {links.map(l => (
                <tr key={l.id}>
                  <td className="td-primary">{l.userName}</td>
                  <td className="td-primary">{l.glCode}</td>
                  <td>{l.glName}</td>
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
