
import React, { useState } from 'react';
import { 
  FaStar, FaRegStar, FaShoppingCart, FaHeart, 
  FaShare, FaChevronLeft, FaChevronRight, 
  FaMinus, FaPlus, FaTruck, FaExchangeAlt, 
  FaShieldAlt, FaFacebook, FaTwitter, FaPinterest, 
  FaWhatsapp, FaEnvelope, FaSearch, FaUser, 
  FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaBars,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaQuestionCircle,
  FaEye, FaInfoCircle, FaYoutube
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './logo.png';

const ProductDetailPage = () => {
  const [selectedColor, setSelectedColor] = useState('Siyah');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [cartCount, setCartCount] = useState(3);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const product = {
    id: 1,
    title: "Modern Mağaza Cep Detaylı Klasik Keten Etek",
    description: "Modern Mağaza klasik tesettür etek, rahat kesim ve kaliteli keten kumaş. Günlük kullanım için ideal, şık ve konforlu bir tasarım.",
    longDescription: "Bu klasik keten etek, %100 doğal keten kumaştan üretilmiştir. Rahat kesimi sayesinde gün boyu konfor sağlar. İki yan cep detayı pratik kullanım sunar. Bel kısmı lastikli olup esnek yapıdadır. Uzunluk 90cm olup tüm boylar için uygundur. Keten kumaş yapısı sayesinde nefes alabilir ve yaz aylarında serin tutar. Düşük bakım gerektirir, makinede yıkanabilir.",
    color: "Siyah",
    colors: ["Siyah", "Bej", "Bordo", "Ekru"],
    price: 389.99,
    originalPrice: 489.99,
    discount: 20,
    images: [
      "https://via.placeholder.com/800x1000/f5f5f5/8a68a8?text=Front+View",
      "https://via.placeholder.com/800x1000/f5f5f5/8a68a8?text=Back+View",
      "https://via.placeholder.com/800x1000/f5f5f5/8a68a8?text=Side+View",
      "https://via.placeholder.com/800x1000/f5f5f5/8a68a8?text=Detail"
    ],
    rating: 0,
    reviewCount: 0,
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    stock: 15,
    brand: "Modern Mağaza",
    sku: "MMKE2023",
    category: "Etekler",
    tags: ["keten", "yazlık", "klasik", "tesettür"],
    details: [
      { title: "Kumaş", value: "%100 Keten" },
      { title: "Bel Tipi", value: "Lastikli Bel" },
      { title: "Cep", value: "2 Yan Cep" },
      { title: "Uzunluk", value: "90 cm" },
      { title: "Yıkama Talimatı", value: "Makinede 30°" },
      { title: "Üretim Yeri", value: "Türkiye" }
    ],
    shippingInfo: "2-3 iş günü içinde kargo. 1500₺ üzeri ücretsiz kargo.",
    returnPolicy: "14 gün içinde iade veya değişim."
  };

  const relatedProducts = [
    {
      id: 2,
      title: "Modern Mağaza Keten Şalvar",
      price: 349.99,
      image: "https://via.placeholder.com/400x500/f5f5f5/8a68a8?text=Shalvar",
      rating: 4
    },
    {
      id: 3,
      title: "Modern Mağaza Keten Bluz",
      price: 299.99,
      image: "https://via.placeholder.com/400x500/f5f5f5/8a68a8?text=Bluz",
      rating: 4.5
    },
    {
      id: 4,
      title: "Modern Mağaza Keten Ceket",
      price: 599.99,
      image: "https://via.placeholder.com/400x500/f5f5f5/8a68a8?text=Ceket",
      rating: 5
    }
  ];

  
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => 
      i < rating ? 
        <FaStar key={i} className="star filled" /> : 
        <FaRegStar key={i} className="star" />
    );
  };

  const handleQuantityChange = (type) => {
    if (type === 'inc' && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === 'dec' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const nextImage = () => {
    setActiveImage((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  return (
    <div className="product-detail-page">
      {/* Header Section */}
      <header className="header">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="container">
            <div className="top-message">
              <FaTruck className="top-icon" /> <span>1500₺ ve üzeri alışverişlerde ücretsiz kargo!</span>
            </div>
            <div className="top-links">
              <a href="#"><FaPhoneAlt className="top-icon" /> <span>Destek Hattı</span></a>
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

      {/* Breadcrumbs */}
      <div className="breadcrumbs container">
        <Link to="/">Ana Sayfa</Link> &gt;
        <Link to="/products">Etekler</Link> &gt;
        <span>{product.title}</span>
      </div>

      {/* Product Main Section */}
      <main className="product-main container">
        <div className="product-gallery">
          <div className="main-image">
            <img src={product.images[activeImage]} alt={product.title} />
            <button className="nav-btn prev" onClick={prevImage}>
              <FaChevronLeft />
            </button>
            <button className="nav-btn next" onClick={nextImage}>
              <FaChevronRight />
            </button>
          </div>
          <div className="thumbnail-gallery">
            {product.images.map((img, index) => (
              <div 
                key={index} 
                className={`thumbnail ${index === activeImage ? 'active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={img} alt={`${product.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="product-info">
          <div className="product-header">
            <h1 className="product-title">{product.title}</h1>
            <div className="product-meta">
              <div className="rating">
                {renderStars(product.rating)}
                <span className="rating-count">({product.reviewCount} değerlendirme)</span>
              </div>
            </div>
          </div>

          <div className="price-section">
            <div className="current-price">{product.price.toFixed(2)} ₺</div>
            {product.originalPrice > product.price && (
              <div className="original-price">{product.originalPrice.toFixed(2)} ₺</div>
            )}
            <div className="tax-info">KDV Dahil</div>
          </div>

          <div className="product-description">
            <p>{product.description}</p>
          </div>

          <div className="color-selector">
            <h3>Renk: <span>{selectedColor}</span></h3>
            <div className="color-options">
            </div>
          </div>

          <div className="size-selector">
            <h3>Beden</h3>
            <div className="size-options">
              {product.sizes.map((size, index) => (
                <div 
                  key={index}
                  className={`size-option ${size === selectedSize ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </div>
              ))}
            </div>
            <Link to="/beden-tablosu" className="size-guide">Beden Tablosu</Link>
          </div>

          <div className="quantity-selector">
            <h3>Adet</h3>
            <div className="quantity-control">
              <button onClick={() => handleQuantityChange('dec')}>
                <FaMinus />
              </button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantityChange('inc')}>
                <FaPlus />
              </button>
            </div>
            <div className="stock-info">
              Stok: <span>{product.stock} adet</span>
            </div>
          </div>

          <div className="product-actions">
            <button className="add-to-cart">
              <FaShoppingCart /> Sepete Ekle
            </button>
            <button 
              className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <FaHeart /> {isWishlisted ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
            </button>
          </div>

          <div className="delivery-info">
            <div className="delivery-option">
              <FaTruck />
              <div>
                <h4>Ücretsiz Kargo</h4>
                <p>1500₺ ve üzeri alışverişlerde</p>
              </div>
            </div>
            <div className="delivery-option">
              <FaExchangeAlt />
              <div>
                <h4>Kolay İade</h4>
                <p>14 gün içinde iade imkanı</p>
              </div>
            </div>
            <div className="delivery-option">
              <FaShieldAlt />
              <div>
                <h4>Güvenli Alışveriş</h4>
                <p>256-bit SSL sertifikası</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Product Tabs Section */}
      <section className="product-tabs container">
        <div className="tabs-header">
          <button 
            className={`tab ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Ürün Açıklaması
          </button>
          <button 
            className={`tab ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Ürün Detayları
          </button>
          <button 
            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Değerlendirmeler ({product.reviewCount})
          </button>
          <button 
            className={`tab ${activeTab === 'shipping' ? 'active' : ''}`}
            onClick={() => setActiveTab('shipping')}
          >
            Teslimat & İade
          </button>
        </div>

        <div className="tabs-content">
          {activeTab === 'description' && (
            <div className="tab-panel active">
              <h3>Ürün Açıklaması</h3>
              <p>{product.longDescription}</p>
            </div>
          )}
          
          {activeTab === 'details' && (
            <div className="tab-panel active">
              <h3>Ürün Detayları</h3>
              <div className="details-grid">
                {product.details.map((detail, index) => (
                  <div className="detail-item" key={index}>
                    <h4>{detail.title}</h4>
                    <p>{detail.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        
          {activeTab === 'shipping' && (
            <div className="tab-panel active">
              <h3>Teslimat Bilgileri</h3>
              <p>{product.shippingInfo}</p>
              
              <h3>İade Politikası</h3>
              <p>{product.returnPolicy}</p>
            </div>
          )}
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
                <li><FaPhoneAlt /> 0850 850 85 85</li>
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
          --primary-light: #f7f7f7;
          --primary-dark: #6a4d89;
          --secondary: #ffffff;
          --dark: #2f3542;
          --dark-light: #57606f;
          --light: #f1f2f6;
          --light-dark: #dfe4ea;
          --white: #ffffff;
          --black: #000000;
          --success: #2ed573;
          --danger: #ff4757;
          --warning: #eccc68;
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
          font-family: 'Poppins', sans-serif;
        }
        
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        a {
          text-decoration: none;
          color: inherit;
        }
        
        ul {
          list-style: none;
        }
        
        button {
          cursor: pointer;
          border: none;
          background: none;
          transition: var(--transition);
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
        
      
        
        @media (max-width: 576px) {
          .main-image {
            height: 300px;
          }
          
          .thumbnail-gallery {
            justify-content: center;
          }
          
          .reviews-summary {
            flex-direction: column;
            gap: 20px;
            align-items: flex-start;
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

export default ProductDetailPage;