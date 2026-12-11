import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Lock,
  CheckCircle2,
  Building2,
  Users,
  ScanText,
  Shield,
  ArrowRight,
  FileText,
  Eye,
  AlertTriangle,
  Upload,
} from 'lucide-react';
import { PLANS, isFeatureAllowed } from '../config/plans';
import { getActiveRoles, OWNER_DEFINITION, PERMISSION_LEVELS, hasModulePermission } from '../config/roles';

const SANDBOX_MODULES = [
  {
    id: 'dashboard',
    label: 'Dashboard & Basic Reports',
    featureKey: 'basic_reports_aging',
    permKey: 'sales_receivables',
    minPlan: 'free',
    desc: 'Overview KPIs, Sales, Purchases, Inventory & Receivables Aging.',
  },
  {
    id: 'invoices',
    label: 'Customers & Invoices',
    featureKey: 'customers_invoices_payments',
    permKey: 'sales_receivables',
    minPlan: 'free',
    desc: 'Create customers, invoices, payments received (INR on Free; any currency on Standard+).',
  },
  {
    id: 'bills',
    label: 'Vendors, Bills, Expenses & POs',
    featureKey: 'vendors_bills_expenses_po',
    permKey: 'purchases_payables',
    minPlan: 'free',
    desc: 'Track vendors, bills, expenses, purchase orders, and payments made.',
  },
  {
    id: 'inventory_pharma',
    label: 'Products, Inventory & Pharma',
    featureKey: 'products_inventory_pharma',
    permKey: 'catalog_inventory_pharma',
    minPlan: 'free',
    desc: 'Stock tracking, categories, brands, manufacturers, pharma salts, medicines & batches.',
  },
  {
    id: 'tax_settings',
    label: 'Tax Rates & GST Settings',
    featureKey: 'tax_gst_settings',
    permKey: 'tax_gst_settings',
    minPlan: 'free',
    desc: 'Configure GSTIN, tax rates, and default preferences.',
  },
  {
    id: 'credit_notes',
    label: 'Credit Notes & Vendor Credits',
    featureKey: 'credit_notes',
    permKey: 'vendor_credits',
    minPlan: 'standard',
    desc: 'Issue customer credit notes and record vendor credits (API + UI gated).',
  },
  {
    id: 'eway_challans',
    label: 'E-Way Bills & Delivery Challans',
    featureKey: 'eway_bills',
    permKey: 'sales_adjustments_dispatch',
    minPlan: 'standard',
    desc: 'Generate E-Way Bills & Delivery Challans — strictly checked at both UI and API layers.',
  },
  {
    id: 'journals_reports',
    label: 'Journal, Trial Balance, P&L, Balance Sheet & GST/TDS',
    featureKey: 'financial_statements',
    permKey: 'accounting_gst_reports',
    minPlan: 'standard',
    desc: 'Full double-entry books, Cash Flow, and statutory GST & TDS compliance reports.',
  },
  {
    id: 'ai_ocr',
    label: 'AI OCR Smart Bill Scanner',
    featureKey: 'ai_ocr',
    permKey: 'purchases_payables',
    minPlan: 'premium',
    desc: 'Upload PDF/image bills and extract vendor GSTIN, HSN items, and tax totals automatically.',
  },
  {
    id: 'team_roles',
    label: 'Company Membership & Roles',
    featureKey: 'team_roles_accountant_seat',
    permKey: 'staff_projects_tasks',
    minPlan: 'standard',
    desc: 'Manage company logins with active Admin & Accountant roles + dedicated Accountant seat.',
  },
  {
    id: 'billing_delete',
    label: 'Plan, Billing & Delete Company',
    featureKey: 'customers_invoices_payments',
    permKey: 'plan_billing_delete_company',
    minPlan: 'free',
    desc: 'Subscription upgrades, invoice history, and company deletion (Owner only).',
  },
];

export default function AppPreviewPage() {
  const [searchParams] = useSearchParams();
  const qPlan = searchParams.get('plan');
  const [planId, setPlanId] = useState(['free', 'standard', 'premium'].includes(qPlan) ? qPlan : 'free');
  const [roleId, setRoleId] = useState('owner');
  const [selectedModId, setSelectedModId] = useState('journals_reports');
  const [ocrScanned, setOcrScanned] = useState(false);

  const currentPlan = PLANS.find((p) => p.id === planId) || PLANS[0];
  const activeRoles = getActiveRoles(planId); // Standard: Accountant; Premium: Admin + Accountant
  const selectedMod = SANDBOX_MODULES.find((m) => m.id === selectedModId) || SANDBOX_MODULES[0];

  const effectiveRoleId =
    planId === 'free'
      ? 'owner'
      : planId === 'standard' && roleId === 'admin'
      ? 'owner'
      : roleId;
  const planAllowed = isFeatureAllowed(planId, selectedMod.featureKey);

  let rolePerm = PERMISSION_LEVELS.FULL;
  if (effectiveRoleId !== 'owner') {
    const foundRole = activeRoles.find((r) => r.id === effectiveRoleId);
    rolePerm = foundRole ? foundRole.permissions[selectedMod.permKey] : PERMISSION_LEVELS.NONE;
  }

  return (
    <section style={{ padding: '44px 0 68px', backgroundColor: '#FAFAFB' }}>
      <div className="container">
        <div style={{ marginBottom: 26 }}>
          <span
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: 999,
              backgroundColor: '#E7F1FF',
              color: '#0A2D78',
              fontWeight: 700,
              fontSize: 12.5,
              marginBottom: 10,
            }}
          >
            Interactive Plan Gate &amp; RBAC Preview
          </span>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: '#262626', margin: '0 0 8px' }}>
            Preview Plan Limits, Locked Screens, AI OCR &amp; Active Roles
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: '#595959', maxWidth: 820 }}>
            Toggle between <strong>Free</strong>, <strong>Standard</strong>, and <strong>Premium</strong> and switch between <strong>Owner</strong>, <strong>Admin</strong>, and <strong>Accountant</strong> to see exact screen locks, API gate behavior, and permissions.
          </p>
        </div>

        {/* Switcher Controls */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1.5px solid #C0DAFF',
            borderRadius: 16,
            padding: 18,
            marginBottom: 24,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#8C8C8C', marginBottom: 6 }}>ACTIVE SUBSCRIPTION PLAN</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlanId(p.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    border: planId === p.id ? '1px solid #0D773F' : '1px solid #D9D9D9',
                    backgroundColor: planId === p.id ? '#0D773F' : '#FFFFFF',
                    color: planId === p.id ? '#FFFFFF' : '#262626',
                    fontWeight: 700,
                    fontSize: 13.5,
                    cursor: 'pointer',
                  }}
                >
                  {p.name} ({p.pricing.INR.annualMonthlyEquivalent === 0 ? '₹0' : `₹${p.pricing.INR.annualMonthlyEquivalent}/mo`})
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#8C8C8C', marginBottom: 6 }}>
              ACTIVE MEMBERSHIP ROLE ({currentPlan.limits.rolesLabel})
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setRoleId('owner')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: effectiveRoleId === 'owner' ? '1px solid #0A2D78' : '1px solid #D9D9D9',
                  backgroundColor: effectiveRoleId === 'owner' ? '#0A2D78' : '#FFFFFF',
                  color: effectiveRoleId === 'owner' ? '#FFFFFF' : '#262626',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                Owner (Holder)
              </button>
              {getActiveRoles('premium').map((r) => {
                const roleDisabled = planId === 'free' || (planId === 'standard' && r.id === 'admin');
                return (
                  <button
                    key={r.id}
                    type="button"
                    disabled={roleDisabled}
                    onClick={() => setRoleId(r.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      border: effectiveRoleId === r.id ? '1px solid #0A2D78' : '1px solid #D9D9D9',
                      backgroundColor: effectiveRoleId === r.id ? '#0A2D78' : '#FFFFFF',
                      color: effectiveRoleId === r.id ? '#FFFFFF' : '#262626',
                      fontWeight: 700,
                      fontSize: 13,
                      opacity: roleDisabled ? 0.45 : 1,
                      cursor: roleDisabled ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {r.name}
                    {r.id === 'admin' && planId === 'standard' ? ' (Premium)' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Quota Bar */}
        <div
          className="grid-4-col"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 14,
            marginBottom: 24,
          }}
        >
          {[
            { icon: Building2, label: 'Companies Allowed', val: `${currentPlan.limits.companies} ${currentPlan.limits.companies === 1 ? 'Company' : 'Companies'}` },
            { icon: Users, label: 'Users & Roles Included', val: `${currentPlan.limits.loginsLabel}` },
            { icon: FileText, label: 'Document Cap / Module', val: `${currentPlan.limits.documentsCap.toLocaleString('en-IN')} docs` },
            { icon: ScanText, label: 'AI OCR Scanning', val: currentPlan.limits.aiOcr ? 'Enabled (Premium)' : 'Locked (Premium only)' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    backgroundColor: '#EDF4FF',
                    color: '#0A2D78',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, color: '#8C8C8C', fontWeight: 600 }}>{stat.label}</div>
                  <div style={{ fontSize: 13.5, color: '#262626', fontWeight: 700 }}>{stat.val}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* App Shell Mock */}
        <div
          className="grid-2-col"
          style={{
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            gap: 20,
            alignItems: 'start',
          }}
        >
          {/* Sidebar */}
          <div style={{ background: '#12376B', borderRadius: 16, padding: 14, color: '#FFFFFF' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#95EFBF', padding: '6px 10px 10px' }}>
              APP NAVIGATION ({currentPlan.name.toUpperCase()})
            </div>
            <div style={{ display: 'grid', gap: 4 }}>
              {SANDBOX_MODULES.map((mod) => {
                const allowed = isFeatureAllowed(planId, mod.featureKey);
                const selected = mod.id === selectedModId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModId(mod.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: 'none',
                      textAlign: 'left',
                      fontSize: 13,
                      fontWeight: selected ? 700 : 500,
                      cursor: 'pointer',
                      backgroundColor: selected ? '#FFFFFF' : 'transparent',
                      color: selected ? '#12376B' : allowed ? '#FFFFFF' : '#93B0D8',
                    }}
                  >
                    <span>{mod.label}</span>
                    {!allowed && <Lock size={14} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Workspace Canvas */}
          <div style={{ background: '#FFFFFF', border: '1.5px solid #C0DAFF', borderRadius: 16, padding: 28, minHeight: 420 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#1777FF' }}>
                  CURRENT MODULE • {selectedMod.minPlan.toUpperCase()}+ PLAN
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 700, color: '#262626', margin: '2px 0 0' }}>{selectedMod.label}</h2>
              </div>

              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 12.5,
                  fontWeight: 700,
                  backgroundColor:
                    !planAllowed || rolePerm === PERMISSION_LEVELS.NONE
                      ? '#FFF1F0'
                      : rolePerm === PERMISSION_LEVELS.VIEW
                      ? '#E6F4FF'
                      : '#E8FFCC',
                  color:
                    !planAllowed || rolePerm === PERMISSION_LEVELS.NONE
                      ? '#CF1322'
                      : rolePerm === PERMISSION_LEVELS.VIEW
                      ? '#0958D9'
                      : '#0D773F',
                }}
              >
                {!planAllowed
                  ? `Locked on ${currentPlan.name}`
                  : rolePerm === PERMISSION_LEVELS.NONE
                  ? `Blocked for ${effectiveRoleId.toUpperCase()}`
                  : rolePerm === PERMISSION_LEVELS.VIEW
                  ? `Read-Only (${effectiveRoleId.toUpperCase()})`
                  : `Full Access (${effectiveRoleId.toUpperCase()})`}
              </span>
            </div>

            <p style={{ fontSize: 14.5, color: '#595959', margin: '0 0 22px' }}>{selectedMod.desc}</p>

            {/* Case 1: Locked by Plan */}
            {!planAllowed ? (
              <div
                style={{
                  backgroundColor: '#EDF4FF',
                  border: '2px dashed #1777FF',
                  borderRadius: 16,
                  padding: 28,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    backgroundColor: '#0A2D78',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  <Lock size={24} />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 8px' }}>
                  Upgrade to {selectedMod.minPlan === 'premium' ? 'Premium (₹1,499/mo)' : 'Standard (₹699/mo)'} to unlock {selectedMod.label}
                </h3>
                <p style={{ fontSize: 14.5, color: '#595959', maxWidth: 560, margin: '0 auto 18px' }}>
                  {selectedMod.minPlan === 'premium'
                    ? 'AI OCR smart invoice/bill extraction and 3-company support are included exclusively in the Premium plan (₹1,499/mo billed annually) with a 10,000-document cap.'
                    : 'This screen and its backend API endpoints require Standard (₹699/mo billed annually) or Premium. Free includes 1 company, 1 login, INR, and 1,000 docs for core billing & basic reports.'}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setPlanId(selectedMod.minPlan)}
                    className="btn-tactile-green"
                  >
                    Preview {selectedMod.minPlan === 'premium' ? 'Premium' : 'Standard'} Plan <ArrowRight size={15} />
                  </button>
                  <Link to={`/signup?plan_preference=${selectedMod.minPlan}`} className="btn-tactile-outline">
                    Upgrade Now
                  </Link>
                </div>
              </div>
            ) : rolePerm === PERMISSION_LEVELS.NONE ? (
              /* Case 2: Blocked by Role */
              <div
                style={{
                  backgroundColor: '#FFF2F0',
                  border: '1.5px solid #FFCCC7',
                  borderRadius: 16,
                  padding: 26,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                }}
              >
                <AlertTriangle size={24} color="#CF1322" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
                    Restricted to {selectedMod.id === 'billing_delete' ? 'Company Owner Only' : 'Owner & Admin Only'}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: '#595959' }}>
                    {selectedMod.id === 'billing_delete'
                      ? 'The subscription holder (Owner) cannot be deleted and is the sole person permitted to change plans, pay billing, or delete a company.'
                      : 'The Accountant role has zero access to Staff, Projects, and Tasks so accounting responsibilities stay cleanly separated from project operations.'}
                  </p>
                </div>
              </div>
            ) : selectedMod.id === 'ai_ocr' ? (
              /* Case 3: Interactive Premium AI OCR Demo */
              <div style={{ background: '#F5F8FF', border: '1px solid #C0DAFF', borderRadius: 14, padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <ScanText size={22} color="#0A2D78" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#0A2D78' }}>AI OCR Document Extraction</div>
                      <div style={{ fontSize: 12.5, color: '#595959' }}>Included in Premium Plan • Extracts Vendor, GSTIN, HSN &amp; Tax Splits</div>
                    </div>
                  </div>
                  <button type="button" onClick={() => setOcrScanned(true)} className="btn-navy-pill">
                    <Upload size={15} /> Simulate Bill Scan
                  </button>
                </div>

                {ocrScanned ? (
                  <div style={{ background: '#FFFFFF', borderRadius: 10, padding: 16, border: '1px solid #95EFBF' }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#0D773F', marginBottom: 8 }}>
                      Extracted Draft Bill Ready for Review (99.1% confidence)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10, fontSize: 13 }}>
                      <div><strong>Vendor:</strong> Apex Supplies Pvt Ltd</div>
                      <div><strong>GSTIN:</strong> 09AABCA1234F1Z5</div>
                      <div><strong>Bill #:</strong> INV-2026-884</div>
                      <div><strong>Total (incl. 18% GST):</strong> ₹28,320.00</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 13.5, color: '#595959' }}>
                    Click <strong>Simulate Bill Scan</strong> above to see how Premium AI OCR converts a vendor PDF/receipt into a ready-to-approve bill.
                  </div>
                )}
              </div>
            ) : (
              /* Case 4: Unlocked Screen */
              <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 14, padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  {rolePerm === PERMISSION_LEVELS.VIEW ? (
                    <Eye size={20} color="#0958D9" />
                  ) : (
                    <CheckCircle2 size={20} color="#0D773F" />
                  )}
                  <strong style={{ fontSize: 16, color: '#262626' }}>
                    {rolePerm === PERMISSION_LEVELS.VIEW
                      ? 'View-Only Mode Active (Create/Edit/Delete disabled for Accountant)'
                      : 'Full Create, Edit & Delete Access Enabled'}
                  </strong>
                </div>
                <p style={{ margin: '0 0 14px', fontSize: 14, color: '#595959' }}>
                  Current workspace enforces <strong>{currentPlan.limits.documentsCap.toLocaleString('en-IN')} documents/module</strong>,{' '}
                  <strong>{currentPlan.limits.currencyLabel}</strong>, and{' '}
                  <strong>{hasModulePermission(effectiveRoleId, selectedMod.permKey) ? 'verified role permission' : 'standard owner access'}</strong>.
                </p>
                {selectedMod.id === 'team_roles' && (
                  <div style={{ background: '#FFFFFF', border: '1px solid #C0DAFF', borderRadius: 10, padding: 14, fontSize: 13 }}>
                    <div style={{ fontWeight: 700, color: '#0A2D78', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Shield size={15} /> Plan User &amp; Role Allocation ({currentPlan.name}):
                    </div>
                    <div>• <strong>Owner:</strong> {currentPlan.limits.ownerCount} (Subscription Holder)</div>
                    <div>• <strong>Admin:</strong> {currentPlan.limits.adminCount} {currentPlan.limits.adminCount === 0 ? '(Available in Premium)' : 'seat included'}</div>
                    <div>• <strong>Accountant:</strong> {currentPlan.limits.accountantCount} seats included (locked to Accountant role)</div>
                    <div style={{ color: '#8C8C8C', marginTop: 6 }}>
                      Future roles (Sales, Purchase, Viewer) are pre-structured in <code>src/config/roles.js</code> and disabled in the active UI.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
