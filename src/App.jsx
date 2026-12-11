import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SeoHead from './components/SeoHead';
import { ScheduleCallModal, WatchDemoModal } from './components/Modals';
import { AppStateProvider } from './context/AppStateContext';
import AppShell from './components/app/AppShell';

// Public Pages
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import {
  SolopreneurPage,
  SmallBusinessPage,
  MidsizeBusinessPage,
  AccountantPage,
} from './pages/SolutionPages';
import PartnerPage from './pages/PartnerPage';
import FaqPage, { FAQ_ITEMS } from './pages/FaqPage';
import {
  ContactUsPage,
  TermsPage,
  PrivacyPolicyPage,
  ShippingDeliveryPage,
  CancellationRefundPage,
} from './pages/LegalAndContactPages';
import { SignInPage, SignUpPage, ForgotPasswordPage } from './pages/AuthPages';
import OnboardingPage from './pages/OnboardingPage';
import AppPreviewPage from './pages/AppPreviewPage';

// Internal Software Pages
import DashboardPage from './pages/app/DashboardPage';
import AiOcrPage from './pages/app/AiOcrPage';
import {
  ClientsPage,
  InvoicesPage,
  CreditNotesPage,
  EwayBillsPage,
  DeliveryChallansPage,
  PaymentsReceivedPage,
} from './pages/app/SalesPages';
import {
  VendorsPage,
  ExpensesPage,
  PurchaseOrdersPage,
  BillsPage,
  VendorCreditsPage,
  PaymentsMadePage,
} from './pages/app/PurchasesPages';
import {
  ContactCreatePage,
  DocumentLineFormPage,
  SimpleRecordCreatePage,
} from './pages/app/TransactionFormPage';
import {
  JournalReportPage,
  TrialBalanceReportPage,
  FinancialReportsPage,
  SalesReportPage,
  InventoryReportPage,
  ReceivablesReportPage,
  PaymentsReceivedReportPage,
  PayablesReportPage,
  PurchasesReportPage,
  TaxReportsPage,
} from './pages/app/ReportsPages';
import {
  TaxRatesPage,
  TaxExemptionsPage,
  DefaultTaxPreferencePage,
  GstSettingsPage,
} from './pages/app/TaxesPages';
import {
  ProductsPage,
  CategoriesPage,
  BrandsPage,
  ManufacturersPage,
  PharmaSaltsPage,
  PharmaMedicinesPage,
  PharmaBatchesPage,
  ProjectsPage,
  TasksPage,
  AccountsPage,
  StaffRolesPage,
} from './pages/app/ManagementPages';
import {
  OrganizationsPage,
  ProfileSettingsPage,
  DataManagementPage,
} from './pages/app/SettingsPages';

const INTERNAL_PREFIXES = [
  '/dashboard',
  '/ai-ocr',
  '/clients',
  '/invoices',
  '/creditnotes',
  '/eway-bills',
  '/delivery-challans',
  '/payments-received',
  '/vendors',
  '/expenses',
  '/purchase_order',
  '/bills',
  '/vendor-credits',
  '/payments_made',
  '/journal',
  '/trial-balance',
  '/business_overview',
  '/sales',
  '/inventory',
  '/receivables',
  '/payments_received',
  '/payable',
  '/purchases_expenses',
  '/taxes',
  '/tax_rates',
  '/tax_exemptions',
  '/default_preference',
  '/gst',
  '/Product',
  '/ProductCategories',
  '/ProductBrands',
  '/ProductManufacturers',
  '/PharmaSalts',
  '/PharmaMedicines',
  '/PharmaBatches',
  '/Project',
  '/Task',
  '/Accounts',
  '/Staff&Roles',
  '/organization-settings',
  '/setting',
  '/data-management',
];

function ScrollToHashOrTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function AppRouter() {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const location = useLocation();

  const isAuthPage = ['/signin', '/forgot-password'].includes(location.pathname);
  const isInternalApp = INTERNAL_PREFIXES.some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );

  const extraJsonLd = useMemo(() => {
    if (location.pathname !== '/faq') return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };
  }, [location.pathname]);

  const appRoutes = (
    <Routes>
      {/* Internal Authenticated Software Routes */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/ai-ocr" element={<AiOcrPage />} />

      {/* Sale */}
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/clients/create" element={<ContactCreatePage mode="client" />} />
      <Route path="/invoices" element={<InvoicesPage />} />
      <Route path="/invoices/create" element={<DocumentLineFormPage docType="invoice" />} />
      <Route path="/creditnotes" element={<CreditNotesPage />} />
      <Route path="/creditnotes/create" element={<DocumentLineFormPage docType="creditnote" />} />
      <Route path="/eway-bills" element={<EwayBillsPage />} />
      <Route path="/eway-bills/create" element={<SimpleRecordCreatePage kind="eway" />} />
      <Route path="/delivery-challans" element={<DeliveryChallansPage />} />
      <Route path="/delivery-challans/create" element={<DocumentLineFormPage docType="challan" />} />
      <Route path="/payments-received" element={<PaymentsReceivedPage />} />
      <Route path="/payments-received/create" element={<SimpleRecordCreatePage kind="payment_received" />} />

      {/* Purchases */}
      <Route path="/vendors" element={<VendorsPage />} />
      <Route path="/vendors/create" element={<ContactCreatePage mode="vendor" />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="/expenses/create" element={<SimpleRecordCreatePage kind="expense" />} />
      <Route path="/purchase_order" element={<PurchaseOrdersPage />} />
      <Route path="/purchase_order/create" element={<DocumentLineFormPage docType="po" />} />
      <Route path="/bills" element={<BillsPage />} />
      <Route path="/bills/create" element={<DocumentLineFormPage docType="bill" />} />
      <Route path="/vendor-credits" element={<VendorCreditsPage />} />
      <Route path="/vendor-credits/create" element={<DocumentLineFormPage docType="vendorcredit" />} />
      <Route path="/payments_made" element={<PaymentsMadePage />} />
      <Route path="/payments_made/create" element={<SimpleRecordCreatePage kind="payment_made" />} />

      {/* Reports */}
      <Route path="/journal" element={<JournalReportPage />} />
      <Route path="/trial-balance" element={<TrialBalanceReportPage />} />
      <Route path="/business_overview" element={<FinancialReportsPage />} />
      <Route path="/sales" element={<SalesReportPage />} />
      <Route path="/inventory" element={<InventoryReportPage />} />
      <Route path="/receivables" element={<ReceivablesReportPage />} />
      <Route path="/payments_received" element={<PaymentsReceivedReportPage />} />
      <Route path="/payable" element={<PayablesReportPage />} />
      <Route path="/purchases_expenses" element={<PurchasesReportPage />} />
      <Route path="/taxes" element={<TaxReportsPage />} />

      {/* Taxes */}
      <Route path="/tax_rates" element={<TaxRatesPage />} />
      <Route path="/tax_exemptions" element={<TaxExemptionsPage />} />
      <Route path="/default_preference" element={<DefaultTaxPreferencePage />} />
      <Route path="/gst" element={<GstSettingsPage />} />

      {/* Management & Settings */}
      <Route path="/Product" element={<ProductsPage />} />
      <Route path="/ProductCategories" element={<CategoriesPage />} />
      <Route path="/ProductBrands" element={<BrandsPage />} />
      <Route path="/ProductManufacturers" element={<ManufacturersPage />} />
      <Route path="/PharmaSalts" element={<PharmaSaltsPage />} />
      <Route path="/PharmaMedicines" element={<PharmaMedicinesPage />} />
      <Route path="/PharmaBatches" element={<PharmaBatchesPage />} />
      <Route path="/Project" element={<ProjectsPage />} />
      <Route path="/Task" element={<TasksPage />} />
      <Route path="/Accounts" element={<AccountsPage />} />
      <Route path="/Staff&Roles" element={<StaffRolesPage />} />
      <Route path="/organization-settings" element={<OrganizationsPage />} />
      <Route path="/setting" element={<ProfileSettingsPage />} />
      <Route path="/data-management" element={<DataManagementPage />} />

      {/* Public Marketing, Auth & Onboarding Routes */}
      <Route
        path="/"
        element={
          <HomePage
            onOpenWatchDemo={() => setDemoOpen(true)}
            onOpenSchedule={() => setScheduleOpen(true)}
          />
        }
      />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/solopreneur" element={<SolopreneurPage />} />
      <Route path="/smallBusiness" element={<SmallBusinessPage />} />
      <Route
        path="/midsizeBusiness"
        element={<MidsizeBusinessPage onOpenWatchDemo={() => setDemoOpen(true)} />}
      />
      <Route path="/accountant" element={<AccountantPage />} />
      <Route path="/partner" element={<PartnerPage />} />
      <Route path="/faq" element={<FaqPage onOpenWatchDemo={() => setDemoOpen(true)} />} />
      <Route path="/contact-us" element={<ContactUsPage />} />
      <Route path="/terms-and-conditions" element={<TermsPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/shipping-and-delivery" element={<ShippingDeliveryPage />} />
      <Route path="/cancellation-and-refund" element={<CancellationRefundPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/onboard" element={<OnboardingPage />} />
      <Route path="/app-preview" element={<AppPreviewPage />} />
      <Route
        path="*"
        element={
          <HomePage
            onOpenWatchDemo={() => setDemoOpen(true)}
            onOpenSchedule={() => setScheduleOpen(true)}
          />
        }
      />
    </Routes>
  );

  if (isInternalApp) {
    return (
      <>
        <SeoHead extraJsonLd={extraJsonLd} />
        <ScrollToHashOrTop />
        <AppShell>{appRoutes}</AppShell>
      </>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SeoHead extraJsonLd={extraJsonLd} />
      <ScrollToHashOrTop />
      <Navbar onOpenSchedule={() => setScheduleOpen(true)} />
      <main style={{ flex: 1 }}>{appRoutes}</main>
      {!isAuthPage && <Footer />}
      <ScheduleCallModal isOpen={scheduleOpen} onClose={() => setScheduleOpen(false)} />
      <WatchDemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppStateProvider>
        <AppRouter />
      </AppStateProvider>
    </BrowserRouter>
  );
}
