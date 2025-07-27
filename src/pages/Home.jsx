import React, { useState, useEffect } from 'react';
import { 
  FaTruck, FaPhone, FaMapMarkerAlt, FaQuestionCircle, FaShoppingBag, 
  FaSearch, FaUser, FaHeart, FaShoppingCart, FaBolt, FaTshirt, 
  FaHome, FaBook, FaFutbol, FaPaw, FaUtensils, FaSpa, FaStar, 
  FaStarHalfAlt, FaCartPlus, FaShieldAlt, FaUndo, FaHeadset,
  FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaCalendarAlt,
  FaComment, FaTags, FaChevronRight, FaChevronLeft, FaCcVisa,
  FaCcMastercard, FaCcPaypal, FaCcApplePay, FaLinkedinIn, FaPinterestP
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ModernMagaza = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const categories = [
    {name: "Yeni Gelenler", count: "150+" },
    {name: "Üst Giyim", count: "320+" },
    { name: "Alt Giyim", count: "280+" },
    { name: "Dış Giyim", count: "190+" },
    { name: "Erkek Giyim", count: "420+" },
    { name: "Ayakkabı", count: "230+" },
    { name: "Çanta/Cüzdan", count: "180+" },
    { name: "Şal", count: "90+" },
    { name: "Eşarp", count: "120+" },
    { name: "Aksesuar", count: "310+" },
    { name: "Kozmetik", count: "270+" }
  ];

  const products = [
    { id: 1, name: "Baskılı Oversize Tişört", price: 199.99, oldPrice: 249.99, discount: 20, rating: 4.5, isNew: false },
    { id: 2, name: "Slim Fit Kot Pantolon", price: 349.99, oldPrice: 399.99, discount: 12, rating: 4, isNew: true },
    { id: 3, name: "Deri Ceket", price: 899.99, oldPrice: 1099.99, discount: 18, rating: 5, isNew: false },
    { id: 4, name: "Spor Ayakkabı", price: 599.99, oldPrice: 699.99, discount: 14, rating: 4.5, isNew: false },
    { id: 5, name: "Kadın Çanta", price: 459.99, oldPrice: 599.99, discount: 23, rating: 4, isNew: true },
    { id: 6, name: "Şık Kravat", price: 149.99, oldPrice: 179.99, discount: 16, rating: 3.5, isNew: false },
    { id: 7, name: "Güneş Gözlüğü", price: 279.99, oldPrice: 349.99, discount: 20, rating: 5, isNew: false },
    { id: 8, name: "Desenli Eşarp", price: 99.99, oldPrice: 129.99, discount: 23, rating: 4, isNew: true }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (productName, productPrice) => {
    setCartCount(prev => prev + 1);
    alert(`${productName} (${productPrice}₺) sepete eklendi!`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} style={{ opacity: 0.3 }} />);
    }
    
    return stars;
  };

  const toggleLoginModal = () => {
    setShowLoginModal(!showLoginModal);
    setShowRegisterModal(false);
  };

  const toggleRegisterModal = () => {
    setShowRegisterModal(!showRegisterModal);
    setShowLoginModal(false);
  };

  return (
    <div className="modern-store">
      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay">
          <div className="auth-modal">
            <button className="close-modal" onClick={toggleLoginModal}>×</button>
            <div className="modal-header">
              <h2>Hesabınıza Giriş Yapın</h2>
              <p>ModernMağaza'ya hoş geldiniz</p>
            </div>
            <form className="auth-form">
              <div className="form-group">
                <label htmlFor="login-email">E-posta Adresi</label>
                <div className="input-group">
                  <span className="input-icon"><FaUser /></span>
                  <input type="email" id="login-email" placeholder="E-posta adresiniz" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="login-password">Şifre</label>
                <div className="input-group">
                 
                  <input type="password" id="login-password" placeholder="Şifreniz" />
                </div>
              </div>
              <div className="form-options">
                <div className="remember-me">
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember">Beni Hatırla</label>
                </div>
                <Link to="/sifremi-unuttum" className="forgot-password">Şifremi Unuttum?</Link>
              </div>
              <button type="submit" className="auth-btn">Giriş Yap</button>
              <div className="auth-switch">
                Hesabınız yok mu? <button type="button" onClick={toggleRegisterModal}>Kayıt Olun</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="modal-overlay">
          <div className="auth-modal">
            <button className="close-modal" onClick={toggleRegisterModal}>×</button>
            <div className="modal-header">
              <h2>Yeni Hesap Oluştur</h2>
              <p>Lütfen bilgilerinizi girin</p>
            </div>
            <form className="auth-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="register-firstname">Adınız</label>
                  <div className="input-group">
                    <span className="input-icon"><FaUser /></span>
                    <input type="text" id="register-firstname" placeholder="Adınız" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="register-lastname">Soyadınız</label>
                  <div className="input-group">
                    <span className="input-icon"><FaUser /></span>
                    <input type="text" id="register-lastname" placeholder="Soyadınız" />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="register-email">E-posta</label>
                <div className="input-group">
                
                  <input type="email" id="register-email" placeholder="E-posta adresiniz" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="register-password">Şifre</label>
                <div className="input-group">
                 
                  <input type="password" id="register-password" placeholder="Şifreniz (min 6 karakter)" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="register-confirm">Şifre Tekrar</label>
                <div className="input-group">
                 
                  <input type="password" id="register-confirm" placeholder="Şifrenizi tekrar girin" />
                </div>
              </div>
              <button type="submit" className="auth-btn">Kayıt Ol</button>
              <div className="auth-switch">
                Zaten hesabınız var mı? <button type="button" onClick={toggleLoginModal}>Giriş Yapın</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-message">
            <FaTruck /> <span>1500₺ ve üzeri alışverişlerde ücretsiz kargo!</span>
          </div>
          <div className="top-links">
            <a href="#"><FaPhone /> <span>Destek Hattı</span></a>
            <a href="#"><FaMapMarkerAlt /> <span>Mağazalarımız</span></a>
            <a href="#"><FaQuestionCircle /> <span>Yardım</span></a>
            <div className="auth-links">
              <button onClick={toggleLoginModal}><FaUser /> Giriş Yap</button>
              <button onClick={toggleRegisterModal}>Üye Ol</button>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <FaShoppingBag /> <span>Modern Mağaza</span>
          </div>
          
          <nav className={`nav-links ${showMobileMenu ? 'show' : ''}`}>
            <Link to="/">Ana Sayfa</Link>
            <Link to="/urunler">Yeni Gelenler</Link>
            <Link to="/kadin">Kadın</Link>
            <Link to="/erkek">Erkek</Link>
            <Link to="/indirim">İndirim</Link>
            <Link to="/outlet">Outlet</Link>
          </nav>
          
          <div className="header-actions">
            <div className="search-bar">
              <input type="text" placeholder="Ürün ara..." />
              <button><FaSearch /></button>
            </div>
            
            <div className="user-actions">
              <button className="user-action" onClick={toggleLoginModal}>
                <FaUser />
              </button>
              <Link to="/favoriler" className="user-action">
                <FaHeart />
              </Link>
              <Link to="/sepet" className="user-action cart">
                <FaShoppingCart />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
            </div>
            
            <button 
              className="mobile-menu-toggle"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="hero-slider">
        <div 
          className={`slide ${currentSlide === 0 ? 'active' : ''}`}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')" }}
        >
          <div className="slide-content">
            <span className="badge">YENİ SEZON</span>
            <h2>Yaz Modasında Şıklığınızı Konuşturun</h2>
            <p>Yeni sezonun en trend ürünleriyle gardırobunuzu yenileyin</p>
            <Link to="/koleksiyon" className="btn">Alışverişe Başla</Link>
          </div>
        </div>
        
        <div 
          className={`slide ${currentSlide === 1 ? 'active' : ''}`}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80')" }}
        >
          <div className="slide-content">
            <span className="badge">%50 İNDİRİM</span>
            <h2>Büyük Yaz İndirimleri</h2>
            <p>Sezon sonu indirimleriyle %50'ye varan indirimler</p>
            <Link to="/indirim" className="btn">Hemen Al</Link>
          </div>
        </div>
        
        <div 
          className={`slide ${currentSlide === 2 ? 'active' : ''}`}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80')" }}
        >
          <div className="slide-content">
            <span className="badge">YENİ KOLEKSİYON</span>
            <h2>Premium Deri Ürünler</h2>
            <p>Kaliteli deri ürünlerle şıklığınızı tamamlayın</p>
            <Link to="/deri-urunler" className="btn">Keşfet</Link>
          </div>
        </div>
        
        <div className="slider-controls">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="service">
            <FaTruck className="icon" />
            <div>
              <h3>Ücretsiz Kargo</h3>
              <p>1500₺ ve üzeri siparişlerde</p>
            </div>
          </div>
          <div className="service">
            <FaUndo className="icon" />
            <div>
              <h3>Kolay İade</h3>
              <p>14 gün içinde iade imkanı</p>
            </div>
          </div>
          <div className="service">
            <FaShieldAlt className="icon" />
            <div>
              <h3>Güvenli Alışveriş</h3>
              <p>256-bit SSL sertifikası</p>
            </div>
          </div>
          <div className="service">
            <FaHeadset className="icon" />
            <div>
              <h3>7/24 Destek</h3>
              <p>Canlı destek hattı</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Kategoriler</h2>
          <p className="section-subtitle">İlgi alanınıza göre keşfedin</p>
          
          <div className="category-grid">
            {categories.map((category, index) => (
              <Link to={`/${category.name.toLowerCase().replace(' ', '-')}`} className="category-card" key={index}>
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count} Ürün</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Öne Çıkan Ürünler</h2>
            <Link to="/tum-urunler" className="view-all">Tümünü Gör <FaChevronRight /></Link>
          </div>
          
          <div className="product-grid">
            {products.slice(0, 4).map(product => (
              <div className="product-card" key={product.id}>
                {product.discount > 0 && <span className="discount-badge">-%{product.discount}</span>}
                {product.isNew && <span className="new-badge">YENİ</span>}
                <div className="product-image">
                  <img src={`https://picsum.photos/300/400?random=${product.id}`} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="rating">
                    {renderStars(product.rating)}
                    <span>(0)</span>
                  </div>
                  <div className="price">
                    <span className="current-price">{product.price.toFixed(2)}₺</span>
                    {product.oldPrice && <span className="old-price">{product.oldPrice.toFixed(2)}₺</span>}
                  </div>
                  <button 
                    className="add-to-cart"
                    onClick={() => addToCart(product.name, product.price.toFixed(2))}
                  >
                    <FaCartPlus /> Sepete Ekle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="banner-content">
            <h2>Sezonun En İyi Kombinleri</h2>
            <p>Her gün için şık kombinler Modern Mağaza'da!</p>
            <Link to="/kombinler" className="btn">Keşfet</Link>
          </div>
        </div>
      </section>

      {/* Discount Products */}
      <section className="discount-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">İndirimli Ürünler</h2>
            <Link to="/indirimli-urunler" className="view-all">Tümünü Gör <FaChevronRight /></Link>
          </div>
          
          <div className="product-grid">
            {products.slice(4, 8).map(product => (
              <div className="product-card" key={product.id}>
                {product.discount > 0 && <span className="discount-badge">-%{product.discount}</span>}
                {product.isNew && <span className="new-badge">YENİ</span>}
                <div className="product-image">
                  <img src={`=${product.id + 10}`} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="rating">
                    {renderStars(product.rating)}
                    <span>(0)</span>
                  </div>
                  <div className="price">
                    <span className="current-price">{product.price.toFixed(2)}₺</span>
                    {product.oldPrice && <span className="old-price">{product.oldPrice.toFixed(2)}₺</span>}
                  </div>
                  <button 
                    className="add-to-cart"
                    onClick={() => addToCart(product.name, product.price.toFixed(2))}
                  >
                    <FaCartPlus /> Sepete Ekle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2>Bültenimize Üye Olun</h2>
            <p>Tüm indirim ve fırsatlardan ilk sizin haberiniz olsun!</p>
          </div>
          <form onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="E-posta adresiniz" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit">Abone Ol</button>
          </form>
          {isSubscribed && (
            <div className="subscribe-message">
              Teşekkürler! Aboneliğiniz başarıyla tamamlandı.
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3>Müşteri Hizmetleri</h3>
              <ul>
                <li><Link to="/sikca-sorulan-sorular">Sıkça Sorulan Sorular</Link></li>
                <li><Link to="/odeme-secenekleri">Ödeme Seçenekleri</Link></li>
                <li><Link to="/teslimat-ve-iade">Teslimat ve İade</Link></li>
                <li><Link to="/site-kullanim">Site Kullanımı</Link></li>
                <li><Link to="/uyelik-bilgileri">Üyelik Bilgileri</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h3>Modern Mağaza</h3>
              <ul>
                <li><Link to="/hakkimizda">Hakkımızda</Link></li>
                <li><Link to="/gizlilik-politikasi">Gizlilik Politikası</Link></li>
                <li><Link to="/kullanim-kosullari">Kullanım Koşulları</Link></li>
                <li><Link to="/iletisim">İletişim</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h3>Bizi Takip Edin</h3>
              <div className="social-links">
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaYoutube /></a>
              </div>
              
              <h3>Ödeme Yöntemleri</h3>
              <div className="payment-methods">
                <FaCcVisa />
                <FaCcMastercard />
                <FaCcPaypal />
              </div>
            </div>
            
            <div className="footer-col contact">
              <h3>İletişim</h3>
              <p><FaPhone /> +90 (850) 255 06 45</p>
              <p>Çağrı Merkezi: 09:00 - 18:00</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>Copyright © 2025 modernmagaza.com. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --primary: #fcca7bff;
          --primary-dark: #E05D5D;
          --secondary: #4ECDC4;
          --dark: #333333;
          --light: #F8F9FA;
          --gray: #6C757D;
          --white: #FFFFFF;
          --black: #000000;
          --success: #28A745;
          --danger: #DC3545;
          --warning: #FFC107;
          --info: #17A2B8;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }
        
        body {
          background-color: var(--light);
          color: var(--dark);
        }
        
        a {
          text-decoration: none;
          color: inherit;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        .btn {
          display: inline-block;
          background: var(--primary);
          color: white;
          padding: 10px 25px;
          border-radius: 5px;
          font-weight: bold;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
        }
        
        .btn:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }
        
        /* Modal Stilleri */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .auth-modal {
          background: var(--white);
          border-radius: 10px;
          width: 100%;
          max-width: 500px;
          padding: 30px;
          position: relative;
          box-shadow: 0 5px 30px rgba(0,0,0,0.2);
          animation: modalFadeIn 0.3s ease;
        }
        
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .close-modal {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--gray);
        }
        
        .modal-header {
          text-align: center;
          margin-bottom: 25px;
        }
        
        .modal-header h2 {
          font-size: 1.8rem;
          margin-bottom: 10px;
          color: var(--dark);
        }
        
        .modal-header p {
          color: var(--gray);
          font-size: 0.9rem;
        }
        
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-row {
          display: flex;
          gap: 15px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }
        
        .form-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--dark);
        }
        
        .input-group {
          position: relative;
        }
        
        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
        }
        
        .input-group input {
          width: 100%;
          padding: 12px 15px 12px 45px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 0.9rem;
          transition: all 0.3s;
        }
        
        .input-group input:focus {
          border-color: var(--primary);
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.2);
        }
        
        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
        }
        
        .remember-me {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        .remember-me input {
          accent-color: var(--primary);
        }
        
        .forgot-password {
          color: var(--primary);
          transition: all 0.3s;
        }
        
        .forgot-password:hover {
          text-decoration: underline;
        }
        
        .auth-btn {
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 12px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
        }
        
        .auth-btn:hover {
          background: var(--primary-dark);
        }
        
        .auth-switch {
          text-align: center;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .auth-switch button {
          background: none;
          border: none;
          color: var(--primary);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .auth-switch button:hover {
          text-decoration: underline;
        }
        
        /* Top Bar */
        .top-bar {
          background: var(--dark);
          color: var(--white);
          padding: 8px 0;
          font-size: 0.9rem;
        }
        
        .top-bar .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .top-message, .top-links {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .top-links a {
          display: flex;
          align-items: center;
          gap: 5px;
          transition: opacity 0.3s;
        }
        
        .top-links a:hover {
          opacity: 0.8;
        }

        .auth-links {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-left: 20px;
        }

        .auth-links button {
          background: none;
          border: none;
          color: var(--white);
          cursor: pointer;
          transition: color 0.3s;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.9rem;
        }

        .auth-links button:hover {
          color: var(--primary);
        }

        .auth-links button:first-child {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        /* Header */
        .header {
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        
        .header .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary);
        }
        
        .nav-links {
          display: flex;
          gap: 20px;
        }
        
        .nav-links a {
          font-weight: 500;
          transition: color 0.3s;
        }
        
        .nav-links a:hover {
          color: var(--primary);
        }
        
        .header-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .search-bar {
          display: flex;
          border: 1px solid #ddd;
          border-radius: 5px;
          overflow: hidden;
        }
        
        .search-bar input {
          padding: 8px 15px;
          border: none;
          outline: none;
          min-width: 200px;
        }
        
        .search-bar button {
          background: var(--primary);
          color: white;
          border: none;
          padding: 0 15px;
          cursor: pointer;
        }
        
        .user-actions {
          display: flex;
          gap: 15px;
        }
        
        .user-action {
          position: relative;
          color: var(--dark);
          transition: color 0.3s;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
        }
        
        .user-action:hover {
          color: var(--primary);
        }
        
        .cart-count {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--primary);
          color: white;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
        }
        
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
        }
        
        /* Hero Slider */
        .hero-slider {
          position: relative;
          height: 500px;
          overflow: hidden;
        }
        
        .slide {
          position: absolute;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1s ease;
        }
        
        .slide.active {
          opacity: 1;
        }
        
        .slide-content {
          position: absolute;
          top: 50%;
          left: 10%;
          transform: translateY(-50%);
          max-width: 500px;
          color: white;
          background: rgba(0,0,0,0.6);
          padding: 30px;
          border-radius: 10px;
        }
        
        .slide-content .badge {
          display: inline-block;
          background: var(--primary);
          padding: 5px 15px;
          border-radius: 20px;
          margin-bottom: 15px;
          font-weight: bold;
        }
        
        .slide-content h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .slide-content p {
          margin-bottom: 20px;
          font-size: 1.1rem;
        }
        
        .slider-controls {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
        }
        
        .slider-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: all 0.3s;
          border: none;
        }
        
        .slider-dot.active {
          background: var(--primary);
          transform: scale(1.2);
        }
        
        /* Services */
        .services {
          padding: 40px 0;
          background: var(--white);
          border-bottom: 1px solid #eee;
        }
        
        .services .container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .service {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .service .icon {
          font-size: 1.8rem;
          color: var(--primary);
        }
        
        .service h3 {
          font-size: 1.1rem;
          margin-bottom: 5px;
        }
        
        .service p {
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        /* Categories */
        .categories {
          padding: 60px 0;
          background: var(--white);
        }
        
        .section-title {
          font-size: 2rem;
          text-align: center;
          margin-bottom: 10px;
        }
        
        .section-subtitle {
          color: var(--gray);
          text-align: center;
          margin-bottom: 30px;
        }
        
        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 20px;
        }
        
        .category-card {
          background: var(--light);
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          transition: all 0.3s;
        }
        
        .category-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          background: var(--primary);
          color: white;
        }
        
        .category-card:hover .category-icon {
          color: white;
        }
        
        .category-icon {
          font-size: 2rem;
          color: var(--primary);
          margin-bottom: 10px;
        }
        
        .category-card h3 {
          font-size: 1.1rem;
          margin-bottom: 5px;
        }
        
        .category-card p {
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .category-card:hover p {
          color: rgba(255,255,255,0.8);
        }
        
        /* Products */
        .featured-products, .discount-products {
          padding: 60px 0;
        }
        
        .featured-products {
          background: var(--light);
        }
        
        .discount-products {
          background: var(--white);
        }
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .view-all {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--primary);
          font-weight: bold;
        }
        
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .product-card {
          background: var(--white);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transition: all 0.3s;
          position: relative;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        
        .discount-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: var(--primary);
          color: white;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 0.8rem;
          font-weight: bold;
          z-index: 1;
        }
        
        .new-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: var(--secondary);
          color: white;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 0.8rem;
          font-weight: bold;
          z-index: 1;
        }
        
        .product-image {
          height: 250px;
          overflow: hidden;
        }
        
        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }
        
        .product-card:hover .product-image img {
          transform: scale(1.05);
        }
        
        .product-info {
          padding: 15px;
        }
        
        .product-info h3 {
          font-size: 1rem;
          margin-bottom: 10px;
          height: 40px;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        
        .rating {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 10px;
          color: var(--warning);
        }
        
        .rating span {
          font-size: 0.8rem;
          color: var(--gray);
        }
        
        .price {
          margin-bottom: 15px;
        }
        
        .current-price {
          font-size: 1.2rem;
          font-weight: bold;
          color: var(--primary);
        }
        
        .old-price {
          font-size: 0.9rem;
          text-decoration: line-through;
          color: var(--gray);
          margin-left: 5px;
        }
        
        .add-to-cart {
          width: 100%;
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px;
          border-radius: 5px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: all 0.3s;
        }
        
        .add-to-cart:hover {
          background: var(--primary-dark);
        }
        
        /* Promo Banner */
        .promo-banner {
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 80px 0;
          text-align: center;
        }
        
        .banner-content h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .banner-content p {
          font-size: 1.1rem;
          margin-bottom: 25px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        
        /* Newsletter */
        .newsletter {
          background: var(--primary);
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        
        .newsletter h2 {
          font-size: 2rem;
          margin-bottom: 15px;
        }
        
        .newsletter p {
          margin-bottom: 30px;
          font-size: 1.1rem;
        }
        
        .newsletter form {
          display: flex;
          max-width: 500px;
          margin: 0 auto;
        }
        
        .newsletter input {
          flex: 1;
          padding: 12px 15px;
          border: none;
          border-radius: 5px 0 0 5px;
          outline: none;
        }
        
        .newsletter button {
          background: var(--dark);
          color: white;
          border: none;
          padding: 0 25px;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background 0.3s;
        }
        
        .newsletter button:hover {
          background: #222;
        }
        
        .subscribe-message {
          margin-top: 15px;
          padding: 10px;
          background: rgba(255,255,255,0.2);
          border-radius: 5px;
        }
        
        /* Footer */
        .footer {
          background: var(--dark);
          color: white;
          padding: 60px 0 0;
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .footer-col h3 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 10px;
        }
        
        .footer-col h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 50px;
          height: 2px;
          background: var(--primary);
        }
        
        .footer-col ul {
          list-style: none;
        }
        
        .footer-col li {
          margin-bottom: 10px;
        }
        
        .footer-col a {
          transition: color 0.3s;
          font-size: 0.9rem;
          color: rgba(255,255,255,0.7);
        }
        
        .footer-col a:hover {
          color: var(--primary);
        }
        
        .social-links {
          display: flex;
          gap: 15px;
          margin-bottom: 30px;
        }
        
        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          transition: all 0.3s;
        }
        
        .social-links a:hover {
          background: var(--primary);
          transform: translateY(-3px);
        }
        
        .payment-methods {
          display: flex;
          gap: 15px;
          font-size: 1.5rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 30px;
        }
        
        .contact p {
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 20px 0;
          text-align: center;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
        }
        
        /* Responsive */
        @media (max-width: 992px) {
          .hero-slider {
            height: 400px;
          }
          
          .slide-content {
            left: 5%;
            max-width: 400px;
          }
          
          .slide-content h2 {
            font-size: 2rem;
          }

          .auth-links {
            display: none;
          }
        }
        
        @media (max-width: 768px) {
          .top-bar .container {
            flex-direction: column;
            gap: 10px;
          }
          
          .header .container {
            flex-wrap: wrap;
          }
          
          .logo {
            order: 1;
          }
          
          .header-actions {
            order: 2;
            margin-left: auto;
          }
          
          .nav-links {
            order: 3;
            width: 100%;
            flex-direction: column;
            background: var(--white);
            position: absolute;
            top: 100%;
            left: 0;
            padding: 20px;
            box-shadow: 0 10px 15px rgba(0,0,0,0.1);
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
          }
          
          .nav-links.show {
            max-height: 500px;
          }
          
          .mobile-menu-toggle {
            display: block;
          }
          
          .search-bar {
            display: none;
          }
          
          .hero-slider {
            height: 350px;
          }
          
          .slide-content {
            position: static;
            transform: none;
            max-width: 100%;
            background: rgba(0,0,0,0.7);
            margin: 20px;
            padding: 20px;
          }
          
          .slide-content h2 {
            font-size: 1.5rem;
          }
          
          .services .container {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .category-grid {
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          }
          
          .product-grid {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          }
          
          .newsletter form {
            flex-direction: column;
          }
          
          .newsletter input,
          .newsletter button {
            border-radius: 5px;
          }
          
          .newsletter input {
            margin-bottom: 10px;
          }
        }
        
        @media (max-width: 576px) {
          .hero-slider {
            height: 300px;
          }
          
          .services .container {
            grid-template-columns: 1fr;
          }
          
          .category-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          
          .product-grid {
            grid-template-columns: 1fr 1fr;
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          
          .banner-content h2 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ModernMagaza;