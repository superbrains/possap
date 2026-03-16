import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { Pagination } from '@/components/ui/Pagination'
import { fmtDate } from '@/utils/format'
import { users } from '@/data/users'
import { warehouses } from '@/data/warehouses'

const PAGE_SIZE = 6
const ROLES = ['Admin', 'Sales Manager', 'Sales Rep', 'Store Manager', 'Accountant']
const BLANK = { name: '', email: '', code: '', role: 'Sales Rep', warehouse: '', company: 'Kabeer Consulting Group', status: 'Active', password: '', phone: '' }

export default function Users() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.code.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearch = (v) => { setSearch(v); setPage(1) }
  const handleEdit = (u) => { setEditing(u); setForm({ ...u }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'User updated successfully.' : 'New user created successfully.' })
    setTimeout(() => setAlert(null), 4000)
  }
  const handleDelete = () => {
    setAlert({ type: 'danger', message: 'User removed from system.' })
    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <>
      <PageHeader
        title="User Master"
        subtitle="Manage system users, roles, and access credentials"
        breadcrumb={['Administrator', 'User Master']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ Add User</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`All Users (${filtered.length})`}
        actions={
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Search users..."
              value={search}
              onChange={e => handleSearch(e.target.value)}
            />
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">
              {filtered.length === 0 ? 'No results' : `${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, filtered.length)} of ${filtered.length}`}
            </span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>#</th>
              <th>User Code</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Warehouse</th>
              <th>Last Login</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr><td colSpan={9}>
                <div className="empty-state">
                  <div className="empty-state-icon">👥</div>
                  <div className="empty-state-title">No users found</div>
                </div>
              </td></tr>
            ) : paginated.map((u, i) => (
              <tr key={u.id}>
                <td className="text-muted text-sm">{(page - 1) * PAGE_SIZE + i + 1}</td>
                <td className="td-primary">{u.code}</td>
                <td>
                  <div className="flex-center gap-8">
                    <div className="topbar-avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{u.avatar}</div>
                    <span style={{ fontWeight: 500, color: 'var(--text)' }}>{u.name}</span>
                  </div>
                </td>
                <td>{u.email}</td>
                <td><Badge variant="info">{u.role}</Badge></td>
                <td>{u.warehouse}</td>
                <td className="text-sm text-muted">{fmtDate(u.lastLogin)}</td>
                <td><Badge variant={statusVariant(u.status)}>{u.status}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(u)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete" onClick={handleDelete}>🗑</IconButton>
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
        title={editing ? `Edit User — ${editing.name}` : 'Add New User'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>
              {editing ? 'Update User' : 'Create User'}
            </ActionButton>
          </>
        }
      >
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Company</label>
            <select className="form-select" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}>
              <option>Kabeer Consulting Group</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Warehouse</label>
            <select className="form-select" value={form.warehouse} onChange={e => setForm(f => ({ ...f, warehouse: e.target.value }))}>
              <option value="">Select warehouse…</option>
              {warehouses.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">User Code <span className="req">*</span></label>
            <input className="form-input" placeholder="USR-00X" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" placeholder="+234 8XX XXX XXXX" value={form.phone || ''} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
        </div>
        <div className="form-row col-full">
          <div className="form-group">
            <label className="form-label">Full Name <span className="req">*</span></label>
            <input className="form-input" placeholder="Enter full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
        </div>
        <div className="form-row col-full">
          <div className="form-group">
            <label className="form-label">Email Address <span className="req">*</span></label>
            <input className="form-input" type="email" placeholder="user@kcg.com.ng" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
        </div>
        {!editing && (
          <div className="form-row col-full">
            <div className="form-group">
              <label className="form-label">Password <span className="req">*</span></label>
              <input className="form-input" type="password" placeholder="Set initial password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
            </div>
          </div>
        )}
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Role <span className="req">*</span></label>
            <select className="form-select" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <div className="flex-center gap-8" style={{ paddingTop: '8px' }}>
              <label className="toggle">
                <input type="checkbox" checked={form.status === 'Active'} onChange={e => setForm(f => ({ ...f, status: e.target.checked ? 'Active' : 'Inactive' }))} />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
              <span className="text-sm">{form.status}</span>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
