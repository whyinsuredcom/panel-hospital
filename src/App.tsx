import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/services/cashless-claim-assistance"
            element={<ServiceDetailPage serviceId="cashless" />}
          />
          <Route
            path="/services/reimbursement-claim-assistance"
            element={<ServiceDetailPage serviceId="reimbursement" />}
          />
          <Route
            path="/services/rejected-claim-resolution"
            element={<ServiceDetailPage serviceId="rejected" />}
          />
          <Route
            path="/services/short-settlement-resolution"
            element={<ServiceDetailPage serviceId="short-settlement" />}
          />
          <Route
            path="/services/grievance-escalation-assistance"
            element={<ServiceDetailPage serviceId="grievance" />}
          />
          <Route
            path="/services/legal-support-services"
            element={<ServiceDetailPage serviceId="legal" />}
          />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
