import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PromoBanner from '../components/PromoBanner';

const WHY_AFBEX_TILES = [
  {
    title: 'Simplify GST Compliance',
    desc: 'Automated GST & TDS reporting, tax-rate settings, E-Way bills, and delivery challans built for Indian compliance.',
  },
  {
    title: 'Customised Invoices',
    desc: 'Professional INR and multi-currency invoicing with credit notes, aging tracking, and instant client sharing.',
  },
  {
    title: 'All-in-one Billing & AI OCR',
    desc: 'Invoices, bills, expenses, purchase orders, plus Premium AI OCR automated bill scanning.',
  },
  {
    title: 'Inventory & Pharma Control',
    desc: 'Manage products, categories, brands, manufacturers, pharma salts, medicines, and batch tracking.',
  },
  {
    title: 'Clean Role Management',
    desc: 'Owner-protected billing alongside active Admin & Accountant roles (with dedicated Accountant seats).',
  },
  {
    title: 'Reports and Analytics',
    desc: 'Dashboard KPIs, Sales, Purchases, Inventory, Aging, Journal, Trial Balance, P&L, Balance Sheet & Cash Flow.',
  },
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    mobile: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollToForm = () => {
    const el = document.getElementById('partnerform');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '56px 0', backgroundColor: '#FAFAFB' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <h1 className="section-heading">Partner with us and grow together.</h1>
              <p style={{ fontSize: 16.5, color: '#595959', margin: '0 0 24px', lineHeight: 1.65 }}>
                Empower your clients with transparent GST accounting, dedicated Accountant seats, and Premium AI OCR automation — while earning recurring partner benefits.
              </p>
              <button type="button" onClick={scrollToForm} className="btn-amber-pill">
                Become A Partner <ArrowRight size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/officeimage.png" alt="AFBEX Partner Program" style={{ maxHeight: 360, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose AFBEX? (#CEE7FB background + #FFF9F9 tiles) */}
      <section style={{ backgroundColor: '#CEE7FB', padding: '60px 0' }}>
        <div className="container">
          <h2 className="section-heading" style={{ textAlign: 'center', marginBottom: 36 }}>
            Why Choose AFBEX ?
          </h2>
          <div
            className="grid-3-col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 22 }}
          >
            {WHY_AFBEX_TILES.map((tile) => (
              <div
                key={tile.title}
                style={{
                  backgroundColor: '#FFF9F9',
                  borderRadius: 16,
                  padding: 24,
                  boxShadow: 'var(--shadow-partner-tile)',
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontSize: 18.5, fontWeight: 700, color: '#262626' }}>
                  {tile.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: '#595959', lineHeight: 1.6 }}>{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Win-win partnership */}
      <section style={{ padding: '56px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}
          >
            <div>
              <h2 className="section-heading">A win-win partnership for you and your clients</h2>
              <p style={{ fontSize: 15.5, color: '#595959', margin: '0 0 20px', lineHeight: 1.65 }}>
                Whether you are a Chartered Accountant firm, tax consultancy, or ERP implementer, AFBEX Accounts helps your clients start free and scale predictably.
              </p>
              <div style={{ display: 'grid', gap: 12 }}>
                {[
                  'Early access to new capabilities including AI OCR & future role presets',
                  'Priority Support from our engineering & onboarding team',
                  'Early bird access & dedicated Accountant seats on Standard and Premium',
                ].map((pt) => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: '#262626' }}>
                    <CheckCircle2 size={18} color="#0D773F" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src="/assets/employeesimage.png" alt="Partnership benefits" style={{ maxHeight: 330, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Partner Contact Form (#FFD6A5 wrapper + #0F356E navy card) */}
      <section id="partnerform" style={{ backgroundColor: '#FFD6A5', padding: '56px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 36, alignItems: 'center' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <img src="/assets/formimage.png" alt="Partner inquiry" style={{ maxHeight: 320, objectFit: 'contain', marginBottom: 16 }} />
              <h3 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700, color: '#000000' }}>
                Ready to become an AFBEX Partner?
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: '#262626' }}>
                Share your details and our partner team will connect within 1 business day.
              </p>
            </div>

            <div
              style={{
                backgroundColor: '#0F356E',
                color: '#FFFFFF',
                borderRadius: 20,
                padding: '32px 28px',
              }}
            >
              <h3 style={{ margin: '0 0 18px', fontSize: 22, fontWeight: 700 }}>Partner Registration</h3>
              {submitted ? (
                <div
                  style={{
                    backgroundColor: 'rgba(149, 239, 191, 0.15)',
                    border: '1px solid #95EFBF',
                    borderRadius: 12,
                    padding: 20,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 17, color: '#95EFBF', marginBottom: 6 }}>
                    Partner Request Submitted
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: '#E6F4FF' }}>
                    Thank you, {formData.name || 'Partner'}. Our team at Afucent Technologies will contact you at{' '}
                    <strong>{formData.email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, marginBottom: 5 }}>Name *</label>
                    <input
                      required
                      className="form-input"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, marginBottom: 5 }}>Email ID *</label>
                    <input
                      required
                      type="email"
                      className="form-input"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, marginBottom: 5 }}>Mobile Number *</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '92px 1fr', gap: 10 }}>
                      <select
                        className="form-input"
                        value={formData.countryCode}
                        onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <input
                        required
                        className="form-input"
                        placeholder="9321800758"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, marginBottom: 5 }}>Message</label>
                    <textarea
                      rows={3}
                      className="form-input"
                      placeholder="Tell us about your firm or client volume..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-amber-pill" style={{ width: '100%', marginTop: 4 }}>
                    Submit Partner Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}
