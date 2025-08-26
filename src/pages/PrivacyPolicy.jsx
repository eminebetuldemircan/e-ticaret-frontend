import React, { useState } from 'react';
import { 
  FaChevronLeft,
  FaShoppingBag,
  FaShieldAlt,
  FaLock,
  FaUserShield,
  FaDatabase,
  FaPhone,
  FaChevronDown,
  FaEnvelope
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const privacySections = [
    {
      id: 'data-collection',
      title: 'Veri Toplama',
      icon: <FaLock />,
      description: 'Hangi verileri topluyoruz ve neden?',
      details: [
        "Yalnızca hizmetlerimizi sunmak ve iyileştirmek için gerekli olan minimum düzeyde kişisel veri topluyoruz",
        "Topladığımız veriler; isim, e-posta, adres ve ödeme bilgilerinizle sınırlıdır",
        "Web sitesi kullanım analizleri için anonim veriler toplanabilir"
      ]
    },
    {
      id: 'data-usage',
      title: 'Veri Kullanımı',
      icon: <FaUserShield />,
      description: 'Toplanan veriler nasıl kullanılıyor?',
      details: [
        "Sipariş işleme ve müşteri desteği sağlama amaçlı kullanım",
        "Hizmet kalitesini artırma ve kişiselleştirilmiş deneyim sunma",
        "Verileriniz asla üçüncü taraflarla izinsiz paylaşılmaz",
        "Pazarlama iletişimleri yalnızca izin verdiğiniz durumlarda gönderilir"
      ]
    },
    {
      id: 'data-security',
      title: 'Veri Güvenliği',
      icon: <FaDatabase />,
      description: 'Verileriniz nasıl korunuyor?',
      details: [
        "256-bit SSL şifreleme ve güvenli sunucular kullanıyoruz",
        "Düzenli güvenlik denetimleri ve güncellemeler yapıyoruz",
        "Çalışanlarımız gizlilik eğitimleri alır ve sıkı erişim kontrolleri uygulanır",
        "Veri ihlali durumunda 72 saat içinde bildirim yükümlülüğümüz vardır"
      ]
    }
  ];

  const faqItems = [
    {
      question: "Kişisel verilerimi nasıl güncelleyebilirim?",
      answer: "'Hesabım' bölümünden kişisel bilgilerinizi güncelleyebilir veya müşteri hizmetlerimizle iletişime geçebilirsiniz."
    },
    {
      question: "Verilerimin silinmesini nasıl talep edebilirim?",
      answer: "kvkk@modernmagaza.com adresine e-posta göndererek verilerinizin silinmesini talep edebilirsiniz. Yasal saklama yükümlülükleri dışında verileriniz silinecektir."
    },
    {
      question: "Çerezleri nasıl yönetebilirim?",
      answer: "Tarayıcınızın ayarlar bölümünden çerez tercihlerinizi düzenleyebilirsiniz. Ancak bazı çerezleri devre dışı bırakmanın site işlevselliğini etkileyebileceğini unutmayın."
    }
  ];

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <div className="privacy-header">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="8" fill="#8A68A8"/>
                <path d="M24 16C20.69 16 18 18.69 18 22V24H30V22C30 18.69 27.31 16 24 16Z" fill="#F7F7F7"/>
                <path d="M28 26H20V32C20 34.21 21.79 36 24 36C26.21 36 28 34.21 28 32V26Z" fill="#F7F7F7"/>
              </svg>
            </div>
            <h1>Modern Mağaza</h1>
          </div>
          <h2>Gizlilik Politikası</h2>
          <p className="subtitle">Kişisel verilerinizin güvenliği bizim için önemlidir</p>
        </div>
        
        <div className="security-info-box">
          <FaShieldAlt className="security-icon" />
          <h3>Veri Güvenliği Taahhüdümüz</h3>
          <p>Modern Mağaza olarak, kişisel verilerinizin güvenliğini en üst düzeyde tutmak için teknolojik ve idari tüm önlemleri alıyoruz. 6698 sayılı KVKK'ya tam uyum sağlıyoruz.</p>
        </div>
        
        <div className="privacy-sections">
          {privacySections.map(section => (
            <div 
              key={section.id} 
              className={`privacy-card ${expandedCard === section.id ? 'expanded' : ''}`}
              onClick={() => toggleCard(section.id)}
            >
              <div className="card-header">
                <span className="card-icon">{section.icon}</span>
                <div className="card-title">
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
                <FaChevronDown className={`arrow-icon ${expandedCard === section.id ? 'rotated' : ''}`} />
              </div>
              
              <div className="card-details">
                <ul>
                  {section.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="policy-details">
          <h3 className="policy-title">KVKK Kapsamında Haklarınız</h3>
          <div className="policy-section">
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. maddesi uyarınca:
            </p>
            <ul className="policy-list">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
              <li>Eksik veya yanlış işlenmiş olması durumunda düzeltilmesini isteme</li>
              <li>Kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme</li>
            </ul>
            <p>
              Bu haklarınızı kullanmak için <a href="mailto:kvkk@modernmagaza.com">kvkk@modernmagaza.com</a> adresine kimliğinizi doğrulayıcı belgelerle birlikte başvurabilirsiniz.
            </p>
          </div>
        </div>
        
        <div className="faq-section">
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
        
        <div className="support-section">
          <div className="support-content">
            <h3>Daha Fazla Bilgi İçin</h3>
            <p>Gizlilik politikamızla ilgili sorularınız için iletişime geçin</p>
            <div className="support-actions">
              <a href="mailto:kvkk@modernmagaza.com" className="support-btn email">
                <FaEnvelope /> E-posta Gönder
              </a>
              <a href="tel:+908502550645" className="support-btn phone">
                <FaPhone /> 0850 255 06 45
              </a>
            </div>
          </div>
        </div>
        
        <div className="privacy-footer">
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
        
        .privacy-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          background-color: var(--light);
          padding: 40px 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .privacy-container {
          background: var(--white);
          border-radius: 16px;
          box-shadow: var(--shadow);
          width: 100%;
          max-width: 900px;
          overflow: hidden;
        }
        
        .privacy-header {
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
        
        .privacy-header h1 {
          font-size: 2rem;
          font-weight: 700;
          margin: 0;
        }
        
        .privacy-header h2 {
          font-size: 2.2rem;
          font-weight: 700;
          margin: 10px 0;
        }
        
        .subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin: 0;
        }
        
        .security-info-box {
          background: var(--primary-light);
          border-radius: 10px;
          padding: 25px;
          margin: 30px;
          text-align: center;
          border: 1px solid rgba(138, 104, 168, 0.2);
        }
        
        .security-icon {
          font-size: 2.5rem;
          color: var(--primary);
          margin-bottom: 15px;
        }
        
        .security-info-box h3 {
          font-size: 1.3rem;
          margin: 0 0 15px 0;
          color: var(--dark);
        }
        
        .security-info-box p {
          font-size: 1rem;
          color: var(--gray);
          margin: 0;
          line-height: 1.6;
        }
        
        .privacy-sections {
          padding: 0 30px;
          margin-bottom: 30px;
        }
        
        .privacy-card {
          border: 1px solid var(--border);
          border-radius: 10px;
          margin-bottom: 15px;
          overflow: hidden;
          transition: var(--transition);
          box-shadow: 0 2px 5px rgba(0,0,0,0.03);
        }
        
        .privacy-card:hover {
          border-color: var(--primary);
          box-shadow: 0 5px 15px rgba(138, 104, 168, 0.1);
        }
        
        .privacy-card.expanded {
          border-color: var(--primary);
          box-shadow: 0 5px 15px rgba(138, 104, 168, 0.15);
        }
        
        .card-header {
          display: flex;
          align-items: center;
          padding: 20px;
          cursor: pointer;
          background-color: var(--white);
        }
        
        .card-icon {
          font-size: 1.5rem;
          color: var(--primary);
          margin-right: 15px;
          min-width: 30px;
        }
        
        .card-title {
          flex: 1;
          text-align: left;
        }
        
        .card-title h3 {
          font-size: 1.2rem;
          margin: 0 0 5px 0;
          color: var(--dark);
        }
        
        .card-title p {
          font-size: 0.9rem;
          margin: 0;
          color: var(--gray);
        }
        
        .arrow-icon {
          font-size: 1.1rem;
          color: var(--gray);
          transition: var(--transition);
        }
        
        .arrow-icon.rotated {
          transform: rotate(180deg);
          color: var(--primary);
        }
        
        .card-details {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
          background-color: var(--light);
        }
        
        .privacy-card.expanded .card-details {
          max-height: 500px;
          padding: 20px;
          border-top: 1px solid var(--border);
        }
        
        .card-details ul {
          margin: 0;
          padding-left: 20px;
        }
        
        .card-details li {
          margin-bottom: 10px;
          font-size: 0.95rem;
          color: var(--dark);
          line-height: 1.6;
        }
        
        .policy-details {
          margin: 40px 30px;
        }
        
        .policy-title {
          font-size: 1.5rem;
          margin-bottom: 20px;
          color: var(--dark);
          text-align: center;
          position: relative;
          padding-bottom: 10px;
        }
        
        .policy-title:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: var(--primary);
        }
        
        .policy-section {
          background: var(--primary-light);
          padding: 25px;
          border-radius: 10px;
          margin-bottom: 20px;
        }
        
        .policy-section p {
          font-size: 1rem;
          color: var(--dark);
          line-height: 1.6;
          margin-bottom: 15px;
        }
        
        .policy-list {
          margin: 20px 0;
          padding-left: 20px;
        }
        
        .policy-list li {
          margin-bottom: 10px;
          font-size: 0.95rem;
          color: var(--dark);
          position: relative;
          padding-left: 25px;
        }
        
        .policy-list li:before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
        }
        
        .policy-section a {
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }
        
        .policy-section a:hover {
          text-decoration: underline;
        }
        
        .faq-section {
          margin: 40px 30px;
        }
        
        .faq-section h3 {
          font-size: 1.5rem;
          margin-bottom: 20px;
          color: var(--dark);
          text-align: center;
          position: relative;
          padding-bottom: 10px;
        }
        
        .faq-section h3:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: var(--primary);
        }
        
        .faq-list {
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
        }
        
        .faq-item {
          padding: 20px;
          border-bottom: 1px solid var(--border);
          cursor: pointer;
          transition: var(--transition);
        }
        
        .faq-item:last-child {
          border-bottom: none;
        }
        
        .faq-item:hover {
          background-color: var(--primary-light);
        }
        
        .faq-item.active {
          background-color: var(--primary-light);
        }
        
        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .faq-question h4 {
          font-size: 1.1rem;
          margin: 0;
          flex: 1;
          color: var(--dark);
        }
        
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        
        .faq-item.active .faq-answer {
          max-height: 500px;
          padding-top: 15px;
        }
        
        .faq-answer p {
          margin: 0;
          font-size: 0.95rem;
          color: var(--gray);
          line-height: 1.6;
        }
        
        .support-section {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: white;
          padding: 40px;
          margin: 40px 30px 30px;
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
          flex-wrap: wrap;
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
        
        .support-btn.email {
          background: transparent;
          color: white;
          border: 2px solid white;
        }
        
        .support-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .privacy-footer {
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
        
        @media (max-width: 768px) {
          .privacy-header {
            padding: 30px 20px;
          }
          
          .privacy-header h2 {
            font-size: 1.8rem;
          }
          
          .security-info-box {
            margin: 20px;
          }
          
          .privacy-sections {
            padding: 0 20px;
          }
          
          .policy-details, .faq-section {
            margin: 30px 20px;
          }
          
          .support-section {
            margin: 30px 20px 20px;
            padding: 30px 20px;
          }
          
          .support-actions {
            flex-direction: column;
            gap: 15px;
          }
          
          .support-btn {
            justify-content: center;
          }
          
          .privacy-footer {
            padding: 20px;
            flex-direction: column;
            gap: 15px;
          }
        }
        
        @media (max-width: 576px) {
          .privacy-header h2 {
            font-size: 1.5rem;
          }
          
          .card-header {
            padding: 15px;
          }
          
          .card-title h3 {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;