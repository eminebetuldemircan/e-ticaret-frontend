import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaLock, FaShieldAlt, FaUserShield, FaDatabase } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page">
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
              <FaLock />
            </div>
            <h1>Gizlilik Politikası</h1>
            <p className="subtitle">Kişisel verilerinizin güvenliği bizim için önemlidir</p>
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
                <FaShieldAlt />
              </div>
              <h3>Veri Güvenliği</h3>
              <p>Verileriniz 256 bit SSL şifreleme ile korunmaktadır</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaUserShield />
              </div>
              <h3>Şeffaflık</h3>
              <p>Verilerinizin nasıl kullanıldığını açıkça belirtiyoruz</p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaDatabase />
              </div>
              <h3>Kontrol</h3>
              <p>Verileriniz üzerinde tam kontrol hakkınız vardır</p>
            </div>
          </div>

          {/* Detailed Policy */}
          <div className="detailed-policy">
            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaLock />
                </div>
                <h2>Veri Toplama</h2>
              </div>
              <div className="card-body">
                <p>ModernMağaza olarak, hizmetlerimizi sunabilmek ve iyileştirebilmek için belirli kişisel verileri topluyoruz:</p>
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Kimlik bilgileri:</strong> Ad, soyad, e-posta, telefon numarası</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Ödeme bilgileri:</strong> Kredi kartı bilgileri (şifrelenmiş olarak)</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Kullanım verileri:</strong> IP adresi, tarayıcı bilgisi, cihaz bilgisi</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Alışveriş geçmişi:</strong> Siparişler, favori ürünler, görüntülenen ürünler</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaShieldAlt />
                </div>
                <h2>Veri Kullanımı</h2>
              </div>
              <div className="card-body">
                <p>Topladığımız verileri aşağıdaki amaçlarla kullanıyoruz:</p>
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span>Siparişlerinizi tamamlamak ve müşteri hizmetleri sunmak</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Web sitemizi ve hizmetlerimizi iyileştirmek</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Size kişiselleştirilmiş öneriler sunmak</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Yasal yükümlülüklerimizi yerine getirmek</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Güvenlik amacıyla dolandırıcılık tespiti yapmak</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaUserShield />
                </div>
                <h2>Veri Paylaşımı</h2>
              </div>
              <div className="card-body">
                <p>Kişisel verileriniz sadece aşağıdaki durumlarda üçüncü taraflarla paylaşılır:</p>
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Kargo firmaları:</strong> Siparişlerinizin teslimi için</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Ödeme sağlayıcılar:</strong> Ödeme işlemlerinin gerçekleştirilmesi için</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Yasal zorunluluklar:</strong> Mahkeme kararı veya yasal gereklilik durumunda</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span><strong>Hizmet sağlayıcılar:</strong> Analiz ve pazarlama amaçlı (anonim olarak)</span>
                  </li>
                </ul>
                <p className="note">Verileriniz asla reklam verenlerle veya üçüncü taraflarla satılmaz.</p>
              </div>
            </div>

            <div className="policy-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaDatabase />
                </div>
                <h2>Haklarınız</h2>
              </div>
              <div className="card-body">
                <p>KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
                <ul>
                  <li>
                    <span className="bullet"></span>
                    <span>Kişisel verilerinizin işlenip işlenmediğini öğrenme</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Verilerinizin eksik veya yanlış işlenmiş olması durumunda düzeltilmesini isteme</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Verilerinizin silinmesini veya yok edilmesini isteme</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>İşlenen verilerinizin aktarıldığı üçüncü kişilere bildirilmesini isteme</span>
                  </li>
                  <li>
                    <span className="bullet"></span>
                    <span>Otomatik sistemler tarafından analiz edilmesine itiraz etme</span>
                  </li>
                </ul>
                <p>Bu haklarınızı kullanmak için <Link to="/iletisim">iletişim formunu</Link> doldurabilir veya <a href="mailto:kvk@modernmagaza.com">kvk@modernmagaza.com</a> adresine e-posta gönderebilirsiniz.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        .privacy-policy-page {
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
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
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
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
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
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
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
        
        .card-body p {
          margin-top: 0;
          margin-bottom: 20px;
          color: #555;
        }
        
        .card-body ul {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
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
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          border-radius: 50%;
        }
        
        .note {
          background: #f8f9ff;
          padding: 15px;
          border-radius: 8px;
          border-left: 4px solid #4F46E5;
        }
        
        .card-body a {
          color: #4F46E5;
          text-decoration: none;
          font-weight: 500;
        }
        
        .card-body a:hover {
          text-decoration: underline;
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
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;