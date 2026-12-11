import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { StatusBadge } from '../../components/app/AppShared';

export function TaxRatesPage() {
  const { taxRates, setTaxRates } = useAppState();
  const [filter, setFilter] = useState('All Taxes');
  const [modalMode, setModalMode] = useState(null); // 'tax' | 'group'
  const [name, setName] = useState('');
  const [rate, setRate] = useState(18);
  const [type, setType] = useState('CGST');

  const filtered = taxRates.filter(
    (t) => filter === 'All Taxes' || t.category === filter || t.type === filter
  );

  const handleAdd = (e) => {
    e.preventDefault();
    setTaxRates((prev) => [
      {
        id: `tx-${Date.now()}`,
        name,
        rate: Number(rate),
        category: modalMode === 'group' ? 'Tax Group' : 'Tax',
        type,
        status: modalMode === 'group' ? `CGST ${rate / 2}% + SGST ${rate / 2}%` : 'Active',
      },
      ...prev,
    ]);
    setName('');
    setModalMode(null);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Tax Rates</h1>
          <div style={{ fontSize: 13, color: '#8C8C8C' }}>Available on all plans (Free, Standard &amp; Premium)</div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <select className="form-input" style={{ width: 150 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All Taxes</option>
            <option>Tax</option>
            <option>Tax Group</option>
          </select>
          <button
            type="button"
            onClick={() => setModalMode('tax')}
            style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Plus size={15} /> New Tax
          </button>
          <button
            type="button"
            onClick={() => setModalMode('group')}
            style={{ background: '#E6F4FF', color: '#0958D9', border: '1px solid #C0DAFF', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Plus size={15} /> New Tax Group
          </button>
        </div>
      </div>

      <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 8 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Name</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Rate (%)</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Category</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Type</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Status / Taxes</th>
              <th style={{ padding: '11px 14px', fontSize: 13, textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, idx) => (
              <tr key={t.id} style={{ background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB', borderTop: '1px solid #EDF2F7' }}>
                <td style={{ padding: '10px 14px', fontWeight: 600 }}>{t.name}</td>
                <td style={{ padding: '10px 14px' }}>{t.rate}%</td>
                <td style={{ padding: '10px 14px' }}>{t.category}</td>
                <td style={{ padding: '10px 14px' }}>{t.type}</td>
                <td style={{ padding: '10px 14px' }}><StatusBadge status={t.status} /></td>
                <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                  <button
                    type="button"
                    onClick={() => setTaxRates((p) => p.filter((x) => x.id !== t.id))}
                    style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalMode && (
        <div className="modal-backdrop" onClick={() => setModalMode(null)}>
          <div className="modal-card" style={{ maxWidth: 440, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px', fontSize: 19 }}>{modalMode === 'group' ? 'New Tax Group' : 'New Tax Rate'}</h3>
            <form onSubmit={handleAdd} style={{ display: 'grid', gap: 12 }}>
              <input required className="form-input" placeholder="Tax Name *" value={name} onChange={(e) => setName(e.target.value)} />
              <input required type="number" step="0.1" className="form-input" placeholder="Rate (%) *" value={rate} onChange={(e) => setRate(e.target.value)} />
              <select className="form-input" value={type} onChange={(e) => setType(e.target.value)}>
                <option>CGST</option><option>SGST</option><option>IGST</option><option>GST</option>
              </select>
              <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '10px', fontWeight: 700, cursor: 'pointer' }}>
                Save
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function TaxExemptionsPage() {
  const { taxExemptions, setTaxExemptions } = useAppState();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [associatedWith, setAssociatedWith] = useState('Customer');
  const [description, setDescription] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    setTaxExemptions((p) => [{ id: `te-${Date.now()}`, reason, associatedWith, description }, ...p]);
    setReason('');
    setDescription('');
    setOpen(false);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Tax Exemptions</h1>
        <button type="button" onClick={() => setOpen(true)} style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
          + New Tax Exemption
        </button>
      </div>
      <div style={{ display: 'grid', gap: 10 }}>
        {taxExemptions.map((t) => (
          <div key={t.id} style={{ padding: 14, borderRadius: 8, border: '1px solid #EDF2F7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{t.reason}</strong> <span style={{ fontSize: 12, color: '#0958D9' }}>({t.associatedWith})</span>
              <div style={{ fontSize: 13, color: '#595959' }}>{t.description}</div>
            </div>
            <button type="button" onClick={() => setTaxExemptions((p) => p.filter((x) => x.id !== t.id))} style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}>
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 440, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px' }}>New Tax Exemption</h3>
            <form onSubmit={handleAdd} style={{ display: 'grid', gap: 12 }}>
              <input required className="form-input" placeholder="Exemption Reason *" value={reason} onChange={(e) => setReason(e.target.value)} />
              <select className="form-input" value={associatedWith} onChange={(e) => setAssociatedWith(e.target.value)}>
                <option>Customer</option><option>Item</option>
              </select>
              <textarea rows={2} className="form-input" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
              <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '10px', fontWeight: 700, cursor: 'pointer' }}>
                Save Exemption
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function DefaultTaxPreferencePage() {
  const { defaultTaxPref, setDefaultTaxPref, taxRates } = useAppState();
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', maxWidth: 640 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>Default Tax Preference</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        style={{ display: 'grid', gap: 14 }}
      >
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Intra State Tax</label>
          <select className="form-input" value={defaultTaxPref.intraState} onChange={(e) => setDefaultTaxPref({ ...defaultTaxPref, intraState: e.target.value })}>
            {taxRates.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Inter State Tax</label>
          <select className="form-input" value={defaultTaxPref.interState} onChange={(e) => setDefaultTaxPref({ ...defaultTaxPref, interState: e.target.value })}>
            {taxRates.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        </div>
        {saved && <div style={{ color: '#0D773F', fontWeight: 600, fontSize: 13 }}><CheckCircle2 size={14} /> Default preferences updated.</div>}
        <button type="submit" style={{ width: 'fit-content', background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '9px 20px', fontWeight: 700, cursor: 'pointer' }}>
          Save
        </button>
      </form>
    </div>
  );
}

export function GstSettingsPage() {
  const { activeCompany, setCompanies } = useAppState();
  const [form, setForm] = useState({
    gstRegistered: activeCompany.gstRegistered,
    gstin: activeCompany.gstin,
    gstType: activeCompany.gstType,
    legalName: activeCompany.legalName,
    tradeName: activeCompany.name,
    msmeRegistered: activeCompany.msmeRegistered,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setCompanies((prev) =>
      prev.map((c) => (c.id === activeCompany.id ? { ...c, ...form, name: form.tradeName } : c))
    );
    setSaved(true);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', maxWidth: 760 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 16px' }}>GST Settings — {activeCompany.name}</h1>
      <form onSubmit={handleSave} style={{ display: 'grid', gap: 14 }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
          <input type="checkbox" checked={form.gstRegistered} onChange={(e) => setForm({ ...form, gstRegistered: e.target.checked })} />
          Is GST Registered?
        </label>
        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>GSTIN</label>
            <input className="form-input" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Registration Type</label>
            <select className="form-input" value={form.gstType} onChange={(e) => setForm({ ...form, gstType: e.target.value })}>
              <option>Registered Regular</option>
              <option>Registered Composition</option>
              <option>Export / International</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Business Legal Name</label>
            <input className="form-input" value={form.legalName} onChange={(e) => setForm({ ...form, legalName: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Business Trade Name</label>
            <input className="form-input" value={form.tradeName} onChange={(e) => setForm({ ...form, tradeName: e.target.value })} />
          </div>
        </div>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
          <input type="checkbox" checked={form.msmeRegistered} onChange={(e) => setForm({ ...form, msmeRegistered: e.target.checked })} />
          Is MSME Registered?
        </label>
        {saved && <div style={{ color: '#0D773F', fontWeight: 600, fontSize: 13 }}>GST Settings updated for {activeCompany.name}.</div>}
        <button type="submit" style={{ width: 'fit-content', background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '9px 20px', fontWeight: 700, cursor: 'pointer' }}>
          Update
        </button>
      </form>
    </div>
  );
}
