import React, { useState } from 'react';
import { 
  FaFilter, FaTimes, FaStar, FaRegStar, FaShoppingCart, 
  FaHeart, FaSearch, FaUser, FaBars, FaPhone, FaEnvelope, 
  FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, 
  FaYoutube, FaChevronDown, FaChevronUp,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaQuestionCircle, FaTruck
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './logo.png';

const WomenProductPage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [expandedFilter, setExpandedFilter] = useState(null);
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
      title: "Modern Mağaza kadın oversize blazer ceket",
      description: "Şık ve konforlu oversize blazer",
      color: "Bej",
      price: 599.99,
      originalPrice: 699.99,
      image: "/blazer.jpg",
      rating: 4,
      isNew: true,
      discount: 14
    },
    {
      id: 2,
      title: "Modern Mağaza kadın basic t-shirt",
      description: "Rahat kesimli pamuklu t-shirt",
      color: "Beyaz",
      price: 149.99,
      originalPrice: 199.99,
      image: "/tshirt.jpg",
      rating: 5,
      isNew: false,
      discount: 25
    },
    {
      id: 3,
      title: "Modern Mağaza kadın yüksek bel jean pantolon",
      description: "Vücudu saran yüksek bel jean",
      color: "Mavi",
      price: 499.99,
      originalPrice: 599.99,
      image: "/jean.jpg",
      rating: 4,
      isNew: false,
      discount: 16
    },
    {
      id: 4,
      title: "Modern Mağaza kadın midi etek",
      description: "Şık ve zarif midi etek",
      color: "Siyah",
      price: 349.99,
      originalPrice: 399.99,
      image: "/etek.jpg",
      rating: 3,
      isNew: true,
      discount: 12
    },
    {
      id: 5,
      title: "Modern Mağaza kadın oversize gömlek",
      description: "Rahat ve şık oversize gömlek",
      color: "Mavi çizgili",
      price: 299.99,
      originalPrice: 349.99,
      image: "/gomlek.jpg",
      rating: 4,
      isNew: false,
      discount: 14
    },
    {
      id: 6,
      title: "Modern Mağaza kadın spor ayakkabı",
      description: "Konforlu günlük spor ayakkabı",
      color: "Beyaz",
      price: 459.99,
      originalPrice: 599.99,
      image: "/sporayakkabi.jpg",
      rating: 5,
      isNew: true,
      discount: 23
    },
    {
      id: 7,
      title: "Modern Mağaza kadın deri çanta",
      description: "Şık ve dayanıklı deri çanta",
      color: "Kahverengi",
      price: 699.99,
      originalPrice: 899.99,
      image: "/canta.jpg",
      rating: 4,
      isNew: false,
      discount: 22
    },
    {
      id: 8,
      title: "Modern Mağaza kadın kazak",
      description: "Yumuşak ve sıcak tutan kazak",
      color: "Haki",
      price: 399.99,
      originalPrice: 499.99,
      image: "/kazak.jpg",
      rating: 4,
      isNew: true,
      discount: 20
    }
  ];

  const filters = {
    productType: ["Blazer", "T-shirt", "Pantolon", "Etek", "Gömlek", "Ayakkabı", "Çanta", "Kazak"],
    color: ["Siyah", "Beyaz", "Mavi", "Bej", "Haki", "Kahverengi", "Kırmızı", "Pembe"],
    waistType: ["Yüksek Bel", "Normal Bel", "Düşük Bel"],
    size: ["XS", "S", "M", "L", "XL", "XXL"],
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

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => 
      i < rating ? 
        <FaStar key={i} className="star filled" /> : 
        <FaRegStar key={i} className="star" />
    );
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
            <span>Kadın</span>
          </div>

          <div className="listing-header">
            <h2 className="section-title">Kadın Giyim</h2>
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
                <div className="product-card" key={product.id}>
                  <div className="product-image-container">
                    <div className="product-image">
                      <img src={product.image} alt={product.title} />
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
                      {renderStars(product.rating)}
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
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
          --primary-dark: #6d4d8a;
          --secondary: #e0e0e0;
          --dark: #2f3542;
          --gray: #747d8c;
          --light-gray: #f1f2f6;
          --white: #ffffff;
          --black: #000000;
          --success: #2ed573;
          --danger: #ff4757;
          --warning: #ffa502;
          --border: #e0e0e0;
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
        }
        
        .filter-option.selected {
          background: var(--primary-light);
          color: var(--primary);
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
        }
        
        /* Product List */
        .product-list {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 25px;
        }
        
        .product-card {
          background: var(--white);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        
        .product-image-container {
          position: relative;
          height: 300px;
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
          transition: transform 0.3s ease;
        }
        
        .product-card:hover .product-image img {
          transform: scale(1.05);
        }
        
        .new-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: var(--success);
          color: var(--white);
          padding: 5px 10px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 1;
        }
        
        .discount-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: var(--danger);
          color: var(--white);
          padding: 5px 10px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 1;
        }
        
        .wishlist-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          background: var(--white);
          border: none;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          color: var(--dark);
          z-index: 1;
        }
        
        .wishlist-btn:hover {
          background: var(--primary);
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
        
        .star {
          color: var(--warning);
          font-size: 0.8rem;
        }
        
        .rating-count {
          font-size: 0.8rem;
          color: var(--gray);
          margin-left: 5px;
        }
        
        .product-title {
          font-size: 0.95rem;
          margin-bottom: 8px;
          color: var(--dark);
          font-weight: 500;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .product-description {
          font-size: 0.85rem;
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
          margin-bottom: 12px;
        }
        
        .product-price {
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .current-price {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--primary);
        }
        
        .original-price {
          font-size: 0.9rem;
          text-decoration: line-through;
          color: var(--gray);
        }
        
        .product-actions {
          display: flex;
        }
        
        .add-to-cart {
          flex: 1;
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 10px;
          border-radius: 5px;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: 500;
        }
        
        .add-to-cart:hover {
          background: var(--primary-dark);
        }
        
        /* Footer Styles */
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 50px 0 20px;
        }
        
        .footer-top {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .footer-column h3 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: var(--primary);
          position: relative;
          padding-bottom: 10px;
        }
        
        .footer-column h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 2px;
          background: var(--primary);
        }
        
        .footer-column p {
          margin-bottom: 20px;
          font-size: 0.9rem;
          color: #dfe4ea;
        }
        
        .footer-column ul {
          list-style: none;
        }
        
        .footer-column li {
          margin-bottom: 12px;
        }
        
        .footer-column a {
          color: #dfe4ea;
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
          font-size: 0.9rem;
        }
        
        .social-links {
          display: flex;
          gap: 15px;
        }
        
        .social-links a {
          color: var(--white);
          font-size: 1.1rem;
          transition: var(--transition);
        }
        
        .social-links a:hover {
          color: var(--primary);
        }
        
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.8rem;
          color: #a4b0be;
        }
        
        .payment-methods {
          display: flex;
          gap: 15px;
        }
        
        .payment-methods svg {
          font-size: 1.5rem;
        }
        
        /* Responsive Styles */
        @media (max-width: 992px) {
          .search-bar {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .filters-sidebar {
            position: fixed;
            top: 0;
            left: -280px;
            width: 280px;
            height: 100vh;
            z-index: 1001;
            transition: left 0.3s ease;
            box-shadow: var(--shadow-lg);
          }
          
          .filters-sidebar.show {
            left: 0;
          }
          
          .close-filters {
            display: block;
          }
          
          .mobile-filter-toggle {
            display: flex;
          }
          
          .product-list {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 15px;
          }
        }
        
        @media (max-width: 768px) {
          .top-bar .container {
            flex-direction: column;
            gap: 10px;
          }
          
          .top-links {
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .auth-links {
            margin-left: 0;
          }
          
          .main-header .container {
            gap: 15px;
          }
          
          .logo-img {
            width: 120px;
            height: auto;
          }
          
          .header-icons {
            gap: 15px;
          }
          
          .listing-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          
          .product-list {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .product-image-container {
            height: 200px;
          }
          
          .footer-top {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        @media (max-width: 576px) {
          .product-list {
            grid-template-columns: 1fr;
          }
          
          .footer-top {
            grid-template-columns: 1fr;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default WomenProductPage;