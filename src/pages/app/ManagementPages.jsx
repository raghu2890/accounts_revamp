import React, { useState } from 'react';
import { Plus, Trash2, Lock, Shield, UserPlus, Eye } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { EntityListPage, RoleRestrictedCard, StatusBadge } from '../../components/app/AppShared';
import { OWNER_DEFINITION, PERMISSION_LEVELS } from '../../config/roles';

export function ProductsPage() {
  const { companyProducts, setProducts, activeCompany, formatMoney, getRolePermission } = useAppState();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'Goods', category: 'Networking Hardware', brand: 'NetCore', manufacturer: 'Ranatech Mfg', price: 0, hsn: '', qty: 10 });
  const isReadOnly = getRolePermission('catalog_inventory_pharma') === PERMISSION_LEVELS.VIEW;

  const handleCreate = (e) => {
    e.preventDefault();
    setProducts((p) => [{ id: `prod-${Date.now()}`, companyId: activeCompany.id, ...form, cost: Number(form.price) * 0.7, description: form.name, status: 'Active', taxRate: '18%' }, ...p]);
    setOpen(false);
  };

  return (
    <div>
      <EntityListPage
        title="Products"
        subtitle="Manage goods, services, HSN/SAC codes, and stock levels."
        permModuleKey="catalog_inventory_pharma"
        extraActions={
          !isReadOnly && (
            <button type="button" onClick={() => setOpen(true)} style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Plus size={15} /> New Product
            </button>
          )
        }
        statusOptions={['All Products', 'Active']}
        columns={[
          { key: 'name', label: 'Product Name' },
          { key: 'type', label: 'Type' },
          { key: 'price', label: 'Standard Price', render: (r) => formatMoney(r.price) },
          { key: 'qty', label: 'Total Quantity' },
          { key: 'hsn', label: 'HSN/SAC Code' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
        rows={companyProducts}
        onDelete={(id) => setProducts((p) => p.filter((x) => x.id !== id))}
      />
      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 480, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px' }}>New Product</h3>
            <form onSubmit={handleCreate} style={{ display: 'grid', gap: 10 }}>
              <select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Goods</option><option>Services</option></select>
              <input required className="form-input" placeholder="Product Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input type="number" required className="form-input" placeholder="Selling Price *" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <input className="form-input" placeholder="HSN/SAC Code" value={form.hsn} onChange={(e) => setForm({ ...form, hsn: e.target.value })} />
              <input type="number" className="form-input" placeholder="Opening Stock Qty" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
              <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: 10, fontWeight: 700, cursor: 'pointer' }}>Save Product</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function SimpleCatalogPage({ title, items, onAdd, onDelete, extraFieldLabel }) {
  const { getRolePermission } = useAppState();
  const isReadOnly = getRolePermission('catalog_inventory_pharma') === PERMISSION_LEVELS.VIEW;
  const [name, setName] = useState('');
  const [extra, setExtra] = useState('');

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{title}</h1>
          {isReadOnly && (
            <span style={{ fontSize: 11.5, fontWeight: 700, padding: '2px 9px', borderRadius: 999, background: '#E6F4FF', color: '#0958D9', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Eye size={12} /> View-Only (Accountant)
            </span>
          )}
        </div>
      </div>

      {!isReadOnly && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onAdd(name, extra);
            setName('');
            setExtra('');
          }}
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}
        >
          <input required className="form-input" style={{ maxWidth: 260 }} placeholder={`New ${title.replace(/s$/, '')} Name *`} value={name} onChange={(e) => setName(e.target.value)} />
          {extraFieldLabel && (
            <input className="form-input" style={{ maxWidth: 220 }} placeholder={extraFieldLabel} value={extra} onChange={(e) => setExtra(e.target.value)} />
          )}
          <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>
            + Add
          </button>
        </form>
      )}

      <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 8 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#153E79', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '10px 14px', fontSize: 13 }}>Name</th>
              {extraFieldLabel && <th style={{ padding: '10px 14px', fontSize: 13 }}>{extraFieldLabel}</th>}
              {!isReadOnly && <th style={{ padding: '10px 14px', fontSize: 13, textAlign: 'right' }}>Action</th>}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={item.id} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#FAFAFB', borderTop: '1px solid #EDF2F7' }}>
                <td style={{ padding: '10px 14px', fontWeight: 600 }}>{item.name || item.medicine || item.batchNo}</td>
                {extraFieldLabel && <td style={{ padding: '10px 14px' }}>{item.parent || item.category || item.salt || item.expiry || '—'}</td>}
                {!isReadOnly && (
                  <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                    <button type="button" onClick={() => onDelete(item.id)} style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}><Trash2 size={15} /></button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CategoriesPage() {
  const { categories, setCategories } = useAppState();
  return <SimpleCatalogPage title="Product Categories" items={categories} extraFieldLabel="Parent Category" onAdd={(name, parent) => setCategories((p) => [{ id: `cat-${Date.now()}`, name, parent: parent || '—' }, ...p])} onDelete={(id) => setCategories((p) => p.filter((x) => x.id !== id))} />;
}

export function BrandsPage() {
  const { brands, setBrands } = useAppState();
  return <SimpleCatalogPage title="Product Brands" items={brands} onAdd={(name) => setBrands((p) => [{ id: `br-${Date.now()}`, name }, ...p])} onDelete={(id) => setBrands((p) => p.filter((x) => x.id !== id))} />;
}

export function ManufacturersPage() {
  const { manufacturers, setManufacturers } = useAppState();
  return <SimpleCatalogPage title="Product Manufacturers" items={manufacturers} onAdd={(name) => setManufacturers((p) => [{ id: `mfg-${Date.now()}`, name }, ...p])} onDelete={(id) => setManufacturers((p) => p.filter((x) => x.id !== id))} />;
}

export function PharmaSaltsPage() {
  const { pharmaSalts, setPharmaSalts } = useAppState();
  return <SimpleCatalogPage title="Pharma Salts" items={pharmaSalts} extraFieldLabel="Schedule / Category" onAdd={(name, category) => setPharmaSalts((p) => [{ id: `ps-${Date.now()}`, name, category: category || 'Schedule H' }, ...p])} onDelete={(id) => setPharmaSalts((p) => p.filter((x) => x.id !== id))} />;
}

export function PharmaMedicinesPage() {
  const { pharmaMedicines, setPharmaMedicines } = useAppState();
  return <SimpleCatalogPage title="Pharma Medicines" items={pharmaMedicines} extraFieldLabel="Composition Salt" onAdd={(name, salt) => setPharmaMedicines((p) => [{ id: `pm-${Date.now()}`, name, salt: salt || 'Standard' }, ...p])} onDelete={(id) => setPharmaMedicines((p) => p.filter((x) => x.id !== id))} />;
}

export function PharmaBatchesPage() {
  const { pharmaBatches, setPharmaBatches } = useAppState();
  return <SimpleCatalogPage title="Pharma Batches" items={pharmaBatches} extraFieldLabel="Expiry Date" onAdd={(batchNo, expiry) => setPharmaBatches((p) => [{ id: `pb-${Date.now()}`, name: batchNo, batchNo, expiry: expiry || '2027-12-31' }, ...p])} onDelete={(id) => setPharmaBatches((p) => p.filter((x) => x.id !== id))} />;
}

export function ProjectsPage() {
  const { getRolePermission, companyProjects, setProjects, activeCompany, formatMoney } = useAppState();
  if (getRolePermission('staff_projects_tasks') === PERMISSION_LEVELS.NONE) {
    return <RoleRestrictedCard moduleName="Projects" allowedRolesText="Owner and Admin only" />;
  }
  return (
    <EntityListPage
      title="Projects"
      subtitle="Manage client projects, cost & revenue budgets."
      permModuleKey="staff_projects_tasks"
      statusOptions={['All Projects', 'Active']}
      columns={[
        { key: 'name', label: 'Project Name' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'costBudget', label: 'Total Cost', render: (r) => formatMoney(r.costBudget) },
        { key: 'budgetType', label: 'Budget Type' },
        { key: 'totalTasks', label: 'Total Tasks' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]}
      rows={companyProjects}
      extraActions={
        <button
          type="button"
          onClick={() => setProjects((p) => [{ id: `prj-${Date.now()}`, companyId: activeCompany.id, name: `New Client Project #${p.length + 1}`, customerName: 'A Z Solutions', costBudget: 25000, revenueBudget: 65000, budgetType: 'Fixed Cost', totalTasks: 1, status: 'Active' }, ...p])}
          style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}
        >
          + New Project
        </button>
      }
      onDelete={(id) => setProjects((p) => p.filter((x) => x.id !== id))}
    />
  );
}

export function TasksPage() {
  const { getRolePermission, companyTasks, setTasks, activeCompany, formatMoney } = useAppState();
  if (getRolePermission('staff_projects_tasks') === PERMISSION_LEVELS.NONE) {
    return <RoleRestrictedCard moduleName="Tasks" allowedRolesText="Owner and Admin only" />;
  }
  return (
    <EntityListPage
      title="Tasks"
      subtitle="Track billable project tasks and hourly rates."
      permModuleKey="staff_projects_tasks"
      columns={[
        { key: 'name', label: 'Task' },
        { key: 'rate', label: 'Rate', render: (r) => formatMoney(r.rate) },
        { key: 'description', label: 'Description' },
        { key: 'project', label: 'Project' },
      ]}
      rows={companyTasks}
      extraActions={
        <button
          type="button"
          onClick={() => setTasks((p) => [{ id: `tsk-${Date.now()}`, companyId: activeCompany.id, name: `New Audit Task #${p.length + 1}`, project: 'Q4 GST Automation Rollout', rate: 1500, description: 'Billable consulting task' }, ...p])}
          style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}
        >
          + New Task
        </button>
      }
      onDelete={(id) => setTasks((p) => p.filter((x) => x.id !== id))}
    />
  );
}

export function AccountsPage() {
  const { accounts, setAccounts, formatMoney } = useAppState();
  const [tab, setTab] = useState('Asset');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'Asset', subcategory: 'Other Current Asset', description: '', debit: 0, credit: 0 });

  const filtered = accounts.filter((a) => a.type === tab);

  const handleAdd = (e) => {
    e.preventDefault();
    setAccounts((p) => [{ id: `acc-${Date.now()}`, ...form, debit: Number(form.debit), credit: Number(form.credit), isSystem: false }, ...p]);
    setOpen(false);
  };

  return (
    <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Opening Balances &amp; Accounts</h1>
        <button type="button" onClick={() => setOpen(true)} style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>
          + New
        </button>
      </div>

      <div style={{ display: 'flex', gap: 22, borderBottom: '1px solid #EDF2F7', marginBottom: 16 }}>
        {['Asset', 'Expenses', 'Liability', 'Equity', 'Income'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: tab === t ? '2px solid #1677FF' : '2px solid transparent',
              padding: '8px 4px',
              fontWeight: 600,
              color: tab === t ? '#1677FF' : '#595959',
              cursor: 'pointer',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 6 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Account Name</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Subcategory</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Description</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Opening Debit</th>
              <th style={{ padding: '11px 14px', fontSize: 13 }}>Opening Credit</th>
              <th style={{ padding: '11px 14px', fontSize: 13, textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, idx) => (
              <tr key={a.id} style={{ background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB', borderTop: '1px solid #EDF2F7' }}>
                <td style={{ padding: '10px 14px', color: '#1677FF', fontWeight: 600 }}>{a.name}</td>
                <td style={{ padding: '10px 14px' }}>{a.subcategory}</td>
                <td style={{ padding: '10px 14px', color: '#595959' }}>{a.description}</td>
                <td style={{ padding: '10px 14px' }}>{formatMoney(a.debit)}</td>
                <td style={{ padding: '10px 14px' }}>{formatMoney(a.credit)}</td>
                <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                  {!a.isSystem && (
                    <button type="button" onClick={() => setAccounts((p) => p.filter((x) => x.id !== a.id))} style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 440, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px' }}>Add Account</h3>
            <form onSubmit={handleAdd} style={{ display: 'grid', gap: 10 }}>
              <select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option>Asset</option><option>Expenses</option><option>Liability</option><option>Equity</option><option>Income</option>
              </select>
              <input required className="form-input" placeholder="Account Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="form-input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input type="number" className="form-input" placeholder="Opening Debit" value={form.debit} onChange={(e) => setForm({ ...form, debit: e.target.value })} />
                <input type="number" className="form-input" placeholder="Opening Credit" value={form.credit} onChange={(e) => setForm({ ...form, credit: e.target.value })} />
              </div>
              <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: 10, fontWeight: 700, cursor: 'pointer' }}>Save Account</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function StaffRolesPage() {
  const {
    planId,
    currentPlan,
    switchPlan,
    planUsers,
    users,
    setUsers,
    activeRoleOptions,
    activeCompany,
    getRolePermission,
  } = useAppState();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('accountant');
  const [warning, setWarning] = useState('');

  if (getRolePermission('staff_projects_tasks') === PERMISSION_LEVELS.NONE) {
    return <RoleRestrictedCard moduleName="Staff & Company Membership Roles" allowedRolesText="Owner and Admin only" />;
  }

  const adminsCount = planUsers.filter((u) => u.role === 'admin').length;
  const acctCount = planUsers.filter((u) => u.role === 'accountant').length;

  const handleAddUser = (e) => {
    e.preventDefault();
    if (planId === 'free') {
      setWarning('Free plan is Owner only. Upgrade to Standard (Owner + 2 Accountants) or Premium (Owner + 1 Admin + 4 Accountants).');
      return;
    }
    if (role === 'admin' && adminsCount >= currentPlan.limits.adminCount) {
      setWarning(`Admin seat limit reached (${adminsCount} / ${currentPlan.limits.adminCount}).`);
      return;
    }
    if (role === 'accountant' && acctCount >= currentPlan.limits.accountantCount) {
      setWarning(`Accountant seat limit reached (${acctCount} / ${currentPlan.limits.accountantCount}).`);
      return;
    }
    setWarning('');
    setUsers((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, name: name.split(' ')[0], fullName: name, email, role, companyId: activeCompany.id, minPlan: planId },
    ]);
    setName('');
    setEmail('');
  };

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div style={{ background: '#FFFFFF', borderRadius: 6, padding: '22px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Staff &amp; Company Membership Roles</h1>
            <div style={{ fontSize: 13, color: '#595959', marginTop: 2 }}>
              Plan Quota: <strong>{currentPlan.limits.loginsLabel}</strong> • Active roles: <strong>Admin</strong> &amp; <strong>Accountant</strong> (full 5-role structure ready in code)
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ background: '#EDF4FF', color: '#0A2D78', fontWeight: 700, fontSize: 12, padding: '5px 10px', borderRadius: 6 }}>
              Owner: 1 / 1
            </span>
            <span style={{ background: '#EDF4FF', color: '#0A2D78', fontWeight: 700, fontSize: 12, padding: '5px 10px', borderRadius: 6 }}>
              Admin: {adminsCount} / {currentPlan.limits.adminCount}
            </span>
            <span style={{ background: '#E8FFCC', color: '#0D773F', fontWeight: 700, fontSize: 12, padding: '5px 10px', borderRadius: 6 }}>
              Accountant: {acctCount} / {currentPlan.limits.accountantCount}
            </span>
          </div>
        </div>

        <div style={{ background: '#EDF4FF', border: '1px solid #C0DAFF', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#0A2D78', marginBottom: 16 }}>
          <strong>{OWNER_DEFINITION.name} Rule:</strong> {OWNER_DEFINITION.description} Accountant seats cannot be switched to Admin.
        </div>

        {planId === 'free' ? (
          <div style={{ padding: 20, border: '1.5px dashed #1677FF', borderRadius: 10, textAlign: 'center' }}>
            <Lock size={22} color="#0D773F" style={{ margin: '0 auto 6px' }} />
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Free Plan allows Owner only (1 user)</div>
            <button type="button" onClick={() => switchPlan('standard')} style={{ background: '#0D773F', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>
              Upgrade to Standard (Owner + 2 Accountant seats)
            </button>
          </div>
        ) : (
          <form onSubmit={handleAddUser} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px auto', gap: 10, marginBottom: 14 }}>
            <input required className="form-input" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} />
            <input required type="email" className="form-input" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} />
            <select className="form-input" value={role} onChange={(e) => setRole(e.target.value)}>
              {activeRoleOptions.map((r) => (
                <option key={r.id} value={r.id}>Role: {r.name}</option>
              ))}
            </select>
            <button type="submit" style={{ background: '#1677FF', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <UserPlus size={15} /> Add User
            </button>
          </form>
        )}

        {warning && <div style={{ color: '#AD4E00', background: '#FFF7E6', padding: '8px 12px', borderRadius: 6, fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{warning}</div>}

        <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 6 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left' }}>
                <th style={{ padding: '11px 14px', fontSize: 13 }}>Staff / Member</th>
                <th style={{ padding: '11px 14px', fontSize: 13 }}>Email</th>
                <th style={{ padding: '11px 14px', fontSize: 13 }}>Company Role</th>
                <th style={{ padding: '11px 14px', fontSize: 13, textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {planUsers.map((u, idx) => (
                <tr key={u.id} style={{ background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB', borderTop: '1px solid #EDF2F7' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 600 }}>{u.fullName}</td>
                  <td style={{ padding: '10px 14px', color: '#595959' }}>{u.email}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 999, backgroundColor: u.role === 'owner' ? '#0A2D78' : u.role === 'accountant' ? '#E8FFCC' : '#E6F4FF', color: u.role === 'owner' ? '#FFFFFF' : u.role === 'accountant' ? '#0D773F' : '#0958D9' }}>
                      <Shield size={12} /> {u.role.toUpperCase()} {u.role === 'accountant' ? '(Locked)' : ''}
                    </span>
                  </td>
                  <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                    {u.role !== 'owner' ? (
                      <button type="button" onClick={() => setUsers((p) => p.filter((x) => x.id !== u.id))} style={{ background: 'none', border: 'none', color: '#CF1322', cursor: 'pointer' }}>
                        <Trash2 size={15} />
                      </button>
                    ) : (
                      <span style={{ fontSize: 12, color: '#8C8C8C' }}>Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
