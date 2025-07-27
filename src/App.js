import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import FAQ from './pages/FAQ';
import HowToOrder from './pages/HowToOrder';
import ReturnPolicy from './pages/ReturnPolicy';
import PaymentOptions from './pages/PaymentOptions';
import ShippingDelivery from './pages/ShippingDelivery';
import LiveSupport from './pages/LiveSupport';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

import Careers from './pages/Careers';
import Contact from './pages/Contact';
import OurStores from './pages/OurStores';
import PrivacyPolicy from './pages/PrivacyPolicy';

import Blog from './pages/Blog';
import ProductListingPage from './pages/ProductListingPage';
import AuthPage from './pages/AuthPage';

const App = () => (
  <Router>
    <Routes>
      {/* Authentication */}
      <Route path="/giris-yap" element={<AuthPage />} />
      <Route path="/kayit-ol" element={<Register />} />
      <Route path="/sifremi-unuttum" element={<ForgotPassword />} />

      {/* Information */}
      <Route path="/sss" element={<FAQ />} />
      <Route path="/nasil-siparis-verilir" element={<HowToOrder />} />
      <Route path="/iade-ve-degisim" element={<ReturnPolicy />} />
      <Route path="/odeme-secenekleri" element={<PaymentOptions />} />
      <Route path="/kargo-ve-teslimat" element={<ShippingDelivery />} />
      <Route path="/canli-destek" element={<LiveSupport />} />
     
      <Route path="/kariyer" element={<Careers />} />
      <Route path="/iletisim" element={<Contact />} />
      <Route path="/magazalarimiz" element={<OurStores />} />
      <Route path="/gizlilik-politikasi" element={<PrivacyPolicy />} />
      
      <Route path="/blog" element={<Blog />} />
      <Route path="/urunler" element={<ProductListingPage />} />
      <Route path="/sikca-sorulan-sorular" element={<FAQ />} />

      {/* Home + 404 */}
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

export default App;
