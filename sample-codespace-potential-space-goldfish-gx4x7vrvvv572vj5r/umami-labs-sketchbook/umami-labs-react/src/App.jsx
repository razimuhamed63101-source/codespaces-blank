import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScrollProgress, useMagnet } from './components/fx';

import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Approach from './pages/Approach';
import Journey from './pages/Journey';
import Industries from './pages/Industries';
import Manufacturing from './pages/Manufacturing';
import Marketing from './pages/Marketing';
import Navigator from './pages/Navigator';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

const Admin = lazy(() => import('./admin/Admin'));

function SiteLayout() {
  useMagnet();
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="page-shell">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={null}><Admin /></Suspense>} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/navigator" element={<Navigator />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
