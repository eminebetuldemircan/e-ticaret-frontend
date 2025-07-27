import React, { useState } from 'react';
import { FaFilter, FaTimes, FaStar, FaRegStar, FaShoppingCart, FaHeart, FaSearch, FaUser, FaBars, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductListingPage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    productType: [],
    color: [],
    waistType: []
  });

  const products = [
    {
      id: 1,
      title: "Modern Mağaza çep detaylı klasik keten etek",
      description: "Modern Mağaza klasik tesettür etek ekru",
      color: "Beyaz etek",
      price: 389.99,
      originalPrice: 389.99,
      image: "https://picsum.photos/300/400?random=1"
    },
    {
      id: 2,
      title: "Modern Mağaza kruvaze koparma tesettür etek",
      description: "Merz etek",
      color: "Siyah",
      price: 599.99,
      originalPrice: 599.99,
      image: "https://picsum.photos/300/400?random=2"
    },
    {
      id: 3,
      title: "Modern Mağaza düz kesim tesettür etek",
      description: "Basic etek",
      color: "Bej",
      price: 299.99,
      originalPrice: 349.99,
      image: "https://picsum.photos/300/400?random=3"
    },
    {
      id: 4,
      title: "Modern Mağaza pileli tesettür etek",
      description: "Pile detaylı etek",
      color: "Bordo",
      price: 459.99,
      originalPrice: 499.99,
      image: "https://picsum.photos/300/400?random=4"
    },
    {
      id: 5,
      title: "Modern Mağaza dar kesim tesettür pantolon",
      description: "Slim fit pantolon",
      color: "Siyah",
      price: 399.99,
      originalPrice: 449.99,
      image: "https://picsum.photos/300/400?random=5"
    },
    {
      id: 6,
      title: "Modern Mağaza geniş kesim şalvar",
      description: "Rahat şalvar",
      color: "Ekru",
      price: 349.99,
      originalPrice: 399.99,
      image: "https://picsum.photos/300/400?random=6"
    }
  ];

  const filters = {
    productType: [
      "Alt Eşofman",
      "Etek",
      "Pantolon",
      "Tayt"
    ],
    color: [
      "Antrasit",
      "Bej",
      "Beyaz",
      "Bordo",
      "Çağla Yeşili",
      "Ekru"
    ],
    waistType: [
      "Bel Lastikli",
      "Normal Bel",
      "Yüksek Bel"
    ]
  };

  const toggleFilter = (filterType, value) => {
    setSelectedFilters(prev => {
      const newFilters = { ...prev };
      if (newFilters[filterType].includes(value)) {
        newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
      } else {
        newFilters[filterType] = [...newFilters[filterType], value];
      }
      return newFilters;
    });
  };

  const clearFilters = (filterType) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: []
    }));
  };

  return (
    <div className="product-listing-page">
      {/* Header Section */}
      <header className="header">
        <div className="top-bar">
          <div className="container">
            <div className="top-links">
              <Link to="/">Yardım</Link>
              <Link to="/">Sipariş Takibi</Link>
              <Link to="/">Mağazalarımız</Link>
            </div>
            <div className="auth-links">
              <Link to="/giris-yap"><FaUser /> Giriş Yap</Link>
              <Link to="/giris-yap">Üye Ol</Link>
            </div>
          </div>
        </div>
        
        <div className="main-header">
          <div className="container">
            <div className="logo">
              <Link to="/">MODERN MAĞAZA</Link>
            </div>
            
            <div className="search-bar">
              <input type="text" placeholder="Ürün ara..." />
              <button><FaSearch /></button>
            </div>
            
            <div className="header-icons">
              <Link to="/"><FaUser /></Link>
              <Link to="/"><FaHeart /></Link>
              <Link to="/" className="cart-icon">
                <FaShoppingCart />
                <span className="cart-count">0</span>
              </Link>
            </div>
            
            <button className="mobile-menu-btn">
              <FaBars />
            </button>
          </div>
        </div>
        
        <nav className="main-nav">
          <div className="container">
            <ul>
              <li><Link to="/">YENİ SEZON</Link></li>
              <li><Link to="/">ÜST GİYİM</Link></li>
              <li><Link to="/">ALT GİYİM</Link></li>
              <li><Link to="/">DIŞ GİYİM</Link></li>
              <li><Link to="/">AYAKKABI & ÇANTA</Link></li>
              <li><Link to="/">AKSESUAR</Link></li>
              <li><Link to="/">SPOR GİYİM</Link></li>
              <li><Link to="/">İNDİRİMLER</Link></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <h1>Modern Mağaza</h1>
            <h2>Tesettür Alt Giyim Modelleri</h2>
            <p className="product-count">291 ürün bulundu. Sayfa 1 / 95 ürün gösteriliyor.</p>
          </div>

          <div className="listing-container">
            {/* Filtreler - Mobil için toggle butonu */}
            <button 
              className="mobile-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Filtrele
            </button>

            {/* Filtre Sidebar */}
            <div className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
              <div className="sidebar-header">
                <h3>Sonuçları Filtrele</h3>
                <button 
                  className="close-filters"
                  onClick={() => setShowFilters(false)}
                >
                  <FaTimes />
                </button>
              </div>

              <div className="filter-group">
                <div className="filter-header">
                  <span>Ürün Tipi</span>
                  <button 
                    className="clear-filters"
                    onClick={() => clearFilters('productType')}
                  >
                    Seçimleri kaldır
                  </button>
                </div>
                <div className="filter-options">
                  {filters.productType.map((type, index) => (
                    <div 
                      key={index}
                      className={`filter-option ${selectedFilters.productType.includes(type) ? 'selected' : ''}`}
                      onClick={() => toggleFilter('productType', type)}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <div className="filter-header">
                  <span>Renk Grubu</span>
                  <button 
                    className="clear-filters"
                    onClick={() => clearFilters('color')}
                  >
                    Seçimleri kaldır
                  </button>
                </div>
                <div className="filter-options">
                  {filters.color.map((color, index) => (
                    <div 
                      key={index}
                      className={`filter-option ${selectedFilters.color.includes(color) ? 'selected' : ''}`}
                      onClick={() => toggleFilter('color', color)}
                    >
                      {color}
                    </div>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <div className="filter-header">
                  <span>Bel Tipi</span>
                  <button 
                    className="clear-filters"
                    onClick={() => clearFilters('waistType')}
                  >
                    Seçimleri kaldır
                  </button>
                </div>
                <div className="filter-options">
                  {filters.waistType.map((type, index) => (
                    <div 
                      key={index}
                      className={`filter-option ${selectedFilters.waistType.includes(type) ? 'selected' : ''}`}
                      onClick={() => toggleFilter('waistType', type)}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              </div>

              <div className="filter-actions">
                <button className="apply-filters">Filtreleri Uygula</button>
                <button className="reset-filters">Tüm Filtreleri Temizle</button>
              </div>
            </div>

            {/* Ürün Listesi */}
            <div className="product-list">
              {products.map(product => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.title} />
                    <button className="wishlist-btn">
                      <FaHeart />
                    </button>
                  </div>
                  <div className="product-info">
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
                <li><Link to="/">Sıkça Sorulan Sorular</Link></li>
                <li><Link to="/">İade ve Değişim</Link></li>
                <li><Link to="/">Üyelik Sözleşmesi</Link></li>
                <li><Link to="/">Gizlilik Politikası</Link></li>
                <li><Link to="/">Mesafeli Satış Sözleşmesi</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>HESAP BİLGİLERİM</h3>
              <ul>
                <li><Link to="/">Hesabım</Link></li>
                <li><Link to="/">Siparişlerim</Link></li>
                <li><Link to="/">Adreslerim</Link></li>
                <li><Link to="/">Favorilerim</Link></li>
                <li><Link to="/">Kuponlarım</Link></li>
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
              <img src="https://via.placeholder.com/40" alt="Visa" />
              <img src="https://via.placeholder.com/40" alt="Mastercard" />
              <img src="https://via.placeholder.com/40" alt="PayPal" />
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --primary: #fcca7bff;
          --primary-dark: #e09c5dff;
          --secondary: #4ECDC4;
          --dark: #333333;
          --light: #F8F9FA;
          --gray: #6C757D;
          --white: #FFFFFF;
          --black: #000000;
          --border: #e0e0e0;
        }
        
        /* Header Styles */
        .header {
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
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
        }
        
        .top-links a, .auth-links a {
          color: var(--white);
          margin-right: 15px;
          text-decoration: none;
        }
        
        .auth-links a:last-child {
          margin-right: 0;
        }
        
        .main-header {
          padding: 15px 0;
        }
        
        .main-header .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .logo a {
          font-size: 1.8rem;
          font-weight: bold;
          color: var(--dark);
          text-decoration: none;
        }
        
        .search-bar {
          flex: 1;
          max-width: 500px;
          margin: 0 20px;
          display: flex;
        }
        
        .search-bar input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid var(--border);
          border-radius: 5px 0 0 5px;
          outline: none;
        }
        
        .search-bar button {
          background: var(--primary);
          border: none;
          padding: 0 15px;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          color: var(--white);
        }
        
        .header-icons {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .header-icons a {
          color: var(--dark);
          font-size: 1.2rem;
          text-decoration: none;
          position: relative;
        }
        
        .cart-icon .cart-count {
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
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: var(--dark);
          cursor: pointer;
        }
        
        .main-nav {
          background: var(--light);
          padding: 15px 0;
          border-top: 1px solid var(--border);
        }
        
        .main-nav ul {
          display: flex;
          justify-content: space-between;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .main-nav a {
          color: var(--dark);
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
        }
        
        .main-nav a:hover {
          color: var(--primary);
        }
        
        /* Main Content Styles */
        .product-listing-page {
          background-color: var(--light);
"        }
        
        .main-content {
          padding: 30px 0;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        .page-header {
          margin-bottom: 30px;
        }
        
        .page-header h1 {
          font-size: 1.5rem;
          color: var(--dark);
          margin-bottom: 5px;
        }
        
        .page-header h2 {
          font-size: 1.8rem;
          color: var(--dark);
          margin-bottom: 10px;
        }
        
        .product-count {
          color: var(--gray);
          font-size: 0.9rem;
        }
        
        .listing-container {
          display: flex;
          gap: 30px;
          position: relative;
        }
        
        .mobile-filter-toggle {
          display: none;
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          margin-bottom: 20px;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        
        .filters-sidebar {
          width: 250px;
          background: var(--white);
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--border);
        }
        
        .sidebar-header h3 {
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .close-filters {
          background: none;
          border: none;
          font-size: 1.2rem;
          color: var(--gray);
          cursor: pointer;
          display: none;
        }
        
        .filter-group {
          margin-bottom: 25px;
        }
        
        .filter-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
        }
        
        .filter-header span {
          font-weight: 600;
          color: var(--dark);
        }
        
        .clear-filters {
          background: none;
          border: none;
          color: var(--primary);
          font-size: 0.8rem;
          cursor: pointer;
          text-decoration: underline;
        }
        
        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .filter-option {
          padding: 8px 12px;
          border: 1px solid var(--border);
          border-radius: 5px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .filter-option:hover {
          border-color: var(--primary);
        }
        
        .filter-option.selected {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        
        .filter-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 30px;
        }
        
        .apply-filters, .reset-filters {
          padding: 10px;
          border-radius: 5px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .apply-filters {
          background: var(--primary);
          color: white;
          border: none;
        }
        
        .reset-filters {
          background: none;
          border: 1px solid var(--primary);
          color: var(--primary);
        }
        
        .product-list {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .product-card {
          background: var(--white);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .product-image {
          position: relative;
          height: 300px;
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
        
        .wishlist-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(255,255,255,0.8);
          border: none;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--dark);
          transition: all 0.3s;
        }
        
        .wishlist-btn:hover {
          background: var(--primary);
          color: white;
        }
        
        .product-info {
          padding: 15px;
        }
        
        .product-title {
          font-size: 1rem;
          margin-bottom: 5px;
          color: var(--dark);
          font-weight: 600;
        }
        
        .product-description {
          font-size: 0.9rem;
          color: var(--gray);
          margin-bottom: 5px;
        }
        
        .product-color {
          font-size: 0.8rem;
          color: var(--gray);
          margin-bottom: 10px;
        }
        
        .product-price {
          margin-bottom: 15px;
        }
        
        .current-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--primary);
        }
        
        .original-price {
          font-size: 0.9rem;
          text-decoration: line-through;
          color: var(--gray);
          margin-left: 5px;
        }
        
        .product-actions {
          display: flex;
        }
        
        .add-to-cart {
          flex: 1;
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px;
          border-radius: 5px;
          font-size: 0.9rem;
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
        }
        
        .footer-column p {
          margin-bottom: 20px;
          line-height: 1.6;
          font-size: 0.9rem;
        }
        
        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-column li {
          margin-bottom: 10px;
        }
        
        .footer-column a {
          color: var(--white);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s;
        }
        
        .footer-column a:hover {
          color: var(--primary);
        }
        
        .contact-info li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }
        
        .social-links {
          display: flex;
          gap: 15px;
        }
        
        .social-links a {
          color: var(--white);
          font-size: 1.2rem;
          transition: color 0.3s;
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
        }
        
        .payment-methods {
          display: flex;
          gap: 10px;
        }
        
        .payment-methods img {
          height: 25px;
          width: auto;
        }
        
        /* Responsive Styles */
        @media (max-width: 992px) {
          .search-bar {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .main-nav {
            display: none;
          }
          
          .filters-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            width: 300px;
            height: 100vh;
            z-index: 1000;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            overflow-y: auto;
          }
          
          .filters-sidebar.show {
            transform: translateX(0);
          }
          
          .close-filters {
            display: block;
          }
          
          .mobile-filter-toggle {
            display: flex;
          }
          
          .product-list {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          }
        }
        
        @media (max-width: 768px) {
          .product-list {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .product-image {
            height: 200px;
          }
          
          .footer-top {
            grid-template-columns: repeat(2, 1fr);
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
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductListingPage;