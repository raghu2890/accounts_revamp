import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanText, Upload, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { FeatureLockedCard, StatusBadge } from '../../components/app/AppShared';

export default function AiOcrPage() {
  const {
    canAccessModule,
    aiOcrQueue,
    setAiOcrQueue,
    bills,
    setBills,
    activeCompany,
    formatMoney,
  } = useAppState();
  const navigate = useNavigate();

  const [sampleVendor, setSampleVendor] = useState('BioSynth Labs');
  const [sampleFile, setSampleFile] = useState('BioSynth_GST_Invoice_Dec2026.pdf');
  const [justPosted, setJustPosted] = useState('');

  if (!canAccessModule('ai_ocr')) {
    return (
      <FeatureLockedCard
        title="AI OCR Bill & Invoice Scanner is a Premium Feature"
        requiredPlan="premium"
        description="Upgrade to the Premium plan (₹1,499/mo billed annually) to unlock automated AI OCR extraction of vendor GSTIN, HSN/SAC line items, and tax splits — alongside 3 companies, 10,000 docs/module, and Owner + 1 Admin + 4 Accountants."
      />
    );
  }

  const handleRunScan = (e) => {
    e.preventDefault();
    const newScan = {
      id: `ocr-${Date.now()}`,
      fileName: sampleFile || 'Vendor_Invoice_Scan.pdf',
      uploadedAt: 'Just now',
      vendorName: sampleVendor,
      gstin: sampleVendor === 'BioSynth Labs' ? '24AABCB6677K1Z2' : '09AABCA1234F1Z5',
      billNumber: `OCR-${Math.floor(1000 + Math.random() * 9000)}`,
      billDate: '2026-12-10',
      subtotal: 18000,
      gstAmount: 3240,
      total: 21240,
      confidence: 98.4,
      status: 'Ready for Review',
      items: [{ name: 'Extracted Line Item (HSN 85176290)', hsn: '85176290', qty: 2, rate: 9000, tax: '18%' }],
    };
    setAiOcrQueue((prev) => [newScan, ...prev]);
  };

  const handlePostToBill = (scan) => {
    const billNumber = `BILL-${String(bills.length + 1).padStart(4, '0')}`;
    const newBill = {
      id: `b-${Date.now()}`,
      companyId: activeCompany.id,
      date: scan.billDate,
      number: billNumber,
      poNumber: '—',
      vendorName: scan.vendorName,
      amount: scan.total,
      balanceDue: scan.total,
      status: 'Draft',
      dueDate: '2026-12-25',
      source: 'AI OCR',
    };
    setBills((prev) => [newBill, ...prev]);
    setAiOcrQueue((prev) =>
      prev.map((x) => (x.id === scan.id ? { ...x, status: 'Posted to Bills' } : x))
    );
    setJustPosted(`${billNumber} created from ${scan.fileName}`);
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 6,
          padding: '22px 24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                backgroundColor: '#0A2D78',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ScanText size={22} />
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: 0 }}>
                AI OCR Bill &amp; Invoice Scanner
              </h1>
              <div style={{ fontSize: 13, color: '#595959' }}>
                Premium Exclusive • Extracts Vendor GSTIN, Bill#, HSN/SAC &amp; Tax Totals for {activeCompany.name}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/bills')}
            style={{
              backgroundColor: '#E6F4FF',
              color: '#0958D9',
              border: '1px solid #C0DAFF',
              borderRadius: 6,
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: 13.5,
              cursor: 'pointer',
            }}
          >
            View Bills Ledger →
          </button>
        </div>

        <form
          onSubmit={handleRunScan}
          style={{
            backgroundColor: '#EDF4FF',
            border: '2px dashed #1677FF',
            borderRadius: 12,
            padding: 20,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr auto',
            gap: 12,
            alignItems: 'end',
          }}
        >
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
              Document File (PDF / JPG / PNG)
            </label>
            <input
              className="form-input"
              value={sampleFile}
              onChange={(e) => setSampleFile(e.target.value)}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
              Vendor Profile Hint
            </label>
            <select
              className="form-input"
              value={sampleVendor}
              onChange={(e) => setSampleVendor(e.target.value)}
            >
              <option>BioSynth Labs</option>
              <option>Apex Supplies</option>
              <option>Ranatech Components</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: '#0A2D78',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 6,
              padding: '10px 18px',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <Upload size={16} /> Scan &amp; Extract
          </button>
        </form>

        {justPosted && (
          <div
            style={{
              marginTop: 14,
              backgroundColor: '#E8FFCC',
              color: '#0D773F',
              padding: '10px 14px',
              borderRadius: 8,
              fontSize: 13.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <CheckCircle2 size={16} /> {justPosted}
          </div>
        )}
      </div>

      {/* Extracted Queue */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 6,
          padding: '20px 24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 14px', color: '#262626' }}>
          Extracted OCR Documents ({aiOcrQueue.length})
        </h2>

        <div style={{ display: 'grid', gap: 12 }}>
          {aiOcrQueue.map((scan) => (
            <div
              key={scan.id}
              style={{
                border: '1px solid #E5E7EB',
                borderRadius: 10,
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
                backgroundColor: '#FAFAFB',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <FileText size={16} color="#1677FF" />
                  <strong style={{ fontSize: 14.5, color: '#262626' }}>{scan.fileName}</strong>
                  <StatusBadge status={scan.status} />
                </div>
                <div style={{ fontSize: 13, color: '#595959' }}>
                  Vendor: <strong>{scan.vendorName}</strong> • GSTIN: <code>{scan.gstin}</code> • Bill#: {scan.billNumber} • Confidence:{' '}
                  <strong>{scan.confidence}%</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#262626' }}>{formatMoney(scan.total)}</div>
                  <div style={{ fontSize: 11.5, color: '#8C8C8C' }}>incl. {formatMoney(scan.gstAmount)} GST</div>
                </div>

                {scan.status !== 'Posted to Bills' && (
                  <button
                    type="button"
                    onClick={() => handlePostToBill(scan)}
                    style={{
                      backgroundColor: '#1677FF',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 6,
                      padding: '8px 14px',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    Create Draft Bill <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
