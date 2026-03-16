import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { ActionButton, IconButton } from '@/components/ui/ActionButton'
import { Pagination } from '@/components/ui/Pagination'
import { Alert } from '@/components/ui/Alert'
import { currency } from '@/utils/format'
import { customers } from '@/data/customers'

const PAGE_SIZE = 8

export default function Customers() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [alert, setAlert] = useState(null)

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <>
      <PageHeader
        title="Customer Master"
        subtitle="Manage customer accounts, credit limits and balances"
        breadcrumb={['Master Data', 'Customer Master']}
        actions={
          <Link to="/master/customer-form" className="btn btn-primary">+ New Customer</Link>
        }
      />

      {alert && <Alert type={alert.type} message={alert.message} onDismiss={() => setAlert(null)} />}

      <TableCard
        title={`All Customers (${filtered.length})`}
        actions={
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Search customers..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">{filtered.length} customers</span>
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Type</th>
              <th>Phone</th>
              <th>City</th>
              <th className="th-right">Credit Limit</th>
              <th className="th-right">Balance</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr><td colSpan={9}><div className="empty-state"><div className="empty-state-title">No customers found</div></div></td></tr>
            ) : paginated.map(c => (
              <tr key={c.id}>
                <td className="td-primary">{c.code}</td>
                <td style={{ fontWeight: 500, color: 'var(--text)' }}>{c.name}</td>
                <td><Badge variant={c.type === 'Corporate' ? 'info' : 'neutral'}>{c.type}</Badge></td>
                <td>{c.phone}</td>
                <td>{c.city}</td>
                <td className="td-right">{currency(c.creditLimit)}</td>
                <td className="td-right" style={{ color: c.balance < 0 ? 'var(--danger)' : c.balance > 0 ? 'var(--success)' : 'var(--text3)', fontWeight: 600 }}>
                  {c.balance < 0 ? '(' : ''}{currency(Math.abs(c.balance))}{c.balance < 0 ? ')' : ''}
                </td>
                <td><Badge variant={statusVariant(c.status)}>{c.status}</Badge></td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <Link to="/master/customer-form" className="action-btn action-btn-edit" title="Edit">✏</Link>
                    <IconButton variant="delete" title="Delete" onClick={() => { setAlert({ type: 'danger', message: `Customer ${c.name} removed.` }); setTimeout(() => setAlert(null), 3000) }}>🗑</IconButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
    </>
  )
}
