import React, { useState } from 'react';
import { 
  FaQuestionCircle,
  FaAngleDown,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaCreditCard,
  FaBoxOpen,
  FaExchangeAlt,
  FaTag,
  FaPhone,
  FaHeadset,
  FaSearch,
  FaShoppingBag
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const faqItems = [
    {
      question: "Siparişimi nasıl takip edebilirim?",
      answer: "Siparişinizi 'Hesabım' bölümünden veya sipariş onay e-postasındaki takip bağlantısından takip edebilirsiniz. Kargo bilgileri siparişiniz kargoya verildikten sonra güncellenir.",
      category: "siparis"
    },
    {
      question: "Ücretsiz kargo şartı nedir?",
      answer: "1500₺ ve üzeri tüm siparişlerde ücretsiz kargo imkanı sunuyoruz. Kargo ücreti sipariş tutarına otomatik olarak yansıtılır. Altındaki siparişler için 14.99 TL kargo ücreti uygulanır.",
      category: "kargo"
    },
    {
      question: "Ürün iade süreci nasıl işliyor?",
      answer: "14 gün içinde 'İade Talebi Oluştur' butonunu kullanarak iade sürecini başlatabilirsiniz. Ürünün orijinal ambalajında ve etiketli olması gerekmektedir. Kargo ücreti müşteriye aittir.",
      category: "iade"
    },
    {
      question: "Ürünleriniz orijinal mi?",
      answer: "Tüm ürünlerimiz distribütör garantili ve %100 orijinaldir. Sahte ürün satışı yapmıyoruz. Ürünlerimiz markaların yetkili distribütörlerinden temin edilmektedir.",
      category: "urun"
    },
    {
      question: "Kredi kartı bilgilerim güvende mi?",
      answer: "Ödeme işlemleri 256 bit SSL sertifikası ile korunmaktadır. Kart bilgileriniz asla sistemimizde saklanmaz. Tüm ödemeler bankaların güvenli ödeme altyapıları üzerinden gerçekleşir.",
      category: "odeme"
    },
    {
      question: "Hediye paketi seçeneği var mı?",
      answer: "Evet, siparişiniz için hediye paketi seçeneğini tercih edebilirsiniz. Ödeme sayfasında 'Bu sipariş hediye olsun' seçeneğini işaretleyerek özel hediye ambalajı ve notu ekleyebilirsiniz.",
      category: "siparis"
    },
    {
      question: "Stokta olmayan ürünleri ne zaman getirirsiniz?",
      answer: "Stokta olmayan ürünler için 'Stok Habercisi' butonuna tıklayarak e-posta bildirimi alabilirsiniz. Ürünler stoklara eklendiğinde size özel indirim kuponu ile bilgilendirileceksiniz.",
      category: "urun"
    },
    {
      question: "Faturalı ürün gönderiyor musunuz?",
      answer: "Tüm siparişlerinizle birlikte orijinal fatura gönderilmektedir. Kurumsal alımlar için özel faturalandırma taleplerinizi müşteri hizmetlerimizle paylaşabilirsiniz.",
      category: "siparis"
    }
  ];

  const categories = [
    { id: "all", name: "Tüm Sorular", icon: <FaQuestionCircle /> },
    { id: "siparis", name: "Sipariş Süreci", icon: <FaBoxOpen /> },
    { id: "kargo", name: "Kargo", icon: <FaTruck /> },
    { id: "iade", name: "İade & Değişim", icon: <FaExchangeAlt /> },
    { id: "odeme", name: "Ödeme", icon: <FaCreditCard /> },
    { id: "urun", name: "Ürünler", icon: <FaTag /> }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFaqs = faqItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="faq-page">
      {/* Hero Section */}
      <section className="faq-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Ana Sayfa</Link>
            <span> / </span>
            <span>Sıkça Sorulan Sorular</span>
          </div>
          
          <div className="hero-content">
            <div className="hero-icon">
              <FaQuestionCircle />
            </div>
            <h1>Sıkça Sorulan Sorular</h1>
            <p className="subtitle">Modern Mağaza hakkında merak ettiğiniz her şey</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="container">
          <div className="service-card">
            <FaTruck className="service-icon" />
            <h3>Ücretsiz Kargo</h3>
            <p>1500₺ ve üzeri siparişlerde</p>
          </div>
          <div className="service-card">
            <FaUndo className="service-icon" />
            <h3>Kolay İade</h3>
            <p>14 gün içinde iade imkanı</p>
          </div>
          <div className="service-card">
            <FaShieldAlt className="service-icon" />
            <h3>Güvenli Alışveriş</h3>
            <p>256-bit SSL sertifikası</p>
          </div>
          <div className="service-card">
            <FaHeadset className="service-icon" />
            <h3>7/24 Destek</h3>
            <p>Canlı destek hattı</p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-content-section">
        <div className="container">
          <div className="faq-search">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input 
                type="text" 
                placeholder="Sorunuzu arayın..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="faq-main-content">
            {/* Categories */}
            <div className="faq-categories">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="faq-list-container">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((item, index) => (
                  <div 
                    key={index} 
                    className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="faq-question">
                      <h3>{item.question}</h3>
                      <FaAngleDown className="arrow-icon" />
                    </div>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <img src="https://cdn.dribbble.com/users/2382015/screenshots/6065978/media/8b4662f8023e4e2295f865106b5d3a7e.gif" alt="No results" />
                  <h3>Aradığınız soru bulunamadı</h3>
                  <p>Farklı bir arama terimi veya kategori deneyebilirsiniz</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="support-cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Yardıma mı ihtiyacınız var?</h2>
              <p>Canlı destek ekibimiz sorularınızı yanıtlamak için hazır bekliyor. 7/24 hizmet veren destek hattımızla hemen iletişime geçin.</p>
              <div className="cta-buttons">
                <a href="tel:+908502550645" className="btn btn-primary">
                  <FaPhone /> 0850 255 06 45
                </a>
                <Link to="/iletisim" className="btn btn-secondary">Mesaj Gönder</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        :root {
          --primary: #ffce5aff;
          --primary-light: #ffdd7eff;
          --primary-dark: #e0b84aff;
          --secondary: #00A699;
          --dark: #2D2926;
          --light: #F7F7F7;
          --gray: #767676;
          --light-gray: #E8E8E8;
          --white: #FFFFFF;
          --shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          --shadow-lg: 0 5px 15px rgba(0, 0, 0, 0.1);
          --radius: 8px;
          --radius-lg: 12px;
          --transition: all 0.3s ease;
        }
        
        /* Base Styles */
        .faq-page {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: var(--dark);
          line-height: 1.6;
        }
        
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        /* Hero Section */
        .faq-hero {
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
                      url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80');
          background-size: cover;
          background-position: center;
          color: var(--white);
          padding: 80px 0 100px;
          text-align: center;
          position: relative;
        }
        
        .faq-hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
        }
        
        .faq-hero .container {
          position: relative;
          z-index: 1;
        }
        
        .breadcrumb {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-bottom: 30px;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
        }
        
        .breadcrumb a {
          color: var(--white);
          text-decoration: none;
          transition: var(--transition);
        }
        
        .breadcrumb a:hover {
          color: var(--primary-light);
        }
        
        .hero-content {
          max-width: 700px;
          margin: 0 auto;
        }
        
        .hero-icon {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          margin-bottom: 25px;
          font-size: 30px;
          color: var(--white);
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        
        .faq-hero h1 {
          font-size: 2.5rem;
          margin-bottom: 15px;
          font-weight: 700;
          color: var(--white);
        }
        
        .subtitle {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin: 0 auto;
        }
        
        /* Services Section */
        .services-section {
          padding: 40px 0;
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        
        .services-section .container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }
        
        .service-card {
          text-align: center;
          padding: 25px 15px;
          border-radius: var(--radius);
          transition: var(--transition);
        }
        
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        
        .service-icon {
          font-size: 2rem;
          color: var(--primary);
          margin-bottom: 15px;
        }
        
        .service-card h3 {
          font-size: 1.1rem;
          margin-bottom: 8px;
          color: var(--dark);
        }
        
        .service-card p {
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        /* FAQ Content Section */
        .faq-content-section {
          padding: 60px 0;
          background: var(--light);
        }
        
        /* Search */
        .faq-search {
          margin-bottom: 30px;
        }
        
        .search-container {
          position: relative;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
        }
        
        .search-container input {
          width: 100%;
          padding: 12px 20px 12px 45px;
          border: 1px solid var(--light-gray);
          border-radius: var(--radius-lg);
          font-size: 1rem;
          transition: var(--transition);
        }
        
        .search-container input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(255, 90, 95, 0.2);
        }
        
        /* Main Content */
        .faq-main-content {
          display: flex;
          gap: 30px;
        }
        
        /* Categories */
        .faq-categories {
          flex: 0 0 250px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .category-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--white);
          border: 1px solid var(--light-gray);
          border-radius: var(--radius);
          padding: 12px 15px;
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
          color: var(--dark);
        }
        
        .category-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        
        .category-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: var(--white);
        }
        
        .category-btn.active .category-icon {
          color: var(--white);
        }
        
        .category-icon {
          font-size: 1rem;
          color: var(--primary);
        }
        
        .category-name {
          flex: 1;
        }
        
        /* FAQ List */
        .faq-list-container {
          flex: 1;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          overflow: hidden;
        }
        
        .faq-item {
          border-bottom: 1px solid var(--light-gray);
          transition: var(--transition);
        }
        
        .faq-item:last-child {
          border-bottom: none;
        }
        
        .faq-item:hover {
          background: rgba(255, 90, 95, 0.03);
        }
        
        .faq-question {
          padding: 20px 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        }
        
        .faq-question h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0;
          color: var(--dark);
          flex: 1;
          transition: var(--transition);
        }
        
        .faq-item.active .faq-question h3 {
          color: var(--primary);
        }
        
        .arrow-icon {
          font-size: 18px;
          color: var(--gray);
          transition: var(--transition);
          margin-left: 15px;
        }
        
        .faq-item.active .arrow-icon {
          transform: rotate(180deg);
          color: var(--primary);
        }
        
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 90, 95, 0.03);
        }
        
        .faq-item.active .faq-answer {
          max-height: 500px;
          padding: 0 25px 25px;
        }
        
        .faq-answer p {
          margin: 0;
          color: var(--gray);
          line-height: 1.7;
        }
        
        /* No Results */
        .no-results {
          padding: 50px 20px;
          text-align: center;
        }
        
        .no-results img {
          max-width: 200px;
          margin-bottom: 20px;
        }
        
        .no-results h3 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: var(--dark);
        }
        
        .no-results p {
          color: var(--gray);
          max-width: 400px;
          margin: 0 auto;
        }
        
        /* Support CTA */
        .support-cta {
          padding: 80px 0;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
          color: var(--white);
        }
        
        .cta-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        
        .cta-text h2 {
          font-size: 1.8rem;
          margin-bottom: 15px;
        }
        
        .cta-text p {
          margin-bottom: 25px;
          font-size: 1.05rem;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .cta-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
        }
        
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 25px;
          border-radius: var(--radius);
          font-weight: 600;
          text-decoration: none;
          transition: var(--transition);
          font-size: 0.95rem;
        }
        
        .btn-primary {
          background: var(--white);
          color: var(--primary);
          gap: 8px;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        
        .btn-secondary {
          background: transparent;
          color: var(--white);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }
        
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--white);
        }
        
        /* Responsive */
        @media (max-width: 992px) {
          .faq-main-content {
            flex-direction: column;
          }
          
          .faq-categories {
            flex-direction: row;
            flex-wrap: wrap;
            flex: 1;
          }
          
          .category-btn {
            flex: 1 0 calc(50% - 10px);
          }
        }
        
        @media (max-width: 768px) {
          .faq-hero {
            padding: 60px 0 80px;
          }
          
          .faq-hero h1 {
            font-size: 2rem;
          }
          
          .subtitle {
            font-size: 1rem;
          }
          
          .services-section .container {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          }
          
          .faq-question {
            padding: 18px 20px;
          }
          
          .faq-item.active .faq-answer {
            padding: 0 20px 20px;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .btn {
            width: 100%;
            max-width: 250px;
          }
        }
        
        @media (max-width: 576px) {
          .faq-hero h1 {
            font-size: 1.8rem;
          }
          
          .category-btn {
            flex: 1 0 100%;
          }
          
          .faq-question h3 {
            font-size: 1rem;
          }
          
          .faq-answer p {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
};

export default FAQ;