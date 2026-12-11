/**
 * Route-level SEO metadata, Open Graph tags, and JSON-LD structured data for Google ranking.
 */

export const SITE_URL = 'https://accounts.afbex.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/hero.png`;

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AFBEX Accounts',
  legalName: 'Afucent Technologies Private Limited',
  url: SITE_URL,
  logo: `${SITE_URL}/assets/Afbex_accounts.png`,
  email: 'afucent@gmail.com',
  telephone: '+91-9321800758',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4TH FLOOR NEW JANPATH 9-A ASHOK MARG, Lucknow G.P.O.',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226001',
    addressCountry: 'IN',
  },
};

export const SOFTWARE_APP_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AFBEX Accounts',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Cloud',
  url: SITE_URL,
  description:
    'Cloud-based GST invoicing, billing, inventory, financial accounting, and AI OCR software for Indian and global businesses.',
  provider: {
    '@type': 'Organization',
    name: 'Afucent Technologies Private Limited',
  },
  offers: [
    {
      '@type': 'Offer',
      name: 'Free Plan',
      price: '0',
      priceCurrency: 'INR',
      description: '1 company, Owner only, INR only, 1,000 invoices, bills, expenses & POs.',
    },
    {
      '@type': 'Offer',
      name: 'Standard Plan (Annual)',
      price: '699',
      priceCurrency: 'INR',
      description:
        '1 company, Owner + 2 Accountant seats, 3,000 docs cap, full GST/TDS reports, E-Way bills & delivery challans.',
    },
    {
      '@type': 'Offer',
      name: 'Premium Plan (Annual)',
      price: '1499',
      priceCurrency: 'INR',
      description:
        'Up to 3 companies, Owner + 1 Admin + 4 Accountants, 10,000 docs cap, and AI OCR smart bill & invoice scanning.',
    },
  ],
};

export const ROUTE_SEO = {
  '/': {
    title: 'AFBEX Accounts | GST Billing, Cloud Accounting & AI OCR Software India',
    description:
      'Streamline GST invoicing, bills, inventory, E-Way bills, P&L, Balance Sheet, and AI OCR bill scanning. Start Free (₹0) or choose Standard (₹699/mo) and Premium (₹1,499/mo).',
    keywords:
      'GST billing software India, cloud accounting software, AI OCR invoice scanning, Zoho Books alternative India, E-Way bill software, AFBEX Accounts',
  },
  '/pricing': {
    title: 'Pricing Plans | Free ₹0, Standard ₹699/mo & Premium ₹1,499/mo with AI OCR — AFBEX Accounts',
    description:
      'Transparent GST accounting pricing: Free (₹0, Owner only), Standard (₹699/mo annual, Owner + 2 Accountant seats, GST/TDS & E-Way bills), Premium (₹1,499/mo annual, Owner + 1 Admin + 4 Accountants, 3 companies, 10,000 docs, AI OCR).',
    keywords:
      'AFBEX Accounts pricing, GST software pricing India, accounting software with AI OCR, multi-company accounting pricing',
  },
  '/solopreneur': {
    title: 'Accounting & Free Invoicing Software for Solopreneurs | AFBEX Accounts',
    description:
      'Free forever INR invoicing, vendor bills, expenses, and receivables aging for Indian solopreneurs and freelancers. Upgrade to Standard at ₹699/mo for GST & P&L reports.',
    keywords: 'solopreneur invoicing software India, free billing software freelancers, INR invoice generator',
  },
  '/smallBusiness': {
    title: 'GST Accounting & E-Way Bill Software for Small Business | AFBEX Accounts',
    description:
      'Complete GST & TDS compliance, Credit Notes, E-Way Bills, Delivery Challans, P&L, Balance Sheet, and Admin + Accountant roles for small businesses at ₹699/mo.',
    keywords: 'small business accounting software India, GST TDS reporting software, e-way bill delivery challan software',
  },
  '/midsizeBusiness': {
    title: 'Multi-Company Accounting & AI OCR Software for Mid-Size Business | AFBEX Accounts',
    description:
      'Manage up to 3 companies, 10,000 documents per module, 5 logins per company, dedicated Accountant seats, and automated AI OCR bill scanning at ₹1,499/mo.',
    keywords: 'multi-company accounting software India, AI OCR bill scanning accounting, midsize business ERP billing',
  },
  '/accountant': {
    title: 'Accountant & CA Collaboration Portal | Dedicated Accountant Seat — AFBEX Accounts',
    description:
      'Dedicated Accountant seat that does not consume a client login. Full access to Journals, Trial Balance, P&L, Balance Sheet, Cash Flow, and GST/TDS reports.',
    keywords: 'CA accounting software India, accountant collaboration portal, GST filing software for accountants',
  },
  '/partner': {
    title: 'Partner With AFBEX Accounts | CA & Business Accounting Partner Program',
    description:
      'Join the AFBEX Accounts Partner Program. Deliver GST compliance, dedicated Accountant seats, and AI OCR automation to your clients with priority partner support.',
    keywords: 'accounting software partner program India, CA partner program AFBEX',
  },
  '/faq': {
    title: 'Frequently Asked Questions | Plans, Roles, AI OCR & GST — AFBEX Accounts',
    description:
      'Answers on Free, Standard, Premium & Custom plans, 1k/3k/10k document limits, AI OCR bill scanning, Admin & Accountant roles, and billing cycles.',
    keywords: 'AFBEX Accounts FAQ, GST software document limits, accountant seat rules',
  },
  '/signup': {
    title: 'Start Free Trial & Create Account | AFBEX Accounts',
    description:
      'Create your AFBEX Accounts workspace in seconds. Choose Free Forever (₹0), Standard (₹699/mo), or Premium with AI OCR (₹1,499/mo) with instant guided onboarding.',
    keywords: 'AFBEX Accounts signup, free GST billing signup, accounting software free trial India',
  },
  '/onboard': {
    title: 'Company Setup & Workspace Onboarding | AFBEX Accounts',
    description:
      'Set up your company profile, GSTIN, plan modules, AI OCR preferences, and Admin & Accountant team seats in 4 guided steps.',
    keywords: 'AFBEX Accounts onboarding, GST company setup wizard',
  },
  '/app-preview': {
    title: 'Interactive Product Tour | Plan Gates, AI OCR & Admin/Accountant Roles — AFBEX Accounts',
    description:
      'Explore live Free, Standard, and Premium plan gates, E-Way bill API enforcement, AI OCR bill extraction, and Owner/Admin/Accountant permissions.',
    keywords: 'accounting software demo, AI OCR invoice demo, role-based accounting permissions',
  },
  '/contact-us': {
    title: 'Contact Us | Afucent Technologies Pvt. Ltd. — AFBEX Accounts',
    description:
      'Reach Afucent Technologies Private Limited (AFBEX Accounts) in Lucknow for product support, Custom enterprise quotes, and billing help.',
    keywords: 'AFBEX Accounts contact, Afucent Technologies Lucknow',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | AFBEX Accounts',
    description: 'Terms and Conditions governing subscriptions, plans, roles, and usage of AFBEX Accounts.',
    keywords: 'AFBEX Accounts terms and conditions',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | AFBEX Accounts',
    description: 'How Afucent Technologies Private Limited protects accounting data, GST records, and AI OCR uploads.',
    keywords: 'AFBEX Accounts privacy policy',
  },
  '/shipping-and-delivery': {
    title: 'Shipping and Delivery Policy | AFBEX Accounts',
    description: 'Instant cloud SaaS provisioning and digital delivery policy for AFBEX Accounts.',
    keywords: 'AFBEX Accounts digital delivery policy',
  },
  '/cancellation-and-refund': {
    title: 'Cancellation & Refund Policy | AFBEX Accounts',
    description: 'Subscription cancellation and refund eligibility terms for AFBEX Accounts plans.',
    keywords: 'AFBEX Accounts cancellation refund policy',
  },
  '/signin': {
    title: 'Sign In | AFBEX Accounts',
    description: 'Sign in to your AFBEX Accounts cloud billing and GST accounting workspace.',
    keywords: 'AFBEX Accounts login, sign in',
    robots: 'noindex, follow',
  },
  '/forgot-password': {
    title: 'Reset Password | AFBEX Accounts',
    description: 'Recover access to your AFBEX Accounts account.',
    keywords: 'AFBEX Accounts password reset',
    robots: 'noindex, follow',
  },
};
