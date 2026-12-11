/**
 * Finalized AFBEX Accounts Plans, Limits, and Feature Gates
 * User & Role Breakdown:
 * - Free: Owner only
 * - Standard: Owner + 2 Accountant seats
 * - Premium: Owner + 1 Admin + 4 Accountants (+ AI OCR + 3 Companies)
 */

export const BILLING_CYCLES = {
  ANNUAL: 'annual',
  MONTHLY: 'monthly',
};

export const CURRENCIES = {
  INR: 'INR',
  USD: 'USD',
};

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Free Forever accounting software for solopreneurs and micro businesses.',
    badge: null,
    highlightColor: '#262626',
    buttonVariant: 'default',
    ctaLabel: 'Activate Free Plan',
    ctaPath: '/signup?plan_preference=free',
    pricing: {
      INR: {
        annualMonthlyEquivalent: 0,
        monthly: 0,
        annualTotal: 0,
        symbol: '₹',
        taxNote: 'Free Forever • No Credit Card Needed',
      },
      USD: {
        annualMonthlyEquivalent: 0,
        monthly: 0,
        annualTotal: 0,
        symbol: '$',
        taxNote: 'Free Forever • No Credit Card Needed',
      },
    },
    limits: {
      companies: 1,
      ownerCount: 1,
      adminCount: 0,
      accountantCount: 0,
      totalUsers: 1,
      loginsLabel: 'Owner only (1 user)',
      extraLoginPriceINR: null,
      extraLoginLabel: 'Not available',
      accountantSeatsPerCompany: 0,
      accountantSeatLabel: 'No accountant seats',
      rolesLabel: 'Owner only',
      documentsCap: 1000,
      documentsLabel: '1,000 each of invoices, bills, expenses & POs',
      currencyLabel: 'INR (₹) only',
      aiOcr: false,
    },
    highlights: [
      '1 Company • Owner only (INR only)',
      'Up to 1,000 each: Invoices, Bills, Expenses & POs',
      'Customers, Vendors, Payments & Inventory',
      'Products, Projects, Tasks & Pharma modules',
      'Tax-rate & GST settings setup',
      'Dashboard, Sales, Purchase, Inventory & Aging reports',
    ],
    lockedHighlights: [
      'Accountant seats (2 in Standard, 4 in Premium) & Admin role (Premium)',
      'Credit Notes & Vendor Credits',
      'Journal, Trial Balance, P&L, Balance Sheet & Cash Flow',
      'GST & TDS Reports, E-Way Bills, Delivery Challans & AI OCR',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'Complete GST accounting, full financial statements, and Accountant collaboration.',
    badge: 'Most Popular',
    highlightColor: '#0D773F',
    buttonVariant: 'featured',
    ctaLabel: 'Start My Free Trial',
    ctaPath: '/signup?plan_preference=standard',
    pricing: {
      INR: {
        annualMonthlyEquivalent: 699,
        monthly: 799,
        annualTotal: 8388,
        symbol: '₹',
        taxNote: '+18% GST • Billed annually',
        monthlyTaxNote: '+18% GST • Billed monthly',
      },
      USD: {
        annualMonthlyEquivalent: 14.99,
        monthly: 19.99,
        annualTotal: 179.88,
        symbol: '$',
        taxNote: '+ Taxes • Billed annually',
        monthlyTaxNote: '+ Taxes • Billed monthly',
      },
    },
    limits: {
      companies: 1,
      ownerCount: 1,
      adminCount: 0,
      accountantCount: 2,
      totalUsers: 3,
      loginsLabel: 'Owner + 2 Accountant seats',
      extraLoginPriceINR: 150,
      extraLoginLabel: '₹150 / user / month (annual)',
      accountantSeatsPerCompany: 2,
      accountantSeatLabel: '2 Accountant seats included',
      rolesLabel: 'Owner + Accountant (2 seats)',
      documentsCap: 3000,
      documentsLabel: '3,000 each of invoices, bills, expenses & POs',
      currencyLabel: 'Any currency (Multi-currency)',
      aiOcr: false,
    },
    highlights: [
      'Everything in Free, plus 3,000 docs per module',
      '1 Company • Owner + 2 Accountant Seats',
      'Credit Notes, Vendor Credits, E-Way Bills & Delivery Challans',
      'Journal, Trial Balance, P&L, Balance Sheet & Cash Flow',
      'Full GST & TDS Compliance Reports',
      'Multi-currency invoicing & Accountant role access',
    ],
    lockedHighlights: [
      '1 Admin + 4 Accountant seats (Premium)',
      'Multi-company workspace (up to 3 companies)',
      'AI OCR smart invoice & bill extraction',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Multi-company scale, Owner + 1 Admin + 4 Accountants, and AI OCR automation.',
    badge: 'AI OCR Included',
    highlightColor: '#0A2D78',
    buttonVariant: 'premium',
    ctaLabel: 'Start Premium Trial',
    ctaPath: '/signup?plan_preference=premium',
    pricing: {
      INR: {
        annualMonthlyEquivalent: 1499,
        monthly: 1799,
        annualTotal: 17988,
        symbol: '₹',
        taxNote: '+18% GST • Billed annually',
        monthlyTaxNote: '+18% GST • Billed monthly',
      },
      USD: {
        annualMonthlyEquivalent: 29,
        monthly: 35,
        annualTotal: 348,
        symbol: '$',
        taxNote: '+ Taxes • Billed annually',
        monthlyTaxNote: '+ Taxes • Billed monthly',
      },
    },
    limits: {
      companies: 3,
      ownerCount: 1,
      adminCount: 1,
      accountantCount: 4,
      totalUsers: 6,
      loginsLabel: 'Owner + 1 Admin + 4 Accountants',
      extraLoginPriceINR: 150,
      extraLoginLabel: '₹150 / user / month (annual)',
      accountantSeatsPerCompany: 4,
      accountantSeatLabel: '1 Admin + 4 Accountant seats',
      rolesLabel: 'Owner + 1 Admin + 4 Accountants (RBAC ready)',
      documentsCap: 10000,
      documentsLabel: '10,000 each of invoices, bills, expenses & POs',
      currencyLabel: 'Any currency (Multi-currency)',
      aiOcr: true,
    },
    highlights: [
      'Everything in Standard, across up to 3 Companies',
      'AI OCR — Automated bill, receipt & GSTIN scanning',
      'Owner + 1 Admin + 4 Accountant Seats',
      '10,000 documents each (Invoices, Bills, Expenses, POs)',
      'Full Accounts, GST/TDS, E-Way Bills & Delivery Challans',
      'Admin & Accountant roles + full 5-role RBAC ready',
    ],
    lockedHighlights: [],
  },
];

export const CUSTOM_ENTERPRISE = {
  id: 'custom',
  name: 'Custom',
  badge: 'Enterprise Quote',
  title: 'Need 4+ companies, SSO, or custom integrations?',
  description:
    'Custom plans are tailored for multi-entity groups requiring a fourth company slot, custom user/role counts, SAML/OIDC SSO, or bespoke ERP integrations.',
  ctaLabel: 'Contact Us',
  ctaPath: '/faq#contactform',
  highlights: [
    '4+ Companies & Custom Entity Limits',
    'Enterprise SSO & Custom Security Policies',
    'Custom API & ERP Integrations',
    'Dedicated Account Manager & SLA',
  ],
};

export const COMPARISON_ROWS = [
  { label: 'India Price (Annual / Month)', free: '₹0', standard: '₹699 / mo', premium: '₹1,499 / mo' },
  { label: 'India Price (Monthly)', free: '₹0', standard: '₹799 / mo', premium: '₹1,799 / mo' },
  { label: 'International Price (Annual)', free: '$0', standard: '$14.99 / mo', premium: '$29 / mo' },
  { label: 'Companies Included', free: '1 Company', standard: '1 Company', premium: '3 Companies' },
  { label: 'Users & Roles Breakdown', free: 'Owner only', standard: 'Owner + 2 Accountants', premium: 'Owner + 1 Admin + 4 Accountants' },
  { label: 'Admin Role Seats', free: '0', standard: '0', premium: '1 Admin' },
  { label: 'Accountant Role Seats', free: '0', standard: '2 Accountants', premium: '4 Accountants' },
  { label: 'Extra User Add-on', free: '—', standard: '₹150 / user / mo (annual)', premium: '₹150 / user / mo (annual)' },
  { label: 'Document Cap (Invoices, Bills, Expenses, POs)', free: '1,000 each', standard: '3,000 each', premium: '10,000 each' },
  { label: 'Currencies', free: 'INR (₹) only', standard: 'Any currency', premium: 'Any currency' },
  { label: 'AI OCR (Bill & Invoice Scanning)', free: false, standard: false, premium: true },
  { label: 'Customers, Vendors, Payments, Inventory, Pharma, Projects & Tasks', free: true, standard: true, premium: true },
  { label: 'Tax-Rate & GST Settings Screens', free: true, standard: true, premium: true },
  { label: 'Basic Reports (Dashboard, Sales, Purchase, Inventory, Aging)', free: true, standard: true, premium: true },
  { label: 'Credit Notes & Vendor Credits', free: false, standard: true, premium: true },
  { label: 'E-Way Bills & Delivery Challans (API + UI gated)', free: false, standard: true, premium: true },
  { label: 'Journal, Trial Balance, P&L, Balance Sheet & Cash Flow', free: false, standard: true, premium: true },
  { label: 'Full GST & TDS Reports', free: false, standard: true, premium: true },
];

/**
 * Plan gate helper matching backend API enforcement rules
 */
export const FEATURE_GATES = {
  customers_invoices_payments: ['free', 'standard', 'premium'],
  vendors_bills_expenses_po: ['free', 'standard', 'premium'],
  products_inventory_pharma: ['free', 'standard', 'premium'],
  projects_tasks: ['free', 'standard', 'premium'],
  basic_reports_aging: ['free', 'standard', 'premium'],
  tax_gst_settings: ['free', 'standard', 'premium'],
  credit_notes: ['standard', 'premium'],
  vendor_credits: ['standard', 'premium'],
  eway_bills: ['standard', 'premium'],
  delivery_challans: ['standard', 'premium'],
  journal_ledgers: ['standard', 'premium'],
  financial_statements: ['standard', 'premium'],
  gst_tds_reports: ['standard', 'premium'],
  foreign_currency: ['standard', 'premium'],
  accountant_seats: ['standard', 'premium'],
  admin_role: ['premium'],
  team_roles_accountant_seat: ['standard', 'premium'],
  multi_company: ['premium'],
  ai_ocr: ['premium'],
};

export function isFeatureAllowed(planId, featureKey) {
  const allowedPlans = FEATURE_GATES[featureKey] || [];
  return allowedPlans.includes(planId);
}

export function getPlanById(planId) {
  return PLANS.find((p) => p.id === planId) || PLANS[0];
}
