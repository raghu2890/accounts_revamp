import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight, Play } from 'lucide-react';
import PromoBanner from '../components/PromoBanner';

export const FAQ_ITEMS = [
  {
    q: 'What are the document limits across Free, Standard, and Premium plans?',
    a: 'Free includes up to 1,000 each of invoices, bills, expenses, and purchase orders for 1 company (INR only). Standard raises the cap to 3,000 each, and Premium scales up to 10,000 each across up to 3 companies.',
  },
  {
    q: 'What is included in Standard vs. Premium, and where is AI OCR available?',
    a: 'Standard (₹699/mo annual or ₹799 monthly; $14.99/mo annual intl) unlocks Credit Notes, Vendor Credits, Journal, Trial Balance, Profit & Loss, Balance Sheet, Cash Flow, full GST & TDS reports, E-Way Bills, Delivery Challans, multi-currency, and Owner + 2 Accountant seats. Premium (₹1,499/mo annual or ₹1,799 monthly; $29/mo annual intl) adds up to 3 companies, Owner + 1 Admin + 4 Accountants, 10,000 docs each, and AI OCR smart bill & invoice scanning.',
  },
  {
    q: 'How many users and roles are included in Free, Standard, and Premium?',
    a: 'Free includes Owner only (1 user). Standard includes Owner + 2 Accountant seats. Premium includes Owner + 1 Admin + 4 Accountants. Roles sit on your Company Membership record, with only Admin and Accountant active today while the full 5-role structure (Sales, Purchase, Viewer) remains ready in code.',
  },
  {
    q: 'Can the Owner or Accountant roles be switched or deleted?',
    a: 'The Owner is the subscription holder, cannot be deleted, and is the sole person who can change plans, manage billing, or delete a company. Accountant seats remain locked to the Accountant role and cannot be switched to Admin.',
  },
  {
    q: 'Can I have a free trial, and what happens with Custom plans?',
    a: 'Yes! You can use Free (₹0) forever or take a 14-day free trial of Standard or Premium. Custom plans remain “Contact Us” for organizations requiring 4+ companies, enterprise SSO, or custom ERP integrations.',
  },
  {
    q: 'What payment methods and billing cycles are supported?',
    a: 'We accept UPI, bank transfers, and cards (including international cards in USD). Monthly plans renew on the same date next month, and annual plans renew yearly with significant savings over monthly billing.',
  },
];

export default function FaqPage({ onOpenWatchDemo }) {
  const [openIdx, setOpenIdx] = useState(0);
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

  return (
    <div>
      {/* #12376B Navy Hero */}
      <section style={{ backgroundColor: '#12376B', color: '#FFFFFF', padding: '64px 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 1.5, color: '#95EFBF', marginBottom: 10 }}>
            FAQ
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 500, lineHeight: 1.2, margin: '0 0 14px', color: '#FFFFFF' }}>
            Questions, meet answers.
          </h1>
          <p style={{ fontSize: 17, color: '#D3E3F5', maxWidth: 660, margin: '0 auto' }}>
            Everything you need to know about our Free, Standard, Premium (with AI OCR), Custom plans, and Admin/Accountant roles.
          </p>
        </div>
      </section>

      {/* Accordions */}
      <section style={{ padding: '56px 0', backgroundColor: '#FAFAFB' }}>
        <div className="container" style={{ maxWidth: 880 }}>
          <div style={{ display: 'grid', gap: 14 }}>
            {FAQ_ITEMS.map((item, idx) => {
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
                      padding: '18px 22px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: 16.5,
                      fontWeight: 700,
                      color: '#262626',
                    }}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={19} /> : <ChevronDown size={19} />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 22px 20px', fontSize: 14.5, color: '#595959', lineHeight: 1.65 }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* #FFD6A5 Contact Section */}
      <section id="contactform" style={{ backgroundColor: '#FFD6A5', padding: '56px 0' }}>
        <div className="container">
          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 36, alignItems: 'center' }}
          >
            <div style={{ display: 'grid', gap: 18 }}>
              <h2 style={{ fontSize: 34, fontWeight: 700, color: '#000000', margin: 0 }}>
                Get in touch with us
              </h2>
              <p style={{ fontSize: 15.5, color: '#262626', margin: 0 }}>
                Ask about Custom enterprise deployments (4+ companies, SSO, ERP integrations) or annual multi-company quotes.
              </p>

              {/* Compact Trial & Demo cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: '#FFFFFF', borderRadius: 16, padding: 18, border: '1px solid #000000' }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#000000', marginBottom: 6 }}>
                    Take a free trial
                  </div>
                  <p style={{ fontSize: 12.5, color: '#595959', margin: '0 0 12px' }}>
                    Start Free (₹0) or 14-day paid trial.
                  </p>
                  <Link to="/signup" className="btn-tactile-outline" style={{ padding: '7px 12px', fontSize: 12.5 }}>
                    Start Trial <ArrowRight size={13} />
                  </Link>
                </div>

                <div style={{ background: '#95EFBF', borderRadius: 16, padding: 18, border: '1px solid #000000' }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#000000', marginBottom: 6 }}>
                    Watch a free demo
                  </div>
                  <p style={{ fontSize: 12.5, color: '#262626', margin: '0 0 12px' }}>
                    See AI OCR &amp; GST flows live.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenWatchDemo}
                    className="btn-tactile-outline"
                    style={{ padding: '7px 12px', fontSize: 12.5, backgroundColor: '#FFFFFF' }}
                  >
                    <Play size={13} /> Watch Demo
                  </button>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#0F356E',
                color: '#FFFFFF',
                borderRadius: 20,
                padding: '32px 28px',
              }}
            >
              <h3 style={{ margin: '0 0 18px', fontSize: 22, fontWeight: 700 }}>Talk to Sales / Support</h3>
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
                    Message Received
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: '#E6F4FF' }}>
                    Thank you, {formData.name || 'there'}. Our sales team will reach out to <strong>{formData.email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, marginBottom: 5 }}>Name *</label>
                    <input
                      required
                      className="form-input"
                      placeholder="Full Name"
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
                      placeholder="Need Custom plan, 4+ companies, or billing help?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-amber-pill" style={{ width: '100%' }}>
                    Send Message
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
