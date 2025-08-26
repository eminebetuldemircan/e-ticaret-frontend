import React, { useState } from 'react';
import { 
  FaFilter, FaTimes, FaStar, FaRegStar, FaShoppingCart, 
  FaHeart, FaSearch, FaUser, FaBars, FaPhone, FaEnvelope, 
  FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, 
  FaYoutube, FaChevronDown, FaChevronUp,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaQuestionCircle, FaTruck,
  FaEye, FaInfoCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './logo.png';

const ProductListingPage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [expandedFilter, setExpandedFilter] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    productType: [],
    color: [],
    waistType: [],
    size: [],
    priceRange: []
  });

  const products = [
    {
      id: 1,
      title: "Modern Mağaza cep detaylı klasik keten etek",
      description: "Modern Mağaza klasik tesettür etek, rahat kesim ve kaliteli keten kumaş",
      color: "Siyah",
      price: 389.99,
      originalPrice: 389.99,
      image: "/etek.png",
      isNew: true,
      details: "Keten kumaş, bel ölçüsü esnek, iki yan cep, uzunluk 90cm"
    },

  ];

  const filters = {
    productType: ["Alt Eşofman", "Etek", "Pantolon", "Tayt", "Şalvar"],
    color: ["Antrasit", "Bej", "Beyaz", "Bordo", "Çağla Yeşili", "Ekru"],
    waistType: ["Bel Lastikli", "Normal Bel", "Yüksek Bel", "Düşük Bel"],
    size: ["S", "M", "L", "XL", "XXL"],
    priceRange: ["0-200 ₺", "200-400 ₺", "400-600 ₺", "600+ ₺"]
  };

  const toggleFilter = (filterType, value) => {
    setSelectedFilters(prev => {
      const currentFilters = prev[filterType] || [];
      return {
        ...prev,
        [filterType]: currentFilters.includes(value) 
          ? currentFilters.filter(item => item !== value)
          : [...currentFilters, value]
      };
    });
  };

  const clearFilters = (filterType) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: []
    }));
  };

  const toggleFilterGroup = (filterType) => {
    setExpandedFilter(expandedFilter === filterType ? null : filterType);
  };

  
    
  return (
    <div className="product-listing-page">
      {/* Header Section */}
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
            <Link to="/" className="logo">
              <img src={logo} alt="Modern Mağaza" className="logo-img" />
            </Link>
            
            <div className="search-bar">
              <input type="text" placeholder="Ürün ara..." />
              <button><FaSearch /></button>
            </div>
            
            <div className="header-icons">
              <Link to="/favoriler" className="wishlist-icon">
                <FaHeart />
              </Link>
              <Link to="/sepet" className="cart-icon">
                <FaShoppingCart />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
              <button 
                className="mobile-menu-btn"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <FaBars />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Ana Sayfa</Link> &gt;
            <span>Yeni Gelenler</span>
          </div>

          <div className="listing-header">
            <h2 className="section-title">Yeni Gelen Ürünler</h2>
            <p className="product-count">{products.length} ürün bulundu</p>
          </div>

          <div className="listing-container">
            {/* Mobile Filter Toggle */}
            <button 
              className="mobile-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Filtrele
            </button>

            {/* Filters Sidebar */}
            <div className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
              <div className="sidebar-header">
                <h3>Filtrele</h3>
                <button 
                  className="close-filters"
                  onClick={() => setShowFilters(false)}
                >
                  <FaTimes />
                </button>
              </div>

              {Object.entries(filters).map(([filterType, options]) => (
                <div className="filter-group" key={filterType}>
                  <div 
                    className="filter-header"
                    onClick={() => toggleFilterGroup(filterType)}
                  >
                    <span>
                      {filterType === 'productType' && 'Ürün Tipi'}
                      {filterType === 'color' && 'Renk Grubu'}
                      {filterType === 'waistType' && 'Bel Tipi'}
                      {filterType === 'size' && 'Beden'}
                      {filterType === 'priceRange' && 'Fiyat Aralığı'}
                    </span>
                    {expandedFilter === filterType ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                  <div 
                    className={`filter-options ${expandedFilter === filterType ? 'expanded' : ''}`}
                  >
                    {options.map((option, index) => (
                      <div 
                        key={index}
                        className={`filter-option ${(selectedFilters[filterType] || []).includes(option) ? 'selected' : ''}`}
                        onClick={() => toggleFilter(filterType, option)}
                      >
                        {option}
                        {(selectedFilters[filterType] || []).includes(option) && (
                          <span className="checkmark">✓</span>
                        )}
                      </div>
                    ))}
                  </div>
                  {(selectedFilters[filterType] || []).length > 0 && (
                    <button 
                      className="clear-filters"
                      onClick={() => clearFilters(filterType)}
                    >
                      Seçimleri kaldır
                    </button>
                  )}
                </div>
              ))}

              <div className="filter-actions">
                <button className="apply-filters">Filtreleri Uygula</button>
                <button className="reset-filters">Temizle</button>
              </div>
            </div>

            {/* Product List */}
            <div className="product-list">
              {products.map(product => (
                <div 
                  className="product-card" 
                  key={product.id}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="product-image-container">
                    <div className="product-image">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className={hoveredProduct === product.id ? 'zoomed' : ''}
                      />
                      {product.isNew && <div className="new-badge">Yeni</div>}
                      {product.discount > 0 && (
                        <div className="discount-badge">-{product.discount}%</div>
                      )}
                      <button className="wishlist-btn">
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                  <div className="product-info">
                    <div className="product-rating">
                      
                      <span className="rating-count">({product.rating})</span>
                    </div>
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-description">{product.description}</p>
                    <p className="product-color">{product.color}</p>
                    <div className="product-price">
                      <span className="current-price">{product.price.toFixed(2)} ₺</span>
                      {product.originalPrice !== product.price && (
                        <span className="original-price">{product.originalPrice.toFixed(2)} ₺</span>
                      )}
                    </div>
                    <div className="product-actions">
                      <button className="add-to-cart">
                        <FaShoppingCart /> Sepete Ekle
                      </button>
                      <Link 
                        to={`/products/${product.id}`} 
                        className="details-btn"
                      >
                        <FaEye /> Detaylar
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h3>Yeniliklerden Haberdar Olun</h3>
            <p>E-posta bültenimize abone olun ve yeni ürünlerimizden, özel indirimlerden ilk siz haberdar olun.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="E-posta adresiniz" />
              <button>Abone Ol</button>
            </div>
          </div>
        </div>
      </section>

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
        --primary: #8a68a8ff;
          --primary-light: #f7f7f7ff;
          --primary-dark: #9164b8ff;
          --secondary: #ffffffff;
          --secondary-dark: #b5179e;
          --dark: #2f3542;
          --dark-light: #57606f;
          --light: #f1f2f6;
          --light-dark: #dfe4ea;
          --white: #ffffff;
          --black: #000000;
          --success: #2ed573;
          --danger: #ff4757;
          --warning: #dfe4ea;
          --border: #dfe6e9;
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.12);
          --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
          --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
          --transition: all 0.3s ease;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Poppins', sans-serif;
          color: var(--dark);
          line-height: 1.6;
          background-color: var(--light-gray);
        }
        
        a {
          text-decoration: none;
          color: inherit;
        }
        
        button {
          cursor: pointer;
          transition: var(--transition);
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        /* Header Styles */
        .header {
          background: var(--white);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        
        .top-bar {
          background: var(--dark);
          color: var(--white);
          padding: 8px 0;
          font-size: 0.8rem;
        }
        
        .top-bar .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .top-message {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .top-icon {
          font-size: 0.9rem;
        }
        
        .top-links {
          display: flex;
          gap: 20px;
        }
        
        .auth-links {
          display: flex;
          gap: 15px;
          margin-left: 15px;
        }
        
        .auth-links a {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        .auth-icon {
          font-size: 0.9rem;
        }
        
        .main-header {
          padding: 15px 0;
        }
        
        .main-header .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }
        
        .logo-img {
          width: 160px;
          height: 70px;
          object-fit: contain;
        }
        
        .search-bar {
          flex: 1;
          max-width: 500px;
          display: flex;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
        }
        
        .search-bar input {
          flex: 1;
          padding: 10px 20px;
          border: none;
          outline: none;
          font-size: 0.9rem;
        }
        
        .search-bar button {
          background: var(--primary);
          border: none;
          padding: 0 20px;
          color: var(--white);
          font-size: 1rem;
        }
        
        .search-bar button:hover {
          background: var(--primary-dark);
        }
        
        .header-icons {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .header-icons a {
          color: var(--dark);
          font-size: 1.1rem;
          position: relative;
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
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          font-size: 1.3rem;
          color: var(--dark);
        }
        
        /* Breadcrumbs */
        .breadcrumbs {
          padding: 20px 0;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .breadcrumbs a {
          color: var(--gray);
        }
        
        .breadcrumbs a:hover {
          color: var(--primary);
        }
        
        /* Listing Header */
        .listing-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .section-title {
          font-size: 1.8rem;
          color: var(--dark);
          position: relative;
          padding-bottom: 10px;
        }
        
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: var(--primary);
        }
        
        .product-count {
          color: var(--gray);
          font-size: 0.9rem;
        }
        
        /* Listing Container */
        .listing-container {
          display: flex;
          gap: 30px;
          position: relative;
        }
        
        .mobile-filter-toggle {
          display: none;
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          margin-bottom: 20px;
          align-items: center;
          gap: 8px;
          font-weight: 500;
        }
        
        /* Filters Sidebar */
        .filters-sidebar {
          width: 280px;
          background: var(--white);
          padding: 20px;
          border-radius: 8px;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 180px;
          height: fit-content;
          max-height: 80vh;
          overflow-y: auto;
        }
        
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--border);
        }
        
        .sidebar-header h3 {
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .close-filters {
          display: none;
          background: none;
          border: none;
          font-size: 1.2rem;
          color: var(--gray);
        }
        
        .filter-group {
          margin-bottom: 20px;
        }
        
        .filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          cursor: pointer;
          border-bottom: 1px solid var(--border);
        }
        
        .filter-header span {
          font-weight: 500;
          color: var(--dark);
        }
        
        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 10px 0;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        
        .filter-options.expanded {
          max-height: 500px;
        }
        
        .filter-option {
          padding: 8px 10px;
          border-radius: 4px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          justify-content: space-between;
        }
        
        .filter-option:hover {
          background: var(--primary-light);
          color: var(--white);
        }
        
        .filter-option.selected {
          background: var(--primary);
          color: var(--white);
          font-weight: 500;
        }
        
        .clear-filters {
          background: none;
          border: none;
          color: var(--primary);
          font-size: 0.8rem;
          text-decoration: underline;
          margin-top: 5px;
          cursor: pointer;
        }
        
        .filter-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }
        
        .apply-filters {
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 12px;
          border-radius: 5px;
          font-weight: 500;
        }
        
        .apply-filters:hover {
          background: var(--primary-dark);
        }
        
        .reset-filters {
          background: none;
          border: 1px solid var(--primary);
          color: var(--primary);
          padding: 12px;
          border-radius: 5px;
          font-weight: 500;
        }
        
        .reset-filters:hover {
          background: var(--primary-light);
          color: var(--white);
          border-color: var(--primary-light);
        }
        
        /* Product List */
        .product-list {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
        }
        
        .product-card {
          background: var(--white);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
          position: relative;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        
        .product-image-container {
          position: relative;
          height: 320px;
          overflow: hidden;
        }
        
        .product-image {
          width: 100%;
          height: 100%;
          position: relative;
        }
        
                .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .product-image img.zoomed {
          transform: scale(1.05);
        }
        
        .new-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: var(--success);
          color: var(--white);
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: bold;
        }
        
        .discount-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: var(--danger);
          color: var(--white);
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: bold;
        }
        
        .wishlist-btn {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: rgba(255, 255, 255, 0.8);
          border: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--danger);
          font-size: 0.9rem;
          transition: var(--transition);
        }
        
        .wishlist-btn:hover {
          background: var(--danger);
          color: var(--white);
        }
        
        .product-info {
          padding: 15px;
        }
        
        .product-rating {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 8px;
        }
        
       
        
        .rating-count {
          font-size: 0.7rem;
          color: var(--gray);
        }
        
        .product-title {
          font-size: 0.95rem;
          font-weight: 500;
          margin-bottom: 5px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .product-description {
          font-size: 0.8rem;
          color: var(--gray);
          margin-bottom: 8px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .product-color {
          font-size: 0.8rem;
          color: var(--gray);
          margin-bottom: 10px;
        }
        
        .product-price {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }
        
        .current-price {
          font-size: 1.1rem;
          font-weight: bold;
          color: var(--primary);
        }
        
        .original-price {
          font-size: 0.9rem;
          color: var(--gray);
          text-decoration: line-through;
        }
        
        .product-actions {
          display: flex;
          gap: 10px;
        }
        
        .add-to-cart {
          flex: 1;
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 8px;
          border-radius: 5px;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        
        .add-to-cart:hover {
          background: var(--primary-dark);
        }
        
        .details-btn {
          flex: 1;
          background: var(--white);
          color: var(--primary);
          border: 1px solid var(--primary);
          padding: 8px;
          border-radius: 5px;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: var(--transition);
        }
        
        .details-btn:hover {
          background: var(--primary-light);
          color: var(--white);
          border-color: var(--primary-light);
        }
        
        /* Newsletter Section */
        .newsletter-section {
          background: var(--primary);
          color: var(--white);
          padding: 50px 0;
          margin-top: 50px;
        }
        
        .newsletter-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }
        
        .newsletter-content h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
        }
        
        .newsletter-content p {
          margin-bottom: 20px;
          font-size: 0.9rem;
        }
        
        .newsletter-form {
          display: flex;
          max-width: 500px;
          margin: 0 auto;
        }
        
        .newsletter-form input {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 30px 0 0 30px;
          font-size: 0.9rem;
        }
        
        .newsletter-form button {
          background: var(--dark);
          color: var(--white);
          border: none;
          padding: 0 25px;
          border-radius: 0 30px 30px 0;
          font-weight: 500;
        }
        
        .newsletter-form button:hover {
          background: var(--gray);
        }
        
        /* Footer Styles */
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 50px 0 0;
        }
        
        .footer-top {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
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
          color: var(--secondary);
          margin-bottom: 15px;
        }
        
        .footer-column ul {
          list-style: none;
        }
        
        .footer-column ul li {
          margin-bottom: 10px;
        }
        
        .footer-column ul li a {
          font-size: 0.9rem;
          color: var(--secondary);
          transition: var(--transition);
        }
        
        .footer-column ul li a:hover {
          color: var(--primary-light);
          padding-left: 5px;
        }
        
        .contact-info li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
          font-size: 0.9rem;
          color: var(--secondary);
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
          color: var(--primary-light);
          transform: translateY(-3px);
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: var(--secondary);
        }
        
        .payment-methods {
          display: flex;
          gap: 15px;
          font-size: 1.5rem;
        }
        
        /* Responsive Styles */
        @media (max-width: 992px) {
          .listing-container {
            flex-direction: column;
          }
          
          .filters-sidebar {
            width: 100%;
            position: static;
            max-height: none;
            display: none;
          }
          
          .filters-sidebar.show {
            display: block;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            z-index: 1001;
            background: var(--white);
            padding: 20px;
            overflow-y: auto;
          }
          
          .close-filters {
            display: block;
          }
          
          .mobile-filter-toggle {
            display: flex;
          }
          
          .search-bar {
            max-width: 400px;
          }
        }
        
        @media (max-width: 768px) {
          .top-bar .container {
            flex-direction: column;
            gap: 8px;
          }
          
          .top-links {
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .main-header .container {
            flex-wrap: wrap;
            gap: 15px;
          }
          
          .logo {
            order: 1;
          }
          
          .search-bar {
            order: 3;
            max-width: 100%;
          }
          
          .header-icons {
            order: 2;
            margin-left: auto;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .newsletter-form {
            flex-direction: column;
            gap: 10px;
          }
          
          .newsletter-form input,
          .newsletter-form button {
            border-radius: 30px;
            width: 100%;
          }
        }
        
        @media (max-width: 576px) {
          .product-list {
            grid-template-columns: 1fr;
          }
          
          .product-actions {
            flex-direction: column;
          }
          
          .footer-top {
            grid-template-columns: 1fr;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductListingPage;