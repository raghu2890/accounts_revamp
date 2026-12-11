import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, ScanText } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { FeatureLockedCard } from '../../components/app/AppShared';

export function ContactCreatePage({ mode = 'client' }) {
  const navigate = useNavigate();
  const isClient = mode === 'client';
  const { planId, activeCompany, setClients, setVendors } = useAppState();
  const [tab, setTab] = useState('Other Details');
  const [form, setForm] = useState({
    type: 'Business',
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    altPhone: '',
    gstTreatment: 'Registered Business - Regular',
    gstin: '',
    pan: '',
    taxPref: 'Taxable',
    currency: planId === 'free' ? 'INR' : activeCompany.currency,
    openingBalance: 0,
    terms: 15,
    msme: false,
    tds: 'None',
    address: '',
    remarks: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = {
      id: `${isClient ? 'c' : 'v'}-${Date.now()}`,
      companyId: activeCompany.id,
      fullName: form.fullName,
      companyName: form.companyName || form.fullName,
      email: form.email || 'contact@company.in',
      phone: form.phone || '+91 9800000000',
      gstin: form.gstin,
      receivables: Number(form.openingBalance || 0),
      payables: Number(form.openingBalance || 0),
      unusedCredits: 0,
      status: 'Active',
      type: form.type,
      terms: Number(form.terms || 15),
    };
    if (isClient) {
      setClients((prev) => [record, ...prev]);
      navigate('/clients');
    } else {
      setVendors((prev) => [record, ...prev]);
      navigate('/vendors');
    }
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ArrowLeft size={18} />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
          {isClient ? 'Create Customer' : 'Create New Vendor'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
        <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {isClient && (
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Customer Type</label>
              <select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option>Business</option>
                <option>Individual</option>
              </select>
            </div>
          )}
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Full Name *</label>
            <input required className="form-input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Business Name *</label>
            <input required className="form-input" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Email ID</label>
            <input type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Phone Number</label>
            <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Alternate Phone Number</label>
            <input className="form-input" value={form.altPhone} onChange={(e) => setForm({ ...form, altPhone: e.target.value })} />
          </div>
        </div>

        {/* 4 Tabs */}
        <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid #EDF2F7', paddingBottom: 8 }}>
          {['Other Details', 'Billing Address', 'Contact Persons', 'Remarks'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              style={{
                border: 'none',
                background: tab === t ? '#E6F4FF' : 'transparent',
                color: tab === t ? '#0958D9' : '#595959',
                fontWeight: 600,
                fontSize: 13,
                padding: '6px 12px',
                borderRadius: 6,
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Other Details' && (
          <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>GST Treatment *</label>
              <select className="form-input" value={form.gstTreatment} onChange={(e) => setForm({ ...form, gstTreatment: e.target.value })}>
                <option>Registered Business - Regular</option>
                <option>Registered Business - Composition</option>
                <option>Unregistered Business</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>GSTIN</label>
              <input className="form-input" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>PAN</label>
              <input className="form-input" value={form.pan} onChange={(e) => setForm({ ...form, pan: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                Currency {planId === 'free' && '(INR only on Free)'}
              </label>
              <select
                disabled={planId === 'free'}
                className="form-input"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Opening Balance *</label>
              <input type="number" className="form-input" value={form.openingBalance} onChange={(e) => setForm({ ...form, openingBalance: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Payment Terms (In Days) *</label>
              <input type="number" className="form-input" value={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.value })} />
            </div>
          </div>
        )}

        {tab === 'Billing Address' && (
          <textarea
            rows={3}
            className="form-input"
            placeholder="Street address, City, State, Pin Code"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        )}

        {tab === 'Contact Persons' && (
          <div style={{ fontSize: 13.5, color: '#595959' }}>Primary contact defaults to {form.fullName || 'Full Name'} ({form.email || 'Email'}).</div>
        )}

        {tab === 'Remarks' && (
          <textarea
            rows={3}
            className="form-input"
            placeholder="Internal notes..."
            value={form.remarks}
            onChange={(e) => setForm({ ...form, remarks: e.target.value })}
          />
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="submit"
            style={{ backgroundColor: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}
          >
            {isClient ? 'Create Customer' : 'Create New Vendor'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{ backgroundColor: '#FFFFFF', color: '#595959', border: '1px solid #D9D9D9', borderRadius: 6, padding: '10px 18px', cursor: 'pointer' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export function DocumentLineFormPage({ docType }) {
  const navigate = useNavigate();
  const {
    canAccessModule,
    activeCompany,
    companyClients,
    companyVendors,
    setInvoices,
    setCreditNotes,
    setDeliveryChallans,
    setPurchaseOrders,
    setBills,
    setVendorCredits,
    quotas,
    formatMoney,
  } = useAppState();

  const metaMap = {
    invoice: { title: 'New Invoice', prefix: 'INV', partyLabel: 'Customer name *', isSale: true, back: '/invoices', quotaUsed: quotas.invoicesUsed },
    creditnote: { title: 'New Credit Note', prefix: 'CN', partyLabel: 'Customer name *', isSale: true, back: '/creditnotes', gate: 'credit_notes' },
    challan: { title: 'New Delivery Challan', prefix: 'DC', partyLabel: 'Customer name *', isSale: true, back: '/delivery-challans', gate: 'delivery_challans' },
    po: { title: 'New Purchase Order', prefix: 'PO', partyLabel: 'Vendor *', isSale: false, back: '/purchase_order', quotaUsed: quotas.posUsed },
    bill: { title: 'New Bill', prefix: 'BILL', partyLabel: 'Vendor *', isSale: false, back: '/bills', quotaUsed: quotas.billsUsed },
    vendorcredit: { title: 'New Vendor Credit', prefix: 'VC', partyLabel: 'Vendor name *', isSale: false, back: '/vendor-credits', gate: 'vendor_credits' },
  };
  const cfg = metaMap[docType];

  if (cfg.gate && !canAccessModule(cfg.gate)) {
    return (
      <FeatureLockedCard
        title={`${cfg.title} requires the Standard Plan (₹699/mo)`}
        requiredPlan="standard"
        apiEnforced={true}
      />
    );
  }

  const parties = cfg.isSale ? companyClients : companyVendors;
  const [partyName, setPartyName] = useState(parties[0]?.fullName || '');
  const [docNumber, setDocNumber] = useState(`${cfg.prefix}-00${Math.floor(10 + Math.random() * 89)}`);
  const [docDate, setDocDate] = useState('2026-12-10');
  const [terms, setTerms] = useState(15);
  const [reverseCharge, setReverseCharge] = useState(false);
  const [rows, setRows] = useState([{ item: 'Enterprise Cloud Gateway Router', hsn: '85176290', qty: 1, rate: 14500, taxPct: 18 }]);
  const [bulkDiscount, setBulkDiscount] = useState(0);

  const subTotal = rows.reduce((s, r) => s + Number(r.qty) * Number(r.rate), 0);
  const taxTotal = rows.reduce((s, r) => s + (Number(r.qty) * Number(r.rate) * Number(r.taxPct)) / 100, 0);
  const grandTotal = Math.max(0, subTotal - Number(bulkDiscount || 0) + taxTotal);

  const handleAiOcrPrefill = () => {
    setPartyName('Apex Supplies');
    setDocNumber(`BILL-OCR-${Math.floor(100 + Math.random() * 899)}`);
    setRows([{ item: 'AI OCR Extracted Hardware Batch', hsn: '85176290', qty: 2, rate: 12000, taxPct: 18 }]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const id = `${cfg.prefix.toLowerCase()}-${Date.now()}`;
    if (docType === 'invoice') {
      setInvoices((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, orderNumber: 'SO-NEW', customerName: partyName, dueDate: '2026-12-25', amount: grandTotal, balance: grandTotal, status: 'Open', taxAmount: taxTotal }, ...p]);
    } else if (docType === 'creditnote') {
      setCreditNotes((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, reference: 'REF-1', customerName: partyName, invoiceNumber: 'INV-0001', amount: grandTotal, balance: grandTotal, status: 'Open' }, ...p]);
    } else if (docType === 'challan') {
      setDeliveryChallans((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, reference: 'DC-REF', customerName: partyName, amount: grandTotal, status: 'Draft', invoiceStatus: 'Not Invoiced' }, ...p]);
    } else if (docType === 'po') {
      setPurchaseOrders((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, reference: 'REQ-NEW', vendorName: partyName, amount: grandTotal, status: 'Issued', deliveryDate: '2026-12-25' }, ...p]);
    } else if (docType === 'bill') {
      setBills((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, poNumber: '—', vendorName: partyName, amount: grandTotal, balanceDue: grandTotal, status: 'Unpaid', dueDate: '2026-12-25', source: 'Manual' }, ...p]);
    } else if (docType === 'vendorcredit') {
      setVendorCredits((p) => [{ id, companyId: activeCompany.id, date: docDate, number: docNumber, reference: 'VC-REF', vendorName: partyName, amount: grandTotal, balance: grandTotal, status: 'Open' }, ...p]);
    }
    navigate(cfg.back);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      {typeof cfg.quotaUsed === 'number' && (
        <div style={{ background: '#F3FBF6', border: '1px solid #BCE8CB', color: '#0D773F', padding: '8px 14px', borderRadius: 6, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
          {quotas.cap - cfg.quotaUsed} of {quotas.cap.toLocaleString('en-IN')} {cfg.title.replace('New ', '').toLowerCase()}s remaining for this organization
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={18} />
          </button>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{cfg.title}</h1>
        </div>

        {docType === 'bill' && canAccessModule('ai_ocr') && (
          <button
            type="button"
            onClick={handleAiOcrPrefill}
            style={{ backgroundColor: '#0A2D78', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <ScanText size={15} /> Auto-Fill via AI OCR
          </button>
        )}
      </div>

      <form onSubmit={handleSave} style={{ display: 'grid', gap: 16 }}>
        <div className="grid-4-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>{cfg.partyLabel}</label>
            <select className="form-input" value={partyName} onChange={(e) => setPartyName(e.target.value)}>
              {parties.map((p) => (
                <option key={p.id} value={p.fullName}>{p.fullName}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Document Number *</label>
            <input required className="form-input" value={docNumber} onChange={(e) => setDocNumber(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Date</label>
            <input type="date" className="form-input" value={docDate} onChange={(e) => setDocDate(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Payment Terms (Days) *</label>
            <input type="number" className="form-input" value={terms} onChange={(e) => setTerms(e.target.value)} />
          </div>
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <input type="checkbox" checked={reverseCharge} onChange={(e) => setReverseCharge(e.target.checked)} />
          Reverse Charge Applicable
        </label>

        {/* Line Items Table */}
        <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 8 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
            <thead>
              <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left', fontSize: 12 }}>
                <th style={{ padding: '10px 12px' }}>ITEM DETAILS</th>
                <th style={{ padding: '10px 12px' }}>HSN/SAC</th>
                <th style={{ padding: '10px 12px' }}>QTY</th>
                <th style={{ padding: '10px 12px' }}>RATE</th>
                <th style={{ padding: '10px 12px' }}>TAX %</th>
                <th style={{ padding: '10px 12px' }}>TOTAL AMOUNT</th>
                <th style={{ padding: '10px 12px' }} />
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx} style={{ borderTop: '1px solid #EDF2F7' }}>
                  <td style={{ padding: 8 }}>
                    <input
                      className="form-input"
                      value={r.item}
                      onChange={(e) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, item: e.target.value } : x)))}
                    />
                  </td>
                  <td style={{ padding: 8, width: 110 }}>
                    <input
                      className="form-input"
                      value={r.hsn}
                      onChange={(e) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, hsn: e.target.value } : x)))}
                    />
                  </td>
                  <td style={{ padding: 8, width: 80 }}>
                    <input
                      type="number"
                      className="form-input"
                      value={r.qty}
                      onChange={(e) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, qty: e.target.value } : x)))}
                    />
                  </td>
                  <td style={{ padding: 8, width: 115 }}>
                    <input
                      type="number"
                      className="form-input"
                      value={r.rate}
                      onChange={(e) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, rate: e.target.value } : x)))}
                    />
                  </td>
                  <td style={{ padding: 8, width: 95 }}>
                    <select
                      className="form-input"
                      value={r.taxPct}
                      onChange={(e) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, taxPct: Number(e.target.value) } : x)))}
                    >
                      <option value={0}>0%</option>
                      <option value={5}>5%</option>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                      <option value={28}>28%</option>
                    </select>
                  </td>
                  <td style={{ padding: 8, fontWeight: 700 }}>
                    {formatMoney(Number(r.qty) * Number(r.rate) * (1 + Number(r.taxPct) / 100))}
                  </td>
                  <td style={{ padding: 8 }}>
                    {rows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRows((p) => p.filter((_, i) => i !== idx))}
                        style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={() => setRows((p) => [...p, { item: '', hsn: '', qty: 1, rate: 0, taxPct: 18 }])}
          style={{ width: 'fit-content', background: '#E6F4FF', color: '#0958D9', border: 'none', borderRadius: 6, padding: '7px 14px', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
        >
          <Plus size={14} /> Add New Row
        </button>

        {/* Totals */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: 320, background: '#FAFAFB', border: '1px solid #E5E7EB', borderRadius: 8, padding: 14, display: 'grid', gap: 8, fontSize: 13.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sub Total</span><strong>{formatMoney(subTotal)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Bulk Discount</span>
              <input type="number" className="form-input" style={{ width: 100 }} value={bulkDiscount} onChange={(e) => setBulkDiscount(e.target.value)} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>GST Tax</span><strong>{formatMoney(taxTotal)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #D9D9D9', paddingTop: 8, fontSize: 16 }}>
              <strong>Total Amount</strong><strong style={{ color: '#153E79' }}>{formatMoney(grandTotal)}</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" style={{ backgroundColor: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
            Save as Draft
          </button>
          <button type="button" onClick={() => navigate(-1)} style={{ background: '#FFFFFF', border: '1px solid #D9D9D9', borderRadius: 6, padding: '10px 18px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export function SimpleRecordCreatePage({ kind }) {
  const navigate = useNavigate();
  const { canAccessModule, activeCompany, companyClients, companyVendors, setEwayBills, setExpenses, setPaymentsReceived, setPaymentsMade, quotas } = useAppState();

  if (kind === 'eway' && !canAccessModule('eway_bills')) {
    return <FeatureLockedCard title="E-Way Bills require the Standard Plan (₹699/mo)" requiredPlan="standard" apiEnforced={true} />;
  }

  const [party, setParty] = useState(
    kind === 'expense' || kind === 'payment_made' ? companyVendors[0]?.fullName || 'Apex Supplies' : companyClients[0]?.fullName || 'A Z Solutions'
  );
  const [amount, setAmount] = useState(12500);
  const [ref, setRef] = useState('REF-2026-01');
  const [mode, setMode] = useState('Road');
  const [distance, setDistance] = useState(150);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `${kind}-${Date.now()}`;
    if (kind === 'eway') {
      setEwayBills((p) => [{ id, companyId: activeCompany.id, date: '2026-12-10', transaction: 'INV-0001', customerName: party, customerGstin: '07AABCA4412D1Z4', ewayNumber: '341009998123', total: Number(amount), status: 'Generated', distanceKm: Number(distance), mode }, ...p]);
      navigate('/eway-bills');
    } else if (kind === 'expense') {
      setExpenses((p) => [{ id, companyId: activeCompany.id, date: '2026-12-10', accountName: 'Operating Expense', reference: ref, vendorName: party, paidThrough: 'HDFC Current Account', customerName: '—', amount: Number(amount), status: 'Non Billable' }, ...p]);
      navigate('/expenses');
    } else if (kind === 'payment_received') {
      setPaymentsReceived((p) => [{ id, companyId: activeCompany.id, date: '2026-12-10', number: `PR-${p.length + 1}`, reference: ref, customerName: party, invoiceNumber: 'INV-0001', mode: 'UPI', depositTo: 'HDFC Current Account', amount: Number(amount) }, ...p]);
      navigate('/payments-received');
    } else {
      setPaymentsMade((p) => [{ id, companyId: activeCompany.id, date: '2026-12-10', number: `PM-${p.length + 1}`, reference: ref, vendorName: party, billNumber: 'BILL-0001', mode: 'Bank Transfer', amount: Number(amount) }, ...p]);
      navigate('/payments_made');
    }
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', maxWidth: 760 }}>
      {kind === 'expense' && (
        <div style={{ background: '#F3FBF6', border: '1px solid #BCE8CB', color: '#0D773F', padding: '8px 14px', borderRadius: 6, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
          {quotas.cap - quotas.expensesUsed} of {quotas.cap.toLocaleString('en-IN')} expenses remaining for this organization
        </div>
      )}
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 18px' }}>
        {kind === 'eway' ? 'New E-Way Bill (Part A & Part B)' : kind === 'expense' ? 'New Expense' : kind === 'payment_received' ? 'New Payment Received' : 'New Payment Made'}
      </h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Party Name *</label>
          <select className="form-input" value={party} onChange={(e) => setParty(e.target.value)}>
            {(kind === 'expense' || kind === 'payment_made' ? companyVendors : companyClients).map((x) => (
              <option key={x.id} value={x.fullName}>{x.fullName}</option>
            ))}
          </select>
        </div>
        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Amount *</label>
            <input type="number" required className="form-input" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>{kind === 'eway' ? 'Distance (km) *' : 'Reference #'}</label>
            {kind === 'eway' ? (
              <input type="number" className="form-input" value={distance} onChange={(e) => setDistance(e.target.value)} />
            ) : (
              <input className="form-input" value={ref} onChange={(e) => setRef(e.target.value)} />
            )}
          </div>
        </div>
        {kind === 'eway' && (
          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Mode of Transport (Part B) *</label>
            <select className="form-input" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option>Road</option><option>Rail</option><option>Air</option><option>Water</option>
            </select>
          </div>
        )}
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" style={{ backgroundColor: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
            Save
          </button>
          <button type="button" onClick={() => navigate(-1)} style={{ background: '#FFFFFF', border: '1px solid #D9D9D9', borderRadius: 6, padding: '10px 18px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
