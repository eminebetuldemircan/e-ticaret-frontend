import React, { useState } from 'react';
import { 
  FaChevronLeft,
  FaShoppingBag,
  FaUsers,
  FaRocket,
  FaAward,
  FaHandshake,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaChevronDown
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const aboutSections = [
    {
      id: 'our-story',
      title: 'Hikayemiz',
      icon: <FaRocket />,
      description: 'Modern Mağaza nasıl kuruldu?',
      details: [
        "2015 yılında küçük bir e-ticaret girişimi olarak başladık",
        "Müşteri memnuniyeti odaklı yaklaşımımızla büyüdük",
        "Bugün Türkiye'nin önde gelen online alışveriş platformlarından biriyiz",
        "100.000'den fazla mutlu müşteriye hizmet verdik"
      ]
    },
    {
      id: 'our-values',
      title: 'Değerlerimiz',
      icon: <FaHandshake />,
      description: 'Neye inanıyoruz?',
      details: [
        "Müşteri memnuniyeti her şeyden önce gelir",
        "Şeffaflık ve güvenilirlik temel prensiplerimizdir",
        "Sürekli iyileştirme ve yenilikçilik",
        "Sosyal sorumluluk ve etik iş prensipleri"
      ]
    },
    {
      id: 'our-team',
      title: 'Ekibimiz',
      icon: <FaUsers />,
      description: 'Kimler çalışıyor?',
      details: [
        "50+ deneyimli çalışan",
        "Alanında uzman e-ticaret ve lojistik ekibi",
        "7/24 destek veren müşteri hizmetleri",
        "Sürekli eğitim alan profesyoneller"
      ]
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
          <h2>Hakkımızda</h2>
          <p>Modern Mağaza'yı ve değerlerimizi keşfedin</p>
        </div>
        
        <div className="security-info-box">
          <FaUsers className="security-icon" />
          <h3>Vizyonumuz</h3>
          <p>Türkiye'nin en güvenilir ve yenilikçi e-ticaret platformu olmak. Müşterilerimize benzersiz bir alışveriş deneyimi sunarken, dijital dönüşüme liderlik etmek.</p>
        </div>
        
        <div className="payment-methods-list">
          {aboutSections.map(method => (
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
        
        <div className="contact-section">
          <h3>İletişim Bilgileri</h3>
          <div className="contact-info">
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4>Adres</h4>
                <p>Maslak Mah. Dereboyu Cad. No:39 <br /> Sarıyer/İstanbul</p>
              </div>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <div>
                <h4>Telefon</h4>
                <p>0850 255 06 45</p>
              </div>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>E-posta</h4>
                <p>info@modernmagaza.com</p>
              </div>
            </div>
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
        
        .achievements-section {
          margin: 40px 0;
        }
        
        .section-title {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: #2c3e50;
          text-align: center;
        }
        
        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        
        .achievement-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          transition: transform 0.3s ease;
        }
        
        .achievement-card:hover {
          transform: translateY(-5px);
        }
        
        .achievement-icon {
          font-size: 2rem;
          color: #080c1dff;
          margin-bottom: 10px;
        }
        
        .achievement-card h4 {
          font-size: 1rem;
          margin: 10px 0 5px;
          color: #2c3e50;
        }
        
        .achievement-card p {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin: 0;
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
        
        .contact-section {
          margin: 40px 0 20px;
        }
        
        .contact-section h3 {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: #2c3e50;
          text-align: center;
        }
        
        .contact-info {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
        }
        
        .contact-item {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .contact-item:last-child {
          margin-bottom: 0;
        }
        
        .contact-icon {
          font-size: 1.5rem;
          color: #080c1dff;
          margin-top: 3px;
        }
        
        .contact-item h4 {
          font-size: 1rem;
          margin: 0 0 5px 0;
          color: #2c3e50;
        }
        
        .contact-item p {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin: 0;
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
          
          .achievements-grid {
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

export default AboutUs;