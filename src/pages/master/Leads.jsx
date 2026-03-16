import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { Pagination } from '@/components/ui/Pagination'
import { fmtDate } from '@/utils/format'

const MOCK_LEADS = [
  { id: 1, leadId: 'LD-001', name: 'Emeka Chukwu', company: 'TechFirm Lagos', phone: '+234 802 111 0001', email: 'emeka@techfirm.ng', source: 'Website', stage: 'New', assignedTo: 'Chukwuemeka Obi', date: '2026-03-10', notes: 'Interested in 50 laptops' },
  { id: 2, leadId: 'LD-002', name: 'Hauwa Bello', company: 'Bello Group Ltd', phone: '+234 803 222 0002', email: 'hauwa@bellogroup.com', source: 'Referral', stage: 'Qualified', assignedTo: 'Ngozi Eze', date: '2026-03-11', notes: 'Office furniture refurb project' },
  { id: 3, leadId: 'LD-003', name: 'Eze Obiora', company: 'State Universal Education', phone: '+234 804 333 0003', email: 'eze.obiora@sued.gov.ng', source: 'Cold Call', stage: 'Proposal', assignedTo: 'Fatima Al-Hassan', date: '2026-03-08', notes: 'Govt tender for 500 chairs' },
  { id: 4, leadId: 'LD-004', name: 'Taiwo Ogunyemi', company: 'Self', phone: '+234 805 444 0004', email: 'taiwo@gmail.com', source: 'Walk-in', stage: 'New', assignedTo: 'Chukwuemeka Obi', date: '2026-03-14', notes: 'Home office setup' },
  { id: 5, leadId: 'LD-005', name: 'Sani Danladi', company: 'Kano Steel Works', phone: '+234 806 555 0005', email: 'sani@kanosteel.ng', source: 'Exhibition', stage: 'Negotiation', assignedTo: 'Ngozi Eze', date: '2026-03-06', notes: 'Factory admin equipment' },
  { id: 6, leadId: 'LD-006', name: 'Adaobi Nwosu', company: 'Nwosu Pharmacy', phone: '+234 807 666 0006', email: 'adaobi@nwosupharma.com', source: 'Website', stage: 'Won', assignedTo: 'Fatima Al-Hassan', date: '2026-03-01', notes: 'Converted to SO-2026-0033' },
  { id: 7, leadId: 'LD-007', name: 'Garba Tukur', company: 'Tukur Holdings', phone: '+234 808 777 0007', email: 'garba.tukur@tukurholdings.com', source: 'Referral', stage: 'Lost', assignedTo: 'Chukwuemeka Obi', date: '2026-02-25', notes: 'Budget constraints cited' },
  { id: 8, leadId: 'LD-008', name: 'Folake Adetunji', company: 'Lagos Nursery School', phone: '+234 809 888 0008', email: 'folake@lagoskidz.edu.ng', source: 'Social Media', stage: 'Qualified', assignedTo: 'Ngozi Eze', date: '2026-03-13', notes: '20 child-sized chairs and desks' },
]

const STAGES = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']
const SOURCES = ['Website', 'Referral', 'Cold Call', 'Walk-in', 'Exhibition', 'Social Media', 'Email Campaign']
const BLANK = { name: '', company: '', phone: '', email: '', source: 'Website', stage: 'New', assignedTo: '', notes: '' }
const PAGE_SIZE = 6

export default function Leads() {
  const [leads, setLeads] = useState(MOCK_LEADS)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.company.toLowerCase().includes(search.toLowerCase()) ||
    l.leadId.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleEdit = (l) => { setEditing(l); setForm({ ...l }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    if (editing) {
      setLeads(prev => prev.map(l => l.id === editing.id ? { ...form, id: editing.id, leadId: editing.leadId, date: editing.date } : l))
    } else {
      setLeads(prev => [...prev, { ...form, id: Date.now(), leadId: `LD-${String(prev.length + 1).padStart(3, '0')}`, date: new Date().toISOString().split('T')[0] }])
    }
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Lead updated.' : 'New lead added.' })
    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <>
      <PageHeader
        title="Lead Master"
        subtitle="Track and manage sales leads through the pipeline"
        breadcrumb={['Master Data', 'Lead Master']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ Add Lead</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`All Leads (${filtered.length})`}
        actions={
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Search leads..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">{filtered.length} leads</span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Lead ID</th>
              <th>Name</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Source</th>
              <th>Assigned To</th>
              <th>Date</th>
              <th>Stage</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(l => (
              <tr key={l.id}>
                <td className="td-primary">{l.leadId}</td>
                <td style={{ fontWeight: 500, color: 'var(--text)' }}>{l.name}</td>
                <td>{l.company}</td>
                <td>{l.phone}</td>
                <td><Badge variant="neutral">{l.source}</Badge></td>
                <td>{l.assignedTo}</td>
                <td className="text-sm text-muted">{fmtDate(l.date)}</td>
                <td><Badge variant={statusVariant(l.stage)}>{l.stage}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(l)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete" onClick={() => {
                      setLeads(prev => prev.filter(x => x.id !== l.id))
                      setAlert({ type: 'info', message: `Lead ${l.leadId} removed.` })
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
        title={editing ? `Edit Lead — ${editing.leadId}` : 'Add New Lead'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>Save Lead</ActionButton>
          </>
        }
      >
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Full Name <span className="req">*</span></label>
            <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Lead's name" />
          </div>
          <div className="form-group">
            <label className="form-label">Company</label>
            <input className="form-input" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Company name" />
          </div>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Source</label>
            <select className="form-select" value={form.source} onChange={e => setForm(f => ({ ...f, source: e.target.value }))}>
              {SOURCES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Stage</label>
            <select className="form-select" value={form.stage} onChange={e => setForm(f => ({ ...f, stage: e.target.value }))}>
              {STAGES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Assigned To</label>
          <input className="form-input" value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))} placeholder="Sales rep name" />
        </div>
        <div className="form-group">
          <label className="form-label">Notes</label>
          <textarea className="form-textarea" rows={3} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Additional notes…" />
        </div>
      </Modal>
    </>
  )
}
