import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { Pagination } from '@/components/ui/Pagination'
import { currency, fmtDate } from '@/utils/format'
import { customers } from '@/data/customers'
import { users } from '@/data/users'

const MOCK = [
  { id: 1, oppId: 'OPP-001', customer: 'TechNova Solutions Ltd', title: 'Q2 IT Infrastructure Refresh', estValue: 12000000, closeDate: '2026-04-30', stage: 'Proposal', owner: 'Fatima Al-Hassan', probability: 65, notes: 'Large laptop + monitor bulk purchase' },
  { id: 2, oppId: 'OPP-002', customer: 'Federal Ministry of Finance', title: 'Annual Office Supplies Contract', estValue: 45000000, closeDate: '2026-05-15', stage: 'Negotiation', owner: 'Fatima Al-Hassan', probability: 80, notes: 'Multi-year framework agreement' },
  { id: 3, oppId: 'OPP-003', customer: 'Infinity Capital Partners', title: 'New Office Furniture — VI Branch', estValue: 8500000, closeDate: '2026-03-31', stage: 'Won', owner: 'Chukwuemeka Obi', probability: 100, notes: 'Full fit-out awarded' },
  { id: 4, oppId: 'OPP-004', customer: 'Plateau Cooperative Society', title: 'Staff Workstations (20 units)', estValue: 5200000, closeDate: '2026-04-20', stage: 'Qualified', owner: 'Ngozi Eze', probability: 40, notes: 'Awaiting board approval' },
  { id: 5, oppId: 'OPP-005', customer: 'Greenleaf Farms Nigeria', title: 'Admin Block Equipment', estValue: 3800000, closeDate: '2026-04-10', stage: 'Prospecting', owner: 'Chukwuemeka Obi', probability: 20, notes: 'Initial site visit completed' },
  { id: 6, oppId: 'OPP-006', customer: 'Sunrise Logistics & Freight', title: 'Driver Room Furniture', estValue: 1200000, closeDate: '2026-03-28', stage: 'Proposal', owner: 'Fatima Al-Hassan', probability: 55, notes: 'Awaiting quote acceptance' },
  { id: 7, oppId: 'OPP-007', customer: 'Aminu Garba Trading Co.', title: 'Stationery Bulk Order Q2', estValue: 750000, closeDate: '2026-03-20', stage: 'Lost', owner: 'Ngozi Eze', probability: 0, notes: 'Customer went with lower-cost supplier' },
]

const STAGES = ['Prospecting', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']
const BLANK = { customer: '', title: '', estValue: '', closeDate: '', stage: 'Prospecting', owner: '', probability: 20, notes: '' }
const PAGE_SIZE = 6

export default function Opportunity() {
  const [opps, setOpps] = useState(MOCK)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const filtered = opps.filter(o =>
    o.title.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.toLowerCase().includes(search.toLowerCase()) ||
    o.oppId.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleEdit = (o) => { setEditing(o); setForm({ ...o }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    if (editing) {
      setOpps(prev => prev.map(o => o.id === editing.id ? { ...form, id: editing.id, oppId: editing.oppId } : o))
    } else {
      setOpps(prev => [...prev, { ...form, id: Date.now(), oppId: `OPP-${String(prev.length + 1).padStart(3, '0')}` }])
    }
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Opportunity updated.' : 'New opportunity created.' })
    setTimeout(() => setAlert(null), 4000)
  }

  const salesReps = users.filter(u => ['Sales Rep', 'Sales Manager', 'Admin'].includes(u.role))
  const totalPipeline = opps.filter(o => !['Won', 'Lost'].includes(o.stage)).reduce((s, o) => s + Number(o.estValue), 0)

  return (
    <>
      <PageHeader
        title="Sales Opportunity"
        subtitle="Track potential deals and manage your sales pipeline"
        breadcrumb={['Transaction', 'Sales Opportunity']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ New Opportunity</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <div className="grid-4 mb-24">
        <div className="card" style={{ borderTop: '3px solid var(--gold)' }}>
          <div className="label-sm mb-8">Total Pipeline</div>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--gold)' }}>{currency(totalPipeline)}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--info)' }}>
          <div className="label-sm mb-8">Active Opportunities</div>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-heading)', fontWeight: 700 }}>{opps.filter(o => !['Won', 'Lost'].includes(o.stage)).length}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--success)' }}>
          <div className="label-sm mb-8">Won (This Month)</div>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--success)' }}>{opps.filter(o => o.stage === 'Won').length}</div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--danger)' }}>
          <div className="label-sm mb-8">Lost (This Month)</div>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--danger)' }}>{opps.filter(o => o.stage === 'Lost').length}</div>
        </div>
      </div>

      <TableCard
        title={`Opportunities (${filtered.length})`}
        actions={
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Search opportunities..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">{filtered.length} records</span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Opp ID</th>
              <th>Customer</th>
              <th>Title</th>
              <th className="th-right">Est. Value</th>
              <th>Close Date</th>
              <th>Owner</th>
              <th>Prob.</th>
              <th>Stage</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(o => (
              <tr key={o.id}>
                <td className="td-primary">{o.oppId}</td>
                <td>{o.customer}</td>
                <td style={{ fontWeight: 500, color: 'var(--text)' }}>{o.title}</td>
                <td className="td-right" style={{ fontWeight: 600 }}>{currency(o.estValue)}</td>
                <td className="text-sm">{fmtDate(o.closeDate)}</td>
                <td>{o.owner}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 40, height: 5, background: 'var(--muted)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${o.probability}%`, background: o.stage === 'Won' ? 'var(--success)' : o.stage === 'Lost' ? 'var(--danger)' : 'var(--gold)', borderRadius: 3 }} />
                    </div>
                    <span className="text-xs text-muted">{o.probability}%</span>
                  </div>
                </td>
                <td><Badge variant={statusVariant(o.stage)}>{o.stage}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(o)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete" onClick={() => { setOpps(prev => prev.filter(x => x.id !== o.id)); setAlert({ type: 'info', message: `${o.oppId} removed.` }); setTimeout(() => setAlert(null), 3000) }}>🗑</IconButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? `Edit — ${editing.oppId}` : 'New Opportunity'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>Save Opportunity</ActionButton>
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
          <label className="form-label">Opportunity Title <span className="req">*</span></label>
          <input className="form-input" placeholder="Brief title for this opportunity" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Estimated Value (₦)</label>
            <input className="form-input" type="number" value={form.estValue} onChange={e => setForm(f => ({ ...f, estValue: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Expected Close Date</label>
            <input className="form-input" type="date" value={form.closeDate} onChange={e => setForm(f => ({ ...f, closeDate: e.target.value }))} />
          </div>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Stage</label>
            <select className="form-select" value={form.stage} onChange={e => setForm(f => ({ ...f, stage: e.target.value }))}>
              {STAGES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Probability (%)</label>
            <input className="form-input" type="number" min={0} max={100} value={form.probability} onChange={e => setForm(f => ({ ...f, probability: e.target.value }))} />
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Owner / Sales Rep</label>
          <select className="form-select" value={form.owner} onChange={e => setForm(f => ({ ...f, owner: e.target.value }))}>
            <option value="">Select rep…</option>
            {salesReps.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Notes</label>
          <textarea className="form-textarea" rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
        </div>
      </Modal>
    </>
  )
}
