import React from 'react';
import { Link } from 'react-router-dom';
import { ScanText } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { EntityListPage, FeatureLockedCard, StatusBadge } from '../../components/app/AppShared';

export function VendorsPage() {
  const { companyVendors, setVendors, formatMoney } = useAppState();
  return (
    <EntityListPage
      title="Vendors"
      subtitle="Manage suppliers, MSME registrations, GSTINs, and payables."
      createPath="/vendors/create"
      createLabel="Create New Vendor"
      permModuleKey="purchases_payables"
      statusOptions={['All Vendors', 'Active', 'Inactive']}
      columns={[
        { key: 'fullName', label: 'Full Name' },
        { key: 'companyName', label: 'Company Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'payables', label: 'Payables', render: (r) => formatMoney(r.payables) },
        { key: 'unusedCredits', label: 'Unused Credits', render: (r) => formatMoney(r.unusedCredits) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyVendors}
      onDelete={(id) => setVendors((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function ExpensesPage() {
  const { companyExpenses, setExpenses, formatMoney, quotas } = useAppState();
  return (
    <EntityListPage
      title="Expenses"
      subtitle="Track operating expenses, reverse charge GST, and billable costs."
      createPath="/expenses/create"
      createLabel="Create New Expenses"
      permModuleKey="purchases_payables"
      quotaUsed={quotas.expensesUsed}
      quotaCap={quotas.cap}
      statusOptions={['All Expenses', 'Unbilled', 'Invoiced', 'Non Billable']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'accountName', label: 'Account Name' },
        { key: 'reference', label: 'Reference#' },
        { key: 'vendorName', label: 'Vendor Name' },
        { key: 'paidThrough', label: 'Paid Through' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyExpenses}
      onDelete={(id) => setExpenses((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function PurchaseOrdersPage() {
  const { companyPurchaseOrders, setPurchaseOrders, formatMoney, quotas } = useAppState();
  return (
    <EntityListPage
      title="Purchase Orders"
      subtitle="Issue supplier purchase orders and convert them to bills."
      createPath="/purchase_order/create"
      createLabel="New Purchase-Order"
      permModuleKey="purchases_payables"
      quotaUsed={quotas.posUsed}
      quotaCap={quotas.cap}
      statusOptions={['All Purchase Order', 'Draft', 'Issued', 'Billed', 'Closed', 'Cancelled']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Purchase Order' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'vendorName', label: 'Vendor Name' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'deliveryDate', label: 'Delivery Date' },
      ]}
      rows={companyPurchaseOrders}
      onStatusAction={Object.assign(
        (row) =>
          setPurchaseOrders((prev) =>
            prev.map((x) => (x.id === row.id ? { ...x, status: x.status === 'Cancelled' ? 'Issued' : 'Cancelled' } : x))
          ),
        { label: 'Toggle Cancel' }
      )}
      onDelete={(id) => setPurchaseOrders((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function BillsPage() {
  const { companyBills, setBills, formatMoney, quotas, canAccessModule } = useAppState();
  return (
    <EntityListPage
      title="Bills"
      subtitle="Record vendor bills manually or auto-extract via Premium AI OCR."
      createPath="/bills/create"
      createLabel="New Bill"
      permModuleKey="purchases_payables"
      quotaUsed={quotas.billsUsed}
      quotaCap={quotas.cap}
      extraActions={
        <Link
          to="/ai-ocr"
          style={{
            backgroundColor: canAccessModule('ai_ocr') ? '#0A2D78' : '#F3F4F6',
            color: canAccessModule('ai_ocr') ? '#FFFFFF' : '#595959',
            borderRadius: 6,
            padding: '8px 14px',
            fontWeight: 700,
            fontSize: 13,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <ScanText size={15} /> {canAccessModule('ai_ocr') ? 'Scan with AI OCR' : 'AI OCR (Premium)'}
        </Link>
      }
      statusOptions={['All Bills', 'Draft', 'Open', 'Paid', 'Unpaid', 'Overdue', 'Void']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Bill' },
        { key: 'poNumber', label: 'PO number' },
        { key: 'vendorName', label: 'Vendor Name' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'balanceDue', label: 'Balance Due', render: (r) => formatMoney(r.balanceDue) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'dueDate', label: 'Due Date' },
      ]}
      rows={companyBills}
      onStatusAction={Object.assign(
        (row) =>
          setBills((prev) =>
            prev.map((x) => (x.id === row.id ? { ...x, status: 'Paid', balanceDue: 0 } : x))
          ),
        { label: 'Mark Paid' }
      )}
      onDelete={(id) => setBills((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function VendorCreditsPage() {
  const { canAccessModule, companyVendorCredits, setVendorCredits, formatMoney } = useAppState();
  if (!canAccessModule('vendor_credits')) {
    return (
      <FeatureLockedCard
        title="Vendor Credits require the Standard Plan (₹699/mo)"
        requiredPlan="standard"
        description="Track supplier credit notes and apply them against vendor bills on Standard or Premium plans."
      />
    );
  }
  return (
    <EntityListPage
      title="Vendor Credits"
      subtitle="Manage supplier credit memos and debit adjustments."
      createPath="/vendor-credits/create"
      createLabel="Create New Vendor Credit"
      permModuleKey="vendor_credits"
      statusOptions={['All Vendor Credits', 'Draft', 'Open', 'Closed']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Vendor Credit' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'vendorName', label: 'Vendor Name' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'balance', label: 'Balance', render: (r) => formatMoney(r.balance) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyVendorCredits}
      onDelete={(id) => setVendorCredits((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function PaymentsMadePage() {
  const { companyPaymentsMade, setPaymentsMade, formatMoney } = useAppState();
  return (
    <EntityListPage
      title="Payments Made"
      subtitle="Log outgoing vendor payments, NEFT/RTGS, and advance settlements."
      createPath="/payments_made/create"
      createLabel="New Payment"
      permModuleKey="purchases_payables"
      statusOptions={['All Payments', 'Paid Payments', 'Advance Payments', 'Bill Payments']}
      statusKey="mode"
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Payment Number' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'vendorName', label: 'Vendor Name' },
        { key: 'billNumber', label: 'Bill Number' },
        { key: 'mode', label: 'Mode' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
      ]}
      rows={companyPaymentsMade}
      onDelete={(id) => setPaymentsMade((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}
