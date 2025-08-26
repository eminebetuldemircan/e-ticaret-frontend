
import React, { useState } from 'react';
import { 
  FaShoppingCart, FaTrash, FaChevronDown, FaChevronUp,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaMapMarkerAlt,
  FaTruck, FaCheck, FaLock, FaArrowLeft, FaUser,
  FaHeart, FaBars, FaFacebook, FaInstagram, FaTwitter,
  FaYoutube, FaPhone, FaEnvelope, FaPlus, FaMinus,
  FaFilter, FaTimes, FaQuestionCircle, FaSearch
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './logo.png';

const CartAndCheckoutPage = () => {
  const [activeTab, setActiveTab] = useState('cart');
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [orderNote, setOrderNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItems = [
    {
      id: 1,
      title: "Modern Mağaza cep detaylı klasik keten etek",
      color: "Ekru",
      size: "M",
      price: 389.99,
      originalPrice: 389.99,
      image: "https://via.placeholder.com/150x200/EEE?text=Keten+Etek",
      quantity: 1,
      stock: 10
    },
    {
      id: 2,
      title: "Modern Mağaza oversize pamuklu tişört",
      color: "Siyah",
      size: "L",
      price: 249.99,
      originalPrice: 299.99,
      image: "https://via.placeholder.com/150x200/EEE?text=Pamuklu+Tişört",
      quantity: 2,
      stock: 15
    },
    {
      id: 3,
      title: "Modern Mağaza slim fit kot pantolon",
      color: "Mavi",
      size: "36",
      price: 499.99,
      originalPrice: 599.99,
      image: "https://via.placeholder.com/150x200/EEE?text=Kot+Pantolon",
      quantity: 1,
      stock: 5
    }
  ];

  const deliveryOptions = [
    { id: 'standard', name: 'Standart Kargo', price: 59.99, estimated: '2-4 iş günü', icon: <FaTruck /> },
    { id: 'express', name: 'Express Kargo', price: 89.99, estimated: '1-2 iş günü', icon: <FaTruck style={{color: '#e67e22'}} /> },
   
  ];

  const paymentOptions = [
    { id: 'creditCard', name: 'Kredi Kartı', icon: <FaCcVisa />, secondaryIcon: <FaCcMastercard /> },
   
  ];

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const deliveryCost = deliveryMethod === 'free' ? 0 : 
                         deliveryOptions.find(d => d.id === deliveryMethod)?.price || 0;
    return subtotal + deliveryCost;
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const item = cartItems.find(item => item.id === id);
    if (item && newQuantity <= item.stock) {
      // Sepet güncelleme işlemi
    }
  };

  const removeItem = (id) => {
    // Sepetten ürün kaldırma işlemi
  };

  const applyCoupon = () => {
    // Kupon uygulama işlemi
  };

  const placeOrder = () => {
    setIsLoading(true);
    // Sipariş oluşturma işlemi simülasyonu
    setTimeout(() => {
      setIsLoading(false);
      setActiveTab('complete');
    }, 1500);
  };

  return (
    <div className="modern-cart-checkout">
      {/* Header */}
      <header className="header">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="container">
            <div className="top-message">
              <FaTruck className="top-icon" /> <span>1500₺ ve üzeri alışverişlerde ücretsiz kargo!</span>
            </div>
            <div className="top-links">
              <a href="#"><FaPhone className="top-icon" /> <span>Destek Hattı</span></a>
              <a href="#"><FaMapMarkerAlt className="top-icon" /> <span>Mağazalarımız</span></a>
              <a href="#"><FaQuestionCircle className="top-icon" /> <span>Yardım</span></a>
              <div className="auth-links">
                <Link to="/login"><FaUser className="auth-icon" /> Giriş Yap</Link>
                <Link to="/register">Üye Ol</Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Header */}
        <div className="main-header">
          <div className="container">
            <div className="header-left">
              <button 
                className="mobile-menu-btn"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <FaBars />
              </button>
              <Link to="/" className="logo">
                <img src={logo} alt="Modern Mağaza" className="logo-img" />
              </Link>
              <nav className={`main-nav ${showMobileMenu ? 'show' : ''}`}>
                <ul>
                  <li><Link to="/kadin">Kadın</Link></li>
                  <li><Link to="/erkek">Erkek</Link></li>
                  <li><Link to="/ayakkabi">Ayakkabı</Link></li>
                  <li><Link to="/aksesuar">Aksesuar</Link></li>
                  <li><Link to="/indirim">İndirim</Link></li>
                </ul>
              </nav>
            </div>
            
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Ürün, kategori veya marka ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-btn">
                <FaSearch />
              </button>
            </div>
            
            <div className="header-icons">
              <Link to="/favoriler" className="wishlist-icon">
                <FaHeart />
              </Link>
              <Link to="/sepet" className="cart-icon">
                <FaShoppingCart />
                {cartItems.length > 0 && <span className="cart-count">{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Ana Sayfa</Link> &gt;
            {activeTab === 'cart' && <span>Sepetim</span>}
            {activeTab === 'checkout' && <><Link to="/sepet">Sepetim</Link> &gt; <span>Ödeme</span></>}
            {activeTab === 'complete' && <><Link to="/sepet">Sepetim</Link> &gt; <Link to="/odeme">Ödeme</Link> &gt; <span>Sipariş Tamamlandı</span></>}
          </div>

          {activeTab === 'cart' && (
            <div className="modern-cart">
              <h1 className="page-title">Alışveriş Sepetim</h1>
              
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">
                    <FaShoppingCart />
                  </div>
                  <h2>Sepetiniz Boş</h2>
                  <p>Sepetinizde ürün bulunmamaktadır. Alışverişe başlamak için <Link to="/urunler">ürünler sayfasını</Link> ziyaret edebilirsiniz.</p>
                  <Link to="/urunler" className="btn primary">Alışverişe Devam Et</Link>
                </div>
              ) : (
                <div className="cart-grid">
                  <div className="cart-items">
                    <div className="cart-header">
                      <div className="header-product">Ürün</div>
                      <div className="header-price">Fiyat</div>
                      <div className="header-quantity">Adet</div>
                      <div className="header-total">Toplam</div>
                      <div className="header-actions"></div>
                    </div>
                    
                    {cartItems.map(item => (
                      <div className="cart-item" key={item.id}>
                        <div className="item-product">
                          <div className="product-image">
                            <img src={item.image} alt={item.title} />
                            <button 
                              className="remove-btn mobile-only"
                              onClick={() => removeItem(item.id)}
                            >
                              <FaTrash />
                            </button>
                          </div>
                          <div className="product-details">
                            <h3 className="product-title">{item.title}</h3>
                            <div className="product-variants">
                              <span className="variant">Renk: {item.color}</span>
                              <span className="variant">Beden: {item.size}</span>
                            </div>
                            <div className="mobile-price">
                              {item.price.toFixed(2)} ₺
                              {item.originalPrice > item.price && (
                                <span className="original-price">{item.originalPrice.toFixed(2)} ₺</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="item-price">
                          {item.price.toFixed(2)} ₺
                          {item.originalPrice > item.price && (
                            <span className="original-price">{item.originalPrice.toFixed(2)} ₺</span>
                          )}
                        </div>
                        <div className="item-quantity">
                          <button 
                            className="quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Azalt"
                          >
                            <FaMinus />
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            className="quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            aria-label="Arttır"
                          >
                            <FaPlus />
                          </button>
                        </div>
                        <div className="item-total">
                          {(item.price * item.quantity).toFixed(2)} ₺
                        </div>
                        <div className="item-actions">
                          <button 
                            className="remove-btn"
                            onClick={() => removeItem(item.id)}
                            aria-label="Kaldır"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-summary">
                    <div className="summary-card">
                      <h3>Sipariş Özeti</h3>
                      <div className="summary-row">
                        <span>Ürünlerin Toplamı</span>
                        <span>{calculateSubtotal().toFixed(2)} ₺</span>
                      </div>
                      <div className="summary-row">
                        <span>Kargo Ücreti</span>
                        <span>
                          {calculateSubtotal() >= 1500 ? (
                            <span className="free-shipping">Ücretsiz</span>
                          ) : (
                            "59.99 ₺"
                          )}
                        </span>
                      </div>
                      <div className="coupon-section">
                        <input 
                          type="text" 
                          placeholder="Kupon Kodu" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                        />
                        <button className="btn outline" onClick={applyCoupon}>Uygula</button>
                      </div>
                      <div className="summary-row total">
                        <span>Toplam</span>
                        <span className="total-price">
                          {calculateSubtotal() >= 1500 ? 
                            calculateSubtotal().toFixed(2) : 
                            (calculateSubtotal() + 59.99).toFixed(2)} ₺
                        </span>
                      </div>
                      <button 
                        className="btn primary large"
                        onClick={() => setActiveTab('checkout')}
                      >
                        ÖDEME ADIMINA GEÇ
                      </button>
                      <div className="secure-checkout">
                        <FaLock /> 256-bit SSL ile güvenli ödeme
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'checkout' && (
            <div className="modern-checkout">
              <div className="checkout-steps">
                <div className="step completed">
                  <div className="step-number">1</div>
                  <div className="step-title">Sepetim</div>
                </div>
                <div className="step active">
                  <div className="step-number">2</div>
                  <div className="step-title">Bilgiler</div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-title">Ödeme</div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-title">Onay</div>
                </div>
              </div>

              <div className="checkout-grid">
                <div className="checkout-form">
                  <div className="back-to-cart">
                    <button onClick={() => setActiveTab('cart')} className="btn text">
                      <FaArrowLeft /> Sepete Dön
                    </button>
                  </div>

                  <div className="form-section">
                    <h2><FaUser /> Teslimat Bilgileri</h2>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Ad*</label>
                        <input type="text" required />
                      </div>
                      <div className="form-group">
                        <label>Soyad*</label>
                        <input type="text" required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Telefon*</label>
                      <input type="tel" required />
                    </div>
                    <div className="form-group">
                      <label>E-posta*</label>
                      <input type="email" required />
                    </div>
                    <div className="form-group">
                      <label>Adres*</label>
                      <textarea rows="3" required></textarea>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>İl*</label>
                        <select required>
                          <option value="">Seçiniz</option>
                          <option value="istanbul">İstanbul</option>
                          <option value="ankara">Ankara</option>
                          <option value="izmir">İzmir</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>İlçe*</label>
                        <select required>
                          <option value="">Seçiniz</option>
                          <option value="kadikoy">Kadıköy</option>
                          <option value="besiktas">Beşiktaş</option>
                          <option value="sisli">Şişli</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h2><FaTruck /> Kargo Seçenekleri</h2>
                    <div className="delivery-options">
                      {deliveryOptions.map(option => (
                        <label 
                          key={option.id}
                          className={`delivery-option ${deliveryMethod === option.id ? 'selected' : ''}`}
                        >
                          <input 
                            type="radio" 
                            name="deliveryMethod" 
                            checked={deliveryMethod === option.id}
                            onChange={() => setDeliveryMethod(option.id)}
                          />
                          <div className="option-icon">{option.icon}</div>
                          <div className="option-details">
                            <div className="option-name">{option.name}</div>
                            <div className="option-info">
                              <span className="option-price">
                                {option.price === 0 ? 'Ücretsiz' : `${option.price.toFixed(2)} ₺`}
                              </span>
                              <span className="option-estimated">• {option.estimated}</span>
                            </div>
                            {option.minOrder && (
                              <div className="option-note">*{option.minOrder}₺ ve üzeri siparişlerde</div>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-section">
                    <h2><FaLock /> Ödeme Yöntemi</h2>
                    <div className="payment-options">
                      {paymentOptions.map(option => (
                        <label
                          key={option.id}
                          className={`payment-option ${paymentMethod === option.id ? 'selected' : ''}`}
                        >
                          <input 
                            type="radio" 
                            name="paymentMethod" 
                            checked={paymentMethod === option.id}
                            onChange={() => setPaymentMethod(option.id)}
                          />
                          <div className="option-icon">
                            {option.icon}
                            {option.secondaryIcon && option.secondaryIcon}
                          </div>
                          <div className="option-name">{option.name}</div>
                        </label>
                      ))}
                    </div>

                    {paymentMethod === 'creditCard' && (
                      <div className="credit-card-form">
                        <div className="form-group">
                          <label>Kart Üzerindeki İsim*</label>
                          <input type="text" placeholder="Kart sahibinin adı soyadı" required />
                        </div>
                        <div className="form-group">
                          <label>Kart Numarası*</label>
                          <input type="text" placeholder="0000 0000 0000 0000" required />
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Son Kullanma Tarihi*</label>
                            <div className="card-expiry">
                              <input type="text" placeholder="AA" maxLength="2" required />
                              <span>/</span>
                              <input type="text" placeholder="YY" maxLength="2" required />
                            </div>
                          </div>
                          <div className="form-group">
                            <label>CVV*</label>
                            <input type="text" placeholder="000" maxLength="3" required />
                          </div>
                        </div>
                        <div className="accepted-cards">
                          <span>Kabul Edilen Kartlar:</span>
                          <FaCcVisa className="visa" />
                          <FaCcMastercard className="mastercard" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-summary">
                  <h2>Sipariş Özeti</h2>
                  <div className="summary-items">
                    {cartItems.map(item => (
                      <div className="summary-item" key={item.id}>
                        <div className="item-image">
                          <img src={item.image} alt={item.title} />
                          <span className="item-quantity">x{item.quantity}</span>
                        </div>
                        <div className="item-details">
                          <div className="item-title">{item.title}</div>
                          <div className="item-variants">
                            <span>Renk: {item.color}</span>
                            <span>Beden: {item.size}</span>
                          </div>
                          <div className="item-price">{(item.price * item.quantity).toFixed(2)} ₺</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="summary-totals">
                    <div className="total-row">
                      <span>Ürünlerin Toplamı</span>
                      <span>{calculateSubtotal().toFixed(2)} ₺</span>
                    </div>
                    <div className="total-row">
                      <span>Kargo</span>
                      <span>
                        {deliveryMethod === 'free' ? 'Ücretsiz' : 
                         `${deliveryOptions.find(d => d.id === deliveryMethod)?.price.toFixed(2)} ₺`}
                      </span>
                    </div>
                    <div className="total-row grand-total">
                      <span>GENEL TOPLAM</span>
                      <span>{calculateTotal().toFixed(2)} ₺</span>
                    </div>
                  </div>

                  <div className="terms-agreement">
                    <label className="checkbox-container">
                      <input type="checkbox" required />
                      <span className="checkmark"></span>
                      <span className="terms-text">
                        <Link to="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</Link>'ni okudum ve onaylıyorum.
                      </span>
                    </label>
                  </div>

                  <button 
                    className={`btn primary large ${isLoading ? 'loading' : ''}`} 
                    onClick={placeOrder}
                    disabled={isLoading}
                  >
                    {isLoading ? 'İşleniyor...' : 'SİPARİŞİ TAMAMLA'}
                  </button>

                  <div className="secure-checkout">
                    <FaLock /> 256-bit SSL ile güvenli ödeme
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'complete' && (
            <div className="order-complete">
              <div className="complete-icon">
                <div className="icon-circle">
                  <FaCheck />
                </div>
              </div>
              <h1>Siparişiniz Alındı!</h1>
              <p className="order-number">Sipariş Numaranız: <strong>#MM20250804123</strong></p>
              <p className="confirmation-message">
                Siparişiniz başarıyla oluşturuldu. Sipariş detaylarını e-posta adresinize gönderdik.
                Kargolama süreci ile ilgili bilgilendirme e-postası tarafınıza iletilecektir.
              </p>
              <div className="order-actions">
                <Link to="/siparislerim" className="btn primary">Siparişlerimi Görüntüle</Link>
                <Link to="/" className="btn outline">Alışverişe Devam Et</Link>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-column">
              <h3>MODERN MAĞAZA</h3>
              <p>Modern Mağaza olarak 2005 yılından bu yana moda dünyasında yer almaktayız. Kaliteli ürünler ve uygun fiyat politikamızla müşterilerimize hizmet vermekteyiz.</p>
              <div className="social-links">
                <a href="#"><FaFacebook /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaYoutube /></a>
              </div>
            </div>
            
            <div className="footer-column">
              <h3>MÜŞTERİ HİZMETLERİ</h3>
              <ul>
                <li><Link to="/sikca-sorulan-sorular">Sıkça Sorulan Sorular</Link></li>
                <li><Link to="/iade-degisim">İade ve Değişim</Link></li>
                <li><Link to="/uyelik-sozlesmesi">Üyelik Sözleşmesi</Link></li>
                <li><Link to="/gizlilik-politikasi">Gizlilik Politikası</Link></li>
                <li><Link to="/mesafeli-satis">Mesafeli Satış Sözleşmesi</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>HESAP BİLGİLERİM</h3>
              <ul>
                <li><Link to="/hesabim">Hesabım</Link></li>
                <li><Link to="/siparislerim">Siparişlerim</Link></li>
                <li><Link to="/adreslerim">Adreslerim</Link></li>
                <li><Link to="/favorilerim">Favorilerim</Link></li>
                <li><Link to="/kuponlarim">Kuponlarım</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>İLETİŞİM</h3>
              <ul className="contact-info">
                <li><FaPhone /> 0850 850 85 85</li>
                <li><FaEnvelope /> info@modernmagaza.com</li>
                <li><FaMapMarkerAlt /> İstanbul, Türkiye</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2025 Modern Mağaza. Tüm hakları saklıdır.</p>
            <div className="payment-methods">
              <FaCcVisa />
              <FaCcMastercard />
              <FaCcPaypal />
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --primary: #8a68a8;
          --primary-light: #f9f6fb;
          --primary-dark: #7a5a9a;
          --secondary: #b7b6b7;
          --dark: #2f3542;
          --dark-light: #57606f;
          --light: #f1f2f6;
          --light-dark: #dfe4ea;
          --white: #ffffff;
          --black: #000000;
          --success: #2ed573;
          --success-light: #e8f9f0;
          --danger: #ff4757;
          --warning: #ffa502;
          --info: #1e90ff;
          --border: #e0e0e0;
          --gray: #a4b0be;
          --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.12);
          --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
          --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
          --transition: all 0.3s ease;
          --border-radius: 8px;
          --border-radius-sm: 4px;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body, html {
          width: 100%;
          overflow-x: hidden;
          font-family: 'Poppins', sans-serif;
          background-color: var(--light);
          color: var(--dark);
          line-height: 1.6;
        }
        
        .modern-cart-checkout {
          width: 100%;
          overflow-x: hidden;
          position: relative;
        }
        
        a {
          text-decoration: none;
          color: inherit;
          transition: var(--transition);
        }
        
        button {
          cursor: pointer;
          transition: var(--transition);
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
          width: 100%;
        }
        
        /* Header Styles */
        .header {
          background: var(--white);
          box-shadow: var(--shadow);
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }
        
        .top-bar {
          background: var(--dark);
          color: var(--white);
          padding: 8px 0;
          font-size: 0.8rem;
          width: 100%;
        }
        
        .top-bar .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .top-message {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .top-icon {
          font-size: 0.9rem;
        }
        
        .top-links, .auth-links {
          display: flex;
          gap: 15px;
          align-items: center;
        }
        
        .top-links a, .auth-links a {
          color: var(--white);
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        .top-links a:hover, .auth-links a:hover {
          color: var(--primary-light);
        }
        
        .auth-icon {
          margin-right: 5px;
        }
        
        .main-header {
          padding: 15px 0;
          width: 100%;
        }
        
        .main-header .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          width: 100%;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 20px;
          flex: 1;
        }
        
      
        .logo-img {
          width: 160px;
          height: 70px;
          object-fit: contain;
        }
        
        .mobile-menu-btn {
          background: none;
          border: none;
          font-size: 1.2rem;
          color: var(--dark);
          cursor: pointer;
          display: none;
        }
        
        .main-nav ul {
          display: flex;
          gap: 15px;
          list-style: none;
        }
        
        .main-nav a {
          color: var(--dark);
          font-weight: 500;
          font-size: 0.9rem;
          padding: 5px 10px;
          border-radius: 4px;
        }
        
        .main-nav a:hover {
          color: var(--primary);
          background: rgba(138, 104, 168, 0.1);
        }
        
        .search-bar {
          flex: 1;
          max-width: 500px;
          display: flex;
          position: relative;
          width: 100%;
        }
        
        .search-bar input {
          width: 100%;
          padding: 10px 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius);
          font-size: 0.9rem;
          padding-right: 40px;
        }
        
        .search-btn {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--dark);
        }
        
        .header-icons {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .header-icons a {
          color: var(--dark);
          font-size: 1.2rem;
          position: relative;
          display: flex;
        }
        
        .header-icons a:hover {
          color: var(--primary);
        }
        
        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--primary);
          color: var(--white);
          width: 18px;
          height: 18px;
          border-radius: 50%;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
        
        /* Breadcrumbs */
        .breadcrumbs {
          padding: 15px 0;
          font-size: 0.9rem;
          color: var(--gray);
          width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        
        .breadcrumbs a {
          color: var(--gray);
        }
        
        .breadcrumbs a:hover {
          color: var(--primary);
        }
        
        .breadcrumbs span {
          color: var(--dark);
          font-weight: 500;
        }
        
        /* Main Content Styles */
        .main-content {
          padding: 30px 0 50px;
          min-height: calc(100vh - 200px);
          width: 100%;
          overflow-x: hidden;
        }
        
        .page-title {
          font-size: 2rem;
          color: var(--dark);
          margin-bottom: 30px;
          font-weight: 700;
        }

        /* Buton Stilleri */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 24px;
          border-radius: var(--border-radius);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          border: 1px solid transparent;
          font-size: 0.95rem;
          gap: 8px;
        }
        
        .btn.primary {
          background-color: var(--primary);
          color: white;
        }
        
        .btn.primary:hover {
          background-color: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        
        .btn.outline {
          background-color: transparent;
          border-color: var(--primary);
          color: var(--primary);
        }
        
        .btn.outline:hover {
          background-color: rgba(138, 104, 168, 0.1);
        }
        
        .btn.text {
          background: none;
          border: none;
          color: var(--primary);
          padding: 5px 0;
        }
        
        .btn.text:hover {
          text-decoration: underline;
        }

        .btn.large {
          padding: 15px 25px;
          font-size: 1rem;
          width: 100%;
        }
                /* Sepet Sayfası Stilleri */
        .modern-cart {
          width: 100%;
        }
        
        .empty-cart {
          text-align: center;
          padding: 50px 20px;
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .empty-icon {
          font-size: 3rem;
          color: var(--secondary);
          margin-bottom: 20px;
        }
        
        .empty-cart h2 {
          margin-bottom: 15px;
          color: var(--dark);
        }
        
        .empty-cart p {
          margin-bottom: 25px;
          color: var(--gray);
        }
        
        .cart-grid {
          display: flex;
          gap: 30px;
          width: 100%;
          flex-wrap: wrap;
        }
        
        .cart-items {
          flex: 2;
          min-width: 0;
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        
        .cart-header {
          display: flex;
          padding: 15px 20px;
          background: var(--light);
          font-weight: 600;
          border-bottom: 1px solid var(--border);
        }
        
        .header-product {
          flex: 3;
        }
        
        .header-price, .header-quantity, .header-total {
          flex: 1;
          text-align: center;
        }
        
        .header-actions {
          width: 40px;
        }
        
        .cart-item {
          display: flex;
          padding: 20px;
          border-bottom: 1px solid var(--border);
          align-items: center;
        }
        
        .item-product {
          flex: 3;
          display: flex;
          gap: 15px;
          align-items: center;
        }
        
        .product-image {
          position: relative;
          width: 80px;
          height: 100px;
          flex-shrink: 0;
        }
        
        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }
        
        .remove-btn.mobile-only {
          display: none;
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--danger);
          color: white;
          border: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          font-size: 0.6rem;
          align-items: center;
          justify-content: center;
        }
        
        .product-details {
          flex: 1;
          min-width: 0;
        }
        
        .product-title {
          font-size: 0.95rem;
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .product-variants {
          display: flex;
          gap: 10px;
          font-size: 0.8rem;
          color: var(--gray);
        }
        
        .mobile-price {
          display: none;
          margin-top: 5px;
          font-weight: 600;
        }
        
        .original-price {
          text-decoration: line-through;
          color: var(--gray);
          font-size: 0.8rem;
          margin-left: 5px;
          font-weight: normal;
        }
        
        .item-price, .item-total {
          flex: 1;
          text-align: center;
          font-weight: 600;
        }
        
        .item-quantity {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        
        .quantity-btn {
          width: 25px;
          height: 25px;
          border-radius: 50%;
          background: var(--light);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--dark);
        }
        
        .quantity-btn:hover {
          background: var(--primary-light);
          color: var(--primary);
        }
        
        .quantity-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .quantity {
          min-width: 20px;
          text-align: center;
        }
        
        .item-actions {
          width: 40px;
          display: flex;
          justify-content: center;
        }
        
        .remove-btn {
          background: none;
          border: none;
          color: var(--gray);
          font-size: 0.9rem;
        }
        
        .remove-btn:hover {
          color: var(--danger);
        }
        
        .cart-summary {
          flex: 1;
          min-width: 300px;
        }
        
        .summary-card {
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
          padding: 20px;
        }
        
        .summary-card h3 {
          margin-bottom: 20px;
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 0.95rem;
        }
        
        .summary-row.total {
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid var(--border);
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        .total-price {
          color: var(--primary);
        }
        
        .free-shipping {
          color: var(--success);
        }
        
        .coupon-section {
          display: flex;
          gap: 10px;
          margin: 20px 0;
        }
        
        .coupon-section input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius);
          font-size: 0.9rem;
        }
        
        .secure-checkout {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.8rem;
          color: var(--gray);
          margin-top: 15px;
          justify-content: center;
        }
        
        /* Ödeme Sayfası Stilleri */
        .modern-checkout {
          width: 100%;
        }
        
        .checkout-steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
          position: relative;
        }
        
        .checkout-steps::before {
          content: '';
          position: absolute;
          top: 15px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--light-dark);
          z-index: 1;
        }
        
        .step {
          position: relative;
          z-index: 2;
          text-align: center;
          flex: 1;
        }
        
        .step-number {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--light-dark);
          color: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 10px;
          font-weight: 600;
        }
        
        .step-title {
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .step.active .step-number {
          background: var(--primary);
          color: white;
        }
        
        .step.active .step-title {
          color: var(--primary);
          font-weight: 500;
        }
        
        .step.completed .step-number {
          background: var(--success);
          color: white;
        }
        
        .step.completed .step-title {
          color: var(--success);
        }
        
        .checkout-grid {
          display: flex;
          gap: 30px;
          width: 100%;
        }
        
        .checkout-form {
          flex: 2;
          min-width: 0;
        }
        
        .back-to-cart {
          margin-bottom: 20px;
        }
        
        .form-section {
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
          padding: 25px;
          margin-bottom: 20px;
        }
        
        .form-section h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: var(--dark);
        }
        
        .form-row {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
        }
        
        .form-group {
          flex: 1;
          margin-bottom: 15px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .form-group input, 
        .form-group select, 
        .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius);
          font-size: 0.95rem;
          transition: var(--transition);
        }
        
        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus {
          border-color: var(--primary);
          outline: none;
          box-shadow: 0 0 0 3px rgba(138, 104, 168, 0.2);
        }
        
        .delivery-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .delivery-option {
          display: flex;
          align-items: center;
          padding: 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius);
          cursor: pointer;
          transition: var(--transition);
          gap: 15px;
        }
        
        .delivery-option:hover {
          border-color: var(--primary);
        }
        
        .delivery-option.selected {
          border-color: var(--primary);
          background: var(--primary-light);
        }
        
        .delivery-option input {
          margin-right: 10px;
        }
        
        .option-icon {
          font-size: 1.2rem;
          color: var(--primary);
        }
        
        .option-details {
          flex: 1;
        }
        
        .option-name {
          font-weight: 500;
          margin-bottom: 3px;
        }
        
        .option-info {
          display: flex;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .option-price {
          color: var(--dark);
          font-weight: 500;
        }
        
        .option-note {
          font-size: 0.8rem;
          color: var(--gray);
          margin-top: 3px;
        }
        
        .payment-options {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .payment-option {
          flex: 1;
          display: flex;
          align-items: center;
          padding: 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius);
          cursor: pointer;
          transition: var(--transition);
          gap: 10px;
        }
        
        .payment-option:hover {
          border-color: var(--primary);
        }
        
        .payment-option.selected {
          border-color: var(--primary);
          background: var(--primary-light);
        }
        
        .payment-option input {
          margin-right: 5px;
        }
        
        .option-icon {
          font-size: 1.5rem;
        }
        
        .credit-card-form {
          margin-top: 20px;
        }
        
        .card-expiry {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        .card-expiry input {
          width: 50px;
          text-align: center;
        }
        
        .accepted-cards {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 15px;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .accepted-cards svg {
          font-size: 1.8rem;
        }
        
        .accepted-cards .visa {
          color: #1a1f71;
        }
        
        .accepted-cards .mastercard {
          color: #eb001b;
        }
        
        .order-summary {
          flex: 1;
          min-width: 300px;
        }
        
        .order-summary h2 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: var(--dark);
        }
        
        .summary-items {
          max-height: 300px;
          overflow-y: auto;
          margin-bottom: 20px;
        }
        
        .summary-item {
          display: flex;
          gap: 15px;
          padding: 10px 0;
          border-bottom: 1px solid var(--border);
        }
        
        .item-image {
          position: relative;
          width: 70px;
          height: 90px;
          flex-shrink: 0;
        }
        
        .item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }
        
        .item-quantity {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--primary);
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .item-details {
          flex: 1;
          min-width: 0;
        }
        
        .item-title {
          font-size: 0.9rem;
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .item-variants {
          display: flex;
          gap: 10px;
          font-size: 0.8rem;
          color: var(--gray);
          margin-bottom: 5px;
        }
        
        .item-price {
          font-weight: 600;
          font-size: 0.95rem;
        }
        
        .summary-totals {
          margin-top: 20px;
        }
        
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 0.95rem;
        }
        
        .total-row.grand-total {
          margin-top: 15px;
          padding-top: 15px;
          border-top: 1px solid var(--border);
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        .terms-agreement {
          margin: 25px 0;
        }
        
        .checkbox-container {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 0.9rem;
          position: relative;
          padding-left: 30px;
        }
        
        .checkbox-container input {
          position: absolute;
          opacity: 0;
          cursor: pointer;
          height: 0;
          width: 0;
        }
        
        .checkmark {
          position: absolute;
          top: 0;
          left: 0;
          height: 20px;
          width: 20px;
          background-color: var(--white);
          border: 1px solid var(--border);
          border-radius: 4px;
        }
        
        .checkbox-container:hover input ~ .checkmark {
          background-color: var(--light);
        }
        
        .checkbox-container input:checked ~ .checkmark {
          background-color: var(--primary);
          border-color: var(--primary);
        }
        
        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
        }
        
        .checkbox-container input:checked ~ .checkmark:after {
          display: block;
        }
        
        .checkbox-container .checkmark:after {
          left: 7px;
          top: 3px;
          width: 5px;
          height: 10px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
        
        .terms-text a {
          color: var(--primary);
          text-decoration: underline;
        }
        
        .btn.loading {
          position: relative;
          pointer-events: none;
          opacity: 0.8;
        }
        
        .btn.loading::after {
          content: "";
          position: absolute;
          width: 16px;
          height: 16px;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          margin: auto;
          border: 3px solid transparent;
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        /* Sipariş Tamamlandı Sayfası */
        .order-complete {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          padding: 40px 20px;
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
        }
        
        .complete-icon {
          margin-bottom: 30px;
        }
        
        .icon-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--success-light);
          color: var(--success);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto;
        }
        
        .order-complete h1 {
          margin-bottom: 15px;
          color: var(--success);
        }
        
        .order-number {
          margin-bottom: 20px;
          font-size: 1.1rem;
        }
        
        .confirmation-message {
          margin-bottom: 30px;
          color: var(--gray);
          line-height: 1.6;
        }
        
        .order-actions {
          display: flex;
          gap: 15px;
          justify-content: center;
        }
        
        /* Footer Stilleri */
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 50px 0 20px;
          width: 100%;
        }
        
        .footer-top {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .footer-column {
          flex: 1;
          min-width: 200px;
        }
        
        .footer-column h3 {
          font-size: 1.1rem;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 10px;
        }
        
        .footer-column h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background: var(--primary);
        }
        
        .footer-column p {
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 15px;
          color: var(--gray);
        }
        
        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }
        
        .social-links a {
          color: var(--white);
          font-size: 1.2rem;
          transition: var(--transition);
        }
        
        .social-links a:hover {
          color: var(--primary);
        }
        
        .footer-column ul {
          list-style: none;
        }
        
        .footer-column li {
          margin-bottom: 10px;
        }
        
        .footer-column a {
          color: var(--gray);
          font-size: 0.9rem;
          transition: var(--transition);
        }
        
        .footer-column a:hover {
          color: var(--primary);
          padding-left: 5px;
        }
        
        .contact-info li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }
        
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.8rem;
          color: var(--gray);
          flex-wrap: wrap;
          gap: 15px;
        }
        
        .payment-methods {
          display: flex;
          gap: 10px;
          font-size: 1.5rem;
        }
        
        /* Responsive Tasarım */
        @media (max-width: 992px) {
          .cart-grid, .checkout-grid {
            flex-direction: column;
          }
          
          .cart-items, .checkout-form, .order-summary {
            width: 100%;
          }
          
          .header-left {
            order: 1;
          }
          
          .search-bar {
            order: 3;
            max-width: 100%;
            margin-top: 15px;
          }
          
          .header-icons {
            order: 2;
          }
        }
        
        @media (max-width: 768px) {
          .top-bar .container {
            flex-direction: column;
            gap: 10px;
          }
          
          .top-message, .top-links {
            width: 100%;
            justify-content: center;
          }
          
          .mobile-menu-btn {
            display: flex;
          }
          
          .main-nav {
            position: fixed;
            top: 0;
            left: -100%;
            width: 80%;
            max-width: 300px;
            height: 100vh;
            background: var(--white);
            z-index: 1000;
            transition: var(--transition);
            padding: 20px;
            box-shadow: var(--shadow-lg);
          }
          
          .main-nav.show {
            left: 0;
          }
          
          .main-nav ul {
            flex-direction: column;
            gap: 0;
          }
          
          .main-nav a {
            display: block;
            padding: 12px 0;
            border-bottom: 1px solid var(--border);
          }
          
          .cart-header {
            display: none;
          }
          
          .cart-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
            position: relative;
            padding-bottom: 50px;
          }
          
          .item-product {
            width: 100%;
          }
          
          .mobile-price {
            display: block;
          }
          
          .item-price {
            display: none;
          }
          
          .item-quantity, .item-total {
            position: absolute;
            bottom: 15px;
          }
          
          .item-quantity {
            left: 20px;
          }
          
          .item-total {
            right: 20px;
            font-weight: 600;
          }
          
          .item-actions {
            position: absolute;
            top: 20px;
            right: 20px;
          }
          
          .remove-btn.mobile-only {
            display: flex;
          }
          
          .remove-btn:not(.mobile-only) {
            display: none;
          }
          
          .form-row {
            flex-direction: column;
            gap: 0;
          }
          
          .payment-options {
            flex-direction: column;
          }
          
          .order-actions {
            flex-direction: column;
          }
        }
        
        @media (max-width: 576px) {
          .page-title {
            font-size: 1.5rem;
          }
          
          .summary-card, .form-section {
            padding: 15px;
          }
          
          .coupon-section {
            flex-direction: column;
          }
          
          .complete-icon {
            margin-bottom: 20px;
          }
          
          .order-complete h1 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default CartAndCheckoutPage;