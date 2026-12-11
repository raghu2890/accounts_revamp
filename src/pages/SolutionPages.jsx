import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ScanText,
  ShieldCheck,
  Building2,
  Play,
} from 'lucide-react';
import PromoBanner from '../components/PromoBanner';

export function SolopreneurPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '52px 0', backgroundColor: '#FAFAFB' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#FFEBCC',
                  color: '#7A4B00',
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                Free Forever Plan (₹0) Available
              </span>
              <h1 className="section-heading">Simple invoicing &amp; expense tracking for solopreneurs.</h1>
              <p style={{ fontSize: 16, color: '#595959', margin: '0 0 24px', lineHeight: 1.65 }}>
                Start on our Free plan with 1 company, 1 owner login, INR billing, and up to 1,000 invoices, bills, expenses, and purchase orders — then upgrade to Standard (₹699/mo) whenever you need P&amp;L, Balance Sheet, or GST reports.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/signup?plan_preference=free" className="btn-tactile-green">
                  Activate Free Plan <ArrowRight size={16} />
                </Link>
                <Link to="/pricing" className="btn-tactile-outline">
                  Compare Plans
                </Link>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/soloimg.png" alt="Solopreneur using AFBEX Accounts" style={{ maxHeight: 370, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Amber Highlight Card */}
      <section style={{ padding: '16px 0 40px' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: '#FDB437',
              borderRadius: 20,
              padding: '32px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: 1, color: '#000000', marginBottom: 6 }}>
                INVOICE FOR SOLOPRENEUR
              </div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: '#000000', margin: '0 0 8px' }}>
                Everything a solo operator needs from Day 1 — at ₹0.
              </h2>
              <p style={{ margin: 0, fontSize: 15, color: '#262626' }}>
                Manage customers, GST-ready invoices, vendors, bills, expenses, inventory, projects, tasks, and basic aging reports in Indian Rupees.
              </p>
            </div>
            <Link to="/signup?plan_preference=free" className="btn-tactile-outline" style={{ backgroundColor: '#FFFFFF' }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Alternating #EDF4FF Sections */}
      <section style={{ backgroundColor: '#EDF4FF', padding: '56px 0' }}>
        <div className="container" style={{ display: 'grid', gap: 48 }}>
          {[
            {
              img: '/assets/macbook.png',
              title: 'Create & track up to 1,000 invoices, bills & expenses free',
              desc: 'Generate clean INR invoices, record vendor bills, log purchase orders, and monitor receivables aging without paying a rupee.',
              reverse: false,
            },
            {
              img: '/assets/macbook2.png',
              title: 'Inventory, products, tasks & projects included',
              desc: 'Track stock quantities, brands, manufacturers, and client projects alongside your day-to-day billing in one workspace.',
              reverse: true,
            },
            {
              img: '/assets/macbook3.png',
              title: 'Seamless upgrade when tax season arrives',
              desc: 'Move to Standard (₹699/mo billed annually) to unlock Credit Notes, E-Way Bills, Journal, P&L, Balance Sheet, GST/TDS reports, and a free Accountant seat.',
              reverse: false,
            },
          ].map((block) => (
            <div
              key={block.title}
              className="grid-2-col"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 36,
                alignItems: 'center',
              }}
            >
              <div style={{ order: block.reverse ? 2 : 1, display: 'flex', justifyContent: 'center' }}>
                <img src={block.img} alt={block.title} style={{ maxHeight: 280, objectFit: 'contain' }} />
              </div>
              <div style={{ order: block.reverse ? 1 : 2 }}>
                <h3 style={{ fontSize: 26, fontWeight: 700, color: '#262626', margin: '0 0 12px' }}>
                  {block.title}
                </h3>
                <p style={{ fontSize: 15.5, color: '#595959', lineHeight: 1.65, margin: 0 }}>{block.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}

const SMALL_BIZ_ACCORDIONS = [
  {
    q: 'Full Double-Entry Books & GST/TDS Reports (Standard — ₹699/mo)',
    a: 'Unlock Credit Notes, Vendor Credits, Journal entries, Trial Balance, Profit & Loss, Balance Sheet, Cash Flow, and full GST & TDS compliance reports with a 3,000-document cap per module.',
  },
  {
    q: 'E-Way Bills & Delivery Challans — Verified at UI & API Level',
    a: 'Generate E-Way Bills and Delivery Challans cleanly inside Standard and Premium plans, backed by consistent plan checks across both the interface and backend APIs.',
  },
  {
    q: 'Owner + 2 Accountant Seats Included',
    a: 'Collaborate directly with your accounting team via Owner + 2 Accountant seats in Standard (₹699/mo), or upgrade to Premium (₹1,499/mo) for Owner + 1 Admin + 4 Accountants.',
  },
  {
    q: 'Multi-Currency Billing & Extra Login Flexibility',
    a: 'Bill international clients in any currency and add extra team logins whenever needed at ₹150/user/month (billed annually).',
  },
];

export function SmallBusinessPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '52px 0', backgroundColor: '#FAFAFB' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#E8FFCC',
                  color: '#0D773F',
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                Recommended: Standard Plan • ₹699/mo (Annual)
              </span>
              <h1 className="section-heading">Built for growing Indian small businesses.</h1>
              <p style={{ fontSize: 16, color: '#595959', margin: '0 0 24px', lineHeight: 1.65 }}>
                Get complete GST &amp; TDS compliance, full financial statements, E-Way bills, foreign currency support, and Admin + Accountant collaboration for less than Zoho Books Standard.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/signup?plan_preference=standard" className="btn-tactile-green">
                  Start Standard Free Trial <ArrowRight size={16} />
                </Link>
                <Link to="/pricing" className="btn-tactile-outline">
                  See Standard Features
                </Link>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/small_bizz.png" alt="Small business accounting" style={{ maxHeight: 370, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Cyan Highlight Card */}
      <section style={{ padding: '10px 0 44px' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: '#93EBFC',
              borderRadius: 20,
              padding: '32px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: 1, color: '#000000', marginBottom: 6 }}>
                ACCOUNTING FOR SMALL BUSINESS
              </div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: '#000000', margin: '0 0 8px' }}>
                Standard Plan: ₹699/mo annual (₹799 monthly) — Full Books &amp; GST.
              </h2>
              <p style={{ margin: 0, fontSize: 15, color: '#262626' }}>
                1 Company • Owner + 2 Accountant Seats • 3,000 Documents Each • Any Currency.
              </p>
            </div>
            <Link to="/signup?plan_preference=standard" className="btn-tactile-outline" style={{ backgroundColor: '#FFFFFF' }}>
              Try Standard Free
            </Link>
          </div>
        </div>
      </section>

      {/* Accordions + Lady Image */}
      <section style={{ padding: '24px 0 56px' }}>
        <div className="container">
          <h2 style={{ fontSize: 30, fontWeight: 700, color: '#262626', textAlign: 'center', margin: '0 0 36px' }}>
            Key Features That Simplify Small Business Accounting
          </h2>
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 36, alignItems: 'center' }}
          >
            <div style={{ display: 'grid', gap: 14 }}>
              {SMALL_BIZ_ACCORDIONS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      background: '#FFFFFF',
                      border: `1.5px solid ${isOpen ? '#1777FF' : '#C0DAFF'}`,
                      borderRadius: 14,
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#262626',
                      }}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 20px 18px', fontSize: 14.5, color: '#595959', lineHeight: 1.6 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/Small_bizz_lady.png" alt="Small business owner" style={{ maxHeight: 360, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}

export function MidsizeBusinessPage({ onOpenWatchDemo }) {
  return (
    <div>
      {/* #FFEBCC Cream Hero */}
      <section style={{ backgroundColor: '#FFEBCC', padding: '64px 0' }}>
        <div className="container">
          <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 14px',
                borderRadius: 999,
                backgroundColor: '#0A2D78',
                color: '#FFFFFF',
                fontSize: 12.5,
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              <ScanText size={14} /> Premium Plan (₹1,499/mo) • Up to 3 Companies + AI OCR
            </span>
            <h1 className="section-heading">Scale across 3 companies with AI OCR automation.</h1>
            <p style={{ fontSize: 17, color: '#262626', margin: '0 0 28px', lineHeight: 1.65 }}>
              Designed for multi-entity businesses handling high document volume: 3 companies, Owner + 1 Admin + 4 Accountants, 10,000 documents per module, and built-in AI OCR bill scanning.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/signup?plan_preference=premium" className="btn-tactile-green">
                Start Free Trial <ArrowRight size={16} />
              </Link>
              <button type="button" onClick={onOpenWatchDemo} className="btn-tactile-outline" style={{ backgroundColor: '#FFFFFF' }}>
                <Play size={15} /> Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 #EEF6FF Cards */}
      <section style={{ padding: '56px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div
            className="grid-3-col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22 }}
          >
            {[
              {
                icon: Building2,
                title: 'Multi-Company Scalability',
                desc: 'Operate up to 3 separate GST entities under one Premium subscription (₹1,499/mo annual), with Owner + 1 Admin + 4 Accountants.',
              },
              {
                icon: ScanText,
                title: 'AI OCR Document Capture',
                desc: 'Upload vendor bills, purchase receipts, and PDFs. AI OCR extracts vendor GSTIN, dates, HSN line items, and tax totals automatically.',
              },
              {
                icon: ShieldCheck,
                title: '10,000 Docs & Financial Reporting',
                desc: 'Generate up to 10,000 invoices, bills, expenses, and POs per module with full P&L, Balance Sheet, Cash Flow, E-Way Bills, and GST/TDS reports.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  style={{
                    backgroundColor: '#EEF6FF',
                    border: '1px solid #C0DAFF',
                    borderRadius: 18,
                    padding: 26,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: '#0A2D78',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 19, fontWeight: 700, color: '#262626' }}>{card.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, color: '#595959', lineHeight: 1.6 }}>{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* #F5F5FA Lower Showcase */}
      <section style={{ backgroundColor: '#F5F5FA', padding: '56px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <h2 style={{ fontSize: 30, fontWeight: 700, color: '#262626', margin: '0 0 14px' }}>
                Need 4+ Companies, SSO, or Custom ERP Integrations?
              </h2>
              <p style={{ fontSize: 15.5, color: '#595959', lineHeight: 1.65, margin: '0 0 20px' }}>
                Our Custom tier stays quote-based for larger enterprises needing a fourth company slot, SAML SSO, or dedicated API integrations — while Premium gives mid-size teams everything out of the box at ₹1,499/mo (annual).
              </p>
              <div style={{ display: 'grid', gap: 10, marginBottom: 22 }}>
                {[
                  'Active Admin & Accountant roles + future 5-role & custom RBAC ready',
                  'Extra user logins available anytime at ₹150/user/month (annual)',
                  'Multi-currency invoicing & full audit-ready accounting statements',
                ].map((pt) => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14.5, color: '#262626' }}>
                    <CheckCircle2 size={17} color="#0D773F" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <Link to="/faq#contactform" className="btn-navy-pill" style={{ padding: '11px 24px' }}>
                Request Custom Quote <ArrowRight size={15} />
              </Link>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/mid.png" alt="Midsize Business Operations" style={{ maxHeight: 310, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}

export function AccountantPage() {
  const cards = [
    {
      title: 'Simplified GST & TDS Compliance',
      desc: 'Access full GST & TDS reports, tax-rate settings, credit notes, vendor credits, e-way bills, and delivery challans in Standard & Premium.',
    },
    {
      title: '2 to 4 Accountant Seats Included',
      desc: 'Standard includes Owner + 2 Accountant seats and Premium includes Owner + 1 Admin + 4 Accountants for full client-side accounting collaboration.',
    },
    {
      title: 'Clean Role Boundaries',
      desc: 'Accountants get Full access to books, GST, invoices & bills, View-only on inventory/pharma, and zero accidental access to Staff or Billing deletion.',
    },
    {
      title: 'Financial Reporting Ready',
      desc: 'Generate Journal entries, Trial Balance, Profit & Loss, Balance Sheet, and Cash Flow statements in seconds.',
    },
    {
      title: 'AI OCR Speed on Premium',
      desc: 'Clients on Premium can scan piles of supplier bills with AI OCR so your books stay reconciled with minimal manual typing.',
    },
    {
      title: 'Cloud Based & Secure',
      desc: 'Work remotely alongside client Admins while the Owner retains exclusive control over billing, plan upgrades, and company deletion.',
    },
  ];

  return (
    <div>
      {/* #E8FFCC Lime Hero */}
      <section style={{ backgroundColor: '#E8FFCC', padding: '60px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#0D773F',
                  color: '#FFFFFF',
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                Dedicated Accountant Seat Included in Standard &amp; Premium
              </span>
              <h1 className="section-heading">Built for CAs, Bookkeepers &amp; Finance Partners.</h1>
              <p style={{ fontSize: 16.5, color: '#262626', margin: '0 0 24px', lineHeight: 1.65 }}>
                Collaborate directly inside your clients’ companies with a dedicated Accountant role that never eats into their user seats — locked safely to accounting and compliance workflows.
              </p>
              <Link to="/signup?plan_preference=standard" className="btn-tactile-green">
                Try It For Free <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/accountant.png" alt="AFBEX Accounts for Accountants" style={{ maxHeight: 310, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 6 #CFEAFF Rounded Cards */}
      <section style={{ padding: '56px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div
            className="grid-3-col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}
          >
            {cards.map((c) => (
              <div
                key={c.title}
                style={{
                  backgroundColor: '#CFEAFF',
                  borderRadius: 18,
                  padding: 24,
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontSize: 18.5, fontWeight: 700, color: '#000000' }}>{c.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#262626', lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #FFEBCC CTA Band */}
      <section style={{ backgroundColor: '#FFEBCC', padding: '52px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}
          >
            <div>
              <h2 style={{ fontSize: 30, fontWeight: 700, color: '#000000', margin: '0 0 12px' }}>
                Simple, predictable client pricing starting at ₹ 699/- per month billed annually.
              </h2>
              <p style={{ fontSize: 15, color: '#262626', margin: '0 0 22px' }}>
                Recommend Standard (₹699/mo) for single-entity clients or Premium (₹1,499/mo) for multi-company groups wanting AI OCR bill scanning.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/signup?plan_preference=standard" className="btn-tactile-green">
                  Try It Out For Free
                </Link>
                <Link to="/pricing" className="btn-tactile-outline" style={{ backgroundColor: '#FFFFFF' }}>
                  I&apos;ll Take It
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {[
                { num: '1', text: 'Full access to Journal, Trial Balance, P&L, Balance Sheet, Cash Flow & GST/TDS Reports.' },
                { num: '2', text: 'Accountant seat cannot be switched to Admin and never consumes a paid login.' },
                { num: '3', text: 'Full 5-role structure ready in code as client teams grow.' },
              ].map((step) => (
                <div
                  key={step.num}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      backgroundColor: '#0A2D78',
                      color: '#FFFFFF',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: '#262626' }}>{step.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}
