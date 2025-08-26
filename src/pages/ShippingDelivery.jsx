import React, { useState } from 'react';
import { 
  FaTruck,
  FaBoxOpen,
  FaExchangeAlt,
  FaClock,
  FaQuestionCircle,
  FaPhone,
  FaChevronDown,
  FaChevronLeft,
  FaShoppingBag,
  FaHome,
  FaStore
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ShippingDelivery = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const deliveryMethods = [
    {
      id: 'standard-delivery',
      title: 'Standart Teslimat',
      icon: <FaTruck />,
      description: 'Siparişlerinizin kapınıza kadar ulaştırılması',
      details: [
        "2-5 iş günü içinde teslimat",
        "Hafta içi 09:00 - 18:00 arası teslimat",
        "Teslimat ücreti: 15₺ (150₺ ve üzeri ücretsiz)",
        "Kargo takip numarası SMS ile bildirilir"
      ]
    },
    {
      id: 'express-delivery',
      title: 'Hızlı Teslimat',
      icon: <FaTruck />,
      description: 'Aynı gün veya ertesi gün teslimat seçeneği',
      details: [
        "Aynı gün teslimat (Saat 14:00'e kadar verilen siparişler)",
        "Ertesi gün teslimat (14:00 sonrası siparişler)",
        "Ek ücret: 30₺",
        "Sadece belirli bölgelerde geçerlidir"
      ]
    },
    {
      id: 'store-pickup',
      title: 'Mağazadan Teslim Al',
      icon: <FaStore />,
      description: 'Siparişinizi mağazamızdan ücretsiz alın',
      details: [
        "Sipariş hazır olduğunda SMS ile bilgilendirme",
        "3 iş günü içinde teslim alma zorunluluğu",
        "Kimlik ve sipariş numarası gereklidir",
        "Çalışma saatleri: 10:00 - 20:00"
      ]
    }
  ];

  const returnPolicies = [
    {
      id: 'return-policy',
      title: 'İade Politikası',
      icon: <FaExchangeAlt />,
      description: 'Ürün iade koşulları ve süreçleri',
      details: [
        "14 gün içinde iade hakkı",
        "Orijinal ambalajında ve etiketli ürünler",
        "Kullanılmamış ve hasarsız ürünler",
        "İade kargo ücreti müşteriye aittir"
      ]
    },
    {
      id: 'refund-process',
      title: 'İade ve İade Süreci',
      icon: <FaClock />,
      description: 'Para iadesi nasıl yapılır?',
      details: [
        "İade onayı sonrası 3-5 iş günü",
        "Orijinal ödeme yöntemine iade",
        "Banka havalesi iadeleri için hesap bilgisi",
        "İade takibi 'Siparişlerim' bölümünden"
      ]
    }
  ];

  const faqItems = [
    {
      question: "Siparişim ne zaman kargoya verilir?",
      answer: "Hafta içi verilen siparişler aynı gün kargoya verilir. 18:00 sonrası ve hafta sonu verilen siparişler bir sonraki iş günü kargolanır."
    },
    {
      question: "Teslimat adresimi nasıl değiştirebilirim?",
      answer: "Siparişiniz kargoya verilmeden önce 'Siparişlerim' bölümünden adres değişikliği yapabilirsiniz. Kargoya verildikten sonra değişiklik yapılamaz."
    },
    {
      question: "İade için nasıl başvuru yapabilirim?",
      answer: "'Siparişlerim' bölümünden iade talep oluşturabilir veya müşteri hizmetlerimizi arayabilirsiniz. Kargo bilgileri size SMS ile iletilecektir."
    },
    {
      question: "Değişim yapabilir miyim?",
      answer: "Maalesef direkt değişim yapılmamaktadır. İade işlemi yapıp yeni ürünü ayrıca sipariş vermeniz gerekmektedir."
    }
  ];

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="info-page">
      <div className="info-container">
        <div className="info-logo">
          <FaShoppingBag /> <span>Modern Mağaza</span>
        </div>
        
        <div className="info-header">
          <h2>Teslimat ve İade Politikası</h2>
          <p>Siparişlerinizin teslimat süreçleri ve iade koşulları</p>
        </div>
        
        <div className="section-title">
          <FaTruck /> <h3>Teslimat Seçenekleri</h3>
        </div>
        
        <div className="payment-methods-list">
          {deliveryMethods.map(method => (
            <div 
              key={method.id} 
              className={`payment-method ${expandedCard === method.id ? 'expanded' : ''}`}
              onClick={() => toggleCard(method.id)}
            >
              <div className="method-header">
                <span className="method-icon">{method.icon}</span>
                <div className="method-title">
                  <h3>{method.title}</h3>
                  <p>{method.description}</p>
                </div>
                <FaChevronDown className={`arrow-icon ${expandedCard === method.id ? 'rotated' : ''}`} />
              </div>
              
              <div className="method-details">
                <ul>
                  {method.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="section-title">
          <FaExchangeAlt /> <h3>İade Politikaları</h3>
        </div>
        
        <div className="payment-methods-list">
          {returnPolicies.map(method => (
            <div 
              key={method.id} 
              className={`payment-method ${expandedCard === method.id ? 'expanded' : ''}`}
              onClick={() => toggleCard(method.id)}
            >
              <div className="method-header">
                <span className="method-icon">{method.icon}</span>
                <div className="method-title">
                  <h3>{method.title}</h3>
                  <p>{method.description}</p>
                </div>
                <FaChevronDown className={`arrow-icon ${expandedCard === method.id ? 'rotated' : ''}`} />
              </div>
              
              <div className="method-details">
                <ul>
                  {method.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="security-info-box">
          <FaBoxOpen className="security-icon" />
          <h3>Kolay İade Süreci</h3>
          <p>Ürünlerinizi kolayca iade edebilirsiniz. İade paketinizi en yakın kargo noktasına bırakmanız yeterli. İade sürecinizi online takip edebilirsiniz.</p>
        </div>
        
        <div className="payment-faq">
          <h3>Sıkça Sorulan Sorular</h3>
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`faq-item ${expandedCard === `faq-${index}` ? 'active' : ''}`}
                onClick={() => toggleCard(`faq-${index}`)}
              >
                <div className="faq-question">
                  <h4>{item.question}</h4>
                  <FaChevronDown className="arrow-icon" />
                </div>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="support-cta">
          <h3>Yardıma mı ihtiyacınız var?</h3>
          <p>Teslimat veya iade ile ilgili sorularınız için bize ulaşın</p>
          <a href="tel:+908502550645" className="info-btn">
            <FaPhone /> 0850 255 06 45
          </a>
        </div>
        
        <div className="info-footer">
          <Link to="/" className="info-link">
            <FaChevronLeft /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>

      <style jsx>{`
        .info-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8f9fa;
          padding: 20px;
        }
        
        .info-container {
          background: #ffffff;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          padding: 40px;
          width: 100%;
          max-width: 800px;
          box-sizing: border-box;
        }
        
        .info-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 1.5rem;
          font-weight: bold;
          color: #050817ff;
          margin-bottom: 20px;
        }
        
        .info-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .info-header h2 {
          font-size: 1.8rem;
          color: #2c3e50;
          margin-bottom: 10px;
        }
        
        .info-header p {
          color: #7f8c8d;
          font-size: 0.9rem;
        }
        
        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 30px 0 15px 0;
          color: #2c3e50;
        }
        
        .section-title h3 {
          font-size: 1.3rem;
          margin: 0;
        }
        
        .payment-methods-list {
          margin-bottom: 30px;
        }
        
        .payment-method {
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          margin-bottom: 15px;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .payment-method:hover {
          border-color: #0e1226ff;
        }
        
        .payment-method.expanded {
          border-color: #0a0d1bff;
          box-shadow: 0 2px 8px rgba(74, 107, 255, 0.2);
        }
        
        .method-header {
          display: flex;
          align-items: center;
          padding: 15px 20px;
          cursor: pointer;
          background-color: #f8f9fa;
        }
        
        .method-icon {
          font-size: 1.5rem;
          color: #060916ff;
          margin-right: 15px;
          min-width: 30px;
        }
        
        .method-title {
          flex: 1;
        }
        
        .method-title h3 {
          font-size: 1.1rem;
          margin: 0 0 5px 0;
          color: #2c3e50;
        }
        
        .method-title p {
          font-size: 0.85rem;
          margin: 0;
          color: #7f8c8d;
        }
        
        .arrow-icon {
          font-size: 1rem;
          color: #7f8c8d;
          transition: transform 0.3s ease;
        }
        
        .arrow-icon.rotated {
          transform: rotate(180deg);
          color: #080c1dff;
        }
        
        .method-details {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
          padding: 0 20px;
          background-color: #ffffff;
        }
        
        .payment-method.expanded .method-details {
          max-height: 500px;
          padding: 15px 20px;
          border-top: 1px solid #f0f0f0;
        }
        
        .method-details ul {
          margin: 0;
          padding-left: 20px;
        }
        
        .method-details li {
          margin-bottom: 8px;
          font-size: 0.9rem;
          color: #555;
          line-height: 1.5;
        }
        
        .security-info-box {
          background: rgba(10, 25, 41, 0.05);
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
          text-align: center;
          border: 1px solid rgba(10, 25, 41, 0.1);
        }
        
        .security-icon {
          font-size: 2rem;
          color: #000000ff;
          margin-bottom: 10px;
        }
        
        .security-info-box h3 {
          font-size: 1.2rem;
          margin: 0 0 10px 0;
          color: #2c3e50;
        }
        
        .security-info-box p {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin: 0;
          line-height: 1.6;
        }
        
        .payment-faq {
          margin: 30px 0;
        }
        
        .payment-faq h3 {
          font-size: 1.2rem;
          margin-bottom: 15px;
          color: #2c3e50;
          text-align: center;
        }
        
        .faq-list {
          border: 1px solid #e0e0e0;
          border-radius: 8px;
        }
        
        .faq-item {
          padding: 15px 20px;
          border-bottom: 1px solid #e0e0e0;
          cursor: pointer;
        }
        
        .faq-item:last-child {
          border-bottom: none;
        }
        
        .faq-item:hover {
          background-color: #f8f9fa;
        }
        
        .faq-item.active {
          background-color: #f8f9fa;
        }
        
        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .faq-question h4 {
          font-size: 0.95rem;
          margin: 0;
          flex: 1;
          color: #2c3e50;
        }
        
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        
        .faq-item.active .faq-answer {
          max-height: 500px;
          padding-top: 10px;
        }
        
        .faq-answer p {
          margin: 0;
          font-size: 0.9rem;
          color: #7f8c8d;
          line-height: 1.6;
        }
        
        .support-cta {
          text-align: center;
          padding: 20px;
          background: rgba(10, 25, 41, 0.05);
          border-radius: 8px;
          margin-bottom: 25px;
        }
        
        .support-cta h3 {
          font-size: 1.1rem;
          margin-bottom: 10px;
          color: #2c3e50;
        }
        
        .support-cta p {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin-bottom: 15px;
        }
        
        .info-btn {
          background: #080c1dff;
          color: #ffffff;
          border: none;
          padding: 12px 25px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        
        .info-btn:hover {
          background: #060a1dff;
        }
        
        .info-footer {
          text-align: center;
          font-size: 0.9rem;
          color: #7f8c8d;
        }
        
        .info-link {
          color: #04091eff;
          font-weight: 500;
          transition: color 0.3s ease;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        
        .info-link:hover {
          color: #02040dff;
          text-decoration: underline;
        }
        
        @media (max-width: 768px) {
          .info-container {
            padding: 25px 20px;
          }
          
          .info-header h2 {
            font-size: 1.5rem;
          }
          
          .method-header {
            padding: 12px 15px;
          }
          
          .section-title h3 {
            font-size: 1.1rem;
          }
        }
        
        @media (max-width: 576px) {
          .info-header h2 {
            font-size: 1.3rem;
          }
          
          .method-title h3 {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ShippingDelivery;