import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { Topbar } from '@/components/layout/Topbar'

// Auth
import Login from '@/pages/Login'

// Pages
import Dashboard from '@/pages/Dashboard'

// Admin
import Users from '@/pages/admin/Users'
import ChangePassword from '@/pages/admin/ChangePassword'
import ResetPassword from '@/pages/admin/ResetPassword'
import AssignPermission from '@/pages/admin/AssignPermission'
import AccessRight from '@/pages/admin/AccessRight'
import UserWarehouse from '@/pages/admin/UserWarehouse'
import UserGL from '@/pages/admin/UserGL'

// Master
import Warehouse from '@/pages/master/Warehouse'
import Items from '@/pages/master/Items'
import Customers from '@/pages/master/Customers'
import CustomerForm from '@/pages/master/CustomerForm'
import DocumentSeries from '@/pages/master/DocumentSeries'
import Leads from '@/pages/master/Leads'
import ServiceCalls from '@/pages/master/ServiceCalls'

// Transactions
import Opportunity from '@/pages/transactions/Opportunity'
import Quotation from '@/pages/transactions/Quotation'
import SODelivery from '@/pages/transactions/SODelivery'
import ARInvoice from '@/pages/transactions/ARInvoice'
import Journal from '@/pages/transactions/Journal'
import Payment from '@/pages/transactions/Payment'
import Return from '@/pages/transactions/Return'
import StockRequest from '@/pages/transactions/StockRequest'
import StockReceipt from '@/pages/transactions/StockReceipt'
import EndOfDay from '@/pages/transactions/EndOfDay'

// Reports
import Reports from '@/pages/Reports'

function ProtectedLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="page-layout">
      <Topbar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          {/* Admin */}
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/change-password" element={<ChangePassword />} />
          <Route path="/admin/reset-password" element={<ResetPassword />} />
          <Route path="/admin/assign-permission" element={<AssignPermission />} />
          <Route path="/admin/access-right" element={<AccessRight />} />
          <Route path="/admin/user-warehouse" element={<UserWarehouse />} />
          <Route path="/admin/user-gl" element={<UserGL />} />

          {/* Master */}
          <Route path="/master/warehouse" element={<Warehouse />} />
          <Route path="/master/items" element={<Items />} />
          <Route path="/master/customers" element={<Customers />} />
          <Route path="/master/customer-form" element={<CustomerForm />} />
          <Route path="/master/document-series" element={<DocumentSeries />} />
          <Route path="/master/leads" element={<Leads />} />
          <Route path="/master/service-calls" element={<ServiceCalls />} />

          {/* Transactions */}
          <Route path="/txn/opportunity" element={<Opportunity />} />
          <Route path="/txn/quotation" element={<Quotation />} />
          <Route path="/txn/so-delivery" element={<SODelivery />} />
          <Route path="/txn/ar-invoice" element={<ARInvoice />} />
          <Route path="/txn/journal" element={<Journal />} />
          <Route path="/txn/payment" element={<Payment />} />
          <Route path="/txn/return" element={<Return />} />
          <Route path="/txn/stock-request" element={<StockRequest />} />
          <Route path="/txn/stock-receipt" element={<StockReceipt />} />
          <Route path="/txn/end-of-day" element={<EndOfDay />} />

          {/* Reports */}
          <Route path="/reports" element={<Reports />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginGuard />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

function LoginGuard() {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return <Login />
}
