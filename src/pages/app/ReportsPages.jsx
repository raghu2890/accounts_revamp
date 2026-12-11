import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Download, Mail } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { FeatureLockedCard, exportRowsToCsv } from '../../components/app/AppShared';

function ReportShell({
  title,
  subOptions,
  subValue,
  onSubChange,
  period,
  onPeriodChange,
  onExport,
  extraBtn,
  children,
}) {
  const navigate = useNavigate();
  const { activeCompany } = useAppState();
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#8C8C8C' }}>{title}</div>
            {subOptions ? (
              <select
                value={subValue}
                onChange={(e) => onSubChange(e.target.value)}
                style={{ border: 'none', fontSize: 22, fontWeight: 700, color: '#262626', background: 'transparent', cursor: 'pointer', padding: 0 }}
              >
                {subOptions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: 0 }}>{title}</h1>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {extraBtn}
          <select
            className="form-input"
            style={{ width: 150 }}
            value={period}
            onChange={(e) => onPeriodChange(e.target.value)}
          >
            <option>This Month</option>
            <option>Today</option>
            <option>This Week</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
          <button
            type="button"
            onClick={() => window.print()}
            title="Print Report"
            style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '8px 10px', cursor: 'pointer' }}
          >
            <Printer size={16} />
          </button>
          <button
            type="button"
            onClick={onExport}
            style={{ background: '#E6F4FF', color: '#0958D9', border: '1px solid #C0DAFF', borderRadius: 6, padding: '7px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Download size={14} /> PDF / CSV
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', borderTop: '1px solid #EDF2F7', paddingTop: 14, marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#262626' }}>{subValue || title}</div>
        <div style={{ fontSize: 12.5, color: '#8C8C8C' }}>
          {activeCompany.legalName} • Period: {period} (01/12/2026 to 10/12/2026)
        </div>
      </div>

      {children}
    </div>
  );
}

function ReportTable({ columns, rows }) {
  return (
    <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 6 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560 }}>
        <thead>
          <tr style={{ backgroundColor: '#1976D2', color: '#FFFFFF', textAlign: 'left' }}>
            {columns.map((c) => (
              <th key={c.key} style={{ padding: '11px 14px', fontSize: 12.5, fontWeight: 700 }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderTop: '1px solid #EDF2F7', backgroundColor: r._bold ? '#F8FAFC' : '#FFFFFF' }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: '10px 14px', fontSize: 13.5, fontWeight: r._bold ? 700 : 400, color: '#262626' }}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function JournalReportPage() {
  const { canAccessModule, accounts, formatMoney } = useAppState();
  const [period, setPeriod] = useState('This Month');
  if (!canAccessModule('journal_ledgers')) {
    return <FeatureLockedCard title="Journal Report requires Standard (₹699/mo)" requiredPlan="standard" />;
  }
  const cols = [
    { key: 'name', label: 'ACCOUNT' },
    { key: 'debit', label: 'DEBIT', render: (r) => formatMoney(r.debit) },
    { key: 'credit', label: 'CREDIT', render: (r) => formatMoney(r.credit) },
  ];
  return (
    <ReportShell title="Journal Report" period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('journal_report', cols, accounts)}>
      <ReportTable columns={cols} rows={accounts} />
    </ReportShell>
  );
}

export function TrialBalanceReportPage() {
  const { canAccessModule, accounts, formatMoney } = useAppState();
  const [period, setPeriod] = useState('This Month');
  if (!canAccessModule('journal_ledgers')) {
    return <FeatureLockedCard title="Trial & Balances Report requires Standard (₹699/mo)" requiredPlan="standard" />;
  }
  const totalD = accounts.reduce((s, a) => s + a.debit, 0);
  const totalC = accounts.reduce((s, a) => s + a.credit, 0);
  const rows = [...accounts, { name: 'Total Trial Balance', debit: totalD, credit: totalC, _bold: true }];
  const cols = [
    { key: 'name', label: 'HEADS OF ACCOUNTS' },
    { key: 'debit', label: 'DEBIT', render: (r) => formatMoney(r.debit) },
    { key: 'credit', label: 'CREDIT', render: (r) => formatMoney(r.credit) },
  ];
  return (
    <ReportShell title="Trial & Balances Report" period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('trial_balance', cols, rows)}>
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function FinancialReportsPage() {
  const { canAccessModule, companyInvoices, companyBills, companyExpenses, formatMoney } = useAppState();
  const [sub, setSub] = useState('Profit and Loss');
  const [period, setPeriod] = useState('This Month');
  if (!canAccessModule('financial_statements')) {
    return <FeatureLockedCard title="Financial Reports (P&L, Balance Sheet & Cash Flow) require Standard (₹699/mo)" requiredPlan="standard" />;
  }

  const income = companyInvoices.reduce((s, i) => s + Number(i.amount || 0), 0);
  const cogs = companyBills.reduce((s, b) => s + Number(b.amount || 0), 0);
  const opExp = companyExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const gross = income - cogs;
  const net = gross - opExp;

  const plRows = [
    { account: 'Operating Income (Sales Revenue)', total: formatMoney(income), _bold: true },
    { account: 'Cost of Goods Sold (Bills & Purchases)', total: formatMoney(cogs) },
    { account: 'Gross Profit / Loss', total: formatMoney(gross), _bold: true },
    { account: 'Operating Expenses', total: formatMoney(opExp) },
    { account: 'Operating Profit / Loss', total: formatMoney(net), _bold: true },
    { account: 'Non-Operating Income', total: formatMoney(0) },
    { account: 'Non-Operating Expenses', total: formatMoney(0) },
    { account: 'Net Profit / Loss', total: formatMoney(net), _bold: true },
  ];

  const bsRows = [
    { account: 'Current Assets (Cash, Bank & Receivables)', total: formatMoney(840000 + income), _bold: true },
    { account: 'Inventory Asset', total: formatMoney(428400) },
    { account: 'Current Liabilities (Payables & GST Output)', total: formatMoney(cogs + 49805), _bold: true },
    { account: 'Owner Capital & Retained Earnings', total: formatMoney(1218595 + net), _bold: true },
  ];

  const cfRows = [
    { account: 'Operating Cash Inflows (Customer Receipts)', total: formatMoney(income) },
    { account: 'Operating Cash Outflows (Vendor Bills & Expenses)', total: formatMoney(cogs + opExp) },
    { account: 'Net Cash Flow from Operations', total: formatMoney(income - cogs - opExp), _bold: true },
  ];

  const activeRows = sub === 'Profit and Loss' ? plRows : sub === 'Balance Sheet' ? bsRows : cfRows;
  const cols = [
    { key: 'account', label: 'ACCOUNT' },
    { key: 'total', label: 'TOTAL' },
  ];

  return (
    <ReportShell
      title="Financial Reports"
      subOptions={['Profit and Loss', 'Balance Sheet', 'Cash Flow']}
      subValue={sub}
      onSubChange={setSub}
      period={period}
      onPeriodChange={setPeriod}
      onExport={() => exportRowsToCsv(sub.toLowerCase().replace(/\s+/g, '_'), cols, activeRows)}
    >
      <ReportTable columns={cols} rows={activeRows} />
    </ReportShell>
  );
}

export function SalesReportPage() {
  const { companyInvoices, companyProducts, formatMoney } = useAppState();
  const [sub, setSub] = useState('Sales By Customer');
  const [period, setPeriod] = useState('This Month');

  const rows =
    sub === 'Sales By Customer'
      ? Object.values(
          companyInvoices.reduce((acc, inv) => {
            if (!acc[inv.customerName]) {
              acc[inv.customerName] = { name: inv.customerName, count: 0, sales: 0, withTax: 0 };
            }
            acc[inv.customerName].count += 1;
            acc[inv.customerName].sales += Number(inv.amount - (inv.taxAmount || 0));
            acc[inv.customerName].withTax += Number(inv.amount);
            return acc;
          }, {})
        )
      : companyProducts.map((p) => ({ name: p.name, count: 3, sales: p.price * 3, withTax: p.price * 3 * 1.18 }));

  const cols = [
    { key: 'name', label: sub === 'Sales By Customer' ? 'CUSTOMER NAME' : 'ITEM NAME' },
    { key: 'count', label: 'INVOICES' },
    { key: 'sales', label: 'SALES', render: (r) => formatMoney(r.sales) },
    { key: 'withTax', label: 'SALES WITH TAX', render: (r) => formatMoney(r.withTax) },
  ];

  return (
    <ReportShell title="Sales" subOptions={['Sales By Customer', 'Sales By Item']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('sales_report', cols, rows)}>
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function InventoryReportPage() {
  const { companyProducts, canAccessModule, formatMoney } = useAppState();
  const [sub, setSub] = useState('Inventory Summary');
  const [period, setPeriod] = useState('This Month');

  if (sub === 'Inventory Valuation Report' && !canAccessModule('financial_statements')) {
    return (
      <ReportShell title="Inventory" subOptions={['Inventory Summary', 'Inventory Valuation Report']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => {}}>
        <FeatureLockedCard title="Inventory Valuation Report requires Standard (₹699/mo)" requiredPlan="standard" />
      </ReportShell>
    );
  }

  const rows = companyProducts.map((p) => ({
    name: p.name,
    ordered: 15,
    qtyIn: p.qty + 12,
    qtyOut: 12,
    stock: p.qty,
    valuation: formatMoney(p.qty * p.cost),
  }));

  const cols = [
    { key: 'name', label: 'ITEM NAME' },
    { key: 'ordered', label: 'ORDERED QTY' },
    { key: 'qtyIn', label: 'QUANTITY IN' },
    { key: 'qtyOut', label: 'QUANTITY OUT' },
    { key: 'stock', label: 'CURRENT STOCK' },
    ...(sub === 'Inventory Valuation Report' ? [{ key: 'valuation', label: 'VALUATION' }] : []),
  ];

  return (
    <ReportShell title="Inventory" subOptions={['Inventory Summary', 'Inventory Valuation Report']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('inventory_report', cols, rows)}>
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function ReceivablesReportPage() {
  const { companyClients, formatMoney, canAccessModule } = useAppState();
  const [sub, setSub] = useState('Customer Balance Summary');
  const [period, setPeriod] = useState('This Month');

  if (sub === 'Delivery Challan Details' && !canAccessModule('delivery_challans')) {
    return (
      <ReportShell title="Receivables" subOptions={['Customer Balance Summary', 'AR Aging Summary', 'Invoice Summary', 'Delivery Challan Details']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => {}}>
        <FeatureLockedCard title="Delivery Challan Details require Standard (₹699/mo)" requiredPlan="standard" />
      </ReportShell>
    );
  }

  const rows = companyClients.map((c) => ({
    name: c.fullName,
    invoiced: c.receivables + 50000,
    received: 50000,
    closing: c.receivables,
  }));

  const cols = [
    { key: 'name', label: 'CUSTOMER NAME' },
    { key: 'invoiced', label: 'INVOICED AMOUNT', render: (r) => formatMoney(r.invoiced) },
    { key: 'received', label: 'AMOUNT RECEIVED', render: (r) => formatMoney(r.received) },
    { key: 'closing', label: 'CLOSING BALANCE', render: (r) => formatMoney(r.closing) },
  ];

  return (
    <ReportShell title="Receivables" subOptions={['Customer Balance Summary', 'AR Aging Summary', 'Invoice Summary', 'Delivery Challan Details']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('receivables_report', cols, rows)}>
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function PaymentsReceivedReportPage() {
  const { companyPaymentsReceived, formatMoney } = useAppState();
  const [period, setPeriod] = useState('This Month');
  const cols = [
    { key: 'number', label: 'PAYMENT' },
    { key: 'date', label: 'DATE' },
    { key: 'customerName', label: 'CLIENT' },
    { key: 'mode', label: 'MODE' },
    { key: 'invoiceNumber', label: 'INVOICE#' },
    { key: 'depositTo', label: 'DEPOSIT TO' },
    { key: 'amount', label: 'AMOUNT', render: (r) => formatMoney(r.amount) },
  ];
  return (
    <ReportShell title="Payments Received Report" period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('payments_received_report', cols, companyPaymentsReceived)}>
      <ReportTable columns={cols} rows={companyPaymentsReceived} />
    </ReportShell>
  );
}

export function PayablesReportPage() {
  const { companyVendors, formatMoney } = useAppState();
  const [sub, setSub] = useState('Vendor Balance Summary');
  const [period, setPeriod] = useState('This Month');
  const [emailed, setEmailed] = useState(false);

  const rows = companyVendors.map((v) => ({
    name: v.fullName,
    billed: v.payables + 34000,
    paid: 34000,
    closing: v.payables,
  }));

  const cols = [
    { key: 'name', label: 'VENDOR NAME' },
    { key: 'billed', label: 'BILLED AMOUNT', render: (r) => formatMoney(r.billed) },
    { key: 'paid', label: 'AMOUNT PAID', render: (r) => formatMoney(r.paid) },
    { key: 'closing', label: 'CLOSING BALANCE', render: (r) => formatMoney(r.closing) },
  ];

  return (
    <ReportShell
      title="Payables"
      subOptions={['Vendor Balance Summary', 'Payments Made']}
      subValue={sub}
      onSubChange={setSub}
      period={period}
      onPeriodChange={setPeriod}
      onExport={() => exportRowsToCsv('payables_report', cols, rows)}
      extraBtn={
        <button
          type="button"
          onClick={() => setEmailed(true)}
          style={{ background: '#F3FBF6', color: '#0D773F', border: '1px solid #BCE8CB', borderRadius: 6, padding: '7px 12px', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
        >
          <Mail size={14} /> {emailed ? 'Statement Sent!' : 'Send Email'}
        </button>
      }
    >
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function PurchasesReportPage() {
  const { companyVendors, formatMoney } = useAppState();
  const [sub, setSub] = useState('Purchases By Vendor');
  const [period, setPeriod] = useState('This Month');
  const rows = companyVendors.map((v) => ({
    name: v.fullName,
    count: 2,
    amount: v.payables * 0.84,
    withTax: v.payables,
  }));
  const cols = [
    { key: 'name', label: sub === 'Purchases By Vendor' ? 'VENDOR NAME' : 'ITEM NAME' },
    { key: 'count', label: 'BILL COUNT' },
    { key: 'amount', label: 'AMOUNT', render: (r) => formatMoney(r.amount) },
    { key: 'withTax', label: 'AMOUNT WITH TAX', render: (r) => formatMoney(r.withTax) },
  ];
  return (
    <ReportShell title="Purchases" subOptions={['Purchases By Vendor', 'Purchases By Item']} subValue={sub} onSubChange={setSub} period={period} onPeriodChange={setPeriod} onExport={() => exportRowsToCsv('purchases_report', cols, rows)}>
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}

export function TaxReportsPage() {
  const { canAccessModule, formatMoney } = useAppState();
  const [sub, setSub] = useState('Tax Summary');
  const [period, setPeriod] = useState('This Month');

  if (!canAccessModule('gst_tds_reports')) {
    return <FeatureLockedCard title="GST & TDS Tax Reports require Standard (₹699/mo)" requiredPlan="standard" />;
  }

  const rows = [
    { account: 'Output CGST (9%)', taxable: 162500, pct: '9%', tax: 14625 },
    { account: 'Output SGST (9%)', taxable: 162500, pct: '9%', tax: 14625 },
    { account: 'Output IGST (18%)', taxable: 114200, pct: '18%', tax: 20556 },
    { account: 'Input Tax Credit (Eligible ITC)', taxable: 136666, pct: '18%', tax: -24600 },
    { account: 'Net GST Payable', taxable: 0, pct: '—', tax: 25206, _bold: true },
  ];

  const cols = [
    { key: 'account', label: 'ACCOUNT' },
    { key: 'taxable', label: 'TAXABLE AMOUNT', render: (r) => formatMoney(r.taxable) },
    { key: 'pct', label: 'TAX PERCENTAGE' },
    { key: 'tax', label: 'TAX AMOUNT', render: (r) => formatMoney(r.tax) },
  ];

  return (
    <ReportShell
      title="Tax Reports"
      subOptions={[
        'Tax Summary',
        'TDS Summary',
        'Summary of Outward Supplies (GSTR-1)',
        'Summary of Inward Supplies (GSTR-2)',
        'GSTR-3B Summary',
      ]}
      subValue={sub}
      onSubChange={setSub}
      period={period}
      onPeriodChange={setPeriod}
      onExport={() => exportRowsToCsv('gst_tax_report', cols, rows)}
    >
      <ReportTable columns={cols} rows={rows} />
    </ReportShell>
  );
}
