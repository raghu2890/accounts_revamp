/**
 * AFBEX Accounts Role-Based Access Control (RBAC) Configuration
 *
 * Architecture notes:
 * - Roles sit on the Company Membership record (NOT on the project Staff table).
 * - Owner is the subscription holder (cannot be deleted; sole authority for billing, plan changes, company deletion).
 * - Currently ONLY TWO team roles are active in the product UI: `admin` and `accountant`.
 * - The full 5-role structure (`admin`, `accountant`, `sales`, `purchase`, `viewer`) + custom role scaffolding
 *   is defined and ready for future activation via `isActive: true`.
 */

export const PERMISSION_LEVELS = {
  FULL: 'Full',
  VIEW: 'View',
  NONE: 'No',
};

export const PERMISSION_MODULES = [
  {
    key: 'sales_receivables',
    label: 'Customers, invoices, payments received',
    minPlan: 'free',
  },
  {
    key: 'sales_adjustments_dispatch',
    label: 'Credit notes, delivery challans, e-way bills',
    minPlan: 'standard',
  },
  {
    key: 'purchases_payables',
    label: 'Vendors, bills, expenses, purchase orders, payments made',
    minPlan: 'free',
  },
  {
    key: 'vendor_credits',
    label: 'Vendor credits',
    minPlan: 'standard',
  },
  {
    key: 'catalog_inventory_pharma',
    label: 'Products, inventory, pharma',
    minPlan: 'free',
  },
  {
    key: 'accounting_gst_reports',
    label: 'Journal, trial balance, P&L, balance sheet, cash flow, GST reports',
    minPlan: 'standard',
  },
  {
    key: 'tax_gst_settings',
    label: 'Tax rates and GST settings',
    minPlan: 'free',
  },
  {
    key: 'staff_projects_tasks',
    label: 'Staff, projects, tasks',
    minPlan: 'free',
  },
  {
    key: 'plan_billing_delete_company',
    label: 'Plan, billing, delete company',
    minPlan: 'free',
    ownerOnly: true,
  },
];

export const OWNER_DEFINITION = {
  id: 'owner',
  name: 'Owner',
  subtitle: 'Subscription Holder',
  description:
    'The subscription holder is not one of the team roles, cannot be deleted, and is the only person who can change plans, manage billing, or delete a company.',
  canBeDeleted: false,
  canSwitchRole: false,
  permissions: {
    sales_receivables: PERMISSION_LEVELS.FULL,
    sales_adjustments_dispatch: PERMISSION_LEVELS.FULL,
    purchases_payables: PERMISSION_LEVELS.FULL,
    vendor_credits: PERMISSION_LEVELS.FULL,
    catalog_inventory_pharma: PERMISSION_LEVELS.FULL,
    accounting_gst_reports: PERMISSION_LEVELS.FULL,
    tax_gst_settings: PERMISSION_LEVELS.FULL,
    staff_projects_tasks: PERMISSION_LEVELS.FULL,
    plan_billing_delete_company: PERMISSION_LEVELS.FULL,
  },
};

/**
 * Full 5-role structure ready in code; only `admin` and `accountant` have `isActive: true` for launch.
 */
export const ROLE_DEFINITIONS = [
  {
    id: 'admin',
    name: 'Admin',
    isActive: true,
    seatType: 'user_login',
    canSwitchToAdmin: true,
    badgeColor: '#0A2D78',
    summary:
      'Full operational & accounting access across sales, purchases, inventory, GST, and project staff — excluding billing and company deletion.',
    permissions: {
      sales_receivables: PERMISSION_LEVELS.FULL,
      sales_adjustments_dispatch: PERMISSION_LEVELS.FULL,
      purchases_payables: PERMISSION_LEVELS.FULL,
      vendor_credits: PERMISSION_LEVELS.FULL,
      catalog_inventory_pharma: PERMISSION_LEVELS.FULL,
      accounting_gst_reports: PERMISSION_LEVELS.FULL,
      tax_gst_settings: PERMISSION_LEVELS.FULL,
      staff_projects_tasks: PERMISSION_LEVELS.FULL,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  },
  {
    id: 'accountant',
    name: 'Accountant',
    isActive: true,
    seatType: 'accountant_seat_or_login',
    canSwitchToAdmin: false, // Dedicated accountant seat is locked to Accountant role
    badgeColor: '#0D773F',
    summary:
      'Full access to invoicing, bills, journals, financial statements, GST/TDS & tax settings; read-only on inventory/pharma; no staff/project or billing control.',
    permissions: {
      sales_receivables: PERMISSION_LEVELS.FULL,
      sales_adjustments_dispatch: PERMISSION_LEVELS.FULL,
      purchases_payables: PERMISSION_LEVELS.FULL,
      vendor_credits: PERMISSION_LEVELS.FULL,
      catalog_inventory_pharma: PERMISSION_LEVELS.VIEW,
      accounting_gst_reports: PERMISSION_LEVELS.FULL,
      tax_gst_settings: PERMISSION_LEVELS.FULL,
      staff_projects_tasks: PERMISSION_LEVELS.NONE,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  },
  {
    id: 'sales',
    name: 'Sales',
    isActive: false, // Future roadmap role — structure kept ready
    seatType: 'user_login',
    canSwitchToAdmin: false,
    badgeColor: '#1777FF',
    summary:
      'Full access to customers, invoices, credit notes, delivery challans, and e-way bills; view-only on vendors/bills and products.',
    permissions: {
      sales_receivables: PERMISSION_LEVELS.FULL,
      sales_adjustments_dispatch: PERMISSION_LEVELS.FULL,
      purchases_payables: PERMISSION_LEVELS.VIEW,
      vendor_credits: PERMISSION_LEVELS.NONE,
      catalog_inventory_pharma: PERMISSION_LEVELS.VIEW,
      accounting_gst_reports: PERMISSION_LEVELS.NONE,
      tax_gst_settings: PERMISSION_LEVELS.NONE,
      staff_projects_tasks: PERMISSION_LEVELS.NONE,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  },
  {
    id: 'purchase',
    name: 'Purchase',
    isActive: false, // Future roadmap role — structure kept ready
    seatType: 'user_login',
    canSwitchToAdmin: false,
    badgeColor: '#FDB437',
    summary:
      'Full access to vendors, bills, expenses, purchase orders, payments made, and vendor credits; view-only on customers and products.',
    permissions: {
      sales_receivables: PERMISSION_LEVELS.VIEW,
      sales_adjustments_dispatch: PERMISSION_LEVELS.NONE,
      purchases_payables: PERMISSION_LEVELS.FULL,
      vendor_credits: PERMISSION_LEVELS.FULL,
      catalog_inventory_pharma: PERMISSION_LEVELS.VIEW,
      accounting_gst_reports: PERMISSION_LEVELS.NONE,
      tax_gst_settings: PERMISSION_LEVELS.NONE,
      staff_projects_tasks: PERMISSION_LEVELS.NONE,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  },
  {
    id: 'viewer',
    name: 'Viewer',
    isActive: false, // Future roadmap role — structure kept ready
    seatType: 'user_login',
    canSwitchToAdmin: false,
    badgeColor: '#595959',
    summary:
      'Read-only access across sales, purchases, inventory, and financial/GST reports; cannot modify tax settings, staff, or billing.',
    permissions: {
      sales_receivables: PERMISSION_LEVELS.VIEW,
      sales_adjustments_dispatch: PERMISSION_LEVELS.VIEW,
      purchases_payables: PERMISSION_LEVELS.VIEW,
      vendor_credits: PERMISSION_LEVELS.VIEW,
      catalog_inventory_pharma: PERMISSION_LEVELS.VIEW,
      accounting_gst_reports: PERMISSION_LEVELS.VIEW,
      tax_gst_settings: PERMISSION_LEVELS.NONE,
      staff_projects_tasks: PERMISSION_LEVELS.NONE,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  },
];

/**
 * Custom role factory ready for future Premium custom-role builder
 */
export function createCustomRoleTemplate({ name, permissions }) {
  return {
    id: `custom_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
    name,
    isActive: false,
    isCustom: true,
    seatType: 'user_login',
    canSwitchToAdmin: false,
    permissions: {
      ...ROLE_DEFINITIONS.find((r) => r.id === 'viewer').permissions,
      ...permissions,
      plan_billing_delete_company: PERMISSION_LEVELS.NONE,
    },
  };
}

export function getActiveRoles(planId = 'premium') {
  return ROLE_DEFINITIONS.filter((role) => {
    if (!role.isActive) return false;
    if (planId === 'free') return false;
    if (planId === 'standard' && role.id === 'admin') return false;
    return true;
  });
}

export function getAllRoles() {
  return ROLE_DEFINITIONS;
}

export function hasModulePermission(roleId, moduleKey, requiredLevel = PERMISSION_LEVELS.VIEW) {
  if (roleId === 'owner') return true;
  const role = ROLE_DEFINITIONS.find((r) => r.id === roleId);
  if (!role || !role.isActive) return false;
  const actual = role.permissions[moduleKey] || PERMISSION_LEVELS.NONE;
  if (requiredLevel === PERMISSION_LEVELS.FULL) {
    return actual === PERMISSION_LEVELS.FULL;
  }
  return actual === PERMISSION_LEVELS.FULL || actual === PERMISSION_LEVELS.VIEW;
}
