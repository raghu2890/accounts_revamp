import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock,
  ArrowLeft,
  Plus,
  Download,
  Search,
  Eye,
  Trash2,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  FileSpreadsheet,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { PERMISSION_LEVELS } from '../../config/roles';

export function FeatureLockedCard({
  title,
  requiredPlan = 'standard',
  description,
  apiEnforced = true,
}) {
  const { switchPlan, currentPlan } = useAppState();
  const isPremiumReq = requiredPlan === 'premium';

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: '44px 28px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.06)',
        border: '1.5px dashed #1677FF',
        textAlign: 'center',
        maxWidth: 760,
        margin: '16px auto',
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          backgroundColor: isPremiumReq ? '#0A2D78' : '#0D773F',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}
      >
        {isPremiumReq ? <Sparkles size={26} /> : <Lock size={26} />}
      </div>

      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: isPremiumReq ? '#0A2D78' : '#0D773F',
          letterSpacing: 0.7,
          marginBottom: 6,
        }}
      >
        CURRENT PLAN: {currentPlan.name.toUpperCase()} • {requiredPlan.toUpperCase()} FEATURE GATE
      </div>

      <h2 style={{ fontSize: 24, fontWeight: 700, color: '#262626', margin: '0 0 10px' }}>
        {title || `Upgrade to ${isPremiumReq ? 'Premium' : 'Standard'} to use this feature`}
      </h2>

      <p style={{ fontSize: 14.5, color: '#595959', maxWidth: 560, margin: '0 auto 22px', lineHeight: 1.6 }}>
        {description ||
          (isPremiumReq
            ? 'This capability requires the Premium plan (₹1,499/mo billed annually), which unlocks 3 companies, Owner + 1 Admin + 4 Accountants, 10,000 docs/module, and AI OCR.'
            : 'Please upgrade to the Standard plan (₹699/mo billed annually) to unlock Credit Notes, Vendor Credits, E-Way Bills, Delivery Challans, Journal, Financial Statements, and full GST & TDS reports.')}
      </p>

      {apiEnforced && (
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#E6F4FF',
            color: '#0958D9',
            fontSize: 12,
            fontWeight: 600,
            padding: '5px 12px',
            borderRadius: 999,
            marginBottom: 20,
          }}
        >
          Enforced at both UI and backend API routes
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => switchPlan(requiredPlan)}
          style={{
            backgroundColor: isPremiumReq ? '#0A2D78' : '#0D773F',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: 6,
            padding: '10px 20px',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          Preview with {isPremiumReq ? 'Premium (₹1,499/mo)' : 'Standard (₹699/mo)'} <ArrowRight size={15} />
        </button>
        <Link
          to="/pricing"
          style={{
            backgroundColor: '#FFFFFF',
            color: '#1677FF',
            border: '1px solid #1677FF',
            borderRadius: 6,
            padding: '10px 18px',
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Compare All Plans
        </Link>
      </div>
    </div>
  );
}

export function RoleRestrictedCard({ moduleName, allowedRolesText = 'Owner and Admin only' }) {
  const { activeRoleId, activeUser, switchPlan } = useAppState();
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: '40px 28px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        border: '1.5px solid #FFCCC7',
        textAlign: 'center',
        maxWidth: 680,
        margin: '16px auto',
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          backgroundColor: '#FFF2F0',
          color: '#CF1322',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 14,
        }}
      >
        <ShieldAlert size={26} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 8px' }}>
        Access Restricted for {activeRoleId.toUpperCase()} ({activeUser?.fullName})
      </h2>
      <p style={{ fontSize: 14.5, color: '#595959', maxWidth: 520, margin: '0 auto 18px', lineHeight: 1.6 }}>
        <strong>{moduleName}</strong> is restricted to <strong>{allowedRolesText}</strong>. Use the Role &amp; User switcher in the top header to inspect Owner or Admin access.
      </p>
      <Link
        to="/dashboard"
        style={{
          display: 'inline-block',
          backgroundColor: '#1677FF',
          color: '#FFFFFF',
          borderRadius: 6,
          padding: '9px 18px',
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        Back to {activeRoleId.toUpperCase()} Dashboard
      </Link>
    </div>
  );
}

export function StatusBadge({ status }) {
  const s = String(status || 'Active').toLowerCase();
  let bg = '#E6F4FF';
  let color = '#0958D9';

  if (['paid', 'active', 'generated', 'delivered', 'billed', 'closed', 'completed', 'posted to bills'].includes(s)) {
    bg = '#E8FFCC';
    color = '#0D773F';
  } else if (['overdue', 'void', 'cancelled', 'not generated'].includes(s)) {
    bg = '#FFF2F0';
    color = '#CF1322';
  } else if (['draft', 'unbilled', 'partially paid', 'issued', 'ready for review'].includes(s)) {
    bg = '#FFF7E6';
    color = '#AD4E00';
  }

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        backgroundColor: bg,
        color,
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </span>
  );
}

export function exportRowsToCsv(filename, columns, rows) {
  const header = columns.map((c) => `"${c.label}"`).join(',');
  const body = rows
    .map((r) =>
      columns
        .map((c) => `"${String(r[c.key] ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\n');
  const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function EntityListPage({
  title,
  subtitle,
  createPath,
  createLabel = '+ New',
  statusOptions = ['All'],
  statusKey = 'status',
  columns,
  rows,
  permModuleKey,
  onDelete,
  onStatusAction,
  extraActions,
  quotaUsed,
  quotaCap,
}) {
  const navigate = useNavigate();
  const { getRolePermission } = useAppState();
  const [statusFilter, setStatusFilter] = useState(statusOptions[0] || 'All');
  const [search, setSearch] = useState('');
  const [selectedRow, setSelectedRow] = useState(null);

  const permLevel = permModuleKey ? getRolePermission(permModuleKey) : PERMISSION_LEVELS.FULL;
  const isReadOnly = permLevel === PERMISSION_LEVELS.VIEW;

  const filtered = rows.filter((r) => {
    const matchesStatus =
      statusFilter.startsWith('All') ||
      String(r[statusKey] || '').toLowerCase() === statusFilter.toLowerCase();
    const matchesSearch =
      !search ||
      Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        padding: '20px 24px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    >
      {/* Top Toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            style={{
              background: '#FAFAFB',
              border: '1px solid #E5E7EB',
              borderRadius: 6,
              width: 34,
              height: 34,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#262626',
            }}
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: 0 }}>{title}</h1>
              {isReadOnly && (
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: '2px 9px',
                    borderRadius: 999,
                    backgroundColor: '#E6F4FF',
                    color: '#0958D9',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Eye size={12} /> View-Only (Accountant)
                </span>
              )}
            </div>
            {subtitle && <div style={{ fontSize: 13, color: '#8C8C8C', marginTop: 2 }}>{subtitle}</div>}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {typeof quotaUsed === 'number' && typeof quotaCap === 'number' && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                backgroundColor: '#F3FBF6',
                color: '#0D773F',
                border: '1px solid #BCE8CB',
                padding: '6px 10px',
                borderRadius: 6,
              }}
            >
              {quotaCap - quotaUsed} of {quotaCap.toLocaleString('en-IN')} remaining
            </span>
          )}

          {extraActions}

          <button
            type="button"
            onClick={() => exportRowsToCsv(title.toLowerCase().replace(/\s+/g, '_'), columns, filtered)}
            style={{
              backgroundColor: '#E6F4FF',
              color: '#0958D9',
              border: '1px solid #C0DAFF',
              borderRadius: 6,
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: 13.5,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Download size={15} /> Export
          </button>

          {createPath && !isReadOnly && (
            <Link
              to={createPath}
              style={{
                backgroundColor: '#1677FF',
                color: '#FFFFFF',
                borderRadius: 6,
                padding: '8px 16px',
                fontWeight: 700,
                fontSize: 13.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Plus size={16} /> {createLabel}
            </Link>
          )}
        </div>
      </div>

      {/* Filter + Search Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {statusOptions.length > 1 && (
            <select
              aria-label="Filter by status"
              className="form-input"
              style={{ width: 210 }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
        </div>

        <div style={{ position: 'relative', width: 260, maxWidth: '100%' }}>
          <Search
            size={15}
            color="#8C8C8C"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="form-input"
            style={{ paddingLeft: 32 }}
            placeholder={`Search ${title.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table or Empty State */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '52px 20px', border: '1px dashed #D9D9D9', borderRadius: 8 }}>
          <FileSpreadsheet size={44} color="#1677FF" style={{ margin: '0 auto 12px', opacity: 0.75 }} />
          <div style={{ fontSize: 16, fontWeight: 600, color: '#262626', marginBottom: 6 }}>
            No {title.toLowerCase()} found for this filter.
          </div>
          <div style={{ fontSize: 13.5, color: '#8C8C8C', marginBottom: 18 }}>
            Create and manage your {title.toLowerCase()}, all in one place.
          </div>
          {createPath && !isReadOnly && (
            <Link
              to={createPath}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#1677FF',
                color: '#FFFFFF',
                borderRadius: 6,
                padding: '9px 18px',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              <Plus size={16} /> {createLabel}
            </Link>
          )}
        </div>
      ) : (
        <div style={{ overflowX: 'auto', border: '1px solid #EDF2F7', borderRadius: 8 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
            <thead>
              <tr style={{ backgroundColor: '#153E79', color: '#FFFFFF', textAlign: 'left' }}>
                {columns.map((col) => (
                  <th key={col.key} style={{ padding: '12px 14px', fontSize: 13, fontWeight: 600 }}>
                    {col.label}
                  </th>
                ))}
                <th style={{ padding: '12px 14px', fontSize: 13, fontWeight: 600, textAlign: 'right' }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  style={{
                    backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB',
                    borderTop: '1px solid #EDF2F7',
                  }}
                >
                  {columns.map((col) => (
                    <td key={col.key} style={{ padding: '11px 14px', fontSize: 13.5, color: '#262626' }}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  <td style={{ padding: '11px 14px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => setSelectedRow(row)}
                        title="View Details"
                        style={{
                          background: '#E6F4FF',
                          color: '#0958D9',
                          border: 'none',
                          borderRadius: 5,
                          padding: '5px 9px',
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        View
                      </button>
                      {!isReadOnly && onStatusAction && (
                        <button
                          type="button"
                          onClick={() => onStatusAction(row)}
                          style={{
                            background: '#E8FFCC',
                            color: '#0D773F',
                            border: 'none',
                            borderRadius: 5,
                            padding: '5px 9px',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {onStatusAction.label || 'Update'}
                        </button>
                      )}
                      {!isReadOnly && onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(row.id)}
                          aria-label="Delete row"
                          style={{
                            background: '#FFF2F0',
                            color: '#CF1322',
                            border: 'none',
                            borderRadius: 5,
                            padding: '5px 7px',
                            cursor: 'pointer',
                            display: 'inline-flex',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Drawer / Modal */}
      {selectedRow && (
        <div className="modal-backdrop" onClick={() => setSelectedRow(null)}>
          <div className="modal-card" style={{ maxWidth: 560, padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: '#153E79' }}>
                {title} Record Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedRow(null)}
                style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#595959' }}
              >
                ✕
              </button>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {columns.map((c) => (
                <div
                  key={c.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    background: '#FAFAFB',
                    borderRadius: 6,
                    fontSize: 13.5,
                  }}
                >
                  <span style={{ color: '#8C8C8C', fontWeight: 600 }}>{c.label}</span>
                  <span style={{ color: '#262626', fontWeight: 600 }}>
                    {c.render ? c.render(selectedRow) : String(selectedRow[c.key] ?? '—')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
