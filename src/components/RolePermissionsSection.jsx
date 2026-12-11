import React, { useState } from 'react';
import { Shield, CheckCircle2, Eye, MinusCircle, Info, Lock } from 'lucide-react';
import {
  OWNER_DEFINITION,
  PERMISSION_LEVELS,
  PERMISSION_MODULES,
  getActiveRoles,
  getAllRoles,
} from '../config/roles';

function PermissionPill({ level }) {
  if (level === PERMISSION_LEVELS.FULL) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          padding: '4px 10px',
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 700,
          backgroundColor: '#E8FFCC',
          color: '#0D773F',
        }}
      >
        <CheckCircle2 size={13} /> Full
      </span>
    );
  }
  if (level === PERMISSION_LEVELS.VIEW) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          padding: '4px 10px',
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 700,
          backgroundColor: '#E6F4FF',
          color: '#0958D9',
        }}
      >
        <Eye size={13} /> View
      </span>
    );
  }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '4px 10px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        backgroundColor: '#F3F4F6',
        color: '#8C8C8C',
      }}
    >
      <MinusCircle size={13} /> No
    </span>
  );
}

export default function RolePermissionsSection({ compact = false }) {
  const [showFutureSchema, setShowFutureSchema] = useState(false);
  const activeRoles = getActiveRoles('premium'); // Admin and Accountant
  const allRoles = getAllRoles(); // Admin, Accountant, Sales, Purchase, Viewer
  const displayedRoles = showFutureSchema ? allRoles : activeRoles;

  return (
    <div>
      {/* Owner + Active Role Cards */}
      <div
        className="grid-3-col"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 18,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #0A2D78',
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 17, color: '#0A2D78' }}>{OWNER_DEFINITION.name}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 999,
                backgroundColor: '#E7F1FF',
                color: '#0A2D78',
              }}
            >
              Subscription Holder
            </span>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: '#595959', lineHeight: 1.55 }}>
            {OWNER_DEFINITION.description}
          </p>
        </div>

        {activeRoles.map((role) => (
          <div
            key={role.id}
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #C0DAFF',
              borderRadius: 14,
              padding: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 17, color: '#262626', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Shield size={16} color={role.badgeColor} /> {role.name}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: 999,
                  backgroundColor: role.id === 'accountant' ? '#E8FFCC' : '#E6F4FF',
                  color: role.id === 'accountant' ? '#0D773F' : '#0958D9',
                }}
              >
                Active Role
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: '#595959', lineHeight: 1.55 }}>{role.summary}</p>
            {role.id === 'accountant' && (
              <div
                style={{
                  marginTop: 10,
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#0D773F',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Lock size={12} /> 2 Accountant seats in Standard • 4 Accountant seats in Premium (locked to Accountant)
              </div>
            )}
            {role.id === 'admin' && (
              <div
                style={{
                  marginTop: 10,
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#0A2D78',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Shield size={12} /> 1 Admin seat included in Premium (Owner + 1 Admin + 4 Accountants)
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Controls Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: '12px 16px',
          borderRadius: 12,
          backgroundColor: '#EDF4FF',
          border: '1px solid #C0DAFF',
          marginBottom: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#262626' }}>
          <Info size={16} color="#1777FF" style={{ flexShrink: 0 }} />
          <span>
            <strong>2 Active Company Roles (Admin &amp; Accountant):</strong> Roles sit on the Company Membership
            record (not the project Staff table). Full means create, edit, and delete; View means read-only.
          </span>
        </div>

        {!compact && (
          <button
            type="button"
            onClick={() => setShowFutureSchema((prev) => !prev)}
            style={{
              border: '1px solid #1777FF',
              background: showFutureSchema ? '#1777FF' : '#FFFFFF',
              color: showFutureSchema ? '#FFFFFF' : '#1777FF',
              fontSize: 12,
              fontWeight: 700,
              padding: '6px 12px',
              borderRadius: 999,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {showFutureSchema ? 'Showing All 5 Code-Ready Roles' : 'Preview Future Role Schema (5 Roles)'}
          </button>
        )}
      </div>

      {/* Matrix Table */}
      <div
        style={{
          overflowX: 'auto',
          background: '#FFFFFF',
          borderRadius: 14,
          border: '1px solid #C0DAFF',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
          <thead>
            <tr style={{ backgroundColor: '#12376B', color: '#FFFFFF', textAlign: 'left' }}>
              <th style={{ padding: '14px 16px', fontSize: 13.5, fontWeight: 600 }}>Module / Capability</th>
              <th style={{ padding: '14px 12px', fontSize: 13, fontWeight: 600, textAlign: 'center' }}>
                Owner
                <div style={{ fontSize: 11, fontWeight: 400, color: '#D3E3F5' }}>Holder</div>
              </th>
              {displayedRoles.map((role) => (
                <th key={role.id} style={{ padding: '14px 12px', fontSize: 13, fontWeight: 600, textAlign: 'center' }}>
                  {role.name}
                  <div style={{ fontSize: 11, fontWeight: 400, color: role.isActive ? '#95EFBF' : '#FFD6A5' }}>
                    {role.isActive ? 'Active' : 'Future Ready'}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSION_MODULES.map((mod, idx) => (
              <tr
                key={mod.key}
                style={{
                  backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFB',
                  borderTop: '1px solid #EDF2F7',
                }}
              >
                <td style={{ padding: '12px 16px', fontSize: 13.5, fontWeight: 500, color: '#262626' }}>
                  {mod.label}
                  {mod.minPlan === 'standard' && (
                    <span
                      style={{
                        marginLeft: 8,
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        backgroundColor: '#E8FFCC',
                        color: '#0D773F',
                      }}
                    >
                      Standard+
                    </span>
                  )}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <PermissionPill level={OWNER_DEFINITION.permissions[mod.key]} />
                </td>
                {displayedRoles.map((role) => (
                  <td
                    key={role.id}
                    style={{
                      padding: '12px',
                      textAlign: 'center',
                      opacity: role.isActive ? 1 : 0.72,
                    }}
                  >
                    <PermissionPill level={role.permissions[mod.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
