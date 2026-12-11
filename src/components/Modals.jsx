import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ExternalLink, Sparkles, Lock, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';

export function ScheduleCallModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Schedule a Call">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '16px 22px',
            backgroundColor: '#12376B',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: 17 }}>Schedule a Call with AFBEX Accounts</div>
            <div style={{ fontSize: 12, color: '#D3E3F5' }}>
              Slotifix Booking Form • Live walkthrough with our product specialist
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ height: 520, background: '#FAFAFB', position: 'relative' }}>
          <iframe
            title="Slotifix Booking Form"
            src="https://www.slotifix.afbex.com/afucent@gmail.com?embed=true"
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>

        <div
          style={{
            padding: '12px 22px',
            borderTop: '1px solid #E5E7EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            background: '#FFFFFF',
          }}
        >
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Prefer direct booking? Open the form in a new tab or reach us via Contact Us.
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            <a
              href="https://www.slotifix.afbex.com/afucent@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="btn-tactile-outline"
              style={{ padding: '7px 14px', fontSize: 13 }}
            >
              Open Booking Tab <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const DEMO_SLIDES = [
  {
    id: 'gst',
    title: 'GST Invoicing, E-Way Bills & Delivery Challans',
    badge: 'Standard & Premium',
    desc: 'Generate GST-compliant invoices on Free (up to 1,000 docs), and unlock E-Way Bills, Delivery Challans, Credit Notes, and Vendor Credits on Standard (₹699/mo) & Premium (₹1,499/mo) with API + UI enforcement.',
    points: [
      'Customers, Invoices, Bills, Expenses & POs included from ₹0',
      'Credit Notes, Vendor Credits, E-Way Bills & Challans in Standard+',
      'Document caps: 1,000 (Free) → 3,000 (Standard) → 10,000 (Premium)',
    ],
    img: '/assets/compliance.png',
  },
  {
    id: 'ai-ocr',
    title: 'AI OCR Bill & Receipt Scanning',
    badge: 'Premium Plan Exclusive',
    desc: 'Upload vendor bills, purchase receipts, or PDFs in Premium and let AI OCR auto-extract vendor GSTIN, invoice number, HSN/SAC line items, and tax splits into draft bills.',
    points: [
      'Included exclusively in the Premium plan (₹1,499/mo annual)',
      'Auto-maps GST rates, line totals, and vendor details',
      'Works across all 3 companies included in Premium',
    ],
    img: '/assets/laptop.png',
  },
  {
    id: 'roles',
    title: 'Company-Level Roles: Admin & Accountant',
    badge: 'Standard & Premium',
    desc: 'Roles sit cleanly on the Company Membership — not the project Staff table. Free gives Owner only, Standard gives Owner + 2 Accountant seats, and Premium gives Owner + 1 Admin + 4 Accountants.',
    points: [
      'Owner holds billing, plan changes, and company deletion rights',
      'Accountant seats are locked to Accountant role (cannot switch to Admin)',
      '5-role RBAC structure (incl. Sales, Purchase, Viewer) ready in code',
    ],
    img: '/assets/laptop2.png',
  },
];

export function WatchDemoModal({ isOpen, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);
  if (!isOpen) return null;

  const slide = DEMO_SLIDES[activeSlide];

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Product Demo">
      <div className="modal-card" style={{ maxWidth: 880 }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '16px 24px',
            backgroundColor: '#0D773F',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={20} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>AFBEX Accounts Interactive Demo</div>
              <div style={{ fontSize: 12, color: '#E8FFCC' }}>
                Explore updated plans, AI OCR in Premium, and Admin / Accountant roles
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: 24, background: '#FAFAFB', overflowY: 'auto' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
            {DEMO_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 999,
                  border: idx === activeSlide ? '1px solid #0D773F' : '1px solid #D9D9D9',
                  backgroundColor: idx === activeSlide ? '#0D773F' : '#FFFFFF',
                  color: idx === activeSlide ? '#FFFFFF' : '#262626',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                {idx + 1}. {item.id === 'ai-ocr' ? 'AI OCR (Premium)' : item.id === 'roles' ? 'Admin & Accountant Roles' : 'GST & Compliance'}
              </button>
            ))}
          </div>

          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: 24,
              alignItems: 'center',
              background: '#FFFFFF',
              borderRadius: 14,
              padding: 22,
              border: '1px solid #C0DAFF',
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  backgroundColor: '#E7F1FF',
                  color: '#0A2D78',
                  marginBottom: 10,
                }}
              >
                {slide.badge}
              </span>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 10px' }}>
                {slide.title}
              </h3>
              <p style={{ color: '#595959', fontSize: 14, margin: '0 0 14px' }}>{slide.desc}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'grid', gap: 8 }}>
                {slide.points.map((pt) => (
                  <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.5, color: '#262626' }}>
                    <CheckCircle2 size={16} color="#0D773F" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/app-preview" onClick={onClose} className="btn-tactile-green" style={{ padding: '9px 18px', fontSize: 13 }}>
                  <FileText size={15} /> Open Live Sandbox Preview
                </Link>
                <Link to="/signup?plan_preference=standard" onClick={onClose} className="btn-tactile-outline" style={{ padding: '9px 18px', fontSize: 13 }}>
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>

            <div
              style={{
                background: '#EDF4FF',
                borderRadius: 12,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <img src={slide.img} alt={slide.title} style={{ maxHeight: 230, objectFit: 'contain' }} />
              <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#0A2D78', fontWeight: 600 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <ShieldCheck size={14} /> Role-Gated
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Lock size={14} /> Plan-Enforced APIs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
