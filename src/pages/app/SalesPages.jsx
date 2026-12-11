import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { EntityListPage, FeatureLockedCard, StatusBadge } from '../../components/app/AppShared';

export function ClientsPage() {
  const { companyClients, setClients, formatMoney } = useAppState();
  return (
    <EntityListPage
      title="Customers"
      subtitle="Manage customer profiles, GSTINs, payment terms, and receivables."
      createPath="/clients/create"
      createLabel="Create Customer"
      permModuleKey="sales_receivables"
      statusOptions={['All Customers', 'Active', 'Inactive', 'Overdue', 'Unpaid']}
      columns={[
        { key: 'fullName', label: 'Full Name' },
        { key: 'companyName', label: 'Company Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'receivables', label: 'Receivables', render: (r) => formatMoney(r.receivables) },
        { key: 'unusedCredits', label: 'Unused Credits', render: (r) => formatMoney(r.unusedCredits) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyClients}
      onDelete={(id) => setClients((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function InvoicesPage() {
  const { companyInvoices, setInvoices, formatMoney, quotas } = useAppState();
  return (
    <EntityListPage
      title="Invoices"
      subtitle="Create and manage GST-compliant customer invoices."
      createPath="/invoices/create"
      createLabel="Create New Invoice"
      permModuleKey="sales_receivables"
      quotaUsed={quotas.invoicesUsed}
      quotaCap={quotas.cap}
      statusOptions={['All Invoices', 'Open', 'Draft', 'Paid', 'Unpaid', 'Partially paid', 'Refund', 'Overdue', 'Void']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Invoices' },
        { key: 'orderNumber', label: 'Order Number' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'dueDate', label: 'Due Date' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'balance', label: 'Balance', render: (r) => formatMoney(r.balance) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyInvoices}
      onStatusAction={Object.assign(
        (row) =>
          setInvoices((prev) =>
            prev.map((x) =>
              x.id === row.id ? { ...x, status: 'Paid', balance: 0 } : x
            )
          ),
        { label: 'Mark Paid' }
      )}
      onDelete={(id) => setInvoices((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function CreditNotesPage() {
  const { canAccessModule, companyCreditNotes, setCreditNotes, formatMoney } = useAppState();
  if (!canAccessModule('credit_notes')) {
    return (
      <FeatureLockedCard
        title="Credit Notes require the Standard Plan (₹699/mo)"
        requiredPlan="standard"
        description="Issue GST-compliant Credit Notes linked to customer invoices on Standard or Premium plans."
      />
    );
  }
  return (
    <EntityListPage
      title="Credit Notes"
      subtitle="Issue customer refunds, sales returns, and credit adjustments."
      createPath="/creditnotes/create"
      createLabel="Create New Credit Note"
      permModuleKey="sales_adjustments_dispatch"
      statusOptions={['All Credit Notes', 'Draft', 'Open', 'Closed']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Credit Note' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'invoiceNumber', label: 'Invoice Number' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'balance', label: 'Balance', render: (r) => formatMoney(r.balance) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyCreditNotes}
      onDelete={(id) => setCreditNotes((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function EwayBillsPage() {
  const { canAccessModule, companyEwayBills, setEwayBills, formatMoney } = useAppState();
  if (!canAccessModule('eway_bills')) {
    return (
      <FeatureLockedCard
        title="E-Way Bills require the Standard Plan (₹699/mo)"
        requiredPlan="standard"
        apiEnforced={true}
        description="Both the E-Way Bills UI screens and backend API endpoints enforce Standard or Premium plan checks."
      />
    );
  }
  return (
    <EntityListPage
      title="E-Way Bills"
      subtitle="Generate and track Part A & Part B GST E-Way Bills."
      createPath="/eway-bills/create"
      createLabel="Create New Eway Bill"
      permModuleKey="sales_adjustments_dispatch"
      statusOptions={['All Eway Bills', 'Not Generated', 'Generated', 'Cancelled']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'transaction', label: 'Transaction' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'customerGstin', label: 'Customer GSTIN' },
        { key: 'ewayNumber', label: 'Eway Bill Number' },
        { key: 'total', label: 'Total', render: (r) => formatMoney(r.total) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyEwayBills}
      onStatusAction={Object.assign(
        (row) =>
          setEwayBills((prev) =>
            prev.map((x) =>
              x.id === row.id
                ? {
                    ...x,
                    status: x.status === 'Generated' ? 'Cancelled' : 'Generated',
                    ewayNumber:
                      x.status === 'Generated'
                        ? x.ewayNumber
                        : String(Math.floor(340000000000 + Math.random() * 59999999999)),
                  }
                : x
            )
          ),
        { label: 'Toggle Generate' }
      )}
      onDelete={(id) => setEwayBills((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function DeliveryChallansPage() {
  const { canAccessModule, companyDeliveryChallans, setDeliveryChallans, formatMoney } = useAppState();
  if (!canAccessModule('delivery_challans')) {
    return (
      <FeatureLockedCard
        title="Delivery Challans require the Standard Plan (₹699/mo)"
        requiredPlan="standard"
        apiEnforced={true}
        description="Both Delivery Challan UI routes and API endpoints check for an active Standard or Premium subscription."
      />
    );
  }
  return (
    <EntityListPage
      title="Delivery Challans"
      subtitle="Track goods dispatch, job work, and stock transfers prior to invoicing."
      createPath="/delivery-challans/create"
      createLabel="Create New Delivery Challan"
      permModuleKey="sales_adjustments_dispatch"
      statusOptions={['All Delivery Challans', 'Draft', 'Delivered']}
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Challan Number' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'invoiceStatus', label: 'Invoice Status', render: (r) => <StatusBadge status={r.invoiceStatus} /> },
      ]}
      rows={companyDeliveryChallans}
      onDelete={(id) => setDeliveryChallans((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}

export function PaymentsReceivedPage() {
  const { companyPaymentsReceived, setPaymentsReceived, formatMoney } = useAppState();
  return (
    <EntityListPage
      title="Payments Received"
      subtitle="Record customer invoice settlements, UPI, NEFT, and TDS withholdings."
      createPath="/payments-received/create"
      createLabel="New Payment"
      permModuleKey="sales_receivables"
      statusOptions={['All Payments', 'Invoice Payments', 'Customer Advance']}
      statusKey="mode"
      columns={[
        { key: 'date', label: 'Date' },
        { key: 'number', label: 'Payment Number' },
        { key: 'reference', label: 'Reference Number' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'invoiceNumber', label: 'Invoice Number' },
        { key: 'mode', label: 'Mode' },
        { key: 'amount', label: 'Amount', render: (r) => formatMoney(r.amount) },
      ]}
      rows={companyPaymentsReceived}
      onDelete={(id) => setPaymentsReceived((prev) => prev.filter((x) => x.id !== id))}
    />
  );
}
