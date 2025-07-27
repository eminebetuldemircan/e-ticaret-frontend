import React, { useState } from 'react';
import { 
  FaCreditCard,
  FaMoneyBillWave,
  
  FaBarcode,
  FaWallet,
  FaShieldAlt,
  FaLock,
  FaQuestionCircle,
  FaPhone,
  FaChevronDown
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PaymentOptions = () => {
  const [activeTab, setActiveTab] = useState('credit-card');
  const [expandedCard, setExpandedCard] = useState(null);

  const paymentMethods = [
    {
      id: 'credit-card',
      title: 'Kredi Kartı ile Ödeme',
      icon: <FaCreditCard />,
      description: 'Tüm bankaların kredi kartlarıyla güvenli ödeme',
      content: (
        <div className="payment-content">
          <div className="payment-form">
            <div className="form-group">
              <label>Kart Üzerindeki İsim</label>
              <input type="text" placeholder="Ad Soyad" />
            </div>
            <div className="form-group">
              <label>Kart Numarası</label>
              <input type="text" placeholder="0000 0000 0000 0000" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Son Kullanma Tarihi</label>
                <input type="text" placeholder="AA/YY" />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input type="text" placeholder="000" />
              </div>
            </div>
            <button className="pay-button">Ödemeyi Tamamla</button>
            <div className="security-info">
              <FaShieldAlt /> <span>256-bit SSL ile güvenli ödeme</span>
            </div>
          </div>
          <div className="accepted-cards">
            <h4>Kabul Edilen Kartlar</h4>
            <div className="card-icons">
              <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196561.png" alt="Mastercard" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196565.png" alt="American Express" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196566.png" alt="Troy" />
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'bank-transfer',
      title: 'Banka Havalesi / EFT',
      icon: <FaCreditCard />,
      description: 'Banka hesabınızdan direkt ödeme yapın',
      content: (
        <div className="payment-content">
          <div className="bank-info">
            <h4>Banka Bilgilerimiz</h4>
            <div className="info-item">
              <span className="info-label">Banka Adı:</span>
              <span className="info-value">Yapı Kredi Bankası</span>
            </div>
            <div className="info-item">
              <span className="info-label">Şube Kodu:</span>
              <span className="info-value">1234</span>
            </div>
            <div className="info-item">
              <span className="info-label">Hesap No:</span>
              <span className="info-value">5678901234</span>
            </div>
            <div className="info-item">
              <span className="info-label">IBAN:</span>
              <span className="info-value">TR12 3456 7890 1234 5678 9012 34</span>
            </div>
            <div className="info-item">
              <span className="info-label">Alıcı Adı:</span>
              <span className="info-value">Modern Mağaza A.Ş.</span>
            </div>
          </div>
          <div className="bank-instructions">
            <p>
              <strong>Önemli:</strong> Ödeme yaparken sipariş numaranızı açıklama kısmına yazmayı unutmayın.
              Ödemeniz onaylandıktan sonra siparişiniz hazırlanmaya başlayacaktır.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'cash-on-delivery',
      title: 'Kapıda Ödeme',
      icon: <FaMoneyBillWave />,
      description: 'Ürünü teslim alırken nakit veya kredi kartı ile ödeme',
      content: (
        <div className="payment-content">
          <div className="cash-info">
            <h4>Kapıda Ödeme Seçenekleri</h4>
            <div className="option-item">
              <div className="option-icon">
                <FaMoneyBillWave />
              </div>
              <div className="option-text">
                <h5>Nakit Ödeme</h5>
                <p>Kargonuzu teslim alırken nakit olarak ödeme yapabilirsiniz.</p>
              </div>
            </div>
            <div className="option-item">
              <div className="option-icon">
                <FaCreditCard />
              </div>
              <div className="option-text">
                <h5>Kredi Kartı ile Ödeme</h5>
                <p>Kargo görevlisinin POS cihazı ile kredi kartınızdan ödeme yapabilirsiniz.</p>
              </div>
            </div>
          </div>
          <div className="cash-notice">
            <p>
              <strong>Not:</strong> Kapıda ödeme siparişlerinde 10₺ ek hizmet bedeli alınmaktadır.
              1500₺ ve üzeri siparişlerde kapıda ödeme hizmet bedeli alınmaz.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'digital-wallet',
      title: 'Dijital Cüzdanlar',
      icon: <FaWallet />,
      description: 'Hızlı ve güvenli dijital ödeme çözümleri',
      content: (
        <div className="payment-content">
          <div className="wallet-options">
            <h4>Dijital Cüzdan Seçenekleri</h4>
            <div className="wallet-grid">
              <div className="wallet-item">
                <img src="https://cdn-icons-png.flaticon.com/512/2504/2504839.png" alt="PayPal" />
                <span>PayPal</span>
              </div>
              <div className="wallet-item">
                <img src="https://cdn-icons-png.flaticon.com/512/825/825454.png" alt="Apple Pay" />
                <span>Apple Pay</span>
              </div>
              <div className="wallet-item">
                <img src="https://cdn-icons-png.flaticon.com/512/825/825462.png" alt="Google Pay" />
                <span>Google Pay</span>
              </div>
              <div className="wallet-item">
                <img src="https://cdn-icons-png.flaticon.com/512/196/196566.png" alt="Paycell" />
                <span>Paycell</span>
              </div>
            </div>
          </div>
          <div className="wallet-notice">
            <p>
              Dijital cüzdanınızla hızlı ve güvenli ödeme yapabilirsiniz. Ödeme sayfasında seçtiğiniz
              dijital cüzdan uygulamanıza yönlendirileceksiniz.
            </p>
          </div>
        </div>
      )
    }
  ];

  const faqItems = [
    {
      question: "Ödeme işlemi ne kadar sürer?",
      answer: "Kredi kartı ödemeleri anında işleme alınır. Banka havalesi/EFT ödemeleri ise bankanıza göre 1-3 iş günü sürebilir."
    },
    {
      question: "Kredi kartı bilgilerim güvende mi?",
      answer: "Tüm ödeme işlemleri 256-bit SSL şifreleme ile korunmaktadır. Kart bilgileriniz sistemimizde saklanmaz."
    },
    {
      question: "Kapıda ödeme için ek ücret var mı?",
      answer: "1500₺ altındaki siparişlerde 10₺ kapıda ödeme hizmet bedeli alınmaktadır. 1500₺ ve üzeri siparişlerde bu ücret alınmaz."
    },
    {
      question: "Ödeme sonrası fatura nasıl ulaştırılır?",
      answer: "Tüm siparişlerinizle birlikte fiziki fatura gönderilmektedir. Ayrıca e-posta ile dijital kopyası da iletilecektir."
    }
  ];

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="payment-page">
      {/* Hero Section */}
      <section className="payment-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Ana Sayfa</Link>
            <span> / </span>
            <span>Ödeme Seçenekleri</span>
          </div>
          
          <div className="hero-content">
            <div className="hero-icon">
              <FaCreditCard />
            </div>
            <h1>Ödeme Seçenekleri</h1>
            <p className="subtitle">Güvenli ve kolay ödeme yöntemleri</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="container">
          <div className="service-card">
            <FaLock className="service-icon" />
            <h3>Güvenli Ödeme</h3>
            <p>256-bit SSL şifreleme</p>
          </div>
          <div className="service-card">
            <FaShieldAlt className="service-icon" />
            <h3>3D Secure</h3>
            <p>Kart bilgileriniz korunur</p>
          </div>
          <div className="service-card">
            <FaWallet className="service-icon" />
            <h3>Çoklu Ödeme</h3>
            <p>4 farklı ödeme yöntemi</p>
          </div>
          <div className="service-card">
            <FaPhone className="service-icon" />
            <h3>7/24 Destek</h3>
            <p>Ödeme sorunlarınız için</p>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="payment-options-section">
        <div className="container">
          <div className="payment-tabs">
            {paymentMethods.map(method => (
              <button
                key={method.id}
                className={`tab-btn ${activeTab === method.id ? 'active' : ''}`}
                onClick={() => setActiveTab(method.id)}
              >
                <span className="tab-icon">{method.icon}</span>
                <span className="tab-text">
                  <span className="tab-title">{method.title}</span>
                  <span className="tab-desc">{method.description}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="payment-content-wrapper">
            {paymentMethods.map(method => (
              <div 
                key={method.id} 
                className={`payment-tab-content ${activeTab === method.id ? 'active' : ''}`}
              >
                {method.content}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="payment-faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Ödeme Hakkında Sıkça Sorulan Sorular</h2>
            <p>Ödeme süreciyle ilgili merak ettikleriniz</p>
          </div>

          <div className="faq-list">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`faq-item ${expandedCard === index ? 'active' : ''}`}
                onClick={() => toggleCard(index)}
              >
                <div className="faq-question">
                  <h3>{item.question}</h3>
                  <FaChevronDown className="arrow-icon" />
                </div>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="support-cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Ödeme ile ilgili sorun mu yaşıyorsunuz?</h2>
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
          --primary: #FF5A5F;
          --primary-light: #FF7E82;
          --primary-dark: #E04A4F;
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
        .payment-page {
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
        .payment-hero {
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
                      url('https://images.unsplash.com/photo-1604594849809-dfedbc827105?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80');
          background-size: cover;
          background-position: center;
          color: var(--white);
          padding: 80px 0 100px;
          text-align: center;
          position: relative;
        }
        
        .payment-hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
        }
        
        .payment-hero .container {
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
        
        .payment-hero h1 {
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
        
        /* Payment Options Section */
        .payment-options-section {
          padding: 60px 0;
          background: var(--light);
        }
        
        .payment-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 30px;
        }
        
        .tab-btn {
          flex: 1;
          min-width: 200px;
          display: flex;
          align-items: center;
          gap: 15px;
          background: var(--white);
          border: 1px solid var(--light-gray);
          border-radius: var(--radius);
          padding: 15px 20px;
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
        }
        
        .tab-btn:hover {
          border-color: var(--primary);
        }
        
        .tab-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: var(--white);
        }
        
        .tab-btn.active .tab-icon {
          color: var(--white);
        }
        
        .tab-icon {
          font-size: 1.5rem;
          color: var(--primary);
        }
        
        .tab-text {
          display: flex;
          flex-direction: column;
        }
        
        .tab-title {
          font-weight: 600;
          margin-bottom: 3px;
        }
        
        .tab-desc {
          font-size: 0.85rem;
          opacity: 0.8;
        }
        
        .payment-content-wrapper {
          position: relative;
          min-height: 400px;
        }
        
        .payment-tab-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          visibility: hidden;
          transition: var(--transition);
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 30px;
          box-shadow: var(--shadow);
        }
        
        .payment-tab-content.active {
          position: relative;
          opacity: 1;
          visibility: visible;
        }
        
        /* Payment Form Styles */
        .payment-form {
          max-width: 500px;
          margin: 0 auto;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .form-group input {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid var(--light-gray);
          border-radius: var(--radius);
          font-size: 1rem;
          transition: var(--transition);
        }
        
        .form-group input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(255, 90, 95, 0.2);
        }
        
        .form-row {
          display: flex;
          gap: 15px;
        }
        
        .form-row .form-group {
          flex: 1;
        }
        
        .pay-button {
          width: 100%;
          padding: 15px;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: var(--radius);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          margin-top: 10px;
        }
        
        .pay-button:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        
        .security-info {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 15px;
          font-size: 0.85rem;
          color: var(--gray);
        }
        
        .accepted-cards {
          margin-top: 40px;
          text-align: center;
        }
        
        .accepted-cards h4 {
          margin-bottom: 15px;
          font-size: 1rem;
          color: var(--gray);
        }
        
        .card-icons {
          display: flex;
          justify-content: center;
          gap: 15px;
        }
        
        .card-icons img {
          height: 30px;
          filter: grayscale(30%);
          opacity: 0.8;
          transition: var(--transition);
        }
        
        .card-icons img:hover {
          filter: grayscale(0);
          opacity: 1;
        }
        
        /* Bank Transfer Styles */
        .bank-info {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .bank-info h4 {
          margin-bottom: 20px;
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .info-item {
          display: flex;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px dashed var(--light-gray);
        }
        
        .info-label {
          font-weight: 500;
          width: 120px;
          color: var(--dark);
        }
        
        .info-value {
          flex: 1;
          color: var(--gray);
        }
        
        .bank-instructions {
          margin-top: 30px;
          padding: 15px;
          background: rgba(255, 90, 95, 0.05);
          border-radius: var(--radius);
          border-left: 3px solid var(--primary);
        }
        
        .bank-instructions p {
          margin: 0;
          color: var(--gray);
        }
        
        /* Cash on Delivery Styles */
        .cash-info {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .cash-info h4 {
          margin-bottom: 20px;
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .option-item {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--light-gray);
        }
        
        .option-icon {
          font-size: 1.5rem;
          color: var(--primary);
        }
        
        .option-text h5 {
          margin-bottom: 5px;
          font-size: 1rem;
          color: var(--dark);
        }
        
        .option-text p {
          margin: 0;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .cash-notice {
          margin-top: 30px;
          padding: 15px;
          background: rgba(255, 90, 95, 0.05);
          border-radius: var(--radius);
          border-left: 3px solid var(--primary);
        }
        
        .cash-notice p {
          margin: 0;
          color: var(--gray);
        }
        
        /* Digital Wallet Styles */
        .wallet-options {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .wallet-options h4 {
          margin-bottom: 20px;
          font-size: 1.2rem;
          color: var(--dark);
        }
        
        .wallet-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 15px;
        }
        
        .wallet-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 15px;
          border: 1px solid var(--light-gray);
          border-radius: var(--radius);
          transition: var(--transition);
          cursor: pointer;
        }
        
        .wallet-item:hover {
          border-color: var(--primary);
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        
        .wallet-item img {
          width: 40px;
          height: 40px;
          object-fit: contain;
        }
        
        .wallet-item span {
          font-size: 0.85rem;
          color: var(--dark);
        }
        
        .wallet-notice {
          margin-top: 30px;
          padding: 15px;
          background: rgba(255, 90, 95, 0.05);
          border-radius: var(--radius);
          border-left: 3px solid var(--primary);
        }
        
        .wallet-notice p {
          margin: 0;
          color: var(--gray);
        }
        
        /* FAQ Section */
        .payment-faq-section {
          padding: 60px 0;
          background: var(--white);
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .section-header h2 {
          font-size: 1.8rem;
          margin-bottom: 10px;
          color: var(--dark);
        }
        
        .section-header p {
          color: var(--gray);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .faq-list {
          max-width: 800px;
          margin: 0 auto;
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
          .payment-tabs {
            flex-direction: column;
          }
          
          .tab-btn {
            width: 100%;
          }
          
          .payment-content-wrapper {
            min-height: 500px;
          }
        }
        
        @media (max-width: 768px) {
          .payment-hero {
            padding: 60px 0 80px;
          }
          
          .payment-hero h1 {
            font-size: 2rem;
          }
          
          .subtitle {
            font-size: 1rem;
          }
          
          .services-section .container {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          }
          
          .form-row {
            flex-direction: column;
            gap: 0;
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
          .payment-hero h1 {
            font-size: 1.8rem;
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

export default PaymentOptions;