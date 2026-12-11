import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Lock,
  Sparkles,
  Building2,
  Users,
  FileText,
  ArrowRight,
  ScanText,
  Check,
  Minus,
} from 'lucide-react';
import {
  BILLING_CYCLES,
  CURRENCIES,
  PLANS,
  CUSTOM_ENTERPRISE,
  COMPARISON_ROWS,
} from '../config/plans';
import RolePermissionsSection from './RolePermissionsSection';

function renderMatrixValue(val) {
  if (val === true) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: 999,
          backgroundColor: '#E8FFCC',
          color: '#0D773F',
        }}
      >
        <Check size={15} strokeWidth={2.7} />
      </span>
    );
  }
  if (val === false) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: 999,
          backgroundColor: '#F3F4F6',
          color: '#8C8C8C',
        }}
      >
        <Minus size={14} />
      </span>
    );
  }
  return <span style={{ fontWeight: 600, fontSize: 13, color: '#262626' }}>{val}</span>;
}

export default function PricingSection({ id = 'plans', showDeepComparison = true, headingAs = 'h2' }) {
  const [billingCycle, setBillingCycle] = useState(BILLING_CYCLES.ANNUAL);
  const [currency, setCurrency] = useState(CURRENCIES.INR);
  const [activeTab, setActiveTab] = useState('comparison');

  const isAnnual = billingCycle === BILLING_CYCLES.ANNUAL;
  const HeadingTag = headingAs;

  return (
    <section id={id}>
      {/* Green Header Band matching live AFBEX Pricing */}
      <div className="pricing-header-band">
        <div className="container">
          <HeadingTag
            style={{
              fontSize: 36,
              fontWeight: 600,
              lineHeight: 1.35,
              color: '#FFFFFF',
              margin: '0 0 18px',
            }}
          >
            Choose the plan that fits your business needs!
          </HeadingTag>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              flexWrap: 'wrap',
              marginBottom: 24,
            }}
          >
            {['No hidden charges', 'Straightforward pricing', 'Cancel anytime'].map((txt) => (
              <div
                key={txt}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 15,
                  fontWeight: 500,
                  color: '#FFFFFF',
                }}
              >
                <CheckCircle2 size={18} color="#95EFBF" />
                <span>{txt}</span>
              </div>
            ))}
          </div>

          <hr
            style={{
              border: 'none',
              borderTop: '1px solid rgba(255, 255, 255, 0.35)',
              maxWidth: 720,
              margin: '0 auto 24px',
            }}
          />

          {/* Billing Cycle + Currency Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div className="billing-toggle-container" role="group" aria-label="Billing Cycle">
              <button
                type="button"
                className={`billing-toggle-btn ${!isAnnual ? 'billing-toggle-btn--active' : ''}`}
                onClick={() => setBillingCycle(BILLING_CYCLES.MONTHLY)}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`billing-toggle-btn ${isAnnual ? 'billing-toggle-btn--active' : ''}`}
                onClick={() => setBillingCycle(BILLING_CYCLES.ANNUAL)}
              >
                Yearly <span className="save-more-pill">Save More</span>
              </button>
            </div>

            <div className="billing-toggle-container" role="group" aria-label="Currency">
              <button
                type="button"
                className={`billing-toggle-btn ${currency === CURRENCIES.INR ? 'billing-toggle-btn--active' : ''}`}
                style={{ padding: '10px 16px' }}
                onClick={() => setCurrency(CURRENCIES.INR)}
              >
                ₹ INR (India)
              </button>
              <button
                type="button"
                className={`billing-toggle-btn ${currency === CURRENCIES.USD ? 'billing-toggle-btn--active' : ''}`}
                style={{ padding: '10px 16px' }}
                onClick={() => setCurrency(CURRENCIES.USD)}
              >
                $ USD (Intl)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards Overlapping Green Band */}
      <div className="container pricing-cards-wrapper">
        <div
          className="grid-3-col"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {PLANS.map((plan) => {
            const p = plan.pricing[currency];
            const activePrice = isAnnual ? p.annualMonthlyEquivalent : p.monthly;
            const strikePrice = isAnnual && p.monthly > p.annualMonthlyEquivalent ? p.monthly : null;
            const isPopular = plan.id === 'standard';
            const isPremium = plan.id === 'premium';

            return (
              <div
                key={plan.id}
                className={`pricing-card ${
                  isPopular ? 'pricing-card--popular' : isPremium ? 'pricing-card--premium' : ''
                }`}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <h3 className="pricing-tier-title">{plan.name}</h3>
                    {plan.badge && (
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: 999,
                          backgroundColor: isPremium ? '#0A2D78' : '#E8FFCC',
                          color: isPremium ? '#FFFFFF' : '#0D773F',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        {isPremium && <Sparkles size={12} />}
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: 13.5, color: '#595959', minHeight: 42, margin: '0 0 18px' }}>
                    {plan.tagline}
                  </p>

                  {/* Price Row */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                      <span className="pricing-amount">
                        {p.symbol} {activePrice.toLocaleString('en-IN')}
                        {activePrice > 0 ? '*' : ''}
                      </span>
                      {strikePrice && (
                        <span
                          style={{
                            fontSize: 17,
                            color: '#8C8C8C',
                            textDecoration: 'line-through',
                            fontWeight: 500,
                          }}
                        >
                          {p.symbol} {strikePrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      {activePrice > 0 && (
                        <span style={{ fontSize: 13, color: '#595959', fontWeight: 500 }}>/ month</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#595959', marginTop: 4 }}>
                      {activePrice === 0
                        ? p.taxNote
                        : isAnnual
                        ? `${p.taxNote} (${p.symbol}${p.annualTotal.toLocaleString('en-IN')}/yr)`
                        : p.monthlyTaxNote}
                    </div>
                  </div>

                  {/* Key Quota Pills */}
                  <div
                    style={{
                      backgroundColor: isPremium ? '#EDF4FF' : isPopular ? '#F3FBF6' : '#FAFAFB',
                      border: `1px solid ${isPremium ? '#C0DAFF' : isPopular ? '#BCE8CB' : '#E5E7EB'}`,
                      borderRadius: 12,
                      padding: 12,
                      marginBottom: 18,
                      display: 'grid',
                      gap: 7,
                      fontSize: 12.5,
                      color: '#262626',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <Building2 size={14} color={plan.highlightColor} />
                      <span>
                        <strong>{plan.limits.companies}</strong>{' '}
                        {plan.limits.companies === 1 ? 'Company' : 'Companies'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <Users size={14} color={plan.highlightColor} />
                      <span>{plan.limits.loginsLabel}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <FileText size={14} color={plan.highlightColor} />
                      <span>{plan.limits.documentsLabel}</span>
                    </div>
                    {plan.limits.aiOcr && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#0A2D78', fontWeight: 700 }}>
                        <ScanText size={14} color="#0A2D78" />
                        <span>AI OCR Bill &amp; Invoice Scanning Included</span>
                      </div>
                    )}
                  </div>

                  <Link
                    to={plan.ctaPath}
                    className={`btn-pricing-tactile ${
                      isPopular
                        ? 'btn-pricing-tactile--featured'
                        : isPremium
                        ? 'btn-pricing-tactile--premium'
                        : ''
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>

                  <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '18px 0' }} />

                  {/* Highlights */}
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#262626', marginBottom: 10 }}>
                    INCLUDED FEATURES:
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 9 }}>
                    {plan.highlights.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: 13.5,
                          color: '#262626',
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color={isPremium ? '#0A2D78' : '#0D773F'}
                          style={{ flexShrink: 0, marginTop: 2 }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Locked / Upgrade hints (important on Free) */}
                  {plan.lockedHighlights.length > 0 && (
                    <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px dashed #E5E7EB' }}>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#8C8C8C', marginBottom: 6 }}>
                        UPGRADE TO UNLOCK:
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
                        {plan.lockedHighlights.map((locked) => (
                          <li
                            key={locked}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 7,
                              fontSize: 12.5,
                              color: '#8C8C8C',
                            }}
                          >
                            <Lock size={13} style={{ flexShrink: 0, marginTop: 3 }} />
                            <span>{locked}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {plan.id !== 'free' && (
                  <div style={{ marginTop: 16, fontSize: 12, color: '#595959', borderTop: '1px solid #F3F4F6', paddingTop: 10 }}>
                    Extra seats: <strong>{currency === 'INR' ? '₹150 / user / mo' : '$3 / user / mo'}</strong>{' '}
                    (annual) • Seats: <strong>{plan.limits.loginsLabel}</strong>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Custom Enterprise ("Contact Us") Callout */}
        <div
          style={{
            marginTop: 26,
            background: '#FFFFFF',
            border: '1.5px solid #C0DAFF',
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 480px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, color: '#000000' }}>
                {CUSTOM_ENTERPRISE.name}
              </h3>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 999,
                  backgroundColor: '#FFEBCC',
                  color: '#7A4B00',
                }}
              >
                {CUSTOM_ENTERPRISE.badge}
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#262626', marginBottom: 6 }}>
              {CUSTOM_ENTERPRISE.title}
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 14, color: '#595959' }}>
              {CUSTOM_ENTERPRISE.description}
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {CUSTOM_ENTERPRISE.highlights.map((h) => (
                <span
                  key={h}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#0A2D78' }}
                >
                  <CheckCircle2 size={14} color="#0D773F" /> {h}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
            <Link to={CUSTOM_ENTERPRISE.ctaPath} className="btn-tactile-outline" style={{ minWidth: 180 }}>
              {CUSTOM_ENTERPRISE.ctaLabel} <ArrowRight size={16} />
            </Link>
            <span style={{ fontSize: 12, color: '#8C8C8C' }}>Quote-based pricing • No hidden fees</span>
          </div>
        </div>

        {/* Full Feature & Roles Comparison Tabs */}
        {showDeepComparison && (
          <div style={{ marginTop: 48 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
                marginBottom: 20,
              }}
            >
              <div>
                <h3 style={{ fontSize: 28, fontWeight: 700, color: '#262626', margin: '0 0 4px' }}>
                  Compare Plans, Limits &amp; Active Roles
                </h3>
                <p style={{ margin: 0, fontSize: 14.5, color: '#595959' }}>
                  Transparent feature gates across Free, Standard, and Premium — including AI OCR and Admin/Accountant permissions.
                </p>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  background: '#FFFFFF',
                  border: '1px solid #C0DAFF',
                  borderRadius: 12,
                  padding: 4,
                  gap: 4,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab('comparison')}
                  style={{
                    border: 'none',
                    padding: '9px 18px',
                    borderRadius: 9,
                    fontWeight: 600,
                    fontSize: 13.5,
                    cursor: 'pointer',
                    backgroundColor: activeTab === 'comparison' ? '#12376B' : 'transparent',
                    color: activeTab === 'comparison' ? '#FFFFFF' : '#262626',
                  }}
                >
                  Plan Feature Comparison
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('roles')}
                  style={{
                    border: 'none',
                    padding: '9px 18px',
                    borderRadius: 9,
                    fontWeight: 600,
                    fontSize: 13.5,
                    cursor: 'pointer',
                    backgroundColor: activeTab === 'roles' ? '#12376B' : 'transparent',
                    color: activeTab === 'roles' ? '#FFFFFF' : '#262626',
                  }}
                >
                  Roles &amp; Permissions (Admin &amp; Accountant)
                </button>
              </div>
            </div>

            {activeTab === 'comparison' ? (
              <div
                style={{
                  overflowX: 'auto',
                  background: '#FFFFFF',
                  borderRadius: 16,
                  border: '1px solid #C0DAFF',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 660 }}>
                  <thead>
                    <tr style={{ backgroundColor: '#12376B', color: '#FFFFFF', textAlign: 'left' }}>
                      <th style={{ padding: '15px 18px', fontSize: 14, fontWeight: 600 }}>Feature / Quota</th>
                      <th style={{ padding: '15px 14px', fontSize: 14, fontWeight: 600, textAlign: 'center' }}>Free</th>
                      <th style={{ padding: '15px 14px', fontSize: 14, fontWeight: 600, textAlign: 'center', backgroundColor: '#0D773F' }}>
                        Standard
                      </th>
                      <th style={{ padding: '15px 14px', fontSize: 14, fontWeight: 600, textAlign: 'center', backgroundColor: '#0A2D78' }}>
                        Premium (+ AI OCR)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, i) => (
                      <tr
                        key={row.label}
                        style={{
                          backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FAFAFB',
                          borderTop: '1px solid #EDF2F7',
                        }}
                      >
                        <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 500, color: '#262626' }}>
                          {row.label}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'center' }}>{renderMatrixValue(row.free)}</td>
                        <td style={{ padding: '12px 14px', textAlign: 'center', backgroundColor: 'rgba(13, 119, 63, 0.03)' }}>
                          {renderMatrixValue(row.standard)}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'center', backgroundColor: 'rgba(10, 45, 120, 0.03)' }}>
                          {renderMatrixValue(row.premium)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <RolePermissionsSection />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
