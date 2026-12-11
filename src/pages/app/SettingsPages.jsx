import React, { useState } from 'react';
import { Building2, Plus, Trash2, RefreshCw, Download, CheckCircle2, Lock } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { StatusBadge } from '../../components/app/AppShared';

export function OrganizationsPage() {
  const {
    planId,
    currentPlan,
    switchPlan,
    visibleCompanies,
    companies,
    setCompanies,
    activeCompany,
    setActiveCompanyId,
    activeRoleId,
  } = useAppState();

  const [open, setOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCountry, setNewCountry] = useState('India');
  const [newState, setNewState] = useState('Maharashtra');

  const canCreateMore = visibleCompanies.length < currentPlan.limits.companies;

  const handleAddCompany = (e) => {
    e.preventDefault();
    const created = {
      id: `comp-${Date.now()}`,
      orgId: String(Math.floor(296509400000 + Math.random() * 999999)),
      name: newName,
      legalName: `${newName} Pvt. Ltd.`,
      type: 'BUSINESS',
      country: newCountry,
      state: newState,
      currency: newCountry === 'India' ? 'INR' : 'USD',
      symbol: newCountry === 'India' ? '₹' : '$',
      gstin: '',
      gstRegistered: true,
      gstType: 'Registered Regular',
      msmeRegistered: false,
      email: 'demoo@gmail.com',
      phone: '+91 9321800758',
      address: `${newState}, ${newCountry}`,
      createdAt: '12/10/2026',
      isDefault: false,
    };
    setCompanies((p) => [...p, created]);
    setNewName('');
    setOpen(false);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 13.5, color: '#595959' }}>Hi, Demo</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: '2px 0 4px' }}>
            My Organizations ({visibleCompanies.length} / {currentPlan.limits.companies} allowed on {currentPlan.name})
          </h1>
          <div style={{ fontSize: 13, color: '#8C8C8C' }}>
            Free &amp; Standard include 1 company • Premium includes up to 3 companies • Custom for 4+ companies.
          </div>
        </div>

        {canCreateMore ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '9px 16px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Plus size={16} /> New Organization
          </button>
        ) : planId !== 'premium' ? (
          <button
            type="button"
            onClick={() => switchPlan('premium')}
            style={{ background: '#0A2D78', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '9px 16px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Lock size={14} /> Upgrade to Premium for 3 Companies
          </button>
        ) : null}
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {visibleCompanies.map((c) => {
          const isActive = c.id === activeCompany.id;
          return (
            <div
              key={c.id}
              style={{
                border: isActive ? '2px solid #1677FF' : '1px solid #E5E7EB',
                borderRadius: 10,
                padding: 18,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 14,
                backgroundColor: isActive ? '#F8FBFF' : '#FFFFFF',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 8, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#595959' }}>
                  <Building2 size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 16, color: '#262626' }}>{c.name}</strong>
                    {c.isDefault && <span style={{ background: '#1677FF', color: '#FFFFFF', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4 }}>DEFAULT</span>}
                    <span style={{ border: '1px solid #D9D9D9', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4 }}>{currentPlan.name.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#8C8C8C', marginTop: 4 }}>
                    Organization ID: {c.orgId} • Created: {c.createdAt} • Type: {c.type} • Country: {c.country} ({c.currency})
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setActiveCompanyId(c.id)}
                  style={{
                    background: isActive ? '#1677FF' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#1677FF',
                    border: '1px solid #1677FF',
                    borderRadius: 6,
                    padding: '7px 14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {isActive ? 'Active Organization' : 'Go To Organization'}
                </button>
                {activeRoleId === 'owner' && !c.isDefault && (
                  <button
                    type="button"
                    title="Delete Organization (Owner only)"
                    onClick={() => setCompanies((p) => p.filter((x) => x.id !== c.id))}
                    style={{ background: '#FFF2F0', color: '#CF1322', border: 'none', borderRadius: 6, padding: '8px', cursor: 'pointer' }}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 440, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px' }}>New Organization</h3>
            <form onSubmit={handleAddCompany} style={{ display: 'grid', gap: 10 }}>
              <input required className="form-input" placeholder="Business Name *" value={newName} onChange={(e) => setNewName(e.target.value)} />
              <select className="form-input" value={newCountry} onChange={(e) => setNewCountry(e.target.value)}>
                <option>India</option><option>United States</option><option>United Kingdom</option>
              </select>
              <input className="form-input" placeholder="State *" value={newState} onChange={(e) => setNewState(e.target.value)} />
              <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: 10, fontWeight: 700, cursor: 'pointer' }}>Create Organization</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProfileSettingsPage() {
  const { planId, activeCompany, setCompanies } = useAppState();
  const [form, setForm] = useState({
    name: activeCompany.name,
    legalName: activeCompany.legalName,
    state: activeCompany.state,
    address: activeCompany.address,
    email: activeCompany.email,
    phone: activeCompany.phone,
    currency: planId === 'free' ? 'INR' : activeCompany.currency,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setCompanies((p) =>
      p.map((c) =>
        c.id === activeCompany.id
          ? { ...c, ...form, symbol: form.currency === 'USD' ? '$' : '₹' }
          : c
      )
    );
    setSaved(true);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', maxWidth: 820 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 18px' }}>Profile Settings — {activeCompany.name}</h1>
      <form onSubmit={handleSave} style={{ display: 'grid', gap: 14 }}>
        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Business Name *</label>
            <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Legal Entity Name *</label>
            <input className="form-input" value={form.legalName} onChange={(e) => setForm({ ...form, legalName: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Primary Email ID *</label>
            <input className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Primary Contact *</label>
            <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>State *</label>
            <input className="form-input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
              Base Currency * {planId === 'free' && '(INR Only on Free)'}
            </label>
            <select disabled={planId === 'free'} className="form-input" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Street Address</label>
          <input className="form-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        {saved && <div style={{ color: '#0D773F', fontWeight: 600, fontSize: 13 }}><CheckCircle2 size={14} /> Settings saved successfully.</div>}
        <button type="submit" style={{ width: 'fit-content', background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '9px 22px', fontWeight: 700, cursor: 'pointer' }}>Save</button>
      </form>
    </div>
  );
}

export function DataManagementPage() {
  const { backups, setBackups, activeCompany } = useAppState();

  const handleBackup = () => {
    setBackups((p) => [
      { id: `bk-${Date.now()}`, created: 'Just now', status: 'Completed', expires: '2027-01-10', size: '4.4 MB' },
      ...p,
    ]);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Data Management &amp; Backups</h1>
          <div style={{ fontSize: 13, color: '#8C8C8C' }}>Export full ledger snapshots for {activeCompany.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" onClick={() => {}} style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button type="button" onClick={handleBackup} style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>
            Backup Now
          </button>
        </div>
      </div>

      <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 6 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left', fontSize: 12.5 }}>
              <th style={{ padding: '11px 14px' }}>CREATED</th>
              <th style={{ padding: '11px 14px' }}>STATUS</th>
              <th style={{ padding: '11px 14px' }}>SIZE</th>
              <th style={{ padding: '11px 14px' }}>EXPIRES</th>
              <th style={{ padding: '11px 14px', textAlign: 'right' }}>DOWNLOAD</th>
            </tr>
          </thead>
          <tbody>
            {backups.map((b, idx) => (
              <tr key={b.id} style={{ background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB', borderTop: '1px solid #EDF2F7' }}>
                <td style={{ padding: '10px 14px' }}>{b.created}</td>
                <td style={{ padding: '10px 14px' }}><StatusBadge status={b.status} /></td>
                <td style={{ padding: '10px 14px' }}>{b.size}</td>
                <td style={{ padding: '10px 14px' }}>{b.expires}</td>
                <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                  <button type="button" onClick={() => {}} style={{ background: '#E6F4FF', color: '#0958D9', border: 'none', borderRadius: 5, padding: '5px 10px', fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Download size={13} /> Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
