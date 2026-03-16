import { Link } from 'react-router-dom'
import { TableCard } from '@/components/shared/TableCard'
import { Badge, statusVariant } from '@/components/ui/Badge'
import { IconButton } from '@/components/ui/ActionButton'
import { currency, fmtDate } from '@/utils/format'
import { orders, dashboardStats, weeklySalesData, recentActivity } from '@/data/orders'

const maxAmount = Math.max(...weeklySalesData.map(d => d.amount))

const quickActions = [
  {
    to: '/txn/quotation',
    icon: '📝',
    label: 'New Quotation',
    desc: 'Draft a sales quotation',
    color: 'var(--info)',
    bg: 'var(--info-bg)',
  },
  {
    to: '/txn/so-delivery',
    icon: '🚚',
    label: 'New Sales Order',
    desc: 'Create & process orders',
    color: 'var(--success)',
    bg: 'var(--success-bg)',
  },
  {
    to: '/txn/payment',
    icon: '💳',
    label: 'Incoming Payment',
    desc: 'Record customer payments',
    color: 'var(--gold)',
    bg: 'var(--gold-light)',
  },
  {
    to: '/txn/stock-request',
    icon: '🔄',
    label: 'Stock Transfer',
    desc: 'Move stock between warehouses',
    color: 'var(--warn)',
    bg: 'var(--warn-bg)',
  },
]

const stats = [
  {
    label: 'Total Sales (MTD)',
    value: currency(dashboardStats.totalSales),
    delta: dashboardStats.totalSalesChange,
    icon: '₦',
    iconBg: 'var(--gold-light)',
    iconColor: 'var(--gold)',
    accent: 'gold',
    delay: '0ms',
  },
  {
    label: 'Open Orders',
    value: dashboardStats.openOrders,
    delta: dashboardStats.openOrdersChange,
    icon: '📋',
    iconBg: 'var(--info-bg)',
    iconColor: 'var(--info)',
    accent: 'info',
    delay: '60ms',
  },
  {
    label: 'Inventory Value',
    value: currency(dashboardStats.inventoryValue),
    delta: dashboardStats.inventoryValueChange,
    icon: '📦',
    iconBg: 'var(--success-bg)',
    iconColor: 'var(--success)',
    accent: 'green',
    delay: '120ms',
  },
  {
    label: 'Outstanding AR',
    value: currency(dashboardStats.outstandingAR),
    delta: dashboardStats.outstandingARChange,
    icon: '📄',
    iconBg: 'var(--warn-bg)',
    iconColor: 'var(--warn)',
    accent: 'warn',
    delay: '180ms',
  },
]

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-NG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      {/* Welcome Banner */}
      <div className="db-welcome-banner">
        <div className="db-welcome-left">
          <div className="db-welcome-greeting">
            Good day, <em>Adebayo</em> — you're all caught up.
          </div>
          <div className="db-welcome-date">{today}</div>
        </div>
        <div className="db-welcome-kpi">
          <div className="db-welcome-kpi-item">
            <span className="db-welcome-kpi-val">{currency(dashboardStats.totalSales)}</span>
            <span className="db-welcome-kpi-lbl">Sales MTD</span>
          </div>
          <div style={{ width: '0.5px', height: '36px', background: 'rgba(255,255,255,0.12)' }} />
          <div className="db-welcome-kpi-item">
            <span className="db-welcome-kpi-val">{dashboardStats.openOrders}</span>
            <span className="db-welcome-kpi-lbl">Open Orders</span>
          </div>
        </div>
      </div>

      {/* Quick Actions — TOP */}
      <div className="db-section-header" style={{ animationDelay: '60ms' }}>
        <span className="db-section-title">Quick Actions</span>
        <div className="db-section-line" />
      </div>
      <div className="grid-4 mb-32">
        {quickActions.map((action, i) => (
          <Link
            key={action.to}
            to={action.to}
            className="db-action-tile"
            style={{ animationDelay: `${80 + i * 55}ms` }}
          >
            <div
              className="db-action-icon"
              style={{ background: action.bg, color: action.color }}
            >
              {action.icon}
            </div>
            <div className="db-action-body">
              <span className="db-action-label">{action.label}</span>
              <span className="db-action-desc">{action.desc}</span>
            </div>
            <span className="db-action-arrow">›</span>
          </Link>
        ))}
      </div>

      {/* Stats Strip */}
      <div className="db-section-header">
        <span className="db-section-title">Performance</span>
        <div className="db-section-line" />
      </div>
      <div className="db-stats-strip mb-32">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`db-stat-item ${s.accent}`}
            style={{ animationDelay: s.delay }}
          >
            <div
              className="db-stat-icon-wrap"
              style={{ background: s.iconBg, color: s.iconColor }}
            >
              {s.icon}
            </div>
            <div className="db-stat-content">
              <div className="db-stat-value">{s.value}</div>
              <div className="db-stat-label">{s.label}</div>
              {s.delta !== undefined && (
                <div className={`db-stat-delta ${s.delta >= 0 ? 'up' : 'down'}`}>
                  {s.delta >= 0 ? '↑' : '↓'} {Math.abs(s.delta)}% vs last month
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="db-section-header">
        <span className="db-section-title">This Week</span>
        <div className="db-section-line" />
      </div>
      <div className="grid-2 mb-32">
        {/* CSS Bar Chart */}
        <div className="card">
          <div className="flex-between mb-24">
            <span className="card-title">Sales by Day</span>
            <span className="badge badge-info" style={{ fontSize: '11px' }}>Mar 9–15, 2026</span>
          </div>
          <div className="bar-chart">
            {weeklySalesData.map((d) => {
              const pct = Math.round((d.amount / maxAmount) * 100)
              return (
                <div key={d.day} className="bar-chart-group" title={currency(d.amount)}>
                  <div className="bar-chart-bar-wrap">
                    <div
                      className="bar-chart-bar"
                      style={{ height: `${pct}%` }}
                      title={currency(d.amount)}
                    />
                  </div>
                  <span className="bar-chart-label">{d.day}</span>
                </div>
              )
            })}
          </div>
          <div style={{ marginTop: '12px', borderTop: '0.5px solid var(--border)', paddingTop: '12px' }}>
            <div className="flex-between">
              <span style={{ fontSize: '12px', color: 'var(--text3)' }}>Weekly Total</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gold)', fontFamily: 'var(--font-heading)' }}>
                {currency(weeklySalesData.reduce((s, d) => s + d.amount, 0))}
              </span>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="flex-between mb-24">
            <span className="card-title">Recent Activity</span>
            <span className="text-sm text-muted">Today</span>
          </div>
          <div className="activity-feed">
            {recentActivity.map((item) => (
              <div key={item.id} className="activity-item">
                <div className="activity-dot" style={{ background: item.color }} />
                <div className="activity-content">
                  <div className="activity-text" dangerouslySetInnerHTML={{ __html: item.text }} />
                  <div className="activity-time">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Orders Table */}
      <div className="db-section-header">
        <span className="db-section-title">Pending &amp; Recent Orders</span>
        <div className="db-section-line" />
      </div>
      <TableCard
        actions={
          <Link to="/txn/so-delivery" className="btn btn-primary btn-sm">+ New Order</Link>
        }
        footer={
          <div className="flex-between">
            <span className="table-count">Showing {orders.length} orders</span>
            <Link to="/txn/so-delivery" className="btn btn-ghost btn-sm">View All Orders →</Link>
          </div>
        }
      >
        <table className="tbl">
          <thead>
            <tr>
              <th>Order No</th>
              <th>Customer</th>
              <th>Warehouse</th>
              <th>Date</th>
              <th className="th-right">Amount</th>
              <th>Status</th>
              <th className="th-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="td-primary">{order.orderNo}</td>
                <td>{order.customer}</td>
                <td>{order.warehouse}</td>
                <td>{fmtDate(order.date)}</td>
                <td className="td-right" style={{ fontWeight: 600, color: 'var(--text)' }}>
                  {currency(order.total)}
                </td>
                <td>
                  <Badge variant={statusVariant(order.status)}>{order.status}</Badge>
                </td>
                <td>
                  <div className="td-actions">
                    <IconButton variant="view" title="View">👁</IconButton>
                    <IconButton variant="edit" title="Edit">✏</IconButton>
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
