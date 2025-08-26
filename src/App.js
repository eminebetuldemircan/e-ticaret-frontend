import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import ForgotPassword from "./pages/ForgotPassword";
import FAQ from "./pages/FAQ";
import HowToOrder from "./pages/HowToOrder";
import ReturnPolicy from "./pages/ReturnPolicy";
import PaymentOptions from "./pages/PaymentOptions";
import ShippingDelivery from "./pages/ShippingDelivery";
import LiveSupport from "./pages/LiveSupport";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";

import PrivacyPolicy from "./pages/PrivacyPolicy";

import Blog from "./pages/Blog";
import ProductListingPage from "./pages/ProductListingPage";
import AboutUs from "./pages/AboutUs";
import TermsOfUse from "./pages/TermOfUse";
import SiteUsage from "./pages/SiteUsage";
import MembershipInfo from "./pages/MembershipInfo";
import CartAndCheckoutPage from "./pages/CartAndCheckoutPage";
import FavoritesPage from "./pages/FavoritesPage";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import { useDispatch, useSelector } from "react-redux";
import { isUserLoggedIn } from "./redux/actions/AuthAction";
import WomenProductPage from "./pages/WomenProductPage";
import ProductDetail from "./pages/ProductDetailPage";
import SizeChartPage from "./pages/SizeChartPage";

function App() {
  // const dispatch = useDispatch();
  // const auth = useSelector((state) => state.auth);


  // useEffect(() => {
  //   if (!auth.authenticate) {
  //     dispatch(isUserLoggedIn());
  //   }
  // }, [dispatch, auth.authenticate]);
  return (
    <Router>
      <Routes>
        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/sifremi-unuttum" element={<ForgotPassword />} />

        {/* Information */}
        <Route path="/sss" element={<FAQ />} />
        <Route path="/nasil-siparis-verilir" element={<HowToOrder />} />
        <Route path="/iade-ve-degisim" element={<ReturnPolicy />} />
        <Route path="/odeme-secenekleri" element={<PaymentOptions />} />
        <Route path="/teslimat-ve-iade" element={<ShippingDelivery />} />
        <Route path="/canli-destek" element={<LiveSupport />} />
        <Route path="/sepet" element={<CartAndCheckoutPage />} />
        <Route path="/favoriler" element={<FavoritesPage />} />

        <Route path="/hakkimizda" element={<AboutUs />} />
        <Route path="/iletisim" element={<Contact />} />

        <Route path="/gizlilik-politikasi" element={<PrivacyPolicy />} />
        <Route path="/kullanim-kosullari" element={<TermsOfUse />} />
        <Route path="/site-kullanim" element={<SiteUsage />} />
        <Route path="/uyelik-bilgileri" element={<MembershipInfo />} />
        <Route path="/kadin" element={<WomenProductPage />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/beden-tablosu" element={<SizeChartPage />} />

        {/* Blog and Product Listing */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/urunler" element={<ProductListingPage />} />
        <Route path="/sikca-sorulan-sorular" element={<FAQ />} />

        {/* Home + 404 */}
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
