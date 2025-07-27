import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaTruck, FaMapMarkerAlt, FaClock, FaHeadset, FaBoxOpen, FaMoneyBillWave } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ShippingDelivery = () => {
  return (
    <div className="shipping-page">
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
              <FaTruck />
            </div>
            <h1>Kargo ve Teslimat</h1>
            <p className="subtitle">Hızlı ve güvenli teslimat seçenekleri</p>
          </div>
        </div>
      </section>

      {/* Shipping Content */}
      <section className="shipping-content">
        <div className="container">
          {/* Shipping Highlights */}
          <div className="shipping-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">
                <FaClock />
              </div>
              <h3>Hızlı Teslimat</h3>
              <p>İstanbul içi 1 iş günü, diğer şehirlere 2-3 iş günü</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Kargo Takibi</h3>
              <p>SMS ve e-posta ile anlık takip imkanı</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaMoneyBillWave />
              </div>
              <h3>Ücretsiz Kargo</h3>
              <p>Belirli tutar üzeri tüm siparişlerde</p>
            </div>
          </div>

          {/* Detailed Shipping Info */}
          <div className="detailed-shipping">
            <div className="shipping-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaTruck />
                </div>
                <h2>Teslimat Bilgileri</h2>
              </div>
              <div className="card-body">
                <div className="info-item">
                  <h4>Standart Teslimat</h4>
                  <ul>
                    <li>
                      <span className="bullet"></span>
                      <span>İstanbul içi <strong>1 iş günü</strong> içinde teslimat</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span>Diğer şehirlere <strong>2-3 iş günü</strong> içinde teslimat</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span>Hafta içi 09:00-18:00 arası teslimat</span>
                    </li>
                  </ul>
                </div>

                <div className="info-item">
                  <h4>Kargo Takip</h4>
                  <ul>
                    <li>
                      <span className="bullet"></span>
                      <span>Siparişiniz kargoya verildiğinde SMS ve e-posta bilgilendirmesi</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span>7/24 kargo takip numarası ile durum sorgulama</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="shipping-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaBoxOpen />
                </div>
                <h2>Kargo Ücretleri</h2>
              </div>
              <div className="card-body">
                <div className="shipping-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Bölge</th>
                        <th>Ücret</th>
                        <th>Ücretsiz Kargo</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>İstanbul</td>
                        <td>9.99 TL</td>
                        <td>150 TL+</td>
                      </tr>
                      <tr>
                        <td>Marmara</td>
                        <td>12.99 TL</td>
                        <td>200 TL+</td>
                      </tr>
                      <tr>
                        <td>Ege</td>
                        <td>13.99 TL</td>
                        <td>200 TL+</td>
                      </tr>
                      <tr>
                        <td>Akdeniz</td>
                        <td>14.99 TL</td>
                        <td>250 TL+</td>
                      </tr>
                      <tr>
                        <td>Diğer Bölgeler</td>
                        <td>14.99 TL</td>
                        <td>250 TL+</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="cta-section">
            <div className="cta-content">
              <div className="cta-icon">
                <FaHeadset />
              </div>
              <h3>Sorularınız mı var?</h3>
              <p>Kargo ve teslimat hakkında merak ettikleriniz için bize ulaşın</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn-primary">İletişime Geç</Link>
                <Link to="/faq" className="btn-secondary">SSS</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        .shipping-page {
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
          background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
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
        
        /* Shipping Highlights */
        .shipping-highlights {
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
          background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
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
        
        /* Detailed Shipping */
        .detailed-shipping {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          margin: 60px 0;
        }
        
        @media (min-width: 992px) {
          .detailed-shipping {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .shipping-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
        }
        
        .shipping-card:hover {
          transform: translateY(-5px);
        }
        
        .card-header {
          display: flex;
          align-items: center;
          padding: 25px;
          background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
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
        
        .info-item {
          margin-bottom: 20px;
        }
        
        .info-item h4 {
          font-size: 18px;
          margin-bottom: 15px;
          color: #444;
        }
        
        .info-item ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .info-item li {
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
          background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
          border-radius: 50%;
        }
        
        /* Shipping Table */
        .shipping-table {
          overflow-x: auto;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        
        th, td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        
        th {
          background-color: #4b6cb7;
          color: #fff;
          font-weight: 500;
        }
        
        tr:nth-child(even) {
          background-color: rgba(75, 108, 183, 0.05);
        }
        
        tr:hover {
          background-color: rgba(75, 108, 183, 0.1);
        }
        
        /* CTA Section */
        .cta-section {
          margin: 80px 0;
        }
        
        .cta-content {
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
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
          color: #FF6B00;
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
          
          .shipping-highlights {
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

export default ShippingDelivery;