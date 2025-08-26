import React, { useState } from 'react';
import { 
  FaChevronLeft,
  FaShoppingBag,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaChevronDown,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const contactMethods = [
    {
      id: 'phone',
      title: 'Telefon',
      icon: <FaPhone />,
      description: 'Bizi arayın',
      details: [
        "Müşteri Hizmetleri: 0850 255 06 45",
        "WhatsApp Destek: +90 555 123 45 67",
        "Çalışma saatleri: 09:00 - 18:00 (Pazartesi-Cumartesi)"
      ]
    },
    {
      id: 'email',
      title: 'E-posta',
      icon: <FaEnvelope />,
      description: 'Bize yazın',
      details: [
        "Genel İletişim: info@modernmagaza.com",
        "Destek Talepleri: destek@modernmagaza.com",
        "İş Başvuruları: ik@modernmagaza.com",
        "Yanıt süresi: En geç 24 saat içinde"
      ]
    },
    {
      id: 'address',
      title: 'Adres',
      icon: <FaMapMarkerAlt />,
      description: 'Bizi ziyaret edin',
      details: [
        "Modern Mağaza Merkez Ofisi",
        "Maslak Mah. Dereboyu Cad. No:39",
        "Sarıyer/İstanbul",
        "Harita için aşağıdaki butonu kullanabilirsiniz"
      ]
    }
  ];

  const faqItems = [
    {
      question: "Mağazanızı ziyaret edebilir miyim?",
      answer: "Merkez ofisimiz hafta içi 09:00-18:00 saatleri arasında ziyarete açıktır. Randevu almanız durumunda size daha iyi hizmet verebiliriz."
    },
    {
      question: "Şikayetlerimi nasıl iletebilirim?",
      answer: "Şikayetleriniz için destek@modernmagaza.com adresine e-posta gönderebilir veya müşteri hizmetleri hattımızı arayabilirsiniz. Her şikayeti 3 iş günü içinde yanıtlıyoruz."
    },
    {
      question: "Bayilik/ortaklık başvurusu nasıl yapabilirim?",
      answer: "İş ortaklığı talepleriniz için partner@modernmagaza.com adresine iş planınızla birlikte başvuru yapabilirsiniz. Yetkililerimiz en kısa sürede sizinle iletişime geçecektir."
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
          <h2>İletişim</h2>
          <p>Bize ulaşmanın birçok yolu var</p>
        </div>
        
        <div className="security-info-box">
          <FaClock className="security-icon" />
          <h3>Çalışma Saatlerimiz</h3>
          <p>Müşteri hizmetlerimiz hafta içi 09:00-18:00, Cumartesi 10:00-15:00 saatleri arasında hizmet vermektedir. Pazar günü kapalıyız.</p>
        </div>
        
        <div className="payment-methods-list">
          {contactMethods.map(method => (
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
                {method.id === 'address' && (
                  <a 
                    href="https://maps.google.com/?q=Modern+Mağaza+Merkez+Ofisi,Maslak+Mah.+Dereboyu+Cad.+No:39,Sarıyer/İstanbul" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="map-button"
                  >
                    Haritada Göster
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="contact-form-section">
          <h3 className="section-title">Bize Mesaj Gönderin</h3>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Adınız Soyadınız</label>
              <input type="text" id="name" placeholder="Ad ve soyad" />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-posta Adresiniz</label>
              <input type="email" id="email" placeholder="E-posta adresi" />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Konu</label>
              <input type="text" id="subject" placeholder="Mesaj konusu" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mesajınız</label>
              <textarea id="message" rows="5" placeholder="Mesajınızı buraya yazın"></textarea>
            </div>
            <button type="submit" className="submit-button">Mesajı Gönder</button>
          </form>
        </div>
        
        <div className="social-media-section">
          <h3 className="section-title">Sosyal Medya</h3>
          <div className="social-icons">
            <a href="https://facebook.com/modernmagaza" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaFacebook />
            </a>
            <a href="https://twitter.com/modernmagaza" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaTwitter />
            </a>
            <a href="https://instagram.com/modernmagaza" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com/company/modernmagaza" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaLinkedin />
            </a>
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
        
        .map-button {
          display: inline-block;
          background: #080c1dff;
          color: white;
          padding: 8px 15px;
          border-radius: 5px;
          margin: 15px 0;
          font-size: 0.9rem;
          text-decoration: none;
          transition: background-color 0.3s ease;
        }
        
        .map-button:hover {
          background: #060a1dff;
        }
        
        .contact-form-section {
          margin: 40px 0;
        }
        
        .section-title {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: #2c3e50;
          text-align: center;
        }
        
        .contact-form {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 8px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.9rem;
          color: #2c3e50;
          font-weight: 500;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #e0e0e0;
          border-radius: 5px;
          font-size: 0.9rem;
          transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #080c1dff;
          outline: none;
        }
        
        .submit-button {
          background: #080c1dff;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease;
          width: 100%;
        }
        
        .submit-button:hover {
          background: #060a1dff;
        }
        
        .social-media-section {
          margin: 40px 0;
          text-align: center;
        }
        
        .social-icons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 20px;
        }
        
        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: #f8f9fa;
          border-radius: 50%;
          color: #080c1dff;
          font-size: 1.5rem;
          transition: all 0.3s ease;
        }
        
        .social-icon:hover {
          background: #080c1dff;
          color: white;
          transform: translateY(-3px);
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
          
          .social-icons {
            gap: 15px;
          }
          
          .social-icon {
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;