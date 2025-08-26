import React, { useState } from 'react';
import { 
  FaQuestionCircle,
  FaAngleDown,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaSearch,
  FaShoppingBag,
  FaChevronLeft,
  FaPhone,
  FaStar,
  FaRegStar,
  FaThumbsUp
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const faqItems = [
    {
      question: "Siparişimi nasıl takip edebilirim?",
      answer: "Siparişinizi 'Hesabım' bölümünden veya sipariş onay e-postasındaki takip bağlantısından takip edebilirsiniz. Kargo bilgileri siparişiniz kargoya verildikten sonra güncellenir.",
      category: "siparis",
      helpful: 124
    },
    {
      question: "Ücretsiz kargo şartı nedir?",
      answer: "1500₺ ve üzeri tüm siparişlerde ücretsiz kargo imkanı sunuyoruz. Kargo ücreti sipariş tutarına otomatik olarak yansıtılır.",
      category: "kargo",
      helpful: 89
    },
    {
      question: "Ürün iade süreci nasıl işliyor?",
      answer: "14 gün içinde 'İade Talebi Oluştur' butonunu kullanarak iade sürecini başlatabilirsiniz. Ürünün orijinal ambalajında ve etiketli olması gerekmektedir.",
      category: "iade",
      helpful: 156
    },
    {
      question: "Ürünleriniz orijinal mi?",
      answer: "Tüm ürünlerimiz distribütör garantili ve %100 orijinaldir. Sahte ürün satışı yapmıyoruz.",
      category: "urun",
      helpful: 201
    },
    {
      question: "Hesabımı nasıl oluşturabilirim?",
      answer: "Ana sayfamızdaki 'Kayıt Ol' butonuna tıklayarak veya sipariş işlemi sırasında hesabınızı oluşturabilirsiniz.",
      category: "siparis",
      helpful: 67
    },
    {
      question: "Kredi kartı bilgilerim güvende mi?",
      answer: "Tüm ödeme işlemleri 256 bit SSL şifreleme ile korunmaktadır. Kart bilgileriniz asla sistemimizde saklanmaz.",
      category: "siparis",
      helpful: 178
    }
  ];

  const categories = [
    { id: "all", name: "Tüm Sorular", icon: <FaQuestionCircle />, count: faqItems.length },
    { id: "siparis", name: "Sipariş Süreci", icon: <FaShoppingBag />, count: faqItems.filter(f => f.category === 'siparis').length },
    { id: "kargo", name: "Kargo", icon: <FaTruck />, count: faqItems.filter(f => f.category === 'kargo').length },
    { id: "iade", name: "İade & Değişim", icon: <FaUndo />, count: faqItems.filter(f => f.category === 'iade').length },
    { id: "urun", name: "Ürünler", icon: <FaShieldAlt />, count: faqItems.filter(f => f.category === 'urun').length }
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

  const handleHelpful = (index, e) => {
    e.stopPropagation();
    // In a real app, you would send this to your backend
    alert('Teşekkür ederiz! Geri bildiriminiz kaydedildi.');
  };

  const submitFeedback = (e) => {
    e.preventDefault();
    alert(`Teşekkür ederiz! ${rating} yıldız ve "${feedback}" geri bildiriminiz kaydedildi.`);
    setRating(0);
    setFeedback('');
  };

  return (
    <div className="faq-page">
      <div className="faq-container">
        <div className="faq-header">
          <div className="logo-container">
            <h1>Modern Mağaza</h1>
          </div>
          <h2>Sıkça Sorulan Sorular</h2>
          <p className="subtitle">Modern Mağaza hakkında merak ettiğiniz her şey</p>
        </div>
        
        <div className="search-container">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Sorunuzu arayın..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="content-wrapper">
          <div className="categories-sidebar">
            <h3>Kategoriler</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">{category.count}</span>
                </button>
              ))}
            </div>
            
            <div className="feedback-section">
              <h3>Yardım Merkezi Puanı</h3>
              <p>Deneyiminizi nasıl buldunuz?</p>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    onClick={() => setRating(star)}
                    className={star <= rating ? 'active' : ''}
                  >
                    {star <= rating ? <FaStar /> : <FaRegStar />}
                  </span>
                ))}
              </div>
              <form onSubmit={submitFeedback}>
                <textarea
                  placeholder="Görüşleriniz bizim için değerli..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
                <button type="submit" className="submit-feedback">Gönder</button>
              </form>
            </div>
          </div>
          
          <div className="faq-content">
            {filteredFaqs.length > 0 ? (
              <div className="faq-list">
                {filteredFaqs.map((item, index) => (
                  <div 
                    key={index} 
                    className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="faq-question">
                      <div className="question-content">
                        <h3>{item.question}</h3>
                        <span className="category-badge">{categories.find(c => c.id === item.category)?.name}</span>
                      </div>
                      <FaAngleDown className="arrow-icon" />
                    </div>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                      <div className="helpful-section">
                        <span>Bu cevap yardımcı oldu mu?</span>
                        <button 
                          className="helpful-btn"
                          onClick={(e) => handleHelpful(index, e)}
                        >
                          <FaThumbsUp /> Evet ({item.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <img src="/images/no-results.svg" alt="No results" className="no-results-img" />
                <h3>Aradığınız soru bulunamadı</h3>
                <p>Farklı bir arama terimi veya kategori deneyebilirsiniz</p>
                <button 
                  className="reset-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                >
                  Tüm Soruları Göster
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="support-section">
          <div className="support-content">
            <h3>Yardıma mı ihtiyacınız var?</h3>
            <p>Canlı destek ekibimiz sorularınızı yanıtlamak için hazır bekliyor.</p>
            <div className="support-actions">
              <a href="tel:+908502550645" className="support-btn phone">
                <FaPhone /> 0850 255 06 45
              </a>
              <Link to="/iletisim" className="support-btn contact">
                İletişim Formu
              </Link>
            </div>
          </div>
        </div>
        
        <div className="faq-footer">
          <Link to="/" className="back-link">
            <FaChevronLeft /> Ana Sayfaya Dön
          </Link>
          <div className="footer-links">
            <Link to="/kullanim-kosullari">Kullanım Koşulları</Link>
            <Link to="/gizlilik-politikasi">Gizlilik Politikası</Link>
            <Link to="/hakkimizda">Hakkımızda</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        :root {
          --primary: #8a68a8;
          --primary-light: #f3eef8;
          --primary-dark: #7a5a96;
          --white: #ffffff;
          --light: #f9f9f9;
          --gray: #6b7280;
          --dark: #2d3748;
          --border: #e2e8f0;
          --shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          --transition: all 0.3s ease;
        }
        
        .faq-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          background-color: var(--light);
          padding: 40px 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .faq-container {
          background: var(--white);
          border-radius: 16px;
          box-shadow: var(--shadow);
          width: 100%;
          max-width: 1200px;
          overflow: hidden;
        }
        
        .faq-header {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: white;
          padding: 40px;
          text-align: center;
          position: relative;
        }
        
        .logo-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .logo-icon {
          width: 50px;
          height: 50px;
        }
        
        .faq-header h1 {
          font-size: 2rem;
          font-weight: 700;
          margin: 0;
        }
        
        .faq-header h2 {
          font-size: 2.2rem;
          font-weight: 700;
          margin: 10px 0;
        }
        
        .subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin: 0;
        }
        
        .search-container {
          padding: 0 40px;
          margin-top: -25px;
          margin-bottom: 30px;
        }
        
        .search-box {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .search-icon {
          position: absolute;
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
          font-size: 1.1rem;
        }
        
        .search-box input {
          width: 100%;
          padding: 18px 20px 18px 50px;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .search-box input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(138, 104, 168, 0.3);
        }
        
        .content-wrapper {
          display: flex;
          padding: 0 30px 30px;
          gap: 30px;
        }
        
        .categories-sidebar {
          flex: 0 0 280px;
        }
        
        .categories-sidebar h3 {
          color: var(--dark);
          font-size: 1.2rem;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid var(--primary-light);
        }
        
        .category-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .category-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 8px;
          font-size: 0.95rem;
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
          width: 100%;
        }
        
        .category-btn:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }
        
        .category-btn.active {
          background: var(--primary);
          color: var(--white);
          border-color: var(--primary);
        }
        
        .category-icon {
          font-size: 1rem;
        }
        
        .category-name {
          flex: 1;
        }
        
        .category-count {
          background: rgba(255,255,255,0.2);
          padding: 3px 8px;
          border-radius: 20px;
          font-size: 0.8rem;
        }
        
        .category-btn.active .category-count {
          background: rgba(0,0,0,0.2);
        }
        
        .feedback-section {
          margin-top: 40px;
          background: var(--primary-light);
          padding: 20px;
          border-radius: 10px;
        }
        
        .feedback-section h3 {
          color: var(--dark);
          font-size: 1.2rem;
          margin-bottom: 10px;
        }
        
        .feedback-section p {
          color: var(--gray);
          font-size: 0.9rem;
          margin-bottom: 15px;
        }
        
        .star-rating {
          display: flex;
          gap: 5px;
          margin-bottom: 15px;
        }
        
        .star-rating span {
          color: var(--gray);
          cursor: pointer;
          font-size: 1.4rem;
          transition: var(--transition);
        }
        
        .star-rating span.active {
          color: #f59e0b;
        }
        
        .feedback-section textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          min-height: 100px;
          margin-bottom: 15px;
          resize: vertical;
          font-family: inherit;
        }
        
        .submit-feedback {
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          width: 100%;
          transition: var(--transition);
        }
        
        .submit-feedback:hover {
          background: var(--primary-dark);
        }
        
        .faq-content {
          flex: 1;
        }
        
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .faq-item {
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          transition: var(--transition);
          box-shadow: 0 2px 5px rgba(0,0,0,0.03);
        }
        
        .faq-item:hover {
          border-color: var(--primary);
          box-shadow: 0 5px 15px rgba(138, 104, 168, 0.1);
        }
        
        .faq-question {
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          background: var(--white);
        }
        
        .question-content {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .faq-question h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0;
          color: var(--dark);
        }
        
        .category-badge {
          background: var(--primary-light);
          color: var(--primary);
          font-size: 0.75rem;
          padding: 4px 10px;
          border-radius: 20px;
          font-weight: 600;
        }
        
        .arrow-icon {
          font-size: 1.2rem;
          color: var(--gray);
          transition: var(--transition);
        }
        
        .faq-item.active .arrow-icon {
          transform: rotate(180deg);
          color: var(--primary);
        }
        
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease;
          background: var(--light);
        }
        
        .faq-item.active .faq-answer {
          max-height: 500px;
          padding: 20px;
          border-top: 1px solid var(--border);
        }
        
        .faq-answer p {
          margin: 0 0 20px;
          color: var(--gray);
          font-size: 0.95rem;
          line-height: 1.7;
        }
        
        .helpful-section {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .helpful-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          background: var(--primary-light);
          color: var(--primary);
          border: none;
          padding: 8px 15px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 500;
          transition: var(--transition);
        }
        
        .helpful-btn:hover {
          background: var(--primary);
          color: white;
        }
        
        .no-results {
          text-align: center;
          padding: 50px 20px;
          background: var(--light);
          border-radius: 10px;
          margin-top: 20px;
        }
        
        .no-results-img {
          width: 150px;
          margin-bottom: 20px;
          opacity: 0.7;
        }
        
        .no-results h3 {
          font-size: 1.3rem;
          color: var(--dark);
          margin-bottom: 10px;
        }
        
        .no-results p {
          color: var(--gray);
          font-size: 1rem;
          margin-bottom: 20px;
        }
        
        .reset-btn {
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .reset-btn:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }
        
        .support-section {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: white;
          padding: 40px;
          margin: 0 30px 30px;
          border-radius: 15px;
          text-align: center;
        }
        
        .support-content h3 {
          font-size: 1.8rem;
          margin-bottom: 15px;
        }
        
        .support-content p {
          font-size: 1.1rem;
          opacity: 0.9;
          max-width: 700px;
          margin: 0 auto 25px;
        }
        
        .support-actions {
          display: flex;
          justify-content: center;
          gap: 20px;
        }
        
        .support-btn {
          padding: 15px 30px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: var(--transition);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .support-btn.phone {
          background: white;
          color: var(--primary);
        }
        
        .support-btn.contact {
          background: transparent;
          color: white;
          border: 2px solid white;
        }
        
        .support-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .faq-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          border-top: 1px solid var(--border);
        }
        
        .back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-weight: 500;
          text-decoration: none;
          transition: var(--transition);
        }
        
        .back-link:hover {
          color: var(--primary-dark);
          text-decoration: underline;
        }
        
        .footer-links {
          display: flex;
          gap: 20px;
        }
        
        .footer-links a {
          color: var(--gray);
          text-decoration: none;
          transition: var(--transition);
        }
        
        .footer-links a:hover {
          color: var(--primary);
        }
        
        @media (max-width: 992px) {
          .content-wrapper {
            flex-direction: column;
          }
          
          .categories-sidebar {
            flex: 1;
          }
          
          .support-actions {
            flex-direction: column;
            gap: 15px;
          }
          
          .support-btn {
            justify-content: center;
          }
        }
        
        @media (max-width: 768px) {
          .faq-header {
            padding: 30px 20px;
          }
          
          .search-container {
            padding: 0 20px;
          }
          
          .content-wrapper {
            padding: 0 20px 20px;
          }
          
          .support-section {
            margin: 0 20px 20px;
            padding: 30px 20px;
          }
          
          .faq-footer {
            padding: 20px;
            flex-direction: column;
            gap: 15px;
          }
        }
        
        @media (max-width: 576px) {
          .faq-header h2 {
            font-size: 1.8rem;
          }
          
          .question-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          
          .category-badge {
            align-self: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default FAQ;