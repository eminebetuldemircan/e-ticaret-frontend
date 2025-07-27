import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaExchangeAlt, FaBoxOpen, FaHeadset, FaShieldAlt, FaClock, FaShippingFast } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ReturnPolicy = () => {
  return (
    <div className="return-policy-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <nav className="navbar">
            <Link to="/" className="logo">
              <FaShoppingBag className="logo-icon" />
              <span>ModernMağaza</span>
            </Link>
            <Link to="/" className="back-btn">
              <FaChevronLeft className="back-icon" />
              <span>Ana Sayfa</span>
            </Link>
          </nav>

          <div className="hero-content">
            <div className="hero-icon">
              <FaExchangeAlt />
            </div>
            <h1>İade ve Değişim Politikası</h1>
            <p className="subtitle">Müşteri memnuniyeti bizim önceliğimizdir</p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="policy-content">
        <div className="container">
          {/* Policy Highlights */}
          <div className="policy-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">
                <FaClock />
              </div>
              <h3>14 Gün İade</h3>
              <p>Alışverişinizden sonra 14 gün içinde iade edebilirsiniz</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaShieldAlt />
              </div>
              <h3>Kolay Süreç</h3>
              <p>Basit ve hızlı iade/değişim işlemleri</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaShippingFast />
              </div>
              <h3>Ücretsiz Değişim</h3>
              <p>Değişimlerde kargo ücreti bizden</p>
            </div>
          </div>

          {/* Detailed Policy */}
          <div className="detailed-policy">
            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaBoxOpen />
                </div>
                <h2>İade Koşulları</h2>
              </div>
              <div className="card-body">
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span>Ürünlerin iadesi için <strong>14 gün</strong> süreniz bulunmaktadır</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Ürünün orijinal ambalajında ve kullanılmamış olması gerekmektedir</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>İade kargo ücreti müşteriye aittir</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>İadeler <strong>7 iş günü</strong> içinde incelenir ve onaylandığında ödeme iade edilir</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaExchangeAlt />
                </div>
                <h2>Değişim Koşulları</h2>
              </div>
              <div className="card-body">
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span>Değişimler için <strong>14 gün</strong> süreniz bulunmaktadır</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Aynı ürünün farklı beden/renk seçeneği ile değişimi yapılabilir</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Değişim kargo ücreti mağazaya aittir</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Stokta olmayan ürünler için iade yapılabilir</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="cta-section">
            <div className="cta-content">
              <div className="cta-icon">
                <FaHeadset />
              </div>
              <h3>Yardıma mı ihtiyacınız var?</h3>
              <p>7/24 müşteri hizmetlerimiz size yardımcı olmaktan mutluluk duyar</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn-primary">İletişime Geç</Link>
                <Link to="/account/returns" className="btn-secondary">İade Talep Oluştur</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        .return-policy-page {
          font-family: 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: #333;
          line-height: 1.6;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%);
          color: white;
          padding: 30px 0 80px;
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::after {
          content: '';
          position: absolute;
          bottom: -50px;
          left: 0;
          right: 0;
          height: 100px;
          background: white;
          transform: skewY(-3deg);
          z-index: 1;
        }
        
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 60px;
        }
        
        .logo {
          display: flex;
          align-items: center;
          font-size: 24px;
          font-weight: 700;
          color: white;
          text-decoration: none;
        }
        
        .logo-icon {
          margin-right: 10px;
          font-size: 28px;
        }
        
        .back-btn {
          display: flex;
          align-items: center;
          color: white;
          text-decoration: none;
          font-weight: 500;
          padding: 8px 15px;
          border-radius: 50px;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.1);
        }
        
        .back-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateX(-5px);
        }
        
        .back-icon {
          margin-right: 5px;
          font-size: 14px;
        }
        
        .hero-content {
          text-align: center;
          position: relative;
          z-index: 2;
        }
        
        .hero-icon {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          margin-bottom: 20px;
          font-size: 30px;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        
        .hero-content h1 {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 15px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .subtitle {
          font-size: 20px;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }
        
        /* Policy Highlights */
        .policy-highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin: 60px 0;
        }
        
        .highlight-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .highlight-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
        }
        
        .highlight-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%);
          color: white;
          border-radius: 50%;
          font-size: 24px;
        }
        
        .highlight-card h3 {
          font-size: 20px;
          margin-bottom: 10px;
          color: #333;
        }
        
        .highlight-card p {
          color: #666;
          font-size: 16px;
        }
        
        /* Detailed Policy */
        .detailed-policy {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          margin: 60px 0;
        }
        
        @media (min-width: 992px) {
          .detailed-policy {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .policy-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
        }
        
        .policy-card:hover {
          transform: translateY(-5px);
        }
        
        .card-header {
          display: flex;
          align-items: center;
          padding: 25px;
          background: linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%);
          color: white;
        }
        
        .card-icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          margin-right: 15px;
          font-size: 20px;
        }
        
        .card-header h2 {
          font-size: 22px;
          font-weight: 600;
          margin: 0;
        }
        
        .card-body {
          padding: 25px;
        }
        
        .card-body ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .card-body li {
          position: relative;
          padding-left: 30px;
          margin-bottom: 15px;
          color: #555;
        }
        
        .bullet {
          position: absolute;
          left: 0;
          top: 8px;
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%);
          border-radius: 50%;
        }
        
        /* CTA Section */
        .cta-section {
          margin: 80px 0;
        }
        
        .cta-content {
          background: linear-gradient(135deg, #6B73FF 0%, #000DFF 100%);
          color: white;
          padding: 50px;
          border-radius: 12px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .cta-content::before {
          content: '';
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
        }
        
        .cta-content::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 200px;
          height: 200px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
        }
        
        .cta-icon {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 70px;
          height: 70px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          margin-bottom: 20px;
          font-size: 24px;
          position: relative;
          z-index: 2;
        }
        
        .cta-content h3 {
          font-size: 28px;
          margin-bottom: 10px;
          position: relative;
          z-index: 2;
        }
        
        .cta-content p {
          font-size: 18px;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto 25px;
          position: relative;
          z-index: 2;
        }
        
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          position: relative;
          z-index: 2;
        }
        
        .btn-primary {
          display: inline-block;
          padding: 12px 30px;
          background: white;
          color: #6B73FF;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .btn-secondary {
          display: inline-block;
          padding: 12px 30px;
          background: transparent;
          color: white;
          border: 2px solid white;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 36px;
          }
          
          .subtitle {
            font-size: 18px;
          }
          
          .policy-highlights {
            grid-template-columns: 1fr;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .btn-primary, .btn-secondary {
            width: 100%;
            max-width: 250px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ReturnPolicy;