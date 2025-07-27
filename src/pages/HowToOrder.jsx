import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaShoppingCart, FaCheck, FaCreditCard, FaTruck, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const HowToOrder = () => {
  const steps = [
    {
      icon: <FaShoppingCart />,
      title: "Sepete Ekle",
      description: "Beğendiğiniz ürünleri sepete ekleyin",
      color: "#4f46e5"
    },
    {
      icon: <FaCreditCard />,
      title: "Ödeme Bilgileri",
      description: "Güvenli ödeme sayfasında bilgilerinizi girin",
      color: "#7c3aed"
    },
    {
      icon: <FaCheck />,
      title: "Sipariş Onayı",
      description: "Sipariş onay e-postası alacaksınız",
      color: "#10b981"
    },
    {
      icon: <FaTruck />,
      title: "Kargoya Verilme",
      description: "Siparişiniz en kısa sürede kargoya verilir",
      color: "#f59e0b"
    }
  ];

  return (
    <div className="how-to-order-page">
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
            <h1>Nasıl Sipariş Verilir</h1>
            <p className="subtitle">ModernMağaza'da sipariş vermek çok kolay</p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="steps-section">
        <div className="container">
          <div className="steps-container">
            {steps.map((step, index) => (
              <div key={index} className="step">
                <div className="step-icon" style={{ backgroundColor: step.color }}>
                  {step.icon}
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="step-connector">
                    <FaArrowRight className="connector-icon" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section">
        <div className="container">
          <div className="info-box">
            <div className="info-header">
              <h3>Önemli Bilgiler</h3>
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16V12M12 8H12.01" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <ul className="info-list">
              <li>Siparişleriniz 7/24 alınabilir</li>
              <li>Ödeme işlemi tamamlandıktan sonra sipariş iptali yapılamaz</li>
              <li>Stok durumuna göre kargo süresi değişebilir</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        .how-to-order-page {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: #333;
          line-height: 1.6;
          background-color: #f8fafc;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: white;
          padding: 30px 0 100px;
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
          background: #f8fafc;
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
          backdrop-filter: blur(5px);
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
        
        /* Steps Section */
        .steps-section {
          padding: 80px 0;
        }
        
        .steps-container {
          display: flex;
          justify-content: space-between;
          position: relative;
          margin-top: 60px;
        }
        
        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          width: 22%;
          text-align: center;
          z-index: 2;
        }
        
        .step-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          color: white;
          margin-bottom: 25px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .step:hover .step-icon {
          transform: translateY(-5px) scale(1.05);
        }
        
        .step-content h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #1e293b;
        }
        
        .step-content p {
          color: #64748b;
          font-size: 15px;
          line-height: 1.6;
        }
        
        .step-connector {
          position: absolute;
          top: 40px;
          right: -60%;
          width: 120%;
          height: 2px;
          background: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .connector-icon {
          color: #94a3b8;
          background: #f8fafc;
          padding: 0 10px;
          font-size: 14px;
        }
        
        /* Info Section */
        .info-section {
          padding: 0 0 80px;
        }
        
        .info-box {
          background: white;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          max-width: 800px;
          margin: 0 auto;
        }
        
        .info-header {
          display: flex;
          align-items: center;
          margin-bottom: 25px;
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 20px;
        }
        
        .info-header h3 {
          font-size: 22px;
          color: #1e293b;
          margin: 0;
        }
        
        .info-icon {
          margin-left: 15px;
          width: 36px;
          height: 36px;
          background: rgba(79, 70, 229, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .info-list {
          padding-left: 20px;
          margin: 0;
        }
        
        .info-list li {
          color: #475569;
          margin-bottom: 12px;
          position: relative;
          padding-left: 15px;
          line-height: 1.7;
        }
        
        .info-list li:before {
          content: '';
          position: absolute;
          left: 0;
          top: 10px;
          width: 6px;
          height: 6px;
          background: #4f46e5;
          border-radius: 50%;
        }
        
        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 36px;
          }
          
          .subtitle {
            font-size: 18px;
          }
          
          .steps-container {
            flex-direction: column;
            align-items: center;
            gap: 50px;
            margin-top: 40px;
          }
          
          .step {
            width: 100%;
            max-width: 300px;
          }
          
          .step-connector {
            top: auto;
            bottom: -30px;
            right: auto;
            left: 50%;
            width: 2px;
            height: 30px;
            transform: translateX(-50%);
          }
          
          .connector-icon {
            transform: rotate(90deg);
          }
          
          .info-box {
            padding: 25px;
          }
        }
      `}</style>
    </div>
  );
};

export default HowToOrder;