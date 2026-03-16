import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormSection } from '@/components/shared/FormSection'
import { ActionButton } from '@/components/ui/ActionButton'
import { Alert } from '@/components/ui/Alert'

export default function ChangePassword() {
  const [form, setForm] = useState({ current: '', newPwd: '', confirm: '' })
  const [alert, setAlert] = useState(null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.current) errs.current = 'Current password is required'
    if (form.newPwd.length < 8) errs.newPwd = 'Password must be at least 8 characters'
    if (form.newPwd !== form.confirm) errs.confirm = 'Passwords do not match'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setForm({ current: '', newPwd: '', confirm: '' })
    setAlert({ type: 'success', title: 'Password Changed', message: 'Your password has been updated successfully. Please use your new password next time you log in.' })
    setTimeout(() => setAlert(null), 6000)
  }

  return (
    <>
      <PageHeader
        title="Change Password"
        subtitle="Update your account password"
        breadcrumb={['Administrator', 'Change Password']}
      />

      {alert && <Alert type={alert.type} title={alert.title} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div style={{ maxWidth: 520 }}>
        <FormSection title="Password Update" icon="🔒">
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-16">
              <label className="form-label">Current Password <span className="req">*</span></label>
              <input
                type="password"
                className={`form-input${errors.current ? ' error' : ''}`}
                placeholder="Enter current password"
                value={form.current}
                onChange={e => setForm(f => ({ ...f, current: e.target.value }))}
              />
              {errors.current && <span className="form-error">{errors.current}</span>}
            </div>
            <div className="form-group mb-16">
              <label className="form-label">New Password <span className="req">*</span></label>
              <input
                type="password"
                className={`form-input${errors.newPwd ? ' error' : ''}`}
                placeholder="Min. 8 characters"
                value={form.newPwd}
                onChange={e => setForm(f => ({ ...f, newPwd: e.target.value }))}
              />
              {errors.newPwd && <span className="form-error">{errors.newPwd}</span>}
              <span className="form-hint">Use a mix of letters, numbers, and symbols</span>
            </div>
            <div className="form-group mb-24">
              <label className="form-label">Confirm New Password <span className="req">*</span></label>
              <input
                type="password"
                className={`form-input${errors.confirm ? ' error' : ''}`}
                placeholder="Re-enter new password"
                value={form.confirm}
                onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
              />
              {errors.confirm && <span className="form-error">{errors.confirm}</span>}
            </div>
            <ActionButton type="submit" variant="primary">Update Password</ActionButton>
          </form>
        </FormSection>
      </div>
    </>
  )
}
