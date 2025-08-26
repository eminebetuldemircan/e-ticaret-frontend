import React, { useState } from 'react';
import { 
  FaChevronLeft,
  FaShoppingBag,
  FaUserCog,
  FaKey,
  FaAddressCard,
  FaBell,
  FaShieldAlt,
  FaQuestionCircle,
  FaPhone,
  FaChevronDown
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const MembershipInfo = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const membershipSections = [
    {
      id: 'account-settings',
      title: 'Hesap Ayarları',
      icon: <FaUserCog />,
      description: 'Hesap bilgilerinizi yönetin',
      details: [
        "Kişisel bilgilerinizi her zaman güncelleyebilirsiniz",
        "E-posta adresinizi değiştirebilirsiniz",
        "Hesap tercihlerinizi özelleştirebilirsiniz"
      ]
    },
    {
      id: 'security',
      title: 'Güvenlik',
      icon: <FaKey />,
      description: 'Hesabınızın güvenliğini sağlayın',
      details: [
        "Şifrenizi düzenli aralıklarla güncelleyin",
        "İki faktörlü kimlik doğrulama kullanabilirsiniz",
        "Şüpheli etkinlikleri bize bildirin",
        "Oturum açma geçmişinizi kontrol edebilirsiniz"
      ]
    },
    {
      id: 'benefits',
      title: 'Üyelik Avantajları',
      icon: <FaShieldAlt />,
      description: 'Üye olmanın faydaları',
      details: [
        "Özel indirimler ve kampanyalardan yararlanın",
        "Doğum gününüzde özel hediye kuponu kazanın",
        "Erken erişimli ürünleri görüntüleyin",
        "Üyelik puanlarınızı biriktirip harcayabilirsiniz"
      ]
    }
  ];

  const faqItems = [
    {
      question: "Üyelik hesabımı nasıl silebilirim?",
      answer: "Hesabınızı silmek için 'Hesap Ayarları' bölümünden 'Hesabı Kapat' seçeneğini kullanabilirsiniz. Silme işlemi öncesinde bakiyeniz ve açık siparişleriniz kontrol edilecektir."
    },
    {
      question: "Premium üyeliğe nasıl geçiş yapabilirim?",
      answer: "Hesabınızda 'Üyelik Seviyenizi Yükseltin' butonuna tıklayarak premium üyeliğe geçiş yapabilirsiniz. Yıllık veya aylık ödeme seçenekleri mevcuttur."
    },
    {
      question: "Şifremi unuttum ne yapmalıyım?",
      answer: "Giriş sayfasındaki 'Şifremi Unuttum' linkine tıklayarak şifre sıfırlama e-postası talep edebilirsiniz. E-postadaki linkle yeni şifrenizi belirleyebilirsiniz."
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
          <h2>Üyelik Bilgileri</h2>
          <p>Hesabınızı yönetin ve üyelik avantajlarını keşfedin</p>
        </div>
        
        <div className="security-info-box">
          <FaUserCog className="security-icon" />
          <h3>Kişisel Kontrol Merkeziniz</h3>
          <p>Hesap ayarlarınızı düzenleyebilir, güvenlik önlemlerinizi artırabilir ve üyelik avantajlarınızdan en iyi şekilde yararlanabilirsiniz.</p>
        </div>
        
        <div className="payment-methods-list">
          {membershipSections.map(method => (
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
          <p>Üyelik bilgilerinizle ilgili sorularınız için bize ulaşın</p>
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
        
        .membership-levels {
          margin: 40px 0;
        }
        
        .section-title {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: #2c3e50;
          text-align: center;
        }
        
        .levels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .level-card {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 8px;
          transition: transform 0.3s ease;
        }
        
        .level-card:hover {
          transform: translateY(-5px);
        }
        
        .level-icon {
          font-size: 2rem;
          color: #080c1dff;
          margin-bottom: 15px;
        }
        
        .level-card h4 {
          font-size: 1.1rem;
          margin: 0 0 15px 0;
          color: #2c3e50;
        }
        
        .benefits-list {
          margin: 0;
          padding-left: 0;
          list-style: none;
        }
        
        .benefits-list li {
          margin-bottom: 10px;
          font-size: 0.9rem;
          color: #555;
          line-height: 1.5;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }
        
        .benefit-icon {
          font-size: 0.8rem;
          color: #080c1dff;
          margin-top: 3px;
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
          
          .levels-grid {
            grid-template-columns: 1fr;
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

export default MembershipInfo;