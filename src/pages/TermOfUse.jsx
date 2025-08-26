import React, { useState } from 'react';
import { 
  FaChevronLeft,
  FaShoppingBag,
  FaFileContract,
  FaUserShield,
  FaBalanceScale,
  FaShieldAlt,
  FaQuestionCircle,
  FaPhone,
  FaChevronDown
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TermsOfUse = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const termsSections = [
    {
      id: 'general-terms',
      title: 'Genel Koşullar',
      icon: <FaFileContract />,
      description: 'Site kullanımına ilişkin genel kurallar',
      details: [
        "Bu siteyi kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız",
        "18 yaşından küçüklerin siteyi kullanması yasaktır",
        "Site içeriğinin izinsiz kopyalanması ve kullanılması yasaktır",
        "Kullanıcılar kendi güvenlik bilgilerinden sorumludur"
      ]
    },
    {
      id: 'user-responsibilities',
      title: 'Kullanıcı Yükümlülükleri',
      icon: <FaUserShield />,
      description: 'Kullanıcıların uyması gereken kurallar',
      details: [
        "Yanlış, eksik veya yanıltıcı bilgi vermek yasaktır",
        "Siteyi yasa dışı amaçlarla kullanamazsınız",
        "Diğer kullanıcıların deneyimini olumsuz etkileyecek davranışlar yasaktır",
        "Sistemin işleyişine müdahale etmek kesinlikle yasaktır"
      ]
    },
    {
      id: 'intellectual-property',
      title: 'Fikri Mülkiyet',
      icon: <FaBalanceScale />,
      description: 'Telif hakları ve kullanım izinleri',
      details: [
        "Sitedeki tüm içerik ve materyaller Modern Mağaza'ya aittir",
        "Ticari amaçlı kopyalama, dağıtma veya sergileme yasaktır",
        "Marka, logo ve ticari bilgilerin izinsiz kullanımı yasaktır",
        "İzin alınarak yapılan kullanımlarda kaynak belirtme zorunludur"
      ]
    }
  ];

  const faqItems = [
    {
      question: "Hesabımın güvenliğini nasıl sağlayabilirim?",
      answer: "Şifrenizi düzenli aralıklarla değiştirmeli, başkalarıyla paylaşmamalı ve güçlü bir şifre oluşturmalısınız. Şüpheli bir durumda hemen müşteri hizmetlerine başvurmalısınız."
    },
    {
      question: "Kullanım koşullarında değişiklik yapılabilir mi?",
      answer: "Evet, site yönetimi gerekli gördüğünde kullanım koşullarını güncelleyebilir. Değişiklikler sitede yayınlandığında geçerli sayılır. Önemli değişiklikler e-posta ile bildirilebilir."
    },
    {
      question: "Koşulları ihlal edersem ne olur?",
      answer: "Kullanım koşullarının ihlali durumunda hesabınız askıya alınabilir veya tamamen kapatılabilir. Yasal işlem başlatma hakkımız saklıdır."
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
          <h2>Kullanım Koşulları</h2>
          <p>Sitemizi kullanmadan önce lütfen bu koşulları okuyun</p>
        </div>
        
        <div className="security-info-box">
          <FaShieldAlt className="security-icon" />
          <h3>Önemli Uyarı</h3>
          <p>Bu siteyi kullanarak aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız. Koşulları kabul etmiyorsanız lütfen siteyi kullanmayınız.</p>
        </div>
        
        <div className="payment-methods-list">
          {termsSections.map(method => (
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
        
        <div className="policy-details">
          <h3 className="policy-title">Ek Hükümler</h3>
          <div className="policy-section">
            <h4>1. Hizmetlerin Sağlanması</h4>
            <p>
              Modern Mağaza, kullanıcılarına çeşitli ürün ve hizmetler sunar. Bu hizmetlerin kapsamı ve niteliği site yönetimi tarafından belirlenir ve değiştirilebilir. Kullanıcılar, hizmetlerden yararlanırken belirtilen kurallara uymakla yükümlüdür.
            </p>
          </div>
          
          <div className="policy-section">
            <h4>2. Sorumluluklar</h4>
            <p>
              Modern Mağaza, kullanıcıların site üzerindeki eylemlerinden sorumlu değildir. Kullanıcılar, kendi hesapları üzerinden yapılan tüm işlemlerden sorumludur. Site yönetimi, teknik aksaklıklar nedeniyle oluşabilecek sorunlardan dolayı sorumluluk kabul etmez.
            </p>
          </div>
          
          <div className="policy-section">
            <h4>3. Gizlilik</h4>
            <p>
              Kullanıcı bilgilerinin korunması ve kullanımı Gizlilik Politikamızda belirtilen şartlara tabidir. Siteyi kullanarak Gizlilik Politikamızı da kabul etmiş sayılırsınız.
            </p>
          </div>
          
          <div className="policy-section">
            <h4>4. Değişiklikler</h4>
            <p>
              Modern Mağaza, kullanım koşullarını dilediği zaman değiştirme hakkını saklı tutar. Değişiklikler sitede yayınlandığı anda yürürlüğe girer. Kullanıcıların değişikliklerden haberdar olmak için bu sayfayı düzenli olarak kontrol etmeleri önerilir.
            </p>
          </div>
          
          <div className="policy-section">
            <h4>5. Uygulanacak Hukuk</h4>
            <p>
              Bu kullanım koşulları Türkiye Cumhuriyeti yasalarına tabidir. Herhangi bir uyuşmazlık durumunda İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.
            </p>
            <p className="policy-date">
              Son güncellenme tarihi: 15 Haziran 2023
            </p>
          </div>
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
          <p>Kullanım koşullarıyla ilgili sorularınız için bize ulaşın</p>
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
        
        .policy-details {
          margin: 40px 0;
        }
        
        .policy-title {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: #2c3e50;
          text-align: center;
        }
        
        .policy-section {
          margin-bottom: 25px;
        }
        
        .policy-section h4 {
          font-size: 1rem;
          margin-bottom: 10px;
          color: #2c3e50;
        }
        
        .policy-section p {
          font-size: 0.9rem;
          color: #555;
          line-height: 1.6;
          margin-bottom: 15px;
        }
        
        .policy-date {
          font-style: italic;
          color: #718096;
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

export default TermsOfUse;