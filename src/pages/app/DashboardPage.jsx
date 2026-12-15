import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Lock,
  ScanText,
  Building2,
  Shield,
  Briefcase,
  Package,
  Calculator,
  ChevronDown,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

function CashFlowChart({ symbol }) {
  const points = [
    { m: 'Apr', v: 42 },
    { m: 'May', v: 64 },
    { m: 'Jun', v: 58 },
    { m: 'Jul', v: 82 },
    { m: 'Aug', v: 75 },
    { m: 'Sep', v: 98 },
    { m: 'Oct', v: 112 },
    { m: 'Nov', v: 136 },
    { m: 'Dec', v: 158 },
  ];
  const width = 540;
  const height = 160;
  const max = 180;
  const pathD = points
    .map((pt, i) => {
      const x = 24 + (i * (width - 48)) / (points.length - 1);
      const y = height - 24 - (pt.v / max) * (height - 44);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
  const areaD = `${pathD} L ${width - 24} ${height - 24} L 24 ${height - 24} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 170 }}>
      <defs>
        <linearGradient id="cashFlowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1677FF" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#1677FF" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((row) => {
        const y = 20 + row * 38;
        return (
          <line key={row} x1="20" x2={width - 20} y1={y} y2={y} stroke="#EDF2F7" strokeDasharray="3 3" />
        );
      })}
      <path d={areaD} fill="url(#cashFlowGrad)" />
      <path d={pathD} fill="none" stroke="#1677FF" strokeWidth="2.8" strokeLinecap="round" />
      {points.map((pt, i) => {
        const x = 24 + (i * (width - 48)) / (points.length - 1);
        const y = height - 24 - (pt.v / max) * (height - 44);
        return (
          <g key={pt.m}>
            <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#1677FF" strokeWidth="2" />
            <text x={x} y={height - 6} textAnchor="middle" fontSize="11" fill="#8C8C8C">
              {pt.m}
            </text>
          </g>
        );
      })}
      <text x="24" y="16" fontSize="11" fill="#8C8C8C">
        FY 2026–27 ({symbol})
      </text>
    </svg>
  );
}

function IncomeExpenseBars() {
  const months = [
    { m: 'Apr', inc: 62, exp: 34 },
    { m: 'May', inc: 74, exp: 42 },
    { m: 'Jun', inc: 68, exp: 38 },
    { m: 'Jul', inc: 92, exp: 48 },
    { m: 'Aug', inc: 84, exp: 52 },
    { m: 'Sep', inc: 105, exp: 58 },
    { m: 'Oct', inc: 118, exp: 60 },
    { m: 'Nov', inc: 128, exp: 68 },
    { m: 'Dec', inc: 142, exp: 72 },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8, height: 155, paddingTop: 18 }}>
      {months.map((item) => (
        <div key={item.m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 115 }}>
            <div
              title={`Income: ${item.inc}k`}
              style={{
                width: 11,
                height: `${(item.inc / 150) * 100}%`,
                backgroundColor: '#259659',
                borderRadius: '3px 3px 0 0',
              }}
            />
            <div
              title={`Expense: ${item.exp}k`}
              style={{
                width: 11,
                height: `${(item.exp / 150) * 100}%`,
                backgroundColor: '#FF7875',
                borderRadius: '3px 3px 0 0',
              }}
            />
          </div>
          <span style={{ fontSize: 11, color: '#8C8C8C' }}>{item.m}</span>
        </div>
      ))}
    </div>
  );
}

// Overdue aging: overdue documents grouped by days past their due date.
const OVERDUE_BUCKETS = [
  { label: '1–15 days', min: 1, max: 15 },
  { label: '16–30 days', min: 16, max: 30 },
  { label: '31–60 days', min: 31, max: 60 },
  { label: '61–90 days', min: 61, max: 90 },
  { label: 'Over 90 days', min: 91, max: Infinity },
];

function buildOverdueAging(docs, balanceKey) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const buckets = OVERDUE_BUCKETS.map((b) => ({ ...b, amount: 0, count: 0 }));
  docs.forEach((doc) => {
    const balance = Number(doc[balanceKey] || 0);
    if (doc.status !== 'Overdue' || balance <= 0 || !doc.dueDate) return;
    const days = Math.max(1, Math.floor((today - new Date(`${doc.dueDate}T00:00:00`)) / 86400000));
    const bucket = buckets.find((b) => days >= b.min && days <= b.max);
    if (bucket) {
      bucket.amount += balance;
      bucket.count += 1;
    }
  });
  return buckets;
}

export default function DashboardPage() {
  const {
    planId,
    currentPlan,
    switchPlan,
    activeCompany,
    visibleCompanies,
    setActiveCompanyId,
    activeUser,
    activeRoleId,
    formatMoney,
    quotas,
    companyInvoices,
    companyBills,
    companyProducts,
    companyProjects,
    companyTasks,
    aiOcrQueue,
    canAccessModule,
  } = useAppState();

  const [fiscalPeriod, setFiscalPeriod] = useState('Current fiscal year');
  const [showReceivableAging, setShowReceivableAging] = useState(false);
  const [showPayableAging, setShowPayableAging] = useState(false);

  const receivableTotal = companyInvoices.reduce((s, inv) => s + Number(inv.balance || 0), 0);
  const receivableOverdue = companyInvoices
    .filter((i) => i.status === 'Overdue')
    .reduce((s, inv) => s + Number(inv.balance || 0), 0);
  const receivableCurrent = Math.max(0, receivableTotal - receivableOverdue);
  const receivableAging = buildOverdueAging(companyInvoices, 'balance');

  const payableTotal = companyBills.reduce((s, b) => s + Number(b.balanceDue || 0), 0);
  const payableOverdue = companyBills
    .filter((b) => b.status === 'Overdue')
    .reduce((s, b) => s + Number(b.balanceDue || 0), 0);
  const payableCurrent = Math.max(0, payableTotal - payableOverdue);
  const payableAging = buildOverdueAging(companyBills, 'balanceDue');

  const totalSales = companyInvoices.reduce((s, i) => s + Number(i.amount || 0), 0);
  const totalOutputTax = companyInvoices.reduce((s, i) => s + Number(i.taxAmount || 0), 0);
  const totalExpensesAndBills = companyBills.reduce((s, b) => s + Number(b.amount || 0), 0);

  const roleHeading =
    activeRoleId === 'owner'
      ? planId === 'free'
        ? 'Owner Starter Dashboard (Free Plan)'
        : planId === 'premium'
        ? 'Owner Executive Multi-Company Dashboard'
        : 'Owner Financial Dashboard'
      : activeRoleId === 'admin'
      ? 'Admin Operations & Team Dashboard'
      : 'Accountant Tax, GST & Audit Dashboard';

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Personalized Greeting & Plan/Role Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div>
          <div style={{ fontSize: 13.5, color: '#595959' }}>
            Hi, {activeUser?.fullName || 'Demo'} • <strong>{activeCompany.name}</strong>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#262626', margin: '2px 0 0' }}>{roleHeading}</h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              fontSize: 12.5,
              fontWeight: 700,
              backgroundColor: planId === 'premium' ? '#0A2D78' : planId === 'standard' ? '#0D773F' : '#595959',
              color: '#FFFFFF',
            }}
          >
            {currentPlan.name} Plan ({currentPlan.limits.loginsLabel})
          </span>
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              fontSize: 12.5,
              fontWeight: 700,
              backgroundColor: '#E6F4FF',
              color: '#0958D9',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Shield size={13} /> Role: {activeRoleId.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Role-Specific Context Strip */}
      {activeRoleId === 'accountant' && (
        <div
          style={{
            backgroundColor: '#E8FFCC',
            border: '1px solid #BCE8CB',
            borderRadius: 8,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 13.5,
            color: '#0D773F',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calculator size={18} />
            <span>
              <strong>Accountant View Active:</strong> Full access to Invoices, Bills, Credit Notes, Journals, P&amp;L, Balance Sheet &amp; GST/TDS Reports. Products &amp; Inventory are{' '}
              <strong>View-Only</strong>; Staff, Projects, Tasks &amp; Billing are restricted.
            </span>
          </div>
          <Link to="/taxes" style={{ fontWeight: 700, color: '#0A2D78', textDecoration: 'underline' }}>
            Open GST &amp; TDS Reports →
          </Link>
        </div>
      )}

      {activeRoleId === 'admin' && (
        <div
          style={{
            backgroundColor: '#EDF4FF',
            border: '1px solid #C0DAFF',
            borderRadius: 8,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 13.5,
            color: '#0A2D78',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Briefcase size={18} />
            <span>
              <strong>Admin Operations View (Premium):</strong> Full operational control over Sales, Purchases, Inventory, Pharma, Projects &amp; Staff. Subscription billing &amp; company deletion remain locked to Owner.
            </span>
          </div>
          <Link to="/Staff&Roles" style={{ fontWeight: 700, color: '#1677FF', textDecoration: 'underline' }}>
            Manage Team Seats →
          </Link>
        </div>
      )}

      {/* Multi-Company Overview Strip for Premium Owner */}
      {planId === 'premium' && activeRoleId === 'owner' && (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 8,
            padding: '16px 20px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            borderLeft: '4px solid #0A2D78',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#0A2D78', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Building2 size={18} /> Premium Multi-Company Switcher (3 of 3 Companies Active)
            </div>
            <Link to="/organization-settings" style={{ fontSize: 12.5, fontWeight: 600, color: '#1677FF' }}>
              Manage Organizations →
            </Link>
          </div>
          <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {visibleCompanies.map((c) => {
              const isCurr = c.id === activeCompany.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCompanyId(c.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    borderRadius: 8,
                    border: isCurr ? '2px solid #1677FF' : '1px solid #E5E7EB',
                    backgroundColor: isCurr ? '#EBF3FE' : '#FAFAFB',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 14, color: '#262626' }}>{c.name}</strong>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#0A2D78' }}>{c.currency}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#595959', marginTop: 2 }}>{c.legalName}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Top 2 KPI Cards (Exact #EBF3FE Header Tint from Live App) */}
      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Total Receivable */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div
            style={{
              backgroundColor: '#EBF3FE',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#262626' }}>Total Receivable</h2>
            <Link
              to="/invoices/create"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#1677FF',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  backgroundColor: '#1677FF',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus size={14} />
              </span>
              New
            </Link>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 13, color: '#595959', marginBottom: 8 }}>
              Total Unpaid Invoices <strong>{formatMoney(receivableTotal)}</strong>
            </div>
            <div style={{ height: 7, borderRadius: 999, backgroundColor: '#EDF2F7', overflow: 'hidden', marginBottom: 16 }}>
              <div
                style={{
                  width: receivableTotal > 0 ? `${Math.min(100, (receivableOverdue / receivableTotal) * 100)}%` : '0%',
                  height: '100%',
                  backgroundColor: '#FF4D4F',
                }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid #F0F2F5', paddingTop: 12 }}>
              <div>
                <div style={{ fontSize: 12.5, color: '#1677FF', fontWeight: 600 }}>Current</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#262626' }}>{formatMoney(receivableCurrent)}</div>
              </div>
              <div style={{ borderLeft: '1px solid #F0F2F5', paddingLeft: 16 }}>
                <button
                  type="button"
                  onClick={() => setShowReceivableAging((v) => !v)}
                  aria-expanded={showReceivableAging}
                  aria-controls="receivable-overdue-aging"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: 0,
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: 12.5,
                    color: '#FF4D4F',
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  Overdue
                  <ChevronDown
                    size={15}
                    style={{ transition: 'transform 0.15s', transform: showReceivableAging ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#262626' }}>{formatMoney(receivableOverdue)}</div>
                {showReceivableAging && (
                  <div id="receivable-overdue-aging" style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {receivableAging.map((b) => (
                      <div
                        key={b.label}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 13 }}
                      >
                        <span style={{ color: '#595959' }}>{b.label}</span>
                        <span style={{ fontWeight: 700, color: b.amount > 0 ? '#262626' : '#8C8C8C' }}>
                          {formatMoney(b.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Total Payable */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div
            style={{
              backgroundColor: '#EBF3FE',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#262626' }}>Total Payable</h2>
            <Link
              to="/bills/create"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#1677FF',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  backgroundColor: '#1677FF',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus size={14} />
              </span>
              New
            </Link>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 13, color: '#595959', marginBottom: 8 }}>
              Total Unpaid Bills <strong>{formatMoney(payableTotal)}</strong>
            </div>
            <div style={{ height: 7, borderRadius: 999, backgroundColor: '#EDF2F7', overflow: 'hidden', marginBottom: 16 }}>
              <div
                style={{
                  width: payableTotal > 0 ? `${Math.min(100, (payableOverdue / payableTotal) * 100)}%` : '0%',
                  height: '100%',
                  backgroundColor: '#FF4D4F',
                }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid #F0F2F5', paddingTop: 12 }}>
              <div>
                <div style={{ fontSize: 12.5, color: '#1677FF', fontWeight: 600 }}>Current</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#262626' }}>{formatMoney(payableCurrent)}</div>
              </div>
              <div style={{ borderLeft: '1px solid #F0F2F5', paddingLeft: 16 }}>
                <button
                  type="button"
                  onClick={() => setShowPayableAging((v) => !v)}
                  aria-expanded={showPayableAging}
                  aria-controls="payable-overdue-aging"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: 0,
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: 12.5,
                    color: '#FF4D4F',
                    fontWeight: 600,
                    fontFamily: 'inherit',
                  }}
                >
                  Overdue
                  <ChevronDown
                    size={15}
                    style={{ transition: 'transform 0.15s', transform: showPayableAging ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#262626' }}>{formatMoney(payableOverdue)}</div>
                {showPayableAging && (
                  <div id="payable-overdue-aging" style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {payableAging.map((b) => (
                      <div
                        key={b.label}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 13 }}
                      >
                        <span style={{ color: '#595959' }}>{b.label}</span>
                        <span style={{ fontWeight: 700, color: b.amount > 0 ? '#262626' : '#8C8C8C' }}>
                          {formatMoney(b.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Document Quota Strip (1,000 Free / 3,000 Standard / 10,000 Premium) */}
      <div
        className="grid-4-col"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 14,
        }}
      >
        {[
          { label: 'Invoices Used', used: quotas.invoicesUsed, to: '/invoices' },
          { label: 'Bills Used', used: quotas.billsUsed, to: '/bills' },
          { label: 'Expenses Used', used: quotas.expensesUsed, to: '/expenses' },
          { label: 'Purchase Orders Used', used: quotas.posUsed, to: '/purchase_order' },
        ].map((q) => (
          <Link
            key={q.label}
            to={q.to}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 6,
              padding: '14px 16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              display: 'block',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#595959', marginBottom: 6 }}>
              <span>{q.label}</span>
              <strong style={{ color: '#262626' }}>
                {q.used} / {quotas.cap.toLocaleString('en-IN')}
              </strong>
            </div>
            <div style={{ height: 6, borderRadius: 999, backgroundColor: '#EDF2F7', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.max(3, (q.used / quotas.cap) * 100)}%`,
                  height: '100%',
                  backgroundColor: '#1677FF',
                }}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Accountant-Specific GST & Audit Panel */}
      {activeRoleId === 'accountant' && (
        <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 6, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#0D773F' }}>OUTPUT GST COLLECTED</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{formatMoney(totalOutputTax)}</div>
            <div style={{ fontSize: 12.5, color: '#8C8C8C', marginTop: 4 }}>Ready for GSTR-1 / GSTR-3B reconciliation</div>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 6, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#1677FF' }}>INPUT TAX CREDIT (ITC)</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{formatMoney(24600)}</div>
            <div style={{ fontSize: 12.5, color: '#8C8C8C', marginTop: 4 }}>CGST + SGST + IGST eligible credits</div>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 6, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#0A2D78' }}>QUICK AUDIT LINKS</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              <Link to="/trial-balance" style={{ fontSize: 12.5, fontWeight: 600, color: '#1677FF', background: '#E6F4FF', padding: '5px 10px', borderRadius: 5 }}>
                Trial Balance
              </Link>
              <Link to="/journal" style={{ fontSize: 12.5, fontWeight: 600, color: '#1677FF', background: '#E6F4FF', padding: '5px 10px', borderRadius: 5 }}>
                Journal
              </Link>
              <Link to="/business_overview" style={{ fontSize: 12.5, fontWeight: 600, color: '#0D773F', background: '#E8FFCC', padding: '5px 10px', borderRadius: 5 }}>
                P&amp;L / Balance Sheet
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Admin-Specific Operations Panel (Premium) */}
      {activeRoleId === 'admin' && (
        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 6, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Package size={17} color="#1677FF" /> Inventory &amp; Product Snapshot
              </h3>
              <Link to="/Product" style={{ fontSize: 12.5, fontWeight: 600, color: '#1677FF' }}>
                Manage Catalog →
              </Link>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {companyProducts.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, padding: '7px 10px', background: '#FAFAFB', borderRadius: 6 }}>
                  <span>{p.name}</span>
                  <strong>{p.qty} units</strong>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#FFFFFF', borderRadius: 6, padding: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Briefcase size={17} color="#0D773F" /> Active Projects &amp; Tasks
              </h3>
              <Link to="/Project" style={{ fontSize: 12.5, fontWeight: 600, color: '#1677FF' }}>
                Open Projects →
              </Link>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {companyProjects.map((pr) => (
                <div key={pr.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, padding: '7px 10px', background: '#FAFAFB', borderRadius: 6 }}>
                  <span>{pr.name} ({pr.customerName})</span>
                  <strong>{pr.totalTasks} tasks</strong>
                </div>
              ))}
              <div style={{ fontSize: 12, color: '#8C8C8C' }}>{companyTasks.length} tracked tasks active</div>
            </div>
          </div>
        </div>
      )}

      {/* Cash Flow Card (Locked on Free with Obvious Upgrade CTA; Interactive on Standard/Premium) */}
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <div
          style={{
            backgroundColor: '#EBF3FE',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#262626' }}>Cash Flow</h2>
          <select
            aria-label="Cash flow period"
            className="form-input"
            style={{ width: 190, padding: '5px 10px', backgroundColor: '#FFFFFF' }}
            value={fiscalPeriod}
            onChange={(e) => setFiscalPeriod(e.target.value)}
          >
            <option>Current fiscal year</option>
            <option>Last quarter</option>
          </select>
        </div>

        {!canAccessModule('financial_statements') ? (
          <div style={{ padding: '28px 24px', textAlign: 'center', background: '#FAFAFB' }}>
            <Lock size={28} color="#0D773F" style={{ margin: '0 auto 10px' }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
              Cash Flow, P&amp;L, Balance Sheet &amp; GST Reports require Standard (₹699/mo)
            </h3>
            <p style={{ margin: '0 auto 16px', maxWidth: 540, fontSize: 13.5, color: '#595959' }}>
              Free covers core invoicing, bills, expenses, inventory &amp; receivables aging. Upgrade to unlock full financial statements, E-Way bills &amp; 2 Accountant seats.
            </p>
            <button
              type="button"
              onClick={() => switchPlan('standard')}
              style={{
                backgroundColor: '#0D773F',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 6,
                padding: '9px 18px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Unlock Standard View (₹699/mo)
            </button>
          </div>
        ) : (
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1.7fr 0.8fr', gap: 20, padding: '18px 20px', alignItems: 'center' }}
          >
            <CashFlowChart symbol={activeCompany.symbol} />
            <div style={{ borderLeft: '1px solid #EDF2F7', paddingLeft: 20, display: 'grid', gap: 12, textAlign: 'right' }}>
              <div>
                <div style={{ fontSize: 12, color: '#8C8C8C' }}>Cash as on 1/04/2026</div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{formatMoney(412000)}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#259659', fontWeight: 600 }}>+ Incoming</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#259659' }}>{formatMoney(totalSales)}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#FF4D4F', fontWeight: 600 }}>- Outgoing</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FF4D4F' }}>{formatMoney(totalExpensesAndBills)}</div>
              </div>
              <div style={{ borderTop: '1px solid #EDF2F7', paddingTop: 10 }}>
                <div style={{ fontSize: 12, color: '#8C8C8C' }}>= Cash as on 31/03/2027</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#153E79' }}>
                  {formatMoney(412000 + totalSales - totalExpensesAndBills)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Row: Income & Expenses + AI OCR Queue */}
      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 20 }}>
        {/* Income and Expenses */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ backgroundColor: '#EBF3FE', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Income and Expenses</h2>
            <span style={{ fontSize: 12.5, color: '#595959' }}>April 2026 – March 2027</span>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <IncomeExpenseBars />
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F0F2F5', paddingTop: 12, marginTop: 10 }}>
              <div>
                <span style={{ fontSize: 12.5, color: '#259659', fontWeight: 700 }}>● Total Income: </span>
                <strong>{formatMoney(totalSales)}</strong>
              </div>
              <div>
                <span style={{ fontSize: 12.5, color: '#FF7875', fontWeight: 700 }}>● Total Expense: </span>
                <strong>{formatMoney(totalExpensesAndBills)}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* AI OCR Queue (Premium) OR Upgrade Prompt */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ backgroundColor: '#EBF3FE', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}>
              <ScanText size={17} color="#0A2D78" /> AI OCR Bill Scanner
            </h2>
            <Link to="/ai-ocr" style={{ fontSize: 12.5, fontWeight: 700, color: '#1677FF' }}>
              Open Scanner →
            </Link>
          </div>
          <div style={{ padding: '16px 20px' }}>
            {canAccessModule('ai_ocr') ? (
              <div style={{ display: 'grid', gap: 10 }}>
                {aiOcrQueue.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #C0DAFF',
                      backgroundColor: '#EDF4FF',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: '#262626' }}>{item.vendorName}</div>
                      <div style={{ fontSize: 11.5, color: '#595959' }}>
                        {item.billNumber} • {item.confidence}% match
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{formatMoney(item.total)}</div>
                      <div style={{ fontSize: 11, color: '#0D773F', fontWeight: 700 }}>{item.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                <ScanText size={30} color="#0A2D78" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontWeight: 700, fontSize: 15, color: '#262626', marginBottom: 6 }}>
                  AI OCR is included in Premium (₹1,499/mo)
                </div>
                <p style={{ fontSize: 13, color: '#595959', margin: '0 0 14px' }}>
                  Auto-extract vendor GSTIN, HSN codes &amp; totals from bills, plus get 3 companies and Owner + 1 Admin + 4 Accountants.
                </p>
                <button
                  type="button"
                  onClick={() => switchPlan('premium')}
                  style={{
                    backgroundColor: '#0A2D78',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    padding: '8px 16px',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  Preview Premium + AI OCR
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
