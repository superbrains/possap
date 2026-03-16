import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'
import { users } from '@/data/users'

export default function ResetPassword() {
  const [selectedUser, setSelectedUser] = useState('')
  const [tempPwd, setTempPwd] = useState('')
  const [alert, setAlert] = useState(null)

  const handleReset = (e) => {
    e.preventDefault()
    if (!selectedUser || !tempPwd) {
      setAlert({ type: 'warn', message: 'Please select a user and enter a temporary password.' })
      setTimeout(() => setAlert(null), 4000)
      return
    }
    const user = users.find(u => String(u.id) === selectedUser)
    setAlert({ type: 'success', title: 'Password Reset', message: `Temporary password has been set for ${user?.name}. They must change it on next login.` })
    setTempPwd('')
    setTimeout(() => setAlert(null), 6000)
  }

  return (
    <>
      <PageHeader
        title="Reset Password"
        subtitle="Set a temporary password for a user account"
        breadcrumb={['Administrator', 'Reset Password']}
      />

      <Alert
        type="warn"
        title="Admin Action"
        message="This will override the user's current password. The user will be required to change their password on next login."
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div style={{ maxWidth: 520 }}>
        <FormSection title="Reset User Password" icon="🔑">
          <form onSubmit={handleReset}>
            <div className="form-group mb-16">
              <label className="form-label">Select User <span className="req">*</span></label>
              <select className="form-select" value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
                <option value="">Choose a user…</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.code}) — {u.role}</option>
                ))}
              </select>
            </div>
            {selectedUser && (
              <div className="card mb-16" style={{ padding: '14px 16px', background: 'var(--info-bg)', border: '0.5px solid var(--info-border)' }}>
                {(() => {
                  const u = users.find(u => String(u.id) === selectedUser)
                  return u ? (
                    <div className="flex-center gap-12">
                      <div className="topbar-avatar" style={{ width: 36, height: 36, fontSize: 13 }}>{u.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--text)' }}>{u.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text3)' }}>{u.email} · {u.role}</div>
                      </div>
                    </div>
                  ) : null
                })()}
              </div>
            )}
            <div className="form-group mb-24">
              <label className="form-label">Temporary Password <span className="req">*</span></label>
              <input
                type="text"
                className="form-input"
                placeholder="Set temporary password"
                value={tempPwd}
                onChange={e => setTempPwd(e.target.value)}
              />
              <span className="form-hint">User will be prompted to change this on next login</span>
            </div>
            <ActionButton type="submit" variant="primary">Reset Password</ActionButton>
          </form>
        </FormSection>
      </div>
    </>
  )
}
