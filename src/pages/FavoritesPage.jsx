import React, { useState } from 'react';
import { 
  FaShoppingCart, FaTrash, FaChevronDown, FaChevronUp,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaMapMarkerAlt,
  FaTruck, FaCheck, FaLock, FaArrowLeft, FaUser,
  FaHeart, FaBars, FaFacebook, FaInstagram, FaTwitter,
  FaYoutube, FaPhone, FaEnvelope, FaPlus, FaMinus,
  FaFilter, FaTimes, FaQuestionCircle, FaSearch,
  FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './logo.png';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      title: "Modern Mağaza cep detaylı klasik keten etek",
      color: "Ekru",
      size: "M",
      price: 389.99,
      originalPrice: 429.99,
      image: "https://via.placeholder.com/300x400/EEE?text=Keten+Etek",
      inStock: true,
      inCart: false,
      rating: 4.5,
      reviewCount: 24,
      colors: ["Ekru", "Beyaz", "Siyah"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 2,
      title: "Modern Mağaza oversize pamuklu tişört",
      color: "Siyah",
      size: "L",
      price: 249.99,
      originalPrice: 299.99,
      image: "https://via.placeholder.com/300x400/EEE?text=Tişört",
      inStock: true,
      inCart: true,
      rating: 4.2,
      reviewCount: 18,
      colors: ["Siyah", "Beyaz", "Gri"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 3,
      title: "Modern Mağaza slim fit kot pantolon",
      color: "Mavi",
      size: "36",
      price: 499.99,
      originalPrice: 599.99,
      image: "https://via.placeholder.com/300x400/EEE?text=Pantolon",
      inStock: false,
      inCart: false,
      rating: 4.7,
      reviewCount: 31,
      colors: ["Mavi", "Siyah", "Gri"],
      sizes: ["32", "34", "36", "38"]
    }
  ]);

  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortOption, setSortOption] = useState('default');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  const toggleCartStatus = (id) => {
    setFavorites(favorites.map(item => 
      item.id === id ? { ...item, inCart: !item.inCart } : item
    ));
  };

  const filteredFavorites = () => {
    switch(selectedFilter) {
      case 'inStock': 
        return favorites.filter(item => item.inStock);
      case 'inCart':
        return favorites.filter(item => item.inCart);
      default:
        return favorites;
    }
  };

  const sortedFavorites = () => {
    const filtered = filteredFavorites();
    switch(sortOption) {
      case 'priceLowToHigh':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'priceHighToLow':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...filtered].sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="star half-filled" />);
      } else {
        stars.push(<FaRegStar key={i} className="star" />);
      }
    }
    
    return stars;
  };

  return (
    <div className="modern-favorites">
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
                {favorites.length > 0 && <span className="cart-count">{favorites.length}</span>}
              </Link>
              <Link to="/sepet" className="cart-icon">
                <FaShoppingCart />
                <span className="cart-count">4</span>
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
            <span>Favorilerim</span>
          </div>

          <div className="page-header">
            <h1 className="page-title">Favorilerim</h1>
            <div className="favorites-count">{favorites.length} ürün</div>
          </div>
          
          {/* Filtreleme ve Sıralama */}
          <div className="filters-container">
            <div className="filter-group">
              <label>Filtrele:</label>
              <select 
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">Tüm Ürünler</option>
                <option value="inStock">Stokta Olanlar</option>
                <option value="inCart">Sepete Eklenenler</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Sırala:</label>
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="filter-select"
              >
                <option value="default">Varsayılan</option>
                <option value="priceLowToHigh">Fiyat (Düşük &gt; Yüksek)</option>
                <option value="priceHighToLow">Fiyat (Yüksek &gt; Düşük)</option>
                <option value="rating">Değerlendirme</option>
              </select>
            </div>
          </div>
          
          {favorites.length === 0 ? (
            <div className="empty-favorites">
              <div className="empty-icon">
                <FaRegHeart />
              </div>
              <h2>Favori Listeniz Boş</h2>
              <p>Beğendiğiniz ürünlerin kalp ikonuna basarak favorilerinize ekleyebilirsiniz.</p>
              <Link to="/urunler" className="btn primary">Alışverişe Devam Et</Link>
            </div>
          ) : (
            <div className="favorites-grid">
              {sortedFavorites().map(item => (
                <div className="favorite-item" key={item.id}>
                  <div className="item-image">
                    <Link to={`/urun/${item.id}`}>
                      <img src={item.image} alt={item.title} />
                    </Link>
                    <button 
                      className="remove-favorite"
                      onClick={() => removeFromFavorites(item.id)}
                      aria-label="Favorilerden kaldır"
                    >
                      <FaHeart />
                    </button>
                    {!item.inStock && (
                      <div className="out-of-stock">STOKTA YOK</div>
                    )}
                    {item.originalPrice > item.price && (
                      <div className="discount-badge">
                        %{Math.round((1 - item.price/item.originalPrice) * 100)}
                      </div>
                    )}
                  </div>
                  <div className="item-details">
                    <Link to={`/urun/${item.id}`} className="item-title">{item.title}</Link>
                    
                    <div className="item-rating">
                      <div className="stars">
                        {renderRatingStars(item.rating)}
                        <span className="rating-value">{item.rating.toFixed(1)}</span>
                      </div>
                      <div className="review-count">({item.reviewCount} değerlendirme)</div>
                    </div>
                    
                    <div className="item-variants">
                      <div className="variant-selector">
                        <label>Renk:</label>
                        <select defaultValue={item.color}>
                          {item.colors.map(color => (
                            <option key={color} value={color}>{color}</option>
                          ))}
                        </select>
                      </div>
                      <div className="variant-selector">
                        <label>Beden:</label>
                        <select defaultValue={item.size}>
                          {item.sizes.map(size => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="item-pricing">
                      <span className="price">{item.price.toFixed(2)} ₺</span>
                      {item.originalPrice > item.price && (
                        <span className="original-price">{item.originalPrice.toFixed(2)} ₺</span>
                      )}
                    </div>
                    
                    <div className="item-actions">
                      <button 
                        className={`btn ${item.inCart ? 'outline' : 'primary'} small`}
                        onClick={() => toggleCartStatus(item.id)}
                        disabled={!item.inStock}
                      >
                        {item.inCart ? 'Sepete Eklendi' : 'Sepete Ekle'}
                      </button>
                      <button 
                        className="btn remove-btn"
                        onClick={() => removeFromFavorites(item.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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
        
        body {
          font-family: 'Poppins', sans-serif;
          background-color: var(--light);
          color: var(--dark);
          line-height: 1.6;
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
        }
        
        .main-header .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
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
        }
        
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .page-title {
          font-size: 2rem;
          color: var(--dark);
          font-weight: 700;
        }

        .favorites-count {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 8px 12px;
          border-radius: var(--border-radius);
          font-size: 0.9rem;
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

        .btn.small {
          padding: 8px 16px;
          font-size: 0.9rem;
        }

        /* Filtreleme */
        .filters-container {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }
        
        .filter-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .filter-group label {
          font-weight: 500;
          font-size: 0.95rem;
        }
        
        .filter-select {
          padding: 8px 15px;
          border: 1px solid var(--border);
          border-radius: var(--border-radius-sm);
          font-size: 0.9rem;
          background-color: var(--white);
          cursor: pointer;
          transition: var(--transition);
        }
        
        .filter-select:focus {
          border-color: var(--primary);
          outline: none;
          box-shadow: 0 0 0 3px rgba(138, 104, 168, 0.2);
        }

        /* Boş Favori Listesi */
        .empty-favorites {
          text-align: center;
          padding: 50px 20px;
          background-color: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-sm);
          max-width: 600px;
          margin: 0 auto;
        }

        .empty-icon {
          font-size: 3rem;
          color: var(--danger);
          margin-bottom: 20px;
        }

        .empty-favorites h2 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--dark);
        }

        .empty-favorites p {
          color: var(--gray);
          margin-bottom: 20px;
        }

        /* Favori Ürün Grid */
        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
          margin-top: 20px;
        }

        .favorite-item {
          background-color: var(--white);
          border-radius: var(--border-radius);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
        }

        .favorite-item:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .item-image {
          position: relative;
          height: 300px;
          overflow: hidden;
        }

        .item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }

        .favorite-item:hover .item-image img {
          transform: scale(1.03);
        }

        .remove-favorite {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 36px;
          height: 36px;
          background-color: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          color: var(--danger);
          cursor: pointer;
          font-size: 1.1rem;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
          z-index: 2;
        }

        .remove-favorite:hover {
          background-color: var(--danger);
          color: var(--white);
          transform: scale(1.1);
        }

        .out-of-stock {
          position: absolute;
          bottom: 15px;
          left: 0;
          right: 0;
          background-color: var(--danger);
          color: white;
          padding: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          text-align: center;
        }

        .discount-badge {
          position: absolute;
          top: 15px;
          left: 15px;
          background-color: var(--success);
          color: white;
          padding: 5px 10px;
          border-radius: var(--border-radius);
          font-size: 0.8rem;
          font-weight: 600;
          z-index: 2;
        }

        .item-details {
          padding: 20px;
        }

        .item-title {
          font-size: 1rem;
          margin-bottom: 10px;
          font-weight: 500;
          color: var(--dark);
          display: block;
          transition: var(--transition);
        }

        .item-title:hover {
          color: var(--primary);
        }

        /* Rating */
        .item-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }

        .stars {
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .star {
          color: var(--light-gray);
          font-size: 0.9rem;
        }

        .star.filled, .star.half-filled {
          color: var(--warning);
        }

        .rating-value {
          font-size: 0.85rem;
          font-weight: 600;
          margin-left: 5px;
          color: var(--dark);
        }

        .review-count {
          font-size: 0.8rem;
          color: var(--gray);
        }

        /* Variant Selectors */
        .item-variants {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 15px;
        }

        .variant-selector {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .variant-selector label {
          font-size: 0.85rem;
          color: var(--gray);
          min-width: 40px;
        }

        .variant-selector select {
          flex: 1;
          padding: 6px 10px;
          border: 1px solid var(--border);
          border-radius: 4px;
          font-size: 0.85rem;
          background-color: var(--white);
          cursor: pointer;
        }

        .variant-selector select:focus {
          border-color: var(--primary);
          outline: none;
        }

        /* Pricing */
        .item-pricing {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .price {
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--dark);
        }

        .original-price {
          text-decoration: line-through;
          color: var(--gray);
          font-size: 0.9rem;
        }

        /* Butonlar */
        .item-actions {
          display: flex;
          gap: 10px;
        }

        .remove-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--light);
          border: none;
          color: var(--gray);
          border-radius: var(--border-radius);
        }

        .remove-btn:hover {
          background-color: var(--light-gray);
          color: var(--danger);
        }

        /* Footer Styles */
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 50px 0 20px;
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
          color: var(--white);
        }

        .footer-column p {
          font-size: 0.9rem;
          color: var(--light-dark);
          margin-bottom: 15px;
          line-height: 1.7;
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
        }

        .footer-column ul {
          list-style: none;
        }

        .footer-column li {
          margin-bottom: 12px;
        }

        .footer-column a {
          color: var(--light-dark);
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .footer-column a:hover {
          color: var(--white);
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
          color: var(--light-dark);
        }

        .payment-methods {
          display: flex;
          gap: 15px;
          font-size: 1.5rem;
        }

        /* Responsive Styles */
        @media (max-width: 992px) {
          .favorites-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          }
          
          .header-left {
            order: 1;
          }
          
          .search-bar {
            order: 3;
            width: 100%;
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
            text-align: center;
          }
          
          .top-message, .top-links {
            justify-content: center;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .main-nav {
            position: fixed;
            top: 120px;
            left: 0;
            right: 0;
            background: var(--white);
            box-shadow: var(--shadow-lg);
            padding: 20px;
            z-index: 999;
            transform: translateY(-150%);
            transition: transform 0.3s ease;
          }
          
          .main-nav.show {
            transform: translateY(0);
          }
          
          .main-nav ul {
            flex-direction: column;
            gap: 10px;
          }
          
          .main-nav a {
            display: block;
            padding: 10px;
          }
          
          .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .filters-container {
            flex-direction: column;
            gap: 15px;
          }
        }

        @media (max-width: 576px) {
          .page-title {
            font-size: 1.5rem;
          }
          
          .favorites-grid {
            grid-template-columns: 1fr;
          }
          
          .item-actions {
            flex-direction: column;
          }
          
          .btn {
            width: 100%;
          }
          
          .footer-column {
            min-width: 100%;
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

export default FavoritesPage;