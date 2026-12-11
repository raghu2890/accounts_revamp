import React, { createContext, useContext, useState, useMemo } from 'react';
import { PLANS, isFeatureAllowed } from '../config/plans';
import { getActiveRoles, hasModulePermission, PERMISSION_LEVELS } from '../config/roles';

const AppStateContext = createContext(null);

const INITIAL_COMPANIES = [
  {
    id: 'comp-1',
    orgId: '296509441823',
    name: 'DEMO',
    legalName: 'Demo Enterprises Pvt. Ltd.',
    type: 'BUSINESS',
    country: 'India',
    state: 'Uttar Pradesh',
    currency: 'INR',
    symbol: '₹',
    gstin: '09AABCD1234E1Z2',
    gstRegistered: true,
    gstType: 'Registered Regular',
    msmeRegistered: true,
    email: 'demoo@gmail.com',
    phone: '+91 9321800758',
    address: '4th Floor New Janpath 9-A Ashok Marg, Lucknow 226001',
    createdAt: '12/10/2026',
    isDefault: true,
  },
  {
    id: 'comp-2',
    orgId: '296509449104',
    name: 'AFBEX Pharma',
    legalName: 'AFBEX Pharma & Formulations LLP',
    type: 'BUSINESS',
    country: 'India',
    state: 'Maharashtra',
    currency: 'INR',
    symbol: '₹',
    gstin: '27AABFA9988C1Z9',
    gstRegistered: true,
    gstType: 'Registered Regular',
    msmeRegistered: true,
    email: 'pharma@afbex.com',
    phone: '+91 9820112233',
    address: 'Andheri East Industrial Estate, Mumbai 400069',
    createdAt: '12/10/2026',
    isDefault: false,
  },
  {
    id: 'comp-3',
    orgId: '296509451772',
    name: 'AFBEX Global',
    legalName: 'AFBEX Global Exports LLC',
    type: 'BUSINESS',
    country: 'United States',
    state: 'Delaware',
    currency: 'USD',
    symbol: '$',
    gstin: '',
    gstRegistered: false,
    gstType: 'Export / International',
    msmeRegistered: false,
    email: 'exports@afbex.com',
    phone: '+1 415 555 0198',
    address: '800 N King Street, Wilmington, DE 19801',
    createdAt: '12/10/2026',
    isDefault: false,
  },
];

const INITIAL_USERS = [
  { id: 'u-owner', name: 'Demo', fullName: 'Demo Owner', email: 'demoo@gmail.com', role: 'owner', companyId: 'comp-1', minPlan: 'free' },
  { id: 'u-admin', name: 'Riya', fullName: 'Riya Verma', email: 'riya.admin@demo.in', role: 'admin', companyId: 'comp-1', minPlan: 'premium' },
  { id: 'u-acct-1', name: 'CA Vikram', fullName: 'CA Vikram Mehta', email: 'vikram.ca@firm.in', role: 'accountant', companyId: 'comp-1', minPlan: 'standard' },
  { id: 'u-acct-2', name: 'Ananya', fullName: 'Ananya Rao', email: 'ananya.ca@firm.in', role: 'accountant', companyId: 'comp-1', minPlan: 'standard' },
  { id: 'u-acct-3', name: 'Rohan', fullName: 'Rohan Kapoor', email: 'rohan.ca@firm.in', role: 'accountant', companyId: 'comp-1', minPlan: 'premium' },
  { id: 'u-acct-4', name: 'Meera', fullName: 'Meera Iyer', email: 'meera.ca@firm.in', role: 'accountant', companyId: 'comp-1', minPlan: 'premium' },
];

const INITIAL_CLIENTS = [
  { id: 'c-1', companyId: 'comp-1', fullName: 'A Z Solutions', companyName: 'A Z Solutions Pvt Ltd', email: 'billing@azsolutions.in', phone: '+91 9811022334', gstin: '07AABCA4412D1Z4', receivables: 84500, unusedCredits: 5000, status: 'Active', type: 'Business', terms: 15 },
  { id: 'c-2', companyId: 'comp-1', fullName: 'New GNG Enterprises', companyName: 'New GNG Enterprises', email: 'accounts@newgng.com', phone: '+91 9871122445', gstin: '09AABCN7721E1Z1', receivables: 124000, unusedCredits: 0, status: 'Overdue', type: 'Business', terms: 30 },
  { id: 'c-3', companyId: 'comp-1', fullName: 'Ventura Logistics', companyName: 'Ventura Logistics India', email: 'ap@venturalogistics.in', phone: '+91 9910033445', gstin: '27AABCV8832F1Z8', receivables: 40000, unusedCredits: 0, status: 'Active', type: 'Business', terms: 15 },
  { id: 'c-4', companyId: 'comp-2', fullName: 'MedCare Clinics', companyName: 'MedCare Health Pvt Ltd', email: 'procurement@medcare.in', phone: '+91 9822334455', gstin: '27AABCM1122G1Z3', receivables: 192000, unusedCredits: 0, status: 'Active', type: 'Business', terms: 30 },
  { id: 'c-5', companyId: 'comp-3', fullName: 'Northstar Tech', companyName: 'Northstar Systems Inc.', email: 'ap@northstartech.io', phone: '+1 650 555 0144', gstin: '', receivables: 6400, unusedCredits: 0, status: 'Active', type: 'Business', terms: 30 },
];

const INITIAL_INVOICES = [
  { id: 'inv-1', companyId: 'comp-1', date: '2026-12-01', number: 'INV-0001', orderNumber: 'SO-101', customerId: 'c-1', customerName: 'A Z Solutions', dueDate: '2026-12-16', amount: 84500, balance: 84500, status: 'Unpaid', taxAmount: 12890 },
  { id: 'inv-2', companyId: 'comp-1', date: '2026-11-10', number: 'INV-0002', orderNumber: 'SO-098', customerId: 'c-2', customerName: 'New GNG Enterprises', dueDate: '2026-11-25', amount: 124000, balance: 124000, status: 'Overdue', taxAmount: 18915 },
  { id: 'inv-3', companyId: 'comp-1', date: '2026-11-28', number: 'INV-0003', orderNumber: 'SO-100', customerId: 'c-3', customerName: 'Ventura Logistics', dueDate: '2026-12-13', amount: 118000, balance: 40000, status: 'Partially paid', taxAmount: 18000 },
  { id: 'inv-4', companyId: 'comp-1', date: '2026-10-18', number: 'INV-0004', orderNumber: 'SO-089', customerId: 'c-1', customerName: 'A Z Solutions', dueDate: '2026-11-02', amount: 59000, balance: 0, status: 'Paid', taxAmount: 9000 },
  { id: 'inv-5', companyId: 'comp-2', date: '2026-12-03', number: 'PH-INV-011', orderNumber: 'PSO-42', customerId: 'c-4', customerName: 'MedCare Clinics', dueDate: '2027-01-02', amount: 192000, balance: 192000, status: 'Unpaid', taxAmount: 20571 },
  { id: 'inv-6', companyId: 'comp-3', date: '2026-12-04', number: 'EXP-104', orderNumber: 'PO-US-9', customerId: 'c-5', customerName: 'Northstar Tech', dueDate: '2027-01-03', amount: 6400, balance: 6400, status: 'Open', taxAmount: 0 },
];

const INITIAL_CREDIT_NOTES = [
  { id: 'cn-1', companyId: 'comp-1', date: '2026-12-02', number: 'CN-0001', reference: 'RET-11', customerName: 'A Z Solutions', invoiceNumber: 'INV-0004', amount: 5000, balance: 5000, status: 'Open' },
];

const INITIAL_EWAY_BILLS = [
  { id: 'ewb-1', companyId: 'comp-1', date: '2026-12-01', transaction: 'INV-0001', customerName: 'A Z Solutions', customerGstin: '07AABCA4412D1Z4', ewayNumber: '341009887123', total: 84500, status: 'Generated', distanceKm: 420, mode: 'Road' },
  { id: 'ewb-2', companyId: 'comp-1', date: '2026-12-06', transaction: 'INV-0003', customerName: 'Ventura Logistics', customerGstin: '27AABCV8832F1Z8', ewayNumber: '—', total: 118000, status: 'Not Generated', distanceKm: 180, mode: 'Road' },
];

const INITIAL_DELIVERY_CHALLANS = [
  { id: 'dc-1', companyId: 'comp-1', date: '2026-12-01', number: 'DC-0001', reference: 'REF-88', customerName: 'A Z Solutions', amount: 84500, status: 'Delivered', invoiceStatus: 'Invoiced' },
];

const INITIAL_PAYMENTS_RECEIVED = [
  { id: 'pr-1', companyId: 'comp-1', date: '2026-11-29', number: 'PR-0001', reference: 'UTR998123', customerName: 'Ventura Logistics', invoiceNumber: 'INV-0003', mode: 'Bank Transfer / NEFT', depositTo: 'HDFC Current Account', amount: 78000 },
  { id: 'pr-2', companyId: 'comp-1', date: '2026-10-30', number: 'PR-0002', reference: 'UPI-55210', customerName: 'A Z Solutions', invoiceNumber: 'INV-0004', mode: 'UPI', depositTo: 'HDFC Current Account', amount: 59000 },
];

const INITIAL_VENDORS = [
  { id: 'v-1', companyId: 'comp-1', fullName: 'Apex Supplies', companyName: 'Apex Supplies Pvt Ltd', email: 'sales@apexsupplies.in', phone: '+91 9818001122', gstin: '09AABCA1234F1Z5', payables: 28320, unusedCredits: 0, status: 'Active', terms: 15 },
  { id: 'v-2', companyId: 'comp-1', fullName: 'Ranatech Components', companyName: 'Ranatech Industrial LLP', email: 'billing@ranatech.in', phone: '+91 9811122233', gstin: '09AABCR3344H1Z7', payables: 85880, unusedCredits: 2500, status: 'Active', terms: 30 },
  { id: 'v-3', companyId: 'comp-2', fullName: 'BioSynth Labs', companyName: 'BioSynth Formulations Ltd', email: 'orders@biosynth.in', phone: '+91 9820445566', gstin: '24AABCB6677K1Z2', payables: 64000, unusedCredits: 0, status: 'Active', terms: 30 },
];

const INITIAL_EXPENSES = [
  { id: 'exp-1', companyId: 'comp-1', date: '2026-12-03', accountName: 'IT and Internet Expenses', reference: 'AWS-DEC26', vendorName: 'Apex Supplies', paidThrough: 'HDFC Current Account', customerName: '—', amount: 14500, status: 'Non Billable' },
  { id: 'exp-2', companyId: 'comp-1', date: '2026-11-26', accountName: 'Office Supplies', reference: 'OFF-312', vendorName: 'Ranatech Components', paidThrough: 'Petty Cash', customerName: 'A Z Solutions', amount: 6400, status: 'Unbilled' },
  { id: 'exp-3', companyId: 'comp-1', date: '2026-11-18', accountName: 'Logistics & Freight', reference: 'FRT-219', vendorName: 'Ventura Logistics', paidThrough: 'HDFC Current Account', customerName: 'New GNG Enterprises', amount: 18200, status: 'Invoiced' },
];

const INITIAL_PURCHASE_ORDERS = [
  { id: 'po-1', companyId: 'comp-1', date: '2026-11-25', number: 'PO-0001', reference: 'REQ-44', vendorName: 'Apex Supplies', amount: 28320, status: 'Billed', deliveryDate: '2026-12-02' },
  { id: 'po-2', companyId: 'comp-1', date: '2026-12-05', number: 'PO-0002', reference: 'REQ-51', vendorName: 'Ranatech Components', amount: 85880, status: 'Issued', deliveryDate: '2026-12-18' },
];

const INITIAL_BILLS = [
  { id: 'b-1', companyId: 'comp-1', date: '2026-12-02', number: 'BILL-0001', poNumber: 'PO-0001', vendorName: 'Apex Supplies', amount: 28320, balanceDue: 28320, status: 'Unpaid', dueDate: '2026-12-17', source: 'AI OCR' },
  { id: 'b-2', companyId: 'comp-1', date: '2026-11-01', number: 'BILL-0002', poNumber: 'PO-0000', vendorName: 'Ranatech Components', amount: 85880, balanceDue: 85880, status: 'Overdue', dueDate: '2026-12-01', source: 'Manual' },
];

const INITIAL_VENDOR_CREDITS = [
  { id: 'vc-1', companyId: 'comp-1', date: '2026-11-28', number: 'VC-0001', reference: 'DMG-09', vendorName: 'Ranatech Components', amount: 2500, balance: 2500, status: 'Open' },
];

const INITIAL_PAYMENTS_MADE = [
  { id: 'pm-1', companyId: 'comp-1', date: '2026-11-19', number: 'PM-0001', reference: 'NEFT-7712', vendorName: 'Apex Supplies', billNumber: 'BILL-0000', mode: 'Bank Transfer', amount: 34000 },
];

const INITIAL_PRODUCTS = [
  { id: 'prod-1', companyId: 'comp-1', type: 'Goods', name: 'Enterprise Cloud Gateway Router', category: 'Networking Hardware', brand: 'NetCore', manufacturer: 'Ranatech Mfg', price: 14500, cost: 10200, description: 'Dual-WAN GST-invoiced enterprise router', qty: 42, hsn: '85176290', status: 'Active', taxRate: '18%' },
  { id: 'prod-2', companyId: 'comp-1', type: 'Services', name: 'Annual ERP Implementation & GST Setup', category: 'Consulting', brand: 'AFBEX', manufacturer: 'Afucent Tech', price: 25000, cost: 8000, description: 'Full GST & financial setup service', qty: 999, hsn: '998314', status: 'Active', taxRate: '18%' },
  { id: 'prod-3', companyId: 'comp-2', type: 'Goods', name: 'Azithro-500 Strip (10 Tabs)', category: 'Antibiotics', brand: 'AFBEX Care', manufacturer: 'BioSynth Labs', price: 118, cost: 74, description: 'Schedule H1 oral tablet pack', qty: 1850, hsn: '30042099', status: 'Active', taxRate: '12%' },
];

const INITIAL_PROJECTS = [
  { id: 'prj-1', companyId: 'comp-1', name: 'Q4 GST Automation Rollout', customerName: 'A Z Solutions', costBudget: 45000, revenueBudget: 120000, budgetType: 'Fixed Cost', totalTasks: 4, status: 'Active' },
  { id: 'prj-2', companyId: 'comp-1', name: 'Warehouse Barcode Integration', customerName: 'Ventura Logistics', costBudget: 62000, revenueBudget: 150000, budgetType: 'Time & Material', totalTasks: 6, status: 'Active' },
];

const INITIAL_TASKS = [
  { id: 'tsk-1', companyId: 'comp-1', name: 'GSTR-1 Reconciliation Script', project: 'Q4 GST Automation Rollout', rate: 1800, description: 'Automate outward supply mismatch checks' },
  { id: 'tsk-2', companyId: 'comp-1', name: 'E-Way Bill API Mapping', project: 'Warehouse Barcode Integration', rate: 2200, description: 'Connect dispatch challans with E-Way Bill Part B' },
];

const INITIAL_ACCOUNTS = [
  { id: 'acc-1', name: 'Inventory Asset', type: 'Asset', subcategory: 'Stock', description: 'Account for keeping track of inventory', debit: 428400, credit: 0, isSystem: true },
  { id: 'acc-2', name: 'Account Receivable', type: 'Asset', subcategory: 'Account Receivable', description: 'Account for keeping track of customer payments', debit: 248500, credit: 0, isSystem: true },
  { id: 'acc-3', name: 'TCS Receivable', type: 'Asset', subcategory: 'Other Current Asset', description: 'Account for keeping track of TCS amount', debit: 4200, credit: 0, isSystem: true },
  { id: 'acc-4', name: 'TDS Receivable', type: 'Asset', subcategory: 'Other Current Asset', description: 'Account for keeping track of TDS amount', debit: 12500, credit: 0, isSystem: true },
  { id: 'acc-5', name: 'Input Tax Credit (CGST/SGST/IGST)', type: 'Asset', subcategory: 'Other Current Asset', description: 'Account for keeping track of input tax credit', debit: 24600, credit: 0, isSystem: true },
  { id: 'acc-6', name: 'HDFC Current Account', type: 'Asset', subcategory: 'Bank', description: 'Primary operating business bank account', debit: 584200, credit: 0, isSystem: false },
  { id: 'acc-7', name: 'Petty Cash', type: 'Asset', subcategory: 'Cash', description: 'On-hand petty cash register', debit: 18500, credit: 0, isSystem: true },
  { id: 'acc-8', name: 'Cost of Goods Sold', type: 'Expenses', subcategory: 'COGS', description: 'Direct inventory cost on sold goods', debit: 184000, credit: 0, isSystem: true },
  { id: 'acc-9', name: 'IT and Internet Expenses', type: 'Expenses', subcategory: 'Operating Expense', description: 'Cloud hosting, SaaS, and broadband', debit: 44500, credit: 0, isSystem: false },
  { id: 'acc-10', name: 'Account Payable', type: 'Liability', subcategory: 'Account Payable', description: 'Pending vendor bills and payables', debit: 0, credit: 114200, isSystem: true },
  { id: 'acc-11', name: 'Output GST Payable', type: 'Liability', subcategory: 'Other Current Liability', description: 'Collected CGST, SGST, and IGST payable', debit: 0, credit: 49805, isSystem: true },
  { id: 'acc-12', name: 'Owner Capital Equity', type: 'Equity', subcategory: 'Owner Equity', description: 'Initial owner investment & retained earnings', debit: 0, credit: 950000, isSystem: true },
  { id: 'acc-13', name: 'Sales Revenue', type: 'Income', subcategory: 'Operating Income', description: 'Gross taxable product & service revenue', debit: 0, credit: 385500, isSystem: true },
];

const INITIAL_TAX_RATES = [
  { id: 'tx-1', name: 'GST 0%', rate: 0, category: 'Tax', type: 'GST', status: 'Active' },
  { id: 'tx-2', name: 'CGST 2.5%', rate: 2.5, category: 'Tax', type: 'CGST', status: 'Active' },
  { id: 'tx-3', name: 'SGST 2.5%', rate: 2.5, category: 'Tax', type: 'SGST', status: 'Active' },
  { id: 'tx-4', name: 'GST 5% (Intra)', rate: 5, category: 'Tax Group', type: 'GST', status: 'CGST 2.5% + SGST 2.5%' },
  { id: 'tx-5', name: 'CGST 9%', rate: 9, category: 'Tax', type: 'CGST', status: 'Active' },
  { id: 'tx-6', name: 'SGST 9%', rate: 9, category: 'Tax', type: 'SGST', status: 'Active' },
  { id: 'tx-7', name: 'GST 18% (Intra)', rate: 18, category: 'Tax Group', type: 'GST', status: 'CGST 9% + SGST 9%' },
  { id: 'tx-8', name: 'IGST 18%', rate: 18, category: 'Tax', type: 'IGST', status: 'Active' },
  { id: 'tx-9', name: 'GST 28% (Intra)', rate: 28, category: 'Tax Group', type: 'GST', status: 'CGST 14% + SGST 14%' },
];

const INITIAL_AI_OCR_QUEUE = [
  {
    id: 'ocr-1',
    fileName: 'Apex_Supplies_Dec2026_Bill.pdf',
    uploadedAt: '2026-12-10 10:15 AM',
    vendorName: 'Apex Supplies',
    gstin: '09AABCA1234F1Z5',
    billNumber: 'INV-2026-884',
    billDate: '2026-12-02',
    subtotal: 24000,
    gstAmount: 4320,
    total: 28320,
    confidence: 99.1,
    status: 'Posted to Bills',
    items: [
      { name: 'Enterprise Cloud Gateway Router', hsn: '85176290', qty: 2, rate: 12000, tax: '18%' },
    ],
  },
  {
    id: 'ocr-2',
    fileName: 'Ranatech_Hardware_Receipt.jpg',
    uploadedAt: '2026-12-10 11:05 AM',
    vendorName: 'Ranatech Components',
    gstin: '09AABCR3344H1Z7',
    billNumber: 'RT-9921',
    billDate: '2026-12-08',
    subtotal: 36000,
    gstAmount: 6480,
    total: 42480,
    confidence: 97.6,
    status: 'Ready for Review',
    items: [
      { name: 'Industrial Rack Switch 24-Port', hsn: '85176290', qty: 3, rate: 12000, tax: '18%' },
    ],
  },
];

export function AppStateProvider({ children }) {
  const [planId, setPlanId] = useState('standard'); // Default matches demoo@gmail.com Standard plan
  const [activeCompanyId, setActiveCompanyId] = useState('comp-1');
  const [activeUserId, setActiveUserId] = useState('u-owner');

  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [creditNotes, setCreditNotes] = useState(INITIAL_CREDIT_NOTES);
  const [ewayBills, setEwayBills] = useState(INITIAL_EWAY_BILLS);
  const [deliveryChallans, setDeliveryChallans] = useState(INITIAL_DELIVERY_CHALLANS);
  const [paymentsReceived, setPaymentsReceived] = useState(INITIAL_PAYMENTS_RECEIVED);
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_PURCHASE_ORDERS);
  const [bills, setBills] = useState(INITIAL_BILLS);
  const [vendorCredits, setVendorCredits] = useState(INITIAL_VENDOR_CREDITS);
  const [paymentsMade, setPaymentsMade] = useState(INITIAL_PAYMENTS_MADE);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState([
    { id: 'cat-1', name: 'Networking Hardware', parent: '—' },
    { id: 'cat-2', name: 'Consulting', parent: '—' },
    { id: 'cat-3', name: 'Antibiotics', parent: 'Pharma' },
  ]);
  const [brands, setBrands] = useState([
    { id: 'br-1', name: 'NetCore' },
    { id: 'br-2', name: 'AFBEX' },
    { id: 'br-3', name: 'AFBEX Care' },
  ]);
  const [manufacturers, setManufacturers] = useState([
    { id: 'mfg-1', name: 'Ranatech Mfg' },
    { id: 'mfg-2', name: 'Afucent Tech' },
    { id: 'mfg-3', name: 'BioSynth Labs' },
  ]);
  const [pharmaSalts, setPharmaSalts] = useState([
    { id: 'ps-1', name: 'Azithromycin IP 500mg', category: 'Macrolide', schedule: 'H1' },
    { id: 'ps-2', name: 'Paracetamol IP 650mg', category: 'Analgesic', schedule: 'OTC' },
  ]);
  const [pharmaMedicines, setPharmaMedicines] = useState([
    { id: 'pm-1', name: 'Azithro-500', salt: 'Azithromycin IP 500mg', mrp: 118, stock: 1850 },
    { id: 'pm-2', name: 'Dolocare-650', salt: 'Paracetamol IP 650mg', mrp: 32, stock: 4200 },
  ]);
  const [pharmaBatches, setPharmaBatches] = useState([
    { id: 'pb-1', medicine: 'Azithro-500', batchNo: 'AZ26-09B', expiry: '2027-08-31', qty: 1850, mrp: 118 },
    { id: 'pb-2', medicine: 'Dolocare-650', batchNo: 'DL26-14A', expiry: '2027-03-15', qty: 4200, mrp: 32 },
  ]);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [taxRates, setTaxRates] = useState(INITIAL_TAX_RATES);
  const [taxExemptions, setTaxExemptions] = useState([
    { id: 'te-1', reason: 'SEZ Export Zero-Rated Supply', associatedWith: 'Customer', description: 'Supply under LUT without IGST' },
  ]);
  const [defaultTaxPref, setDefaultTaxPref] = useState({ intraState: 'GST 18% (Intra)', interState: 'IGST 18%' });
  const [aiOcrQueue, setAiOcrQueue] = useState(INITIAL_AI_OCR_QUEUE);
  const [backups, setBackups] = useState([
    { id: 'bk-1', created: '2026-12-10 08:30 AM', status: 'Completed', expires: '2027-01-09', size: '4.2 MB' },
    { id: 'bk-2', created: '2026-12-03 08:30 AM', status: 'Completed', expires: '2027-01-02', size: '3.9 MB' },
  ]);

  const currentPlan = useMemo(() => PLANS.find((p) => p.id === planId) || PLANS[1], [planId]);

  // Visible companies capped by plan (Free: 1, Standard: 1, Premium: 3)
  const visibleCompanies = useMemo(
    () => companies.slice(0, currentPlan.limits.companies),
    [companies, currentPlan.limits.companies]
  );

  const activeCompany = useMemo(
    () => visibleCompanies.find((c) => c.id === activeCompanyId) || visibleCompanies[0],
    [visibleCompanies, activeCompanyId]
  );

  // Visible team users allowed on active plan:
  // Free: Owner only
  // Standard: Owner + up to 2 Accountants
  // Premium: Owner + 1 Admin + up to 4 Accountants
  const planUsers = useMemo(() => {
    const owner = users.find((u) => u.role === 'owner');
    if (planId === 'free') return owner ? [owner] : [];
    const admins = planId === 'premium' ? users.filter((u) => u.role === 'admin').slice(0, currentPlan.limits.adminCount) : [];
    const accountants = users.filter((u) => u.role === 'accountant').slice(0, currentPlan.limits.accountantCount);
    return [owner, ...admins, ...accountants].filter(Boolean);
  }, [users, planId, currentPlan]);

  const activeUser = useMemo(
    () => planUsers.find((u) => u.id === activeUserId) || planUsers[0],
    [planUsers, activeUserId]
  );

  const activeRoleId = activeUser?.role || 'owner';

  const switchPlan = (nextPlanId) => {
    setPlanId(nextPlanId);
    const nextPlan = PLANS.find((p) => p.id === nextPlanId) || PLANS[0];
    if (nextPlan.limits.companies === 1) {
      setActiveCompanyId(companies[0].id);
    }
    if (nextPlanId === 'free') {
      setActiveUserId('u-owner');
    } else if (nextPlanId === 'standard' && activeRoleId === 'admin') {
      setActiveUserId('u-owner');
    }
  };

  const canAccessModule = (featureKey) => isFeatureAllowed(planId, featureKey);

  const getRolePermission = (permModuleKey) => {
    if (activeRoleId === 'owner') return PERMISSION_LEVELS.FULL;
    if (hasModulePermission(activeRoleId, permModuleKey, PERMISSION_LEVELS.FULL)) return PERMISSION_LEVELS.FULL;
    if (hasModulePermission(activeRoleId, permModuleKey, PERMISSION_LEVELS.VIEW)) return PERMISSION_LEVELS.VIEW;
    return PERMISSION_LEVELS.NONE;
  };

  // Company-filtered selectors
  const companyClients = clients.filter((x) => x.companyId === activeCompany.id);
  const companyInvoices = invoices.filter((x) => x.companyId === activeCompany.id);
  const companyCreditNotes = creditNotes.filter((x) => x.companyId === activeCompany.id);
  const companyEwayBills = ewayBills.filter((x) => x.companyId === activeCompany.id);
  const companyDeliveryChallans = deliveryChallans.filter((x) => x.companyId === activeCompany.id);
  const companyPaymentsReceived = paymentsReceived.filter((x) => x.companyId === activeCompany.id);
  const companyVendors = vendors.filter((x) => x.companyId === activeCompany.id);
  const companyExpenses = expenses.filter((x) => x.companyId === activeCompany.id);
  const companyPurchaseOrders = purchaseOrders.filter((x) => x.companyId === activeCompany.id);
  const companyBills = bills.filter((x) => x.companyId === activeCompany.id);
  const companyVendorCredits = vendorCredits.filter((x) => x.companyId === activeCompany.id);
  const companyPaymentsMade = paymentsMade.filter((x) => x.companyId === activeCompany.id);
  const companyProducts = products.filter((x) => x.companyId === activeCompany.id);
  const companyProjects = projects.filter((x) => x.companyId === activeCompany.id);
  const companyTasks = tasks.filter((x) => x.companyId === activeCompany.id);

  // Live Document Quotas
  const quotas = {
    cap: currentPlan.limits.documentsCap,
    invoicesUsed: companyInvoices.length,
    billsUsed: companyBills.length,
    expensesUsed: companyExpenses.length,
    posUsed: companyPurchaseOrders.length,
  };

  // Format currency according to active company (Free enforces INR only)
  const formatMoney = (val) => {
    const num = Number(val || 0);
    const sym = planId === 'free' ? '₹' : activeCompany.symbol || '₹';
    const locale = sym === '₹' ? 'en-IN' : 'en-US';
    return `${sym}${num.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const value = {
    planId,
    currentPlan,
    switchPlan,
    companies,
    setCompanies,
    visibleCompanies,
    activeCompany,
    setActiveCompanyId,
    users,
    setUsers,
    planUsers,
    activeUser,
    setActiveUserId,
    activeRoleId,
    activeRoleOptions: getActiveRoles(planId),
    canAccessModule,
    getRolePermission,
    formatMoney,
    quotas,
    // Collections & updaters
    clients, setClients, companyClients,
    invoices, setInvoices, companyInvoices,
    creditNotes, setCreditNotes, companyCreditNotes,
    ewayBills, setEwayBills, companyEwayBills,
    deliveryChallans, setDeliveryChallans, companyDeliveryChallans,
    paymentsReceived, setPaymentsReceived, companyPaymentsReceived,
    vendors, setVendors, companyVendors,
    expenses, setExpenses, companyExpenses,
    purchaseOrders, setPurchaseOrders, companyPurchaseOrders,
    bills, setBills, companyBills,
    vendorCredits, setVendorCredits, companyVendorCredits,
    paymentsMade, setPaymentsMade, companyPaymentsMade,
    products, setProducts, companyProducts,
    categories, setCategories,
    brands, setBrands,
    manufacturers, setManufacturers,
    pharmaSalts, setPharmaSalts,
    pharmaMedicines, setPharmaMedicines,
    pharmaBatches, setPharmaBatches,
    projects, setProjects, companyProjects,
    tasks, setTasks, companyTasks,
    accounts, setAccounts,
    taxRates, setTaxRates,
    taxExemptions, setTaxExemptions,
    defaultTaxPref, setDefaultTaxPref,
    aiOcrQueue, setAiOcrQueue,
    backups, setBackups,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
