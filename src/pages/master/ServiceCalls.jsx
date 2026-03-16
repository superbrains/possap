import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { Pagination } from '@/components/ui/Pagination'
import { fmtDate } from '@/utils/format'
import { customers } from '@/data/customers'
import { users } from '@/data/users'

const MOCK_TICKETS = [
  { id: 1, ticketId: 'TKT-0001', customer: 'TechNova Solutions Ltd', subject: 'Laptop screen flickering — 3 units', assignedTo: 'Chukwuemeka Obi', priority: 'High', status: 'In Progress', createdAt: '2026-03-12', resolvedAt: null, description: 'Customer reports screen flicker on 3 Dell Latitude units from SO-2026-0031' },
  { id: 2, ticketId: 'TKT-0002', customer: 'Federal Ministry of Finance', subject: 'Printer driver installation support', assignedTo: 'Fatima Al-Hassan', priority: 'Medium', status: 'Resolved', createdAt: '2026-03-08', resolvedAt: '2026-03-09', description: 'Guided IT team through driver installation for HP M404dn printers' },
  { id: 3, ticketId: 'TKT-0003', customer: 'Sunrise Logistics & Freight', subject: 'Chair armrest broken — 1 unit', assignedTo: 'Amina Yusuf', priority: 'Low', status: 'Open', createdAt: '2026-03-14', resolvedAt: null, description: 'Armrest detached from executive chair 6 weeks after delivery' },
  { id: 4, ticketId: 'TKT-0004', customer: 'Infinity Capital Partners', subject: 'Desk delivery incomplete — missing drawer unit', assignedTo: 'Chukwuemeka Obi', priority: 'High', status: 'Open', createdAt: '2026-03-15', resolvedAt: null, description: 'Drawer unit for L-shaped desk missing from delivery. Need replacement dispatch.' },
  { id: 5, ticketId: 'TKT-0005', customer: 'Mrs. Bola Adesanya', subject: 'Printer paper jam issue', assignedTo: 'Ngozi Eze', priority: 'Medium', status: 'Resolved', createdAt: '2026-03-10', resolvedAt: '2026-03-11', description: 'Paper jam in rear tray — resolved via phone support' },
  { id: 6, ticketId: 'TKT-0006', customer: 'Greenleaf Farms Nigeria', subject: 'Bulk paper reorder — urgent', assignedTo: 'Ngozi Eze', priority: 'Medium', status: 'Closed', createdAt: '2026-03-05', resolvedAt: '2026-03-07', description: 'Customer ran out of A4 paper. Emergency delivery arranged.' },
]

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical']
const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed']
const BLANK = { customer: '', subject: '', description: '', assignedTo: '', priority: 'Medium', status: 'Open' }
const PAGE_SIZE = 6

export default function ServiceCalls() {
  const [tickets, setTickets] = useState(MOCK_TICKETS)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const filtered = tickets.filter(t =>
    t.subject.toLowerCase().includes(search.toLowerCase()) ||
    t.customer.toLowerCase().includes(search.toLowerCase()) ||
    t.ticketId.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleEdit = (t) => { setEditing(t); setForm({ ...t }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    if (editing) {
      setTickets(prev => prev.map(t => t.id === editing.id ? { ...form, id: editing.id, ticketId: editing.ticketId, createdAt: editing.createdAt } : t))
    } else {
      setTickets(prev => [...prev, { ...form, id: Date.now(), ticketId: `TKT-${String(prev.length + 1).padStart(4, '0')}`, createdAt: new Date().toISOString().split('T')[0], resolvedAt: null }])
    }
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Ticket updated.' : 'New service ticket created.' })
    setTimeout(() => setAlert(null), 4000)
  }

  const salesReps = users.filter(u => ['Sales Rep', 'Sales Manager', 'Store Manager'].includes(u.role))

  return (
    <>
      <PageHeader
        title="Service Call"
        subtitle="Track and manage customer service tickets and support requests"
        breadcrumb={['Master Data', 'Service Call']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ New Ticket</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`Service Tickets (${filtered.length})`}
        actions={
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Search tickets..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">{filtered.length} tickets</span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Customer</th>
              <th>Subject</th>
              <th>Assigned To</th>
              <th>Created</th>
              <th>Priority</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(t => (
              <tr key={t.id}>
                <td className="td-primary">{t.ticketId}</td>
                <td>{t.customer}</td>
                <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.subject}</td>
                <td>{t.assignedTo}</td>
                <td className="text-sm text-muted">{fmtDate(t.createdAt)}</td>
                <td><Badge variant={statusVariant(t.priority)}>{t.priority}</Badge></td>
                <td><Badge variant={statusVariant(t.status)}>{t.status}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(t)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete" onClick={() => {
                      setTickets(prev => prev.filter(x => x.id !== t.id))
                      setAlert({ type: 'info', message: `Ticket ${t.ticketId} closed.` })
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
        title={editing ? `Edit Ticket — ${editing.ticketId}` : 'New Service Ticket'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>Save Ticket</ActionButton>
          </>
        }
      >
        <div className="form-group mb-16">
          <label className="form-label">Customer <span className="req">*</span></label>
          <select className="form-select" value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))}>
            <option value="">Select customer…</option>
            {customers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Subject <span className="req">*</span></label>
          <input className="form-input" placeholder="Brief description of issue" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Description</label>
          <textarea className="form-textarea" rows={3} placeholder="Detailed description…" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Assigned To</label>
            <select className="form-select" value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))}>
              <option value="">Select agent…</option>
              {salesReps.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-select" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
              {PRIORITIES.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </Modal>
    </>
  )
}
