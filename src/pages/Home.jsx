
import React, { useState, useEffect } from "react";
import {
  FaTruck,
  FaPhone,
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaSearch,
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaStarHalfAlt,
  FaCartPlus,
  FaShieldAlt,
  FaUndo,
  FaHeadset,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaChevronRight,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "./logo.png";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/AuthAction";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // çıkış yapma işlemi
  const handleLogout = () => {
    dispatch(logout());
  };
  const categories = [
    { name: "Yeni Gelenler", count: "150+" },
    { name: "Üst Giyim", count: "320+" },
    { name: "Alt Giyim", count: "280+" },
    { name: "Dış Giyim", count: "190+" },
    { name: "Erkek Giyim", count: "420+" },
    { name: "Ayakkabı", count: "230+" },
    { name: "Çanta/Cüzdan", count: "180+" },
    { name: "Şal", count: "90+" },
    { name: "Eşarp", count: "120+" },
    { name: "Aksesuar", count: "310+" },
    { name: "Kozmetik", count: "270+" },
  ];

  const products = [
    {
      id: 1,
      name: "Baskılı Oversize Tişört",
      price: 199.99,
      oldPrice: 249.99,
      discount: 20,
      rating: 4.5,
      isNew: false,
      category: "Üst Giyim",
    },
    {
      id: 2,
      name: "Slim Fit Kot Pantolon",
      price: 349.99,
      oldPrice: 399.99,
      discount: 12,
      rating: 4,
      isNew: true,
      category: "Alt Giyim",
    },
    {
      id: 3,
      name: "Deri Ceket",
      price: 899.99,
      oldPrice: 1099.99,
      discount: 18,
      rating: 5,
      isNew: false,
      category: "Dış Giyim",
    },
    {
      id: 4,
      name: "Spor Ayakkabı",
      price: 599.99,
      oldPrice: 699.99,
      discount: 14,
      rating: 4.5,
      isNew: false,
      category: "Ayakkabı",
    },
    {
      id: 5,
      name: "Kadın Çanta",
      price: 459.99,
      oldPrice: 599.99,
      discount: 23,
      rating: 4,
      isNew: true,
      category: "Çanta/Cüzdan",
    },
    {
      id: 6,
      name: "Şık Kravat",
      price: 149.99,
      oldPrice: 179.99,
      discount: 16,
      rating: 3.5,
      isNew: false,
      category: "Aksesuar",
    },
    {
      id: 7,
      name: "Güneş Gözlüğü",
      price: 279.99,
      oldPrice: 349.99,
      discount: 20,
      rating: 5,
      isNew: false,
      category: "Aksesuar",
    },
    {
      id: 8,
      name: "Desenli Eşarp",
      price: 99.99,
      oldPrice: 129.99,
      discount: 23,
      rating: 4,
      isNew: true,
      category: "Eşarp",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const addToCart = (productName, productPrice) => {
    setCartCount((prev) => prev + 1);
    alert(`${productName} (${productPrice}₺) sepete eklendi!`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="star" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="star empty" />);
    }

    return stars;
  };

  return (
    <div className="modern-store">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-message">
            <FaTruck className="top-icon" />{" "}
            <span>1500₺ ve üzeri alışverişlerde ücretsiz kargo!</span>
          </div>
          <div className="top-links">
            <a href="#">
              <FaPhone className="top-icon" /> <span>Destek Hattı</span>
            </a>
            <a href="#">
              <FaMapMarkerAlt className="top-icon" /> <span>Mağazalarımız</span>
            </a>
            <a href="#">
              <FaQuestionCircle className="top-icon" /> <span>Yardım</span>
            </a>
          
            {auth.authenticate ? (
              <div className="auth-links">
                <span className="flex items-center space-x-2">
                  <FaUser className="auth-icon" />
                  <span> {auth.user.firstName}
                  <a className="ms-2">{auth.user.lastName}</a></span>
                </span>
                <button
                  onClick={handleLogout}
                  className="ml-4 text-red-500 hover:underline"
                >
                  Çıkış Yap
                </button>
              </div>
            ) : (
              <div className="auth-links flex items-center space-x-4">
                <Link to="/login" className="flex items-center space-x-1">
                  <FaUser className="auth-icon" />
                  <span>Giriş Yap</span>
                </Link>
                <Link to="/register">Üye Ol</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="logo">
            <img src={logo} alt="Modern Mağaza" className="logo-img" />
          </div>

          <nav className={`nav-links ${showMobileMenu ? "show" : ""}`}>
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
              <button className="search-btn">
                <FaSearch />
              </button>
            </div>

            <div className="user-actions">
              
              <Link to="/favoriler" className="user-action">
                <FaHeart />
              </Link>
              <Link to="/sepet" className="user-action cart">
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </Link>
            </div>

            <button
              className="mobile-menu-toggle"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Mobile Menu"
            >
              {showMobileMenu ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="hero-slider">
        <div
          className={`slide ${currentSlide === 0 ? "active" : ""}`}
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          }}
        >
          <div className="slide-content">
            <span className="badge pulse">YENİ SEZON</span>
            <h2>Yaz Modasında Şıklığınızı Konuşturun</h2>
            <p>Yeni sezonun en trend ürünleriyle gardırobunuzu yenileyin</p>
            <Link to="/koleksiyon" className="btn btn-primary">
              Alışverişe Başla
            </Link>
          </div>
        </div>

        <div
          className={`slide ${currentSlide === 1 ? "active" : ""}`}
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80')",
          }}
        >
          <div className="slide-content">
            <span className="badge pulse">%50 İNDİRİM</span>
            <h2>Büyük Yaz İndirimleri</h2>
            <p>Sezon sonu indirimleriyle %50'ye varan indirimler</p>
            <Link to="/indirim" className="btn btn-primary">
              Hemen Al
            </Link>
          </div>
        </div>

        <div
          className={`slide ${currentSlide === 2 ? "active" : ""}`}
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80')",
          }}
        >
          <div className="slide-content">
            <span className="badge pulse">YENİ KOLEKSİYON</span>
            <h2>Premium Deri Ürünler</h2>
            <p>Kaliteli deri ürünlerle şıklığınızı tamamlayın</p>
            <Link to="/deri-urunler" className="btn btn-primary">
              Keşfet
            </Link>
          </div>
        </div>

        <div className="slider-controls">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              className={`slider-dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="service">
            <div className="service-icon">
              <FaTruck />
            </div>
            <div className="service-content">
              <h3>Ücretsiz Kargo</h3>
              <p>1500₺ ve üzeri siparişlerde</p>
            </div>
          </div>
          <div className="service">
            <div className="service-icon">
              <FaUndo />
            </div>
            <div className="service-content">
              <h3>Kolay İade</h3>
              <p>14 gün içinde iade imkanı</p>
            </div>
          </div>
          <div className="service">
            <div className="service-icon">
              <FaShieldAlt />
            </div>
            <div className="service-content">
              <h3>Güvenli Alışveriş</h3>
              <p>256-bit SSL sertifikası</p>
            </div>
          </div>
          <div className="service">
            <div className="service-icon">
              <FaHeadset />
            </div>
            <div className="service-content">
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
              <Link
                to={`/${category.name.toLowerCase().replace(" ", "-")}`}
                className="category-card"
                key={index}
              >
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
            <Link to="/tum-urunler" className="view-all">
              Tümünü Gör <FaChevronRight className="view-all-icon" />
            </Link>
          </div>

          <div className="product-grid">
            {products.slice(0, 4).map((product) => (
              <div className="product-card" key={product.id}>
                {product.discount > 0 && (
                  <span className="discount-badge">-%{product.discount}</span>
                )}
                {product.isNew && <span className="new-badge">YENİ</span>}

                <div className="product-image">
                  <img
                    src={`https://source.unsplash.com/random/300x300/?fashion,${product.category},${product.id}`}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="rating">
                    {renderStars(product.rating)}
                    <span>(0)</span>
                  </div>
                  <div className="price">
                    <span className="current-price">
                      {product.price.toFixed(2)}₺
                    </span>
                    {product.oldPrice && (
                      <span className="old-price">
                        {product.oldPrice.toFixed(2)}₺
                      </span>
                    )}
                  </div>
                  <button
                    className="add-to-cart"
                    onClick={() =>
                      addToCart(product.name, product.price.toFixed(2))
                    }
                    aria-label="Sepete Ekle"
                  >
                    <FaCartPlus className="cart-icon" /> Sepete Ekle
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
            <Link to="/kombinler" className="btn btn-secondary">
              Keşfet
            </Link>
          </div>
        </div>
      </section>

      {/* Discount Products */}
      <section className="discount-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">İndirimli Ürünler</h2>
            <Link to="/indirimli-urunler" className="view-all">
              Tümünü Gör <FaChevronRight className="view-all-icon" />
            </Link>
          </div>

          <div className="product-grid">
            {products.slice(4, 8).map((product) => (
              <div className="product-card" key={product.id}>
                {product.discount > 0 && (
                  <span className="discount-badge">-%{product.discount}</span>
                )}
                {product.isNew && <span className="new-badge">YENİ</span>}
                <div className="product-image">
                  <img
                    src={`https://source.unsplash.com/random/300x300/?fashion,${
                      product.category
                    },${product.id + 10}`}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="rating">
                    {renderStars(product.rating)}
                    <span>(0)</span>
                  </div>
                  <div className="price">
                    <span className="current-price">
                      {product.price.toFixed(2)}₺
                    </span>
                    {product.oldPrice && (
                      <span className="old-price">
                        {product.oldPrice.toFixed(2)}₺
                      </span>
                    )}
                  </div>
                  <button
                    className="add-to-cart"
                    onClick={() =>
                      addToCart(product.name, product.price.toFixed(2))
                    }
                    aria-label="Sepete Ekle"
                  >
                    <FaCartPlus className="cart-icon" /> Sepete Ekle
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
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="E-posta adresiniz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="E-posta adresi"
            />
            <button type="submit" className="btn btn-newsletter">
              Abone Ol
            </button>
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
                <li>
                  <Link to="/sikca-sorulan-sorular">Sıkça Sorulan Sorular</Link>
                </li>
                <li>
                  <Link to="/odeme-secenekleri">Ödeme Seçenekleri</Link>
                </li>
                <li>
                  <Link to="/teslimat-ve-iade">Teslimat ve İade</Link>
                </li>
                <li>
                  <Link to="/site-kullanim">Site Kullanımı</Link>
                </li>
                <li>
                  <Link to="/uyelik-bilgileri">Üyelik Bilgileri</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Modern Mağaza</h3>
              <ul>
                <li>
                  <Link to="/hakkimizda">Hakkımızda</Link>
                </li>
                <li>
                  <Link to="/gizlilik-politikasi">Gizlilik Politikası</Link>
                </li>
                <li>
                  <Link to="/kullanim-kosullari">Kullanım Koşulları</Link>
                </li>
                <li>
                  <Link to="/iletisim">İletişim</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Bizi Takip Edin</h3>
              <div className="social-links">
                <a href="#" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="#" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="#" aria-label="YouTube">
                  <FaYoutube />
                </a>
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
              <p>
                <FaPhone className="contact-icon" /> +90 (850) 255 06 45
              </p>
              <p>Çağrı Merkezi: 09:00 - 18:00</p>
            </div>
          </div>
  <div className="footer-bottom">
            <p>© 2025 Modern Mağaza. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --primary: #8a68a8ff;
          --primary-light: #f7f7f7ff;
          --primary-dark: #9164b8ff;
          --secondary: #2ed573;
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
          --info: #1e90ff;
          --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.12);
          --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
          --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
          --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          --border-radius: 8px;
          --border-radius-sm: 4px;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Poppins", sans-serif;
          background-color: var(--light);
          color: var(--dark);
          line-height: 1.6;
        }

        a {
          text-decoration: none;
          color: inherit;
          transition: var(--transition);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
          width: 100%;
        }

        /* Buttons */
        .btn {
          display: inline-block;
          padding: 12px 24px;
          border-radius: var(--border-radius);
          font-weight: 600;
          text-align: center;
          cursor: pointer;
          transition: var(--transition);
          border: none;
          font-size: 0.95rem;
        }

        .btn-primary {
          background-color: var(--primary);
          color: var(--white);
          box-shadow: var(--shadow-sm);
        }

        .btn-primary:hover {
          background-color: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-secondary {
          background-color: var(--secondary);
          color: var(--white);
          box-shadow: var(--shadow-sm);
        }

        .btn-secondary:hover {
          background-color: var(--secondary-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-newsletter {
          background-color: var(--dark);
          color: var(--white);
        }

        .btn-newsletter:hover {
          background-color: var(--black);
        }

        /* Top Bar */
        .top-bar {
          background: var(--dark);
          color: var(--white);
          padding: 10px 0;
          font-size: 0.85rem;
        }

        .top-bar .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        .top-message,
        .top-links {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .top-icon {
          color: var(--primary-light);
          font-size: 0.9rem;
        }

        .top-links a {
          display: flex;
          align-items: center;
          gap: 5px;
          transition: opacity 0.3s;
          color: rgba(255, 255, 255, 0.8);
        }

        .top-links a:hover {
          color: var(--white);
          opacity: 1;
        }

        .auth-links {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-left: 20px;
        }

        .auth-links a {
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.85rem;
        }

        .auth-links a:hover {
          color: var(--white);
        }

        .auth-icon {
          font-size: 0.9rem;
        }

        /* Header */
        .header {
          background: var(--white);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: var(--transition);
        }

        .header.scrolled {
          box-shadow: var(--shadow-lg);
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
        }

        .logo-img {
          width: 160px;
          height: 70px;
          object-fit: contain;
        }

        .nav-links {
          display: flex;
          gap: 20px;
        }

        .nav-links a {
          font-weight: 500;
          color: var(--dark);
          padding: 5px 0;
          position: relative;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .search-bar {
          display: flex;
          border: 1px solid var(--light-dark);
          border-radius: var(--border-radius);
          overflow: hidden;
          transition: var(--transition);
        }

        .search-bar:hover {
          border-color: var(--primary-light);
        }

        .search-bar input {
          padding: 10px 15px;
          border: none;
          outline: none;
          min-width: 200px;
          font-size: 0.9rem;
        }

        .search-btn {
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 0 15px;
          cursor: pointer;
          transition: var(--transition);
        }

        .search-btn:hover {
          background: var(--primary-dark);
        }

        .user-actions {
          display: flex;
          gap: 20px;
        }

        .user-action {
          position: relative;
          color: var(--dark);
          font-size: 1.2rem;
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-action:hover {
          color: var(--primary);
          transform: translateY(-2px);
        }

        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--primary);
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }

        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--dark);
          padding: 5px;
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
          background-repeat: no-repeat;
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
          background: rgba(0, 0, 0, 0.5);
          padding: 30px;
          border-radius: var(--border-radius);
          backdrop-filter: blur(5px);
          animation: fadeInUp 0.8s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateY(-50%);
          }
        }

        .badge {
          display: inline-block;
          background: var(--primary);
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          margin-bottom: 15px;
          font-weight: bold;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .pulse {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .slide-content h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
          line-height: 1.2;
        }

        .slide-content p {
          margin-bottom: 25px;
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .slider-controls {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
          z-index: 2;
        }

        .slider-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: var(--transition);
          border: none;
          padding: 0;
        }

        .slider-dot.active {
          background: var(--primary);
          transform: scale(1.3);
        }

        /* Services */
        .services {
          padding: 50px 0;
          background: var(--white);
          border-bottom: 1px solid var(--light-dark);
        }

        .services .container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 30px;
        }

        .service {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          border-radius: var(--border-radius);
          transition: var(--transition);
        }

        .service:hover {
          background: var(--light);
          transform: translateY(-5px);
        }

        .service-icon {
          width: 50px;
          height: 50px;
          background: var(--primary-light);
          color: var(--primary-dark);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
        }

        .service-content h3 {
          font-size: 1.1rem;
          margin-bottom: 5px;
          color: var(--dark);
        }

        .service-content p {
          font-size: 0.9rem;
          color: var(--dark-light);
        }

        /* Categories */
        .categories {
          padding: 70px 0;
          background: var(--white);
        }

        .section-title {
          font-size: 2.2rem;
          text-align: center;
          margin-bottom: 15px;
          color: var(--dark);
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }

        .section-title::after {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: var(--primary);
          border-radius: 3px;
        }

        .section-subtitle {
          text-align: center;
          color: var(--dark-light);
          margin-bottom: 40px;
          font-size: 1.1rem;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 20px;
        }

        .category-card {
          background: var(--light);
          border-radius: var(--border-radius);
          padding: 25px 15px;
          text-align: center;
          transition: var(--transition);
          cursor: pointer;
        }

        .category-card:hover {
          background: var(--primary);
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .category-card:hover h3,
        .category-card:hover p {
          color: var(--white);
        }

        .category-card h3 {
          font-size: 1.1rem;
          margin-bottom: 5px;
          color: var(--dark);
          transition: var(--transition);
        }

        .category-card p {
          font-size: 0.9rem;
          color: var(--dark-light);
          transition: var(--transition);
        }

        /* Products */
        .featured-products,
        .discount-products {
          padding: 70px 0;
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
          font-weight: 600;
          transition: var(--transition);
        }

        .view-all:hover {
          color: var(--primary-dark);
          gap: 8px;
        }

        .view-all-icon {
          font-size: 0.8rem;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 25px;
        }

        .product-card {
          background: var(--white);
          border-radius: var(--border-radius);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
          position: relative;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .discount-badge {
          position: absolute;
          top: 15px;
          left: 15px;
          background: var(--primary);
          color: var(--white);
          padding: 5px 10px;
          border-radius: var(--border-radius-sm);
          font-size: 0.8rem;
          font-weight: bold;
          z-index: 1;
        }

        .new-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: var(--secondary);
          color: var(--white);
          padding: 5px 10px;
          border-radius: var(--border-radius-sm);
          font-size: 0.8rem;
          font-weight: bold;
          z-index: 1;
        }

        .product-image {
          height: 250px;
          overflow: hidden;
          position: relative;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        .product-info {
          padding: 20px;
        }

        .product-info h3 {
          font-size: 1rem;
          margin-bottom: 10px;
          color: var(--dark);
          font-weight: 600;
        }

        .rating {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 10px;
        }

        .star {
          color: var(--warning);
          font-size: 0.9rem;
        }

        .star.empty {
          color: var(--light-dark);
        }

        .rating span {
          font-size: 0.8rem;
          color: var(--dark-light);
        }

        .price {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }

        .current-price {
          font-size: 1.2rem;
          font-weight: bold;
          color: var(--primary);
        }

        .old-price {
          font-size: 0.9rem;
          color: var(--dark-light);
          text-decoration: line-through;
        }

        .add-to-cart {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 10px;
          background: var(--primary);
          color: var(--white);
          border: none;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: var(--transition);
          font-weight: 500;
          font-size: 0.9rem;
        }

        .add-to-cart:hover {
          background: var(--primary-dark);
        }

        .cart-icon {
          font-size: 1rem;
        }

        /* Promo Banner */
        .promo-banner {
          background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
            url("https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80");
          background-size: cover;
          background-position: center;
          padding: 100px 0;
          color: var(--white);
          text-align: center;
        }

        .banner-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .banner-content h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .banner-content p {
          font-size: 1.1rem;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        /* Newsletter */
        .newsletter {
          padding: 70px 0;
          background: var(--primary);
          color: var(--white);
          text-align: center;
        }

        .newsletter-content h2 {
          font-size: 2rem;
          margin-bottom: 15px;
        }

        .newsletter-content p {
          font-size: 1.1rem;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        .newsletter-form {
          display: flex;
          max-width: 500px;
          margin: 0 auto;
        }

        .newsletter-form input {
          flex: 1;
          padding: 15px;
          border: none;
          border-radius: var(--border-radius-sm) 0 0 var(--border-radius-sm);
          font-size: 1rem;
          outline: none;
        }

        .newsletter-form button {
          padding: 0 30px;
          border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0;
          background: var(--dark);
          color: var(--white);
          border: none;
          cursor: pointer;
          transition: var(--transition);
          font-weight: 600;
        }

        .newsletter-form button:hover {
          background: var(--black);
        }

        .subscribe-message {
          margin-top: 20px;
          padding: 10px;
          background: var(--success);
          border-radius: var(--border-radius-sm);
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Footer */
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: 70px 0 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }

        .footer-col h3 {
          font-size: 1.3rem;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 10px;
        }

        .footer-col h3::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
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
          color: rgba(255, 255, 255, 0.7);
          transition: var(--transition);
          font-size: 0.95rem;
        }

        .footer-col a:hover {
          color: var(--white);
          padding-left: 5px;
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
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: var(--white);
          transition: var(--transition);
          font-size: 1rem;
        }

        .social-links a:hover {
          background: var(--primary);
          transform: translateY(-3px);
        }

        .payment-methods {
          display: flex;
          gap: 15px;
          font-size: 1.8rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .contact p {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
          color: rgba(255, 255, 255, 0.7);
        }

        .contact-icon {
          color: var(--primary);
          font-size: 1.1rem;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 20px 0;
          text-align: center;
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .nav-links {
            gap: 15px;
          }

          .search-bar input {
            min-width: 150px;
          }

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
        }

        @media (max-width: 768px) {
          .top-bar .container {
            flex-direction: column;
            gap: 10px;
          }

          .top-message {
            justify-content: center;
          }

          .top-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .auth-links {
            margin-left: 0;
          }

          .header .container {
            flex-wrap: wrap;
            gap: 15px;
          }

          .logo {
            order: 1;
          }

          .header-actions {
            order: 3;
            width: 100%;
            justify-content: space-between;
          }

          .nav-links {
            order: 2;
            width: 100%;
            display: none;
          }

          .nav-links.show {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid var(--light-dark);
          }

          .mobile-menu-toggle {
            display: block;
            order: 2;
          }

          .hero-slider {
            height: 350px;
          }

          .slide-content {
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
            width: 90%;
            text-align: center;
            backdrop-filter: none;
            background: rgba(0, 0, 0, 0.7);
          }

          .services .container {
            grid-template-columns: repeat(2, 1fr);
          }

          .category-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .banner-content h2 {
            font-size: 2rem;
          }

          .newsletter-form {
            flex-direction: column;
            gap: 10px;
          }

          .newsletter-form input,
          .newsletter-form button {
            border-radius: var(--border-radius-sm);
          }
        }

        @media (max-width: 576px) {
          .hero-slider {
            height: 300px;
          }

          .slide-content h2 {
            font-size: 1.5rem;
          }

          .slide-content p {
            font-size: 1rem;
          }

          .btn {
            padding: 10px 20px;
          }

          .services .container {
            grid-template-columns: 1fr;
          }

          .category-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .product-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 1.8rem;
          }

          .footer-grid {
            grid-template-columns: 1fr;
          }

          .logo-img {
            height: 30px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;