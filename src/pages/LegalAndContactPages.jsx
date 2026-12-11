import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function ContactUsPage() {
  const tiles = [
    {
      icon: Building2,
      label: 'Merchant Legal Entity Name',
      value: 'AFUCENT TECHNOLOGIES PRIVATE LIMITED',
    },
    {
      icon: MapPin,
      label: 'Registered & Operational Address',
      value: '4TH FLOOR NEW JANPATH 9-A ASHOK MARG, Lucknow G.P.O., Lucknow, Uttar Pradesh, India 226001',
    },
    {
      icon: Phone,
      label: 'Telephone',
      value: '+91 9321800758',
    },
    {
      icon: Mail,
      label: 'Email Support',
      value: 'afucent@gmail.com',
    },
  ];

  return (
    <section style={{ padding: '56px 0', backgroundColor: '#FAFAFB' }}>
      <div className="container" style={{ maxWidth: 920 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '36px 32px', border: '1px solid #E5E7EB' }}>
          <div style={{ fontSize: 12.5, color: '#8C8C8C', marginBottom: 8 }}>Last updated on Sep 4, 2025</div>
          <h1 style={{ fontSize: 34, fontWeight: 700, color: '#262626', margin: '0 0 12px' }}>Contact Us</h1>
          <p style={{ fontSize: 15, color: '#595959', margin: '0 0 28px' }}>
            You may contact us using the information below for support, billing, or Custom enterprise plan inquiries.
          </p>

          <div
            className="grid-2-col"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}
          >
            {tiles.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.label}
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.02)',
                    border: '1px solid #EDF2F7',
                    borderRadius: 12,
                    padding: 20,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#0A2D78', fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>
                    <Icon size={16} /> {t.label}
                  </div>
                  <div style={{ fontSize: 14.5, color: '#262626', fontWeight: 500, lineHeight: 1.5 }}>{t.value}</div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: '#E7F1FF',
              borderRadius: 12,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#0A2D78', fontWeight: 600 }}>
              <Clock size={16} /> Support Hours: Monday to Friday, 9:00 AM - 6:00 PM (IST)
            </div>
            <Link to="/faq#contactform" className="btn-navy-pill" style={{ padding: '7px 16px', fontSize: 13 }}>
              Open Contact Form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function LegalLayout({ title, updated, sections }) {
  return (
    <section style={{ padding: '52px 0', backgroundColor: '#FAFAFB' }}>
      <div className="container" style={{ maxWidth: 920 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '36px 32px', border: '1px solid #E5E7EB' }}>
          <div style={{ fontSize: 12.5, color: '#8C8C8C', marginBottom: 8 }}>Last updated on {updated}</div>
          <h1 style={{ fontSize: 34, fontWeight: 700, color: '#262626', margin: '0 0 18px' }}>{title}</h1>

          {/* Table of Contents Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28, paddingBottom: 20, borderBottom: '1px solid #EDF2F7' }}>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  backgroundColor: '#E7F1FF',
                  color: '#0A2D78',
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              >
                {s.heading}
              </a>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 24 }}>
            {sections.map((s) => (
              <div key={s.id} id={s.id}>
                <h2 style={{ fontSize: 19, fontWeight: 700, color: '#262626', margin: '0 0 8px' }}>{s.heading}</h2>
                <p style={{ margin: 0, fontSize: 14.5, color: '#595959', lineHeight: 1.7 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      updated="Sep 4, 2025"
      sections={[
        {
          id: 'acceptance',
          heading: '1. Acceptance of Terms',
          body: 'By accessing or using AFBEX Accounts operated by Afucent Technologies Private Limited, you agree to comply with and be bound by these Terms and Conditions and applicable laws of India.',
        },
        {
          id: 'plans',
          heading: '2. Subscription Plans & Limits',
          body: 'Accounts are governed by the active plan tier (Free, Standard, Premium, or Custom quote). Document quotas (1,000 / 3,000 / 10,000), company slots (1 or 3), active logins, Accountant seats, and AI OCR availability are enforced at both UI and API levels.',
        },
        {
          id: 'ownership',
          heading: '3. Company Ownership & Roles',
          body: 'The Owner (subscription holder) holds exclusive authority to change plans, manage billing, or delete a company. Active company membership roles are Admin and Accountant.',
        },
        {
          id: 'liability',
          heading: '4. Limitation of Liability',
          body: 'Afucent Technologies Private Limited provides AFBEX Accounts on an as-is and as-available basis. Users are responsible for reviewing generated GST, TDS, and financial filings before statutory submission.',
        },
      ]}
    />
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="Sep 4, 2025"
      sections={[
        {
          id: 'collection',
          heading: '1. Information We Collect',
          body: 'We collect account registration details (name, email, phone), company GST/tax metadata, and accounting records (invoices, bills, vendor records, and uploaded OCR documents) strictly to deliver the AFBEX Accounts service.',
        },
        {
          id: 'usage',
          heading: '2. How We Use Data & AI OCR',
          body: 'Data uploaded for AI OCR bill scanning in the Premium plan is processed solely to extract structured fields into your company ledger and is isolated per company tenant.',
        },
        {
          id: 'security',
          heading: '3. Data Security & Access Control',
          body: 'All workspaces enforce role-based access control at the Company Membership level (Owner, Admin, Accountant) and encrypted transport.',
        },
        {
          id: 'contact',
          heading: '4. Privacy Inquiries',
          body: 'For data deletion or privacy questions, write to afucent@gmail.com or reach Afucent Technologies Private Limited at 4TH FLOOR NEW JANPATH 9-A ASHOK MARG, Lucknow 226001.',
        },
      ]}
    />
  );
}

export function ShippingDeliveryPage() {
  return (
    <LegalLayout
      title="Shipping and Delivery"
      updated="Sep 4, 2025"
      sections={[
        {
          id: 'digital-delivery',
          heading: '1. Digital SaaS Delivery',
          body: 'AFBEX Accounts is a 100% cloud-based SaaS platform. There is no physical shipping of goods. Upon signup or plan activation, access to your Free, Standard, or Premium workspace is provisioned immediately online.',
        },
        {
          id: 'activation-timeline',
          heading: '2. Confirmation & Support',
          body: 'Subscription confirmations and GST tax invoices are delivered to your registered email address. If provisioning is delayed, contact afucent@gmail.com or +91 9321800758.',
        },
      ]}
    />
  );
}

export function CancellationRefundPage() {
  return (
    <LegalLayout
      title="Cancellation & Refund"
      updated="Sep 4, 2025"
      sections={[
        {
          id: 'cancellation',
          heading: '1. Subscription Cancellation',
          body: 'The Company Owner (subscription holder) may cancel a paid Standard or Premium subscription anytime before the next monthly or annual renewal date. Access continues until the end of the active billing period.',
        },
        {
          id: 'refunds',
          heading: '2. Refund Eligibility',
          body: 'We offer a 14-day free trial so teams can evaluate features prior to purchase. Refund requests for duplicate charges or billing errors are processed within 5–7 business days when submitted to afucent@gmail.com.',
        },
      ]}
    />
  );
}
