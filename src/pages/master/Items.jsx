import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Modal } from '@/components/ui/Modal'
import { Alert } from '@/components/ui/Alert'
import { Pagination } from '@/components/ui/Pagination'
import { currency } from '@/utils/format'
import { items, itemCategories } from '@/data/items'
import { warehouses } from '@/data/warehouses'

const PAGE_SIZE = 8
const BLANK = { code: '', name: '', description: '', category: 'Electronics', uom: 'Unit', costPrice: '', salePrice: '', stockQty: '', minStock: '', warehouse: '', status: 'Active' }

const stockVariant = (item) => {
  if (item.stockQty <= 0) return 'danger'
  if (item.stockQty <= item.minStock) return 'warn'
  return 'success'
}

export default function Items() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(BLANK)
  const [alert, setAlert] = useState(null)

  const filtered = items.filter(it =>
    (category === '' || it.category === category) &&
    (it.name.toLowerCase().includes(search.toLowerCase()) ||
      it.code.toLowerCase().includes(search.toLowerCase()) ||
      it.category.toLowerCase().includes(search.toLowerCase()))
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearch = (v) => { setSearch(v); setPage(1) }
  const handleCategory = (v) => { setCategory(v); setPage(1) }
  const handleEdit = (it) => { setEditing(it); setForm({ ...it }); setModalOpen(true) }
  const handleAdd = () => { setEditing(null); setForm(BLANK); setModalOpen(true) }
  const handleSave = () => {
    setModalOpen(false)
    setAlert({ type: 'success', message: editing ? 'Item updated successfully.' : 'New item added to inventory.' })
    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <>
      <PageHeader
        title="Item Master"
        subtitle="Manage product catalogue, pricing, and stock levels"
        breadcrumb={['Master Data', 'Item Master']}
        actions={<ActionButton variant="primary" onClick={handleAdd}>+ Add Item</ActionButton>}
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`Inventory Items (${filtered.length})`}
        actions={
          <div className="flex-center gap-8">
            <select
              className="form-select"
              style={{ height: 36, fontSize: '13px', width: 160 }}
              value={category}
              onChange={e => handleCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {itemCategories.map(c => <option key={c}>{c}</option>)}
            </select>
            <div className="search-wrapper">
              <span className="search-icon">⌕</span>
              <input className="search-input" placeholder="Search items..." value={search} onChange={e => handleSearch(e.target.value)} />
            </div>
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">{filtered.length} items found</span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Description</th>
              <th>Category</th>
              <th>UOM</th>
              <th className="th-right">Cost Price</th>
              <th className="th-right">Sale Price</th>
              <th>Stock Level</th>
              <th>Warehouse</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr><td colSpan={10}><div className="empty-state"><div className="empty-state-icon">📦</div><div className="empty-state-title">No items found</div></div></td></tr>
            ) : paginated.map(it => (
              <tr key={it.id}>
                <td className="td-primary">{it.code}</td>
                <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.name}</td>
                <td><Badge variant="neutral">{it.category}</Badge></td>
                <td>{it.uom}</td>
                <td className="td-right">{currency(it.costPrice)}</td>
                <td className="td-right" style={{ fontWeight: 600 }}>{currency(it.salePrice)}</td>
                <td>
                  <Badge variant={stockVariant(it)}>
                    {it.stockQty} {it.uom}
                  </Badge>
                </td>
                <td>{it.warehouse}</td>
                <td><Badge variant={statusVariant(it.status)}>{it.status}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit" onClick={() => handleEdit(it)}>✏</IconButton>
                    <IconButton variant="delete" title="Delete">🗑</IconButton>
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
        title={editing ? `Edit Item — ${editing.code}` : 'Add New Item'}
        footer={
          <>
            <ActionButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
            <ActionButton variant="primary" onClick={handleSave}>{editing ? 'Update' : 'Create'} Item</ActionButton>
          </>
        }
      >
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Item Code <span className="req">*</span></label>
            <input className="form-input" placeholder="ITM-X000" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Category <span className="req">*</span></label>
            <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
              {itemCategories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Item Name <span className="req">*</span></label>
          <input className="form-input" placeholder="Full item name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="form-group mb-16">
          <label className="form-label">Description</label>
          <input className="form-input" placeholder="Short description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Unit of Measure</label>
            <select className="form-select" value={form.uom} onChange={e => setForm(f => ({ ...f, uom: e.target.value }))}>
              {['Unit', 'Ream', 'Box', 'Piece', 'Set', 'Carton', 'Pack'].map(u => <option key={u}>{u}</option>)}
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
            <label className="form-label">Cost Price (₦)</label>
            <input className="form-input" type="number" placeholder="0.00" value={form.costPrice} onChange={e => setForm(f => ({ ...f, costPrice: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Selling Price (₦) <span className="req">*</span></label>
            <input className="form-input" type="number" placeholder="0.00" value={form.salePrice} onChange={e => setForm(f => ({ ...f, salePrice: e.target.value }))} />
          </div>
        </div>
        <div className="form-row cols-2">
          <div className="form-group">
            <label className="form-label">Current Stock Qty</label>
            <input className="form-input" type="number" placeholder="0" value={form.stockQty} onChange={e => setForm(f => ({ ...f, stockQty: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Minimum Stock Level</label>
            <input className="form-input" type="number" placeholder="0" value={form.minStock} onChange={e => setForm(f => ({ ...f, minStock: e.target.value }))} />
          </div>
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
      </Modal>
    </>
  )
}
