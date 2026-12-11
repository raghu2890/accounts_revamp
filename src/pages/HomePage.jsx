import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  CheckCircle2,
  ArrowRight,
  ScanText,
  ShieldCheck,
  IndianRupee,
  Play,
} from 'lucide-react';
import PricingSection from '../components/PricingSection';
import PromoBanner from '../components/PromoBanner';

const TRUSTED_COMPANIES = [
  { name: 'Ranatech', sub: 'Engineering & Industrial', color: '#0A2D78' },
  { name: 'Ventura', sub: 'Logistics & Supply', color: '#0D773F' },
  { name: 'A Z Solutions', sub: 'IT & Consulting', color: '#1777FF' },
  { name: 'New GNG Enterprises', sub: 'Distribution & Retail', color: '#12376B' },
];

const TESTIMONIALS = [
  {
    company: 'A Z Solutions',
    initials: 'AZ',
    quote:
      'Switching our invoicing, GST filings, and accountant collaboration to AFBEX Accounts cut our month-end reconciliation time in half.',
  },
  {
    company: 'New GNG Enterprises',
    initials: 'NG',
    quote:
      'Managing bills, purchase orders, inventory, and e-way bills under one dashboard gave our team instant clarity over receivables.',
  },
  {
    company: 'Afucent Technologies',
    initials: 'AT',
    quote:
      'With multi-company support, AI OCR bill scanning, and dedicated Accountant access, scaling across entities has never been smoother.',
  },
];

const PERSONAS = [
  {
    title: 'For Solopreneur',
    img: '/assets/solo.png',
    to: '/solopreneur',
    tag: 'Starts Free ₹0',
  },
  {
    title: 'For Small Business',
    img: '/assets/small.png',
    to: '/smallBusiness',
    tag: 'Standard ₹699/mo',
  },
  {
    title: 'For Mid-size Business',
    img: '/assets/mid.png',
    to: '/midsizeBusiness',
    tag: 'Premium + AI OCR',
  },
  {
    title: 'For Accountant',
    img: '/assets/accountant.png',
    to: '/accountant',
    tag: 'Free Accountant Seat',
  },
];

export default function HomePage({ onOpenWatchDemo, onOpenSchedule }) {
  const scrollToPlans = () => {
    const el = document.getElementById('plans');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section style={{ padding: '48px 0 56px', backgroundColor: '#FAFAFB' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.08fr 0.92fr',
              gap: 40,
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: '#E7F1FF',
                  color: '#0A2D78',
                  fontSize: 12.5,
                  fontWeight: 700,
                  padding: '5px 12px',
                  borderRadius: 999,
                  marginBottom: 16,
                }}
              >
                <ScanText size={14} /> Now with AI OCR on Premium • Starting Free ₹0
              </div>

              <h1
                style={{
                  fontSize: 40,
                  fontWeight: 600,
                  lineHeight: 1.38,
                  color: '#262626',
                  margin: '0 0 16px',
                }}
              >
                A cloud-based billing and accounting software solution to streamline your business.
              </h1>

              <h2
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  lineHeight: 1.45,
                  color: '#262626',
                  margin: '0 0 26px',
                }}
              >
                Discover AFBEX Accounts — Your all-in-one solution for GST invoicing, billing,
                inventory, AI OCR bill capture, and accounting management.
              </h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
                <Link to="/signup" className="btn-tactile-green">
                  Start Free Trial <ArrowRight size={16} />
                </Link>
                <button type="button" onClick={scrollToPlans} className="btn-tactile-outline">
                  View Pricing
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, color: '#595959' }}>
                <div style={{ display: 'inline-flex', gap: 2 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={15} fill="#FDB437" color="#FDB437" />
                  ))}
                </div>
                <span style={{ fontWeight: 500 }}>42 businesses scheduled call with us this week</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img
                src="/assets/hero.png"
                alt="AFBEX Accounts Invoice and Accounting Dashboard"
                style={{ maxHeight: 430, objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted by businesses */}
      <section style={{ padding: '26px 0 42px', backgroundColor: '#FFFFFF', borderTop: '1px solid #F0F2F5', borderBottom: '1px solid #F0F2F5' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 600, color: '#262626', margin: '0 0 24px' }}>
            Trusted by businesses
          </h2>
          <div
            className="grid-4-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 18,
              maxWidth: 960,
              margin: '0 auto',
            }}
          >
            {TRUSTED_COMPANIES.map((c, idx) => (
              <div
                key={c.name}
                className="trusted-logo-slot"
                style={{
                  animationDelay: `${idx * 0.6}s`,
                  padding: '14px 16px',
                  borderRadius: 12,
                  backgroundColor: '#FAFAFB',
                  border: '1px solid #E5E7EB',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 17, color: c.color }}>{c.name}</div>
                <div style={{ fontSize: 12, color: '#8C8C8C', marginTop: 2 }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. One Solution for all your business needs */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 42px' }}>
            <h2 className="section-heading">One Solution for all your business needs</h2>
            <p className="section-subtitle">
              From INR invoicing on Free to full GST/TDS compliance, E-Way Bills, and AI OCR automation on paid plans.
            </p>
          </div>

          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 32,
              alignItems: 'center',
              marginBottom: 32,
            }}
          >
            <div
              style={{
                backgroundColor: '#FFD6A5',
                borderRadius: 24,
                padding: '30px 24px',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img src="/assets/laptop.png" alt="AFBEX Accounts Laptop Preview" style={{ maxHeight: 310, objectFit: 'contain' }} />
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              {[
                {
                  img: '/assets/compliance.png',
                  title: 'Tax-Compliance & GST Ready',
                  desc: 'Configure tax rates & GST settings on Free; unlock full GST & TDS reports, E-Way Bills, and Delivery Challans in Standard & Premium.',
                },
                {
                  img: '/assets/receivable.png',
                  title: 'Receivables & Credit Control',
                  desc: 'Manage customers, invoices, payments received, and aging reports on Free — add Credit Notes and multi-currency billing on Standard+.',
                },
                {
                  img: '/assets/payable_rupee.png',
                  title: 'Payables + Premium AI OCR',
                  desc: 'Track vendors, bills, expenses, and POs effortlessly. Upgrade to Premium for AI OCR scanning that extracts bill items & GSTIN automatically.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #C0DAFF',
                    borderRadius: 16,
                    padding: 18,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{ width: 68, height: 68, objectFit: 'contain', flexShrink: 0 }}
                  />
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 700, color: '#262626' }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13.5, color: '#595959' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Better Bookkeeping + Testimonials (#12376B Dark Navy) */}
      <section style={{ backgroundColor: '#12376B', color: '#FFFFFF', padding: '64px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 35,
                  fontWeight: 600,
                  lineHeight: 1.4,
                  color: '#FFFFFF',
                  margin: '0 0 18px',
                }}
              >
                Better Bookkeeping, Built for Clarity
              </h2>
              <p style={{ color: '#D3E3F5', fontSize: 16, margin: '0 0 22px' }}>
                Everything your business owner, Admin, and Accountant need in one clean workspace — with clear limits and zero hidden modules.
              </p>

              <div style={{ display: 'grid', gap: 12, marginBottom: 28 }}>
                {[
                  'Cloud Based and secure with Owner, Admin & Accountant controls',
                  'P&L, Balance Sheet, Cash Flow, Trial Balance & GST/TDS Reports',
                  'Create invoices, bills, expenses, journals & AI OCR scans (Premium)',
                ].map((txt) => (
                  <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                    <CheckCircle2 size={19} color="#95EFBF" style={{ flexShrink: 0 }} />
                    <span>{txt}</span>
                  </div>
                ))}
              </div>

              <button type="button" onClick={scrollToPlans} className="btn-white-outline-pill">
                Check Pricing <ArrowRight size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img
                src="/assets/vectorimage.png"
                alt="Accounting trajectory — Cash Flow, Journal, P&L, Balance Sheet, GST & TDS"
                style={{ maxHeight: 360, objectFit: 'contain' }}
              />
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.2)', margin: '48px 0 36px' }} />

          <h3 style={{ textAlign: 'center', fontSize: 22, fontWeight: 600, margin: '0 0 28px', color: '#FFFFFF' }}>
            Businesses, big and small, trust AFBEX Accounts with their books
          </h3>

          <div
            className="grid-3-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 22,
            }}
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.company}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 16,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      color: '#12376B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{t.company}</div>
                    <div style={{ display: 'inline-flex', gap: 2, marginTop: 4 }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} size={14} fill="#FDB437" color="#FDB437" />
                      ))}
                    </div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 14, color: '#E6F4FF', lineHeight: 1.6 }}>“{t.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. See more to believe more (Split Peach / Mint Cards) */}
      <section style={{ padding: '64px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <h2 className="section-heading" style={{ textAlign: 'center', marginBottom: 32 }}>
            See more to believe more
          </h2>

          <div
            className="split-trial-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              maxWidth: 920,
              margin: '0 auto 30px',
            }}
          >
            <div
              className="split-trial-left"
              style={{
                backgroundColor: '#FFD6A5',
                borderRadius: '30px 0 0 30px',
                padding: '36px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <h3 style={{ fontSize: 26, fontWeight: 700, color: '#000000', margin: '0 0 10px' }}>
                  Take a free trial
                </h3>
                <p style={{ margin: 0, fontSize: 15, color: '#262626' }}>
                  Start on Free forever (₹0) or experience a 14-day trial of Standard &amp; Premium with AI OCR.
                </p>
              </div>
              <div>
                <Link to="/signup" className="btn-tactile-outline">
                  Start My Free Trial <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div
              className="split-trial-right"
              style={{
                backgroundColor: '#95EFBF',
                borderRadius: '0 30px 30px 0',
                padding: '36px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <h3 style={{ fontSize: 26, fontWeight: 700, color: '#000000', margin: '0 0 10px' }}>
                  Watch a free demo
                </h3>
                <p style={{ margin: 0, fontSize: 15, color: '#262626' }}>
                  Preview GST reports, E-Way bill gating, Admin &amp; Accountant seats, and Premium AI OCR scanning.
                </p>
              </div>
              <div>
                <button type="button" onClick={onOpenWatchDemo} className="btn-tactile-outline">
                  <Play size={15} /> Watch Demo
                </button>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button type="button" onClick={onOpenSchedule} className="btn-tactile-green" style={{ marginBottom: 12 }}>
              Book A Demo
            </button>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#595959', fontSize: 14 }}>
              <IndianRupee size={15} color="#0D773F" />
              <span>
                Paid plans starting from <strong>₹699*/month</strong> (billed annually)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accounting, simplified. (4 Persona Cards) */}
      <section style={{ padding: '56px 0 68px', backgroundColor: '#FAFAFB' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 className="section-heading">Accounting, simplified.</h2>
            <p className="section-subtitle">Spend less time on bookkeeping and more on your business.</p>
          </div>

          <div
            className="grid-4-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 20,
            }}
          >
            {PERSONAS.map((p) => (
              <Link key={p.to} to={p.to} className="persona-card">
                <img src={p.img} alt={p.title} style={{ height: 140, objectFit: 'contain' }} />
                <h3 className="persona-card-title">{p.title}</h3>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 999,
                    backgroundColor: '#E7F1FF',
                    color: '#0A2D78',
                  }}
                >
                  {p.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Updated Pricing + Role Matrix + Promo Banner */}
      <PricingSection id="plans" showDeepComparison={true} />
      <PromoBanner />

      {/* 8. Designed for Simplicity, Built for Security (#E7F1FF) */}
      <section style={{ backgroundColor: '#E7F1FF', padding: '64px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: '#FFFFFF',
                  color: '#0A2D78',
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: 12.5,
                  marginBottom: 14,
                }}
              >
                <ShieldCheck size={15} /> Enterprise-Grade Controls
              </div>
              <h2 className="section-heading">Designed for Simplicity, Built for Security.</h2>
              <p style={{ fontSize: 16, color: '#262626', lineHeight: 1.65, margin: '0 0 18px' }}>
                Every company membership enforces strict role boundaries: your Owner remains the sole subscription holder for billing and company deletion, while your team operates cleanly as <strong>Admin</strong> or <strong>Accountant</strong>.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'grid', gap: 10 }}>
                {[
                  'Dedicated Accountant seat never consumes a team login',
                  'Plan gates enforced consistently across UI screens and APIs',
                  'Multi-company isolation on Premium (up to 3 companies)',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14.5, color: '#262626' }}>
                    <CheckCircle2 size={17} color="#0D773F" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/app-preview" className="btn-navy-pill" style={{ padding: '11px 24px' }}>
                Explore Plans &amp; Locked Screen Preview <ArrowRight size={15} />
              </Link>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/laptop2.png" alt="Secure Cloud Accounting" style={{ maxHeight: 330, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
