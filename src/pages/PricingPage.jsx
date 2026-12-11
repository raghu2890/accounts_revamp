import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowRight, ScanText, Shield } from 'lucide-react';
import PricingSection from '../components/PricingSection';
import PromoBanner from '../components/PromoBanner';

export default function PricingPage() {
  return (
    <div>
      {/* Pricing & Matrix */}
      <PricingSection id="plans" showDeepComparison={true} headingAs="h1" />

      {/* Obvious Upgrade Triggers Section */}
      <section style={{ padding: '56px 0 24px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 32px' }}>
            <h2 style={{ fontSize: 30, fontWeight: 700, color: '#262626', margin: '0 0 10px' }}>
              Clear Boundaries. Obvious Upgrades.
            </h2>
            <p style={{ margin: 0, fontSize: 15, color: '#595959' }}>
              Every plan enforces exact company limits, user/role seats, document caps, and API-level feature gates — with zero surprise paywalls.
            </p>
          </div>

          <div
            className="grid-3-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 20,
            }}
          >
            <div style={{ background: '#FFFFFF', border: '1px solid #C0DAFF', borderRadius: 16, padding: 22 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0A2D78', fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                <Lock size={15} /> Free → Standard Upgrade
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
                Unlock Books, GST/TDS &amp; E-Way Bills
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#595959', lineHeight: 1.6 }}>
                Free covers 1 company, Owner only, INR, and 1,000 docs each. Locked screens (Credit Notes, Vendor Credits, Journal, Trial Balance, P&amp;L, Balance Sheet, Cash Flow, GST/TDS Reports, E-Way Bills &amp; Delivery Challans) prompt a direct upgrade to Standard at ₹699/mo.
              </p>
              <Link to="/app-preview" style={{ color: '#1777FF', fontWeight: 600, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                Preview Locked Screens <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #C0DAFF', borderRadius: 16, padding: 22 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0D773F', fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                <Shield size={15} /> Plan Users &amp; Active Roles
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
                Owner, Admin &amp; Accountant Seats
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#595959', lineHeight: 1.6 }}>
                Free includes <strong>Owner only</strong>. Standard includes <strong>Owner + 2 Accountant seats</strong>. Premium includes <strong>Owner + 1 Admin + 4 Accountants</strong> — keeping only Admin and Accountant active while the 5-role schema stays ready in code.
              </p>
              <Link to="/accountant" style={{ color: '#0D773F', fontWeight: 600, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                See Accountant Seat Benefits <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ background: '#EDF4FF', border: '1.5px solid #0A2D78', borderRadius: 16, padding: 22 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0A2D78', fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                <ScanText size={15} /> Standard → Premium Upgrade
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: '#262626' }}>
                3 Companies, 1 Admin + 4 Accountants &amp; AI OCR
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#595959', lineHeight: 1.6 }}>
                Upgrade to Premium (₹1,499/mo annual) when you need up to 3 companies, Owner + 1 Admin + 4 Accountants, 10,000 document limits per module, and <strong>AI OCR</strong> to auto-extract vendor bills and GSTINs.
              </p>
              <Link to="/signup?plan_preference=premium" style={{ color: '#0A2D78', fontWeight: 700, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                Try Premium + AI OCR <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}
