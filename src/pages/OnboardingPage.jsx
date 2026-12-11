import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Lock,
  ScanText,
  Shield,
  Users,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  UserPlus,
  Trash2,
  Upload,
} from 'lucide-react';
import { PLANS, isFeatureAllowed } from '../config/plans';
import { getActiveRoles, OWNER_DEFINITION } from '../config/roles';

const STEPS = [
  { id: 1, title: 'Company & GST Setup' },
  { id: 2, title: 'Plan & Modules' },
  { id: 3, title: 'Roles & Team Seats' },
  { id: 4, title: 'Launch Workspace' },
];

const MODULE_GROUPS = [
  { key: 'customers_invoices_payments', label: 'Customers, Invoices & Payments Received', minPlan: 'free' },
  { key: 'vendors_bills_expenses_po', label: 'Vendors, Bills, Expenses & POs', minPlan: 'free' },
  { key: 'products_inventory_pharma', label: 'Products, Inventory & Pharma', minPlan: 'free' },
  { key: 'tax_gst_settings', label: 'Tax Rates & GST Settings', minPlan: 'free' },
  { key: 'basic_reports_aging', label: 'Dashboard, Sales, Purchase, Inventory & Aging', minPlan: 'free' },
  { key: 'credit_notes', label: 'Credit Notes & Vendor Credits', minPlan: 'standard' },
  { key: 'eway_bills', label: 'E-Way Bills & Delivery Challans', minPlan: 'standard' },
  { key: 'financial_statements', label: 'Journal, Trial Balance, P&L, Balance Sheet & Cash Flow', minPlan: 'standard' },
  { key: 'gst_tds_reports', label: 'Full GST & TDS Compliance Reports', minPlan: 'standard' },
  { key: 'ai_ocr', label: 'AI OCR Smart Bill & Invoice Extraction', minPlan: 'premium' },
];

export default function OnboardingPage() {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || 'standard';
  const ownerName = searchParams.get('name') || 'Company Owner';
  const ownerEmail = searchParams.get('email') || 'owner@company.com';

  const [step, setStep] = useState(1);
  const [planId, setPlanId] = useState(
    ['free', 'standard', 'premium'].includes(initialPlan) ? initialPlan : 'standard'
  );

  const [company, setCompany] = useState({
    legalName: 'Apex Trading Solutions Pvt Ltd',
    businessType: 'Small Business',
    industry: 'Wholesale & Distribution',
    state: 'Uttar Pradesh',
    gstStatus: 'GST Registered (Regular)',
    gstin: '09AABCA1234F1Z5',
    currency: 'INR (₹)',
    fy: 'April – March',
    extraCompanies: ['', ''],
  });

  const [teamInvites, setTeamInvites] = useState([
    { id: 1, name: 'Riya Verma', email: 'riya@company.com', role: 'admin' },
    { id: 2, name: 'CA Vikram Mehta', email: 'vikram.ca@firm.in', role: 'accountant' },
    { id: 3, name: 'Ananya Rao', email: 'ananya.ca@firm.in', role: 'accountant' },
  ]);
  const [inviteDraft, setInviteDraft] = useState({ name: '', email: '', role: 'accountant' });
  const [seatWarning, setSeatWarning] = useState('');
  const [ocrDemoDone, setOcrDemoDone] = useState(false);

  const currentPlan = PLANS.find((p) => p.id === planId) || PLANS[1];
  const isFree = planId === 'free';
  const isStandard = planId === 'standard';
  const isPremium = planId === 'premium';

  // Active invites visible according to current plan quotas:
  // Free: Owner only (0 team)
  // Standard: Owner + 2 Accountant seats (0 Admin)
  // Premium: Owner + 1 Admin + 4 Accountants
  const allowedTeamInvites = isFree
    ? []
    : isStandard
    ? teamInvites.filter((m) => m.role === 'accountant').slice(0, currentPlan.limits.accountantCount)
    : teamInvites;

  const adminsUsed = allowedTeamInvites.filter((m) => m.role === 'admin').length;
  const accountantsUsed = allowedTeamInvites.filter((m) => m.role === 'accountant').length;
  const availableRolesForPlan = getActiveRoles(planId);

  const handlePlanChange = (nextPlan) => {
    setPlanId(nextPlan);
    setSeatWarning('');
    if (nextPlan === 'standard') {
      setInviteDraft((prev) => ({ ...prev, role: 'accountant' }));
    }
  };

  const handleAddInvite = (e) => {
    e.preventDefault();
    if (!inviteDraft.name || !inviteDraft.email) return;

    if (inviteDraft.role === 'admin') {
      if (currentPlan.limits.adminCount === 0) {
        setSeatWarning('Admin role is available in Premium (Owner + 1 Admin + 4 Accountants).');
        return;
      }
      if (adminsUsed >= currentPlan.limits.adminCount) {
        setSeatWarning(`Admin seat limit reached (${currentPlan.limits.adminCount} of ${currentPlan.limits.adminCount} used).`);
        return;
      }
    }

    if (inviteDraft.role === 'accountant' && accountantsUsed >= currentPlan.limits.accountantCount) {
      setSeatWarning(
        `Accountant seat limit reached (${accountantsUsed} of ${currentPlan.limits.accountantCount} included on ${currentPlan.name}). Extra seats are ₹150/user/mo.`
      );
      return;
    }

    setSeatWarning('');
    setTeamInvites((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: inviteDraft.name,
        email: inviteDraft.email,
        role: inviteDraft.role,
      },
    ]);
    setInviteDraft({
      name: '',
      email: '',
      role: isStandard ? 'accountant' : inviteDraft.role,
    });
  };

  return (
    <section className="auth-bg-surface" style={{ padding: '36px 0 68px', minHeight: 'calc(100vh - 63px)' }}>
      <div className="container" style={{ maxWidth: 1040 }}>
        {/* Top Onboarding Header & Stepper */}
        <div
          style={{
            backgroundColor: '#12376B',
            color: '#FFFFFF',
            borderRadius: 18,
            padding: '24px 28px',
            marginBottom: 24,
            boxShadow: '0px 14px 32px rgba(18, 55, 107, 0.16)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 20,
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#95EFBF', letterSpacing: 0.8 }}>
                WORKSPACE ONBOARDING • {currentPlan.name.toUpperCase()} ({currentPlan.limits.loginsLabel.toUpperCase()})
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 700, margin: '4px 0 6px', color: '#FFFFFF' }}>
                Welcome, {ownerName} — Let&apos;s set up your company
              </h1>
              <div style={{ fontSize: 13, color: '#D3E3F5' }}>
                Signed in as <strong>{ownerEmail}</strong> • Role:{' '}
                <strong style={{ color: '#95EFBF' }}>Owner (Subscription Holder)</strong>
              </div>
            </div>

            <div
              style={{
                width: 140,
                height: 84,
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.22)',
                display: 'flex',
                flexShrink: 0,
              }}
            >
              <img
                src="/assets/signin-visual.jpg"
                alt="AFBEX Workspace Setup"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* 4-Step Progress */}
          <div
            className="grid-4-col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}
          >
            {STEPS.map((s) => {
              const active = s.id === step;
              const done = s.id < step;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  style={{
                    border: active ? '2px solid #95EFBF' : '1px solid rgba(255,255,255,0.2)',
                    backgroundColor: active
                      ? '#0D773F'
                      : done
                      ? 'rgba(149, 239, 191, 0.16)'
                      : 'rgba(255,255,255,0.06)',
                    color: '#FFFFFF',
                    borderRadius: 10,
                    padding: '10px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: done ? '#95EFBF' : active ? '#FFFFFF' : 'rgba(255,255,255,0.2)',
                      color: done || active ? '#0D773F' : '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: 12,
                      flexShrink: 0,
                    }}
                  >
                    {done ? '✓' : s.id}
                  </span>
                  <span>{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Content Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: '1.5px solid #C0DAFF',
            padding: '30px 28px',
            boxShadow: '0px 8px 24px 0px rgba(26, 32, 44, 0.06)',
          }}
        >
          {/* STEP 1: Company & GST Setup */}
          {step === 1 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 4px' }}>
                    1. Company Profile &amp; GST Configuration
                  </h2>
                  <p style={{ margin: 0, fontSize: 14, color: '#595959' }}>
                    Configure your legal entity, GSTIN, financial year, and base currency.
                  </p>
                </div>
                <span
                  style={{
                    padding: '5px 12px',
                    borderRadius: 999,
                    backgroundColor: '#E7F1FF',
                    color: '#0A2D78',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Company Slot: 1 of {currentPlan.limits.companies} ({currentPlan.name})
                </span>
              </div>

              <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label htmlFor="comp-name" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    Company Legal Name *
                  </label>
                  <input
                    id="comp-name"
                    className="form-input"
                    value={company.legalName}
                    onChange={(e) => setCompany({ ...company, legalName: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="comp-type" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    Business Type
                  </label>
                  <select
                    id="comp-type"
                    className="form-input"
                    value={company.businessType}
                    onChange={(e) => setCompany({ ...company, businessType: e.target.value })}
                  >
                    <option>Solopreneur / Freelancer</option>
                    <option>Small Business</option>
                    <option>Mid-Size Business</option>
                    <option>CA / Accountant Practice</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="comp-industry" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    Industry Vertical
                  </label>
                  <select
                    id="comp-industry"
                    className="form-input"
                    value={company.industry}
                    onChange={(e) => setCompany({ ...company, industry: e.target.value })}
                  >
                    <option>Wholesale &amp; Distribution</option>
                    <option>Pharma &amp; Healthcare (Salts, Batches)</option>
                    <option>Services &amp; Consulting</option>
                    <option>Retail &amp; E-Commerce</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="comp-gst-status" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    GST Registration Status
                  </label>
                  <select
                    id="comp-gst-status"
                    className="form-input"
                    value={company.gstStatus}
                    onChange={(e) => setCompany({ ...company, gstStatus: e.target.value })}
                  >
                    <option>GST Registered (Regular)</option>
                    <option>GST Registered (Composition)</option>
                    <option>Unregistered / Exempt</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="comp-gstin" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    GSTIN (15-Character Tax ID)
                  </label>
                  <input
                    id="comp-gstin"
                    className="form-input"
                    value={company.gstin}
                    onChange={(e) => setCompany({ ...company, gstin: e.target.value.toUpperCase() })}
                  />
                </div>

                <div>
                  <label htmlFor="comp-currency" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                    Base Currency {isFree && '(INR Only on Free Plan)'}
                  </label>
                  {isFree ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '9px 12px',
                        borderRadius: 6,
                        border: '1px solid #D9D9D9',
                        background: '#FAFAFB',
                        fontSize: 13.5,
                      }}
                    >
                      <span>INR (₹) — Indian Rupee</span>
                      <button
                        type="button"
                        onClick={() => handlePlanChange('standard')}
                        style={{
                          border: 'none',
                          background: 'none',
                          color: '#1777FF',
                          fontWeight: 700,
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                      >
                        Unlock Multi-Currency
                      </button>
                    </div>
                  ) : (
                    <select
                      id="comp-currency"
                      className="form-input"
                      value={company.currency}
                      onChange={(e) => setCompany({ ...company, currency: e.target.value })}
                    >
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                      <option>AED (د.إ)</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Multi-company preview for Premium */}
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  borderRadius: 12,
                  backgroundColor: isPremium ? '#EDF4FF' : '#FAFAFB',
                  border: `1px solid ${isPremium ? '#C0DAFF' : '#E5E7EB'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#0A2D78' }}>
                    <Building2 size={17} />
                    {isPremium
                      ? 'Premium Multi-Company Slots (Up to 3 Companies Included)'
                      : `${currentPlan.name} Plan includes 1 Company`}
                  </div>
                  {!isPremium && (
                    <button
                      type="button"
                      onClick={() => handlePlanChange('premium')}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        border: '1px solid #0A2D78',
                        background: '#FFFFFF',
                        color: '#0A2D78',
                        fontWeight: 700,
                        fontSize: 12,
                        cursor: 'pointer',
                      }}
                    >
                      Upgrade to Premium for 3 Companies + AI OCR
                    </button>
                  )}
                </div>
                {isPremium && (
                  <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
                    <input
                      className="form-input"
                      placeholder="Optional: Company #2 Name"
                      value={company.extraCompanies[0]}
                      onChange={(e) =>
                        setCompany({ ...company, extraCompanies: [e.target.value, company.extraCompanies[1]] })
                      }
                    />
                    <input
                      className="form-input"
                      placeholder="Optional: Company #3 Name"
                      value={company.extraCompanies[1]}
                      onChange={(e) =>
                        setCompany({ ...company, extraCompanies: [company.extraCompanies[0], e.target.value] })
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: Plan & Modules */}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 6px' }}>
                2. Confirm Plan &amp; Active Modules
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: 14, color: '#595959' }}>
                Review what is unlocked in <strong>{currentPlan.name}</strong> ({currentPlan.limits.loginsLabel}) or switch plans before launching.
              </p>

              {/* Quick Plan Switcher */}
              <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 22 }}>
                {PLANS.map((p) => {
                  const active = p.id === planId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handlePlanChange(p.id)}
                      style={{
                        textAlign: 'left',
                        padding: 14,
                        borderRadius: 12,
                        border: active ? '2px solid #0D773F' : '1px solid #D9D9D9',
                        backgroundColor: active ? '#E8FFCC' : '#FFFFFF',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: 16, color: '#262626' }}>{p.name}</strong>
                        <span style={{ fontWeight: 700, color: '#0D773F' }}>
                          {p.pricing.INR.annualMonthlyEquivalent === 0 ? '₹0' : `₹${p.pricing.INR.annualMonthlyEquivalent}/mo`}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: '#262626', fontWeight: 600, marginTop: 4 }}>
                        {p.limits.loginsLabel}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#595959', marginTop: 2 }}>
                        {p.limits.companies} {p.limits.companies === 1 ? 'Co.' : 'Cos.'} • {p.limits.documentsCap.toLocaleString('en-IN')} docs
                        {p.limits.aiOcr ? ' • AI OCR' : ''}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {MODULE_GROUPS.map((m) => {
                  const enabled = isFeatureAllowed(planId, m.key);
                  return (
                    <div
                      key={m.key}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        border: `1px solid ${enabled ? '#BCE8CB' : '#E5E7EB'}`,
                        backgroundColor: enabled ? '#F3FBF6' : '#FAFAFB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: enabled ? '#262626' : '#8C8C8C' }}>
                        {enabled ? <CheckCircle2 size={16} color="#0D773F" /> : <Lock size={15} color="#8C8C8C" />}
                        <span>{m.label}</span>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 999,
                          backgroundColor: enabled ? '#E8FFCC' : '#F3F4F6',
                          color: enabled ? '#0D773F' : '#595959',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {enabled ? 'Active' : `${m.minPlan.toUpperCase()}+`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Roles & Team Seats */}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 6px' }}>
                3. Team Seats &amp; Roles ({currentPlan.limits.loginsLabel})
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: 14, color: '#595959' }}>
                Roles sit on the Company Membership record. Only <strong>Admin</strong> and <strong>Accountant</strong> roles are active today (full 5-role structure is ready in code for future rollout).
              </p>

              {/* Owner Card */}
              <div
                style={{
                  backgroundColor: '#EDF4FF',
                  border: '1.5px solid #0A2D78',
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15.5, color: '#0A2D78' }}>
                    {ownerName} ({ownerEmail}) — Owner (1 / 1)
                  </div>
                  <div style={{ fontSize: 13, color: '#262626', marginTop: 2 }}>
                    {OWNER_DEFINITION.description}
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, background: '#0A2D78', color: '#FFFFFF', padding: '4px 10px', borderRadius: 999 }}>
                  Subscription Holder
                </span>
              </div>

              {isFree ? (
                <div
                  style={{
                    backgroundColor: '#FFF9F9',
                    border: '1.5px dashed #1777FF',
                    borderRadius: 14,
                    padding: 24,
                    textAlign: 'center',
                  }}
                >
                  <Users size={26} color="#0A2D78" style={{ margin: '0 auto 8px' }} />
                  <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
                    Free Plan is Owner-Only
                  </h3>
                  <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#595959' }}>
                    Upgrade to <strong>Standard (₹699/mo)</strong> for <strong>Owner + 2 Accountant seats</strong>, or <strong>Premium (₹1,499/mo)</strong> for <strong>Owner + 1 Admin + 4 Accountants</strong>.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" onClick={() => handlePlanChange('standard')} className="btn-tactile-green">
                      Switch to Standard (Owner + 2 Accountants)
                    </button>
                    <button type="button" onClick={() => handlePlanChange('premium')} className="btn-tactile-outline">
                      Switch to Premium (Owner + 1 Admin + 4 Accountants)
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Seat Counters */}
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
                    <span style={{ background: '#EDF4FF', border: '1px solid #C0DAFF', padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
                      Owner: <strong>1 / 1</strong>
                    </span>
                    <span style={{ background: isPremium ? '#EDF4FF' : '#FAFAFB', border: '1px solid #C0DAFF', padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
                      Admin Seats: <strong>{adminsUsed} / {currentPlan.limits.adminCount}</strong>{' '}
                      {isStandard && <span style={{ color: '#8C8C8C' }}>(Premium only)</span>}
                    </span>
                    <span style={{ background: '#F3FBF6', border: '1px solid #BCE8CB', padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
                      Accountant Seats: <strong>{accountantsUsed} / {currentPlan.limits.accountantCount}</strong> (Locked to Accountant role)
                    </span>
                  </div>

                  {/* Add Member Form */}
                  <form
                    onSubmit={handleAddInvite}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 200px auto',
                      gap: 10,
                      marginBottom: 12,
                    }}
                  >
                    <input
                      className="form-input"
                      placeholder="Team member name"
                      value={inviteDraft.name}
                      onChange={(e) => setInviteDraft({ ...inviteDraft, name: e.target.value })}
                    />
                    <input
                      type="email"
                      className="form-input"
                      placeholder="member@company.com"
                      value={inviteDraft.email}
                      onChange={(e) => setInviteDraft({ ...inviteDraft, email: e.target.value })}
                    />
                    <select
                      className="form-input"
                      value={inviteDraft.role}
                      onChange={(e) => setInviteDraft({ ...inviteDraft, role: e.target.value })}
                    >
                      {availableRolesForPlan.map((r) => (
                        <option key={r.id} value={r.id}>
                          Role: {r.name}
                        </option>
                      ))}
                    </select>
                    <button type="submit" className="btn-navy-pill" style={{ padding: '9px 16px' }}>
                      <UserPlus size={15} /> Add
                    </button>
                  </form>

                  {seatWarning && (
                    <div
                      style={{
                        backgroundColor: '#FFF7E6',
                        border: '1px solid #FFD591',
                        color: '#AD4E00',
                        borderRadius: 8,
                        padding: '8px 12px',
                        fontSize: 12.5,
                        fontWeight: 600,
                        marginBottom: 12,
                      }}
                    >
                      {seatWarning}
                    </div>
                  )}

                  {/* Invites List */}
                  <div style={{ display: 'grid', gap: 8 }}>
                    {allowedTeamInvites.map((m) => (
                      <div
                        key={m.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: 10,
                          padding: '11px 14px',
                          borderRadius: 10,
                          border: '1px solid #E5E7EB',
                          backgroundColor: '#FAFAFB',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14, color: '#262626' }}>{m.name}</div>
                          <div style={{ fontSize: 12.5, color: '#595959' }}>{m.email}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span
                            style={{
                              fontSize: 12,
                              fontWeight: 700,
                              padding: '3px 10px',
                              borderRadius: 999,
                              backgroundColor: m.role === 'accountant' ? '#E8FFCC' : '#E6F4FF',
                              color: m.role === 'accountant' ? '#0D773F' : '#0958D9',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                            }}
                          >
                            <Shield size={12} />
                            {m.role === 'accountant' ? 'Accountant (Locked)' : 'Admin'}
                          </span>
                          <button
                            type="button"
                            aria-label="Remove member"
                            onClick={() => setTeamInvites((prev) => prev.filter((item) => item.id !== m.id))}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8C8C8C' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Launch Workspace */}
          {step === 4 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Sparkles size={22} color="#0D773F" />
                <h2 style={{ fontSize: 24, fontWeight: 700, color: '#262626', margin: 0 }}>
                  4. {company.legalName} is ready to go live!
                </h2>
              </div>
              <p style={{ margin: '0 0 20px', fontSize: 14.5, color: '#595959' }}>
                Summary of your configured company, GST setup, plan quotas, and team seats:
              </p>

              <div
                className="grid-3-col"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 22 }}
              >
                <div style={{ background: '#FAFAFB', border: '1px solid #E5E7EB', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#8C8C8C' }}>COMPANY &amp; GSTIN</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>{company.legalName}</div>
                  <div style={{ fontSize: 13, color: '#595959', marginTop: 2 }}>
                    GSTIN: {company.gstin || 'Unregistered'} • {company.currency}
                  </div>
                </div>
                <div style={{ background: '#F3FBF6', border: '1px solid #BCE8CB', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0D773F' }}>PLAN &amp; QUOTAS</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>{currentPlan.name} Plan</div>
                  <div style={{ fontSize: 13, color: '#262626', marginTop: 2 }}>
                    {currentPlan.limits.companies} {currentPlan.limits.companies === 1 ? 'Co.' : 'Cos.'} •{' '}
                    {currentPlan.limits.documentsCap.toLocaleString('en-IN')} docs/module
                  </div>
                </div>
                <div style={{ background: '#EDF4FF', border: '1px solid #C0DAFF', borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0A2D78' }}>TEAM &amp; ROLES</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>{currentPlan.limits.loginsLabel}</div>
                  <div style={{ fontSize: 13, color: '#262626', marginTop: 2 }}>
                    Configured: 1 Owner • {adminsUsed} Admin • {accountantsUsed} Accountant
                  </div>
                </div>
              </div>

              {/* AI OCR Quick Test inside Onboarding */}
              <div
                style={{
                  backgroundColor: isPremium ? '#EDF4FF' : '#FFF9F9',
                  border: `1.5px solid ${isPremium ? '#0A2D78' : '#FFD6A5'}`,
                  borderRadius: 14,
                  padding: 18,
                  marginBottom: 22,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ScanText size={24} color={isPremium ? '#0A2D78' : '#8C8C8C'} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#262626' }}>
                      {isPremium ? 'AI OCR Bill Scanner Ready' : 'AI OCR Bill Scanner (Premium Plan)'}
                    </div>
                    <div style={{ fontSize: 13, color: '#595959' }}>
                      {ocrDemoDone
                        ? 'Sample vendor bill scanned: Apex Supplies (GSTIN 09AABCA1234F1Z5) — ₹28,320 extracted.'
                        : isPremium
                        ? 'Test instant line-item & GSTIN extraction before entering your dashboard.'
                        : 'Upgrade to Premium (₹1,499/mo) anytime to unlock AI OCR bill scanning, 1 Admin + 4 Accountants & 3 companies.'}
                    </div>
                  </div>
                </div>
                {isPremium ? (
                  <button type="button" onClick={() => setOcrDemoDone(true)} className="btn-navy-pill">
                    <Upload size={14} /> Run Sample AI OCR Scan
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlanChange('premium')}
                    className="btn-amber-pill"
                    style={{ padding: '8px 16px', fontSize: 13 }}
                  >
                    Enable Premium + AI OCR
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/dashboard" className="btn-tactile-green">
                  Launch AFBEX Dashboard <ArrowRight size={16} />
                </Link>
                <Link to="/pricing" className="btn-tactile-outline">
                  Review Plan Matrix
                </Link>
              </div>
            </div>
          )}

          {/* Stepper Footer Navigation */}
          <div
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid #EDF2F7',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="btn-tactile-outline"
              style={{
                opacity: step === 1 ? 0.45 : 1,
                cursor: step === 1 ? 'not-allowed' : 'pointer',
                padding: '9px 18px',
              }}
            >
              <ArrowLeft size={15} /> Previous
            </button>

            {step < 4 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                className="btn-tactile-green"
                style={{ padding: '9px 22px' }}
              >
                Save &amp; Continue <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
