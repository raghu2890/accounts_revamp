import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <div className="container" style={{ margin: '40px auto' }}>
      <div className="promo-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div
            style={{
              backgroundColor: '#FDB437',
              color: '#000000',
              fontWeight: 800,
              fontSize: 13,
              padding: '6px 14px',
              borderRadius: 999,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={15} /> Save up to 20%
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>
              Save more on annual plans — Standard at ₹699/mo &amp; Premium with AI OCR at ₹1,499/mo
            </div>
            <div style={{ fontSize: 14, color: '#D3E3F5', marginTop: 4 }}>
              Need 4+ companies, SSO, or custom ERP integrations? Ask our team about Custom plans.
            </div>
          </div>
        </div>

        <Link
          to="/faq#contactform"
          className="btn-amber-pill"
          style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          Talk To Sales <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
