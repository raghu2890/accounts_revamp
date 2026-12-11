import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Percent,
  Wallet,
  BarChart3,
  PieChart,
  LayoutGrid,
  ChevronRight,
  ChevronDown,
  Plus,
  Lock,
  Menu,
  Search,
  Bell,
  Building2,
  ScanText,
  Home,
  Settings,
  Database,
  CreditCard,
  LogOut,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { PLANS } from '../../config/plans';

export default function AppShell({ children }) {
  const {
    planId,
    currentPlan,
    switchPlan,
    visibleCompanies,
    activeCompany,
    setActiveCompanyId,
    planUsers,
    activeUser,
    setActiveUserId,
    activeRoleId,
    canAccessModule,
    getRolePermission,
    companyInvoices,
    companyClients,
    companyVendors,
    companyBills,
    companyProducts,
  } = useAppState();

  const location = useLocation();
  const navigate = useNavigate();

  const [compact, setCompact] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openGroups, setOpenGroups] = useState({
    sale: true,
    purchases: true,
    report: false,
    taxes: false,
    management: false,
    product: false,
  });
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const navGroups = [
    {
      key: 'sale',
      label: 'Sale',
      icon: Percent,
      items: [
        { label: 'Customers', path: '/clients', createPath: '/clients/create' },
        { label: 'Invoice', path: '/invoices', createPath: '/invoices/create' },
        { label: 'Credit Note', path: '/creditnotes', createPath: '/creditnotes/create', featureKey: 'credit_notes' },
        { label: 'Eway Bill', path: '/eway-bills', createPath: '/eway-bills/create', featureKey: 'eway_bills' },
        { label: 'Delivery Challan', path: '/delivery-challans', createPath: '/delivery-challans/create', featureKey: 'delivery_challans' },
        { label: 'Payment Received', path: '/payments-received', createPath: '/payments-received/create' },
      ],
    },
    {
      key: 'purchases',
      label: 'Purchases',
      icon: Wallet,
      items: [
        { label: 'Vendors', path: '/vendors', createPath: '/vendors/create' },
        { label: 'Expenses', path: '/expenses', createPath: '/expenses/create' },
        { label: 'Purchase Order', path: '/purchase_order', createPath: '/purchase_order/create' },
        { label: 'Bills', path: '/bills', createPath: '/bills/create' },
        { label: 'Vendor Credit', path: '/vendor-credits', createPath: '/vendor-credits/create', featureKey: 'vendor_credits' },
        { label: 'Payment Made', path: '/payments_made', createPath: '/payments_made/create' },
        { label: 'AI OCR Scanner', path: '/ai-ocr', featureKey: 'ai_ocr', badge: 'AI' },
      ],
    },
    {
      key: 'report',
      label: 'Report',
      icon: BarChart3,
      items: [
        { label: 'Journal', path: '/journal', featureKey: 'journal_ledgers' },
        { label: 'Trial & Balances', path: '/trial-balance', featureKey: 'journal_ledgers' },
        { label: 'Financial Reports', path: '/business_overview', featureKey: 'financial_statements' },
        { label: 'Sales', path: '/sales' },
        { label: 'Inventory', path: '/inventory' },
        { label: 'Receivables', path: '/receivables' },
        { label: 'Payments Received', path: '/payments_received' },
        { label: 'Payables', path: '/payable' },
        { label: 'Purchases', path: '/purchases_expenses' },
        { label: 'Taxes', path: '/taxes', featureKey: 'gst_tds_reports' },
      ],
    },
    {
      key: 'taxes',
      label: 'Taxes',
      icon: PieChart,
      items: [
        { label: 'Tax Rates', path: '/tax_rates' },
        { label: 'Tax Exemptions', path: '/tax_exemptions' },
        { label: 'Default Preference', path: '/default_preference' },
        { label: 'GST Settings', path: '/gst' },
      ],
    },
    {
      key: 'management',
      label: 'Management',
      icon: LayoutGrid,
      items: [
        {
          label: 'Product',
          path: '/Product',
          subItems: [
            { label: 'Categories', path: '/ProductCategories' },
            { label: 'Brands', path: '/ProductBrands' },
            { label: 'Manufacturers', path: '/ProductManufacturers' },
            { label: 'Pharma Salts', path: '/PharmaSalts' },
            { label: 'Pharma Medicines', path: '/PharmaMedicines' },
            { label: 'Pharma Batches', path: '/PharmaBatches' },
          ],
        },
        { label: 'Project', path: '/Project', permKey: 'staff_projects_tasks' },
        { label: 'Task', path: '/Task', permKey: 'staff_projects_tasks' },
        { label: 'Accounts', path: '/Accounts' },
        { label: 'Staff & Roles', path: '/Staff&Roles', permKey: 'staff_projects_tasks' },
        { label: 'Organization', path: '/organization-settings' },
      ],
    },
  ];

  const globalResults = searchTerm.trim()
    ? [
        ...companyInvoices.map((i) => ({ label: `Invoice ${i.number} — ${i.customerName}`, path: '/invoices' })),
        ...companyClients.map((c) => ({ label: `Customer: ${c.fullName}`, path: '/clients' })),
        ...companyVendors.map((v) => ({ label: `Vendor: ${v.fullName}`, path: '/vendors' })),
        ...companyBills.map((b) => ({ label: `Bill ${b.number} — ${b.vendorName}`, path: '/bills' })),
        ...companyProducts.map((p) => ({ label: `Product: ${p.name}`, path: '/Product' })),
      ]
        .filter((x) => x.label.toLowerCase().includes(searchTerm.toLowerCase()))
        .slice(0, 7)
    : [];

  const sidebarWidth = compact ? 76 : 260;

  const renderSidebarBody = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo + Compact Switch */}
      <div
        style={{
          height: 64,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #F0F2F5',
        }}
      >
        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center' }}>
          {compact ? (
            <img src="/assets/images/favicon.png" alt="AFBEX" style={{ width: 32, height: 32 }} />
          ) : (
            <img src="/assets/Afbex_accounts.png" alt="AFBEX Accounts" style={{ height: 42, width: 'auto' }} />
          )}
        </Link>
        {!compact && (
          <label title="Toggle compact sidebar" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={compact}
              onChange={(e) => setCompact(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: '#1677FF', cursor: 'pointer' }}
            />
          </label>
        )}
      </div>

      {/* Scrollable Menu */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 10px', display: 'grid', gap: 4, alignContent: 'start' }}>
        <Link
          to="/dashboard"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: 14,
            backgroundColor: location.pathname === '/dashboard' ? '#1677FF' : 'transparent',
            color: location.pathname === '/dashboard' ? '#FFFFFF' : '#262626',
          }}
        >
          <LayoutDashboard size={18} />
          {!compact && <span>Dashboard</span>}
        </Link>

        {navGroups.map((group) => {
          const GroupIcon = group.icon;
          const isOpen = openGroups[group.key];
          return (
            <div key={group.key}>
              <button
                type="button"
                onClick={() => (compact ? setCompact(false) : toggleGroup(group.key))}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: compact ? 'center' : 'space-between',
                  padding: '10px 14px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#262626',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <GroupIcon size={17} color="#595959" />
                  {!compact && <span>{group.label}</span>}
                </span>
                {!compact && (isOpen ? <ChevronDown size={15} color="#1677FF" /> : <ChevronRight size={15} color="#1677FF" />)}
              </button>

              {!compact && isOpen && (
                <div style={{ paddingLeft: 10, display: 'grid', gap: 2 }}>
                  {group.items.map((item) => {
                    const active = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
                    const planLocked = item.featureKey && !canAccessModule(item.featureKey);
                    const roleBlocked = item.permKey && getRolePermission(item.permKey) === 'No';

                    return (
                      <div key={item.path}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderRadius: 8,
                            padding: '7px 10px 7px 14px',
                            backgroundColor: active ? '#1677FF' : 'transparent',
                            color: active ? '#FFFFFF' : planLocked || roleBlocked ? '#8C8C8C' : '#262626',
                          }}
                        >
                          <Link
                            to={item.path}
                            style={{
                              flex: 1,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              fontSize: 13.5,
                              fontWeight: active ? 600 : 400,
                            }}
                          >
                            <span style={{ fontSize: 10 }}>•</span>
                            <span>{item.label}</span>
                            {item.badge && (
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 800,
                                  padding: '1px 5px',
                                  borderRadius: 4,
                                  backgroundColor: active ? '#FFFFFF' : '#0A2D78',
                                  color: active ? '#1677FF' : '#FFFFFF',
                                }}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>

                          {(planLocked || roleBlocked) && <Lock size={13} />}

                          {!planLocked && !roleBlocked && item.createPath && (
                            <Link
                              to={item.createPath}
                              title={`New ${item.label}`}
                              style={{
                                width: 20,
                                height: 20,
                                borderRadius: '50%',
                                backgroundColor: active ? '#FFFFFF' : '#E6F4FF',
                                color: '#1677FF',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Plus size={13} strokeWidth={2.5} />
                            </Link>
                          )}

                          {item.subItems && (
                            <button
                              type="button"
                              onClick={() => toggleGroup('product')}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: active ? '#FFFFFF' : '#1677FF',
                                cursor: 'pointer',
                                padding: 2,
                              }}
                            >
                              {openGroups.product ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                            </button>
                          )}
                        </div>

                        {item.subItems && openGroups.product && (
                          <div style={{ paddingLeft: 18, display: 'grid', gap: 2, marginTop: 2 }}>
                            {item.subItems.map((sub) => {
                              const subActive = location.pathname === sub.path;
                              return (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  style={{
                                    padding: '6px 10px',
                                    borderRadius: 6,
                                    fontSize: 12.5,
                                    backgroundColor: subActive ? '#E6F4FF' : 'transparent',
                                    color: subActive ? '#0958D9' : '#595959',
                                    fontWeight: subActive ? 600 : 400,
                                  }}
                                >
                                  ◦ {sub.label}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FAFAFB' }}>
      {/* Desktop Left Sidebar */}
      <aside
        className="app-sidebar-desktop"
        style={{
          width: sidebarWidth,
          flexShrink: 0,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 40,
          transition: 'width 0.18s ease',
        }}
      >
        {renderSidebarBody()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenu && (
        <div className="mobile-drawer-backdrop" style={{ justifyContent: 'flex-start' }} onClick={() => setMobileMenu(false)}>
          <div style={{ width: 265, height: '100%', background: '#FFFFFF' }} onClick={(e) => e.stopPropagation()}>
            {renderSidebarBody()}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Top Header Bar (64px) */}
        <header
          style={{
            height: 64,
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #EDF2F7',
            padding: '0 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            position: 'sticky',
            top: 0,
            zIndex: 30,
          }}
        >
          {/* Left: Collapse + Company Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              onClick={() => (window.innerWidth <= 960 ? setMobileMenu(true) : setCompact((c) => !c))}
              aria-label="Toggle sidebar"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#262626', padding: 4 }}
            >
              <Menu size={20} />
            </button>

            {visibleCompanies.length > 1 ? (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Building2 size={16} color="#0A2D78" />
                <select
                  aria-label="Active Company"
                  value={activeCompany.id}
                  onChange={(e) => setActiveCompanyId(e.target.value)}
                  style={{
                    border: '1px solid #C0DAFF',
                    backgroundColor: '#EDF4FF',
                    color: '#0A2D78',
                    fontWeight: 700,
                    fontSize: 13.5,
                    padding: '5px 10px',
                    borderRadius: 6,
                    cursor: 'pointer',
                  }}
                >
                  {visibleCompanies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <span style={{ fontSize: 16, fontWeight: 700, color: '#262626' }}>{activeCompany.name}</span>
            )}

            {/* Plan + Role/User Live Simulator Switcher */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#F5F7FA',
                border: '1px solid #E5E7EB',
                borderRadius: 8,
                padding: '3px 8px',
                marginLeft: 8,
              }}
            >
              <select
                aria-label="Simulate Plan"
                value={planId}
                onChange={(e) => switchPlan(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: 12,
                  fontWeight: 700,
                  color: planId === 'premium' ? '#0A2D78' : planId === 'standard' ? '#0D773F' : '#595959',
                  cursor: 'pointer',
                }}
              >
                {PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    Plan: {p.name}
                  </option>
                ))}
              </select>
              <span style={{ color: '#D9D9D9' }}>|</span>
              <select
                aria-label="Simulate User and Role"
                value={activeUser?.id || 'u-owner'}
                onChange={(e) => setActiveUserId(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#262626',
                  cursor: 'pointer',
                }}
              >
                {planUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right: Subscription, Search, Notifications, Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 13, color: '#595959', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {planId === 'free'
                ? 'Your organization is in free plan'
                : planId === 'standard'
                ? 'Your subscription will expire in 14 days'
                : 'Premium + AI OCR Active (3 Companies)'}
            </span>

            {activeRoleId === 'owner' && (
              <Link
                to="/pricing"
                title="Note: The new plan will start only when the current plan ends"
                style={{
                  backgroundColor: '#1677FF',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: 13,
                  padding: '7px 14px',
                  borderRadius: 4,
                  whiteSpace: 'nowrap',
                }}
              >
                {planId === 'premium' ? 'Manage Plan' : 'Upgrade Plan'}
              </Link>
            )}

            {/* Global Search */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                aria-label="Global search"
                onClick={() => setSearchOpen((s) => !s)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#262626', padding: 4 }}
              >
                <Search size={18} />
              </button>
              {searchOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 38,
                    width: 340,
                    background: '#FFFFFF',
                    border: '1px solid #C0DAFF',
                    borderRadius: 10,
                    boxShadow: '0 12px 28px rgba(0,0,0,0.14)',
                    padding: 12,
                    zIndex: 60,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <input
                      autoFocus
                      className="form-input"
                      placeholder="Search invoices, customers, bills, products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8C8C8C' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  {globalResults.length > 0 ? (
                    <div style={{ display: 'grid', gap: 4 }}>
                      {globalResults.map((res, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigate(res.path);
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '7px 10px',
                            border: 'none',
                            background: '#FAFAFB',
                            borderRadius: 6,
                            fontSize: 13,
                            cursor: 'pointer',
                            color: '#262626',
                          }}
                        >
                          {res.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div style={{ fontSize: 12, color: '#8C8C8C' }}>Type to search records in {activeCompany.name}.</div>
                  )}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen((n) => !n)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#262626', padding: 4, position: 'relative' }}
              >
                <Bell size={18} />
                <span
                  style={{
                    position: 'absolute',
                    top: 2,
                    right: 2,
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: '#FF4D4F',
                  }}
                />
              </button>
              {notifOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 38,
                    width: 300,
                    background: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: 10,
                    boxShadow: '0 12px 28px rgba(0,0,0,0.14)',
                    padding: 12,
                    zIndex: 60,
                    display: 'grid',
                    gap: 8,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#262626' }}>Workspace Alerts</div>
                  <div style={{ fontSize: 12.5, padding: 8, borderRadius: 6, background: '#EDF4FF', color: '#0A2D78' }}>
                    {planId === 'premium'
                      ? 'AI OCR scanned Ranatech_Hardware_Receipt.jpg (₹42,480) — Ready for Review.'
                      : 'Upgrade to Premium to enable AI OCR automated bill scanning.'}
                  </div>
                  <div style={{ fontSize: 12.5, padding: 8, borderRadius: 6, background: '#FFF7E6', color: '#AD4E00' }}>
                    1 Overdue invoice (INV-0002) for New GNG Enterprises.
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar Menu */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((u) => !u)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 2,
                }}
              >
                <span style={{ fontSize: 13.5, fontWeight: 600, color: '#262626' }}>
                  Hi, {activeUser?.name || 'Demo'}
                </span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    backgroundColor: '#153E79',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  {(activeUser?.name || 'D').charAt(0).toUpperCase()}
                </span>
              </button>

              {userMenuOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 42,
                    width: 220,
                    background: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: 10,
                    boxShadow: '0 12px 28px rgba(0,0,0,0.14)',
                    padding: 6,
                    zIndex: 60,
                  }}
                >
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid #F0F2F5', marginBottom: 4 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{activeUser?.fullName}</div>
                    <div style={{ fontSize: 11.5, color: '#8C8C8C' }}>
                      {activeRoleId.toUpperCase()} • {currentPlan.name} Plan
                    </div>
                  </div>
                  {[
                    { icon: Home, label: 'Home', to: '/' },
                    { icon: Settings, label: 'Profile Settings', to: '/setting' },
                    { icon: Database, label: 'Data Management', to: '/data-management' },
                    { icon: CreditCard, label: 'Plans & Pricing', to: '/pricing' },
                    ...(canAccessModule('ai_ocr') ? [{ icon: ScanText, label: 'AI OCR Inbox', to: '/ai-ocr' }] : []),
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setUserMenuOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 10px',
                          borderRadius: 6,
                          fontSize: 13,
                          color: '#262626',
                        }}
                      >
                        <Icon size={15} color="#595959" /> {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    to="/signin"
                    onClick={() => setUserMenuOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 6,
                      fontSize: 13,
                      color: '#CF1322',
                      borderTop: '1px solid #F0F2F5',
                      marginTop: 4,
                    }}
                  >
                    <LogOut size={15} /> Logout
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main View Area */}
        <main style={{ flex: 1, padding: '24px' }}>{children}</main>
      </div>
    </div>
  );
}
