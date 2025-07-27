import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaShieldAlt, FaLock, FaUserShield, FaDatabase } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="container">
          <nav className="page-nav">
            <Link to="/" className="logo">
              <FaShoppingBag className="icon" />
              <span>ModernMağaza</span>
            </Link>
            <Link to="/" className="back-button">
              <FaChevronLeft className="icon" />
              <span>Ana Sayfa</span>
            </Link>
          </nav>

          <div className="hero-content">
            <div className="hero-icon">
              <FaShieldAlt />
            </div>
            <h1>Gizlilik Politikası</h1>
            <p className="subtitle">Kişisel verilerinizin güvenliği bizim için önemlidir</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Privacy Content */}
          <section className="privacy-content">
            <div className="section-header">
              <h2>Veri Güvenliği Politikamız</h2>
              <p className="section-description">
                ModernMağaza olarak, gizliliğinize ve kişisel verilerinizin korunmasına büyük önem veriyoruz.
              </p>
            </div>

            <div className="privacy-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaLock />
                </div>
                <h3>Veri Toplama</h3>
                <p>
                  Yalnızca hizmetlerimizi sunmak ve iyileştirmek için gerekli olan minimum düzeyde kişisel veri topluyoruz.
                  Topladığımız veriler; isim, e-posta, adres ve ödeme bilgilerinizle sınırlıdır.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <FaUserShield />
                </div>
                <h3>Veri Kullanımı</h3>
                <p>
                  Toplanan veriler yalnızca sipariş işleme, müşteri desteği sağlama ve hizmet kalitemizi artırma
                  amaçlarıyla kullanılır. Verileriniz asla üçüncü taraflarla izinsiz paylaşılmaz.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <FaDatabase />
                </div>
                <h3>Veri Saklama</h3>
                <p>
                  Verileriniz yasal zorunluluklar dışında yalnızca gerekli olduğu sürece saklanır. 256-bit SSL
                  şifreleme ve güvenli sunucular kullanarak verilerinizi koruyoruz.
                </p>
              </div>
            </div>

            {/* Policy Details */}
            <div className="policy-details">
              <h3 className="policy-title">Detaylı Gizlilik Politikası</h3>
              
              <div className="policy-section">
                <h4>1. Kişisel Verilerin İşlenmesi</h4>
                <p>
                  6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verileriniz ModernMağaza
                  tarafından işlenmektedir. Veri sorumlusu olarak, verileriniz yalnızca belirtilen amaçlar doğrultusunda
                  ve yasal sınırlar içinde işlenir.
                </p>
              </div>
              
              <div className="policy-section">
                <h4>2. Çerez Politikası</h4>
                <p>
                  Web sitemiz, kullanıcı deneyimini iyileştirmek için çerezler (cookies) kullanmaktadır. Çerezler,
                  tarayıcınız aracılığıyla cihazınızda depolanan küçük metin dosyalarıdır. Çerez tercihlerinizi tarayıcı
                  ayarlarınızdan yönetebilirsiniz.
                </p>
              </div>
              
              <div className="policy-section">
                <h4>3. Veri Paylaşımı</h4>
                <p>
                  Kişisel verileriniz yalnızca yasal zorunluluklar ve hizmet sağlayıcılarımızla sınırlı olarak
                  paylaşılır. Ödeme işlemleri için bankalar ve ödeme kuruluşlarıyla, kargo süreçleri için lojistik
                  firmalarıyla veri paylaşımı yapılmaktadır.
                </p>
              </div>
              
              <div className="policy-section">
                <h4>4. Haklarınız</h4>
                <p>
                  KVKK'nın 11. maddesi uyarınca, kişisel verilerinizle ilgili olarak;
                </p>
                <ul className="policy-list">
                  <li>Bilgi talep etme</li>
                  <li>Erişim sağlama</li>
                  <li>Düzeltme yaptırma</li>
                  <li>Silinmesini isteme</li>
                  <li>İşlenmesini kısıtlama</li>
                  <li>İtiraz etme</li>
                  <li>Otomatik sistemlerle işlenmesine itiraz</li>
                </ul>
                <p>
                  haklarına sahipsiniz. Bu haklarınızı kullanmak için <a href="mailto:kvkk@modernmagaza.com">kvkk@modernmagaza.com</a> adresine e-posta gönderebilirsiniz.
                </p>
              </div>
              
              <div className="policy-section">
                <h4>5. Politika Değişiklikleri</h4>
                <p>
                  Gizlilik politikamız, yasal düzenlemeler ve iş süreçlerimizdeki değişiklikler doğrultusunda
                  güncellenebilir. Güncel politika her zaman web sitemizde yayınlanacaktır.
                </p>
              </div>
              
              <div className="policy-section">
                <h4>6. İletişim</h4>
                <p>
                  Gizlilik politikamızla ilgili her türlü soru ve görüşleriniz için <a href="mailto:bilgi@modernmagaza.com">bilgi@modernmagaza.com</a> adresinden bize ulaşabilirsiniz.
                </p>
                <p className="policy-date">
                  Son güncellenme tarihi: 15 Haziran 2023
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .privacy-page {
          font-family: 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: #2d3748;
          line-height: 1.6;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        /* Hero Banner Styles */
        .hero-banner {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          padding: 20px 0 100px;
          position: relative;
          overflow: hidden;
        }
        
        .hero-banner::after {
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
        
        .page-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
          margin-bottom: 40px;
        }
        
        .logo {
          display: flex;
          align-items: center;
          font-size: 24px;
          font-weight: 700;
          color: white;
          text-decoration: none;
        }
        
        .logo .icon {
          margin-right: 10px;
          font-size: 28px;
        }
        
        .back-button {
          display: flex;
          align-items: center;
          color: white;
          text-decoration: none;
          font-weight: 500;
          padding: 10px 20px;
          border-radius: 50px;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.15);
        }
        
        .back-button:hover {
          background: rgba(255, 255, 255, 0.25);
        }
        
        .back-button .icon {
          margin-right: 8px;
          font-size: 16px;
        }
        
        .hero-content {
          text-align: center;
          padding: 40px 0;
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
          margin-bottom: 25px;
          font-size: 32px;
        }
        
        .hero-content h1 {
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 15px;
          line-height: 1.2;
        }
        
        .subtitle {
          font-size: 20px;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
          font-weight: 300;
        }
        
        /* Main Content Styles */
        .main-content {
          padding: 80px 0;
          background: white;
          position: relative;
          z-index: 2;
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 60px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .section-header h2 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 15px;
          color: #2d3748;
          position: relative;
          display: inline-block;
        }
        
        .section-header h2::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(to right, #6a11cb, #2575fc);
          border-radius: 2px;
        }
        
        .section-description {
          font-size: 18px;
          color: #4a5568;
          line-height: 1.8;
        }
        
        /* Privacy Features Styles */
        .privacy-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin: 60px 0;
        }
        
        .feature-card {
          background: white;
          border-radius: 12px;
          padding: 40px 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .feature-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          border-radius: 50%;
          font-size: 30px;
        }
        
        .feature-card h3 {
          font-size: 22px;
          margin-bottom: 15px;
          color: #2d3748;
          text-align: center;
        }
        
        .feature-card p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.7;
        }
        
        /* Policy Details Styles */
        .policy-details {
          max-width: 900px;
          margin: 80px auto 0;
        }
        
        .policy-title {
          font-size: 28px;
          margin-bottom: 40px;
          color: #2d3748;
          text-align: center;
          position: relative;
        }
        
        .policy-title::after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: linear-gradient(to right, #6a11cb, #2575fc);
          border-radius: 2px;
        }
        
        .policy-section {
          margin-bottom: 40px;
        }
        
        .policy-section h4 {
          font-size: 20px;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .policy-section p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.8;
          margin-bottom: 15px;
        }
        
        .policy-list {
          margin: 20px 0;
          padding-left: 20px;
          color: #4a5568;
        }
        
        .policy-list li {
          margin-bottom: 10px;
        }
        
        .policy-section a {
          color: #6a11cb;
          text-decoration: none;
          font-weight: 500;
        }
        
        .policy-section a:hover {
          text-decoration: underline;
        }
        
        .policy-date {
          font-style: italic;
          color: #718096;
        }
        
        /* Responsive Styles */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 32px;
          }
          
          .subtitle {
            font-size: 18px;
          }
          
          .section-header h2 {
            font-size: 28px;
          }
          
          .privacy-features {
            grid-template-columns: 1fr;
          }
          
          .feature-card {
            padding: 30px 20px;
          }
          
          .policy-title {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;