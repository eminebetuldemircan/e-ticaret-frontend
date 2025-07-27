import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaHeadset, FaComments, FaPhoneAlt, FaEnvelope, FaClock, FaUserTie } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const LiveSupport = () => {
  return (
    <div className="support-page">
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
              <FaHeadset />
            </div>
            <h1>Canlı Destek</h1>
            <p className="subtitle">7/24 yanınızdayız. Sorularınız için bize ulaşın</p>
          </div>
        </div>
      </section>

      {/* Support Content */}
      <section className="support-content">
        <div className="container">
          {/* Support Highlights */}
          <div className="support-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">
                <FaComments />
              </div>
              <h3>Canlı Sohbet</h3>
              <p>Uzman ekibimizle anında iletişim kurun</p>
              <Link to="/live-chat" className="highlight-link">Sohbet Başlat</Link>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaPhoneAlt />
              </div>
              <h3>Telefon Desteği</h3>
              <p>Hafta içi 09:00 - 18:00 arası telefon desteği</p>
              <a href="tel:+905555555555" className="highlight-link">0850 123 45 67</a>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <FaEnvelope />
              </div>
              <h3>E-posta Desteği</h3>
              <p>24 saat içinde yanıt garantisi</p>
              <a href="mailto:destek@modernmagaza.com" className="highlight-link">destek@modernmagaza.com</a>
            </div>
          </div>

          {/* Detailed Support Info */}
          <div className="detailed-support">
            <div className="support-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaHeadset />
                </div>
                <h2>Destek Saatleri</h2>
              </div>
              <div className="card-body">
                <div className="info-item">
                  <h4>Canlı Destek Hizmetleri</h4>
                  <ul>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>Canlı Sohbet:</strong> 7/24 kesintisiz hizmet</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>Telefon Desteği:</strong> Hafta içi 09:00-18:00</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>E-posta Desteği:</strong> 7/24 - 24 saat içinde yanıt</span>
                    </li>
                  </ul>
                </div>

                <div className="info-item">
                  <h4>Yanıt Süreleri</h4>
                  <ul>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>Canlı Sohbet:</strong> Anında</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>Telefon:</strong> En fazla 2 dakika bekleme</span>
                    </li>
                    <li>
                      <span className="bullet"></span>
                      <span><strong>E-posta:</strong> En geç 24 saat</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="support-card">
              <div className="card-header">
                <div className="card-icon">
                  <FaUserTie />
                </div>
                <h2>Sık Sorulan Sorular</h2>
              </div>
              <div className="card-body">
                <div className="faq-item">
                  <h4>Siparişimi nasıl iptal edebilirim?</h4>
                  <p>Siparişiniz kargoya verilmediyse "Hesabım" bölümünden iptal edebilir veya canlı destekle iletişime geçebilirsiniz.</p>
                </div>

                <div className="faq-item">
                  <h4>İade süreci nasıl işliyor?</h4>
                  <p>Ürünü kargoya verdikten sonra 3 iş günü içinde iade işleminiz tamamlanır. İade takibini hesabınızdan yapabilirsiniz.</p>
                </div>

                <div className="faq-item">
                  <h4>Teknik sorun yaşarsam ne yapmalıyım?</h4>
                  <p>Canlı destek ekibimiz teknik konularda da size yardımcı olacaktır. Ayrıca destek@modernmagaza.com adresine detaylı bilgi gönderebilirsiniz.</p>
                </div>

                <div className="faq-link">
                  <Link to="/faq">Tüm SSS'leri Görüntüle →</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="contact-section">
            <div className="contact-form">
              <h3>Bize Mesaj Gönderin</h3>
              <p>Ekibimiz en kısa sürede size dönüş yapacaktır</p>
              
              <form>
                <div className="form-group">
                  <label htmlFor="name">Ad Soyad</label>
                  <input type="text" id="name" placeholder="Adınız ve soyadınız" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">E-posta Adresi</label>
                  <input type="email" id="email" placeholder="E-posta adresiniz" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Konu</label>
                  <select id="subject" required>
                    <option value="">Konu seçiniz</option>
                    <option value="siparis">Sipariş Sorgulama</option>
                    <option value="iade">İade/Değişim</option>
                    <option value="teknik">Teknik Destek</option>
                    <option value="diger">Diğer</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Mesajınız</label>
                  <textarea id="message" rows="5" placeholder="Mesajınızı buraya yazın" required></textarea>
                </div>
                
                <button type="submit" className="submit-btn">Mesajı Gönder</button>
              </form>
            </div>
            
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">
                  <FaPhoneAlt />
                </div>
                <h4>Telefon</h4>
                <p>0850 123 45 67</p>
                <p>Hafta içi 09:00-18:00</p>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <FaEnvelope />
                </div>
                <h4>E-posta</h4>
                <p>destek@modernmagaza.com</p>
                <p>7/24 mesaj gönderebilirsiniz</p>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <FaClock />
                </div>
                <h4>Çalışma Saatleri</h4>
                <p>Pazartesi - Cuma: 09:00-18:00</p>
                <p>Cumartesi: 10:00-15:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        .support-page {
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
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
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
        
        /* Support Highlights */
        .support-highlights {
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
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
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
          margin-bottom: 15px;
        }
        
        .highlight-link {
          display: inline-block;
          padding: 8px 20px;
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
          color: white;
          border-radius: 50px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .highlight-link:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(255,107,0,0.3);
        }
        
        /* Detailed Support */
        .detailed-support {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          margin: 60px 0;
        }
        
        @media (min-width: 992px) {
          .detailed-support {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .support-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
        }
        
        .support-card:hover {
          transform: translateY(-5px);
        }
        
        .card-header {
          display: flex;
          align-items: center;
          padding: 25px;
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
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
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
          border-radius: 50%;
        }
        
        /* FAQ Items */
        .faq-item {
          margin-bottom: 25px;
          padding-bottom: 25px;
          border-bottom: 1px solid #eee;
        }
        
        .faq-item h4 {
          font-size: 18px;
          color: #444;
          margin-bottom: 10px;
        }
        
        .faq-item p {
          color: #666;
          line-height: 1.7;
        }
        
        .faq-link {
          text-align: right;
        }
        
        .faq-link a {
          color: #FF6B00;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        
        .faq-link a:hover {
          color: #E05B00;
          text-decoration: underline;
        }
        
        /* Contact Section */
        .contact-section {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          margin: 80px 0;
        }
        
        @media (min-width: 992px) {
          .contact-section {
            grid-template-columns: 2fr 1fr;
          }
        }
        
        .contact-form {
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        
        .contact-form h3 {
          font-size: 24px;
          margin-bottom: 10px;
          color: #333;
        }
        
        .contact-form p {
          color: #666;
          margin-bottom: 30px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #555;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-family: inherit;
          font-size: 16px;
          transition: all 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #FF6B00;
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
        }
        
        .submit-btn {
          display: inline-block;
          padding: 12px 30px;
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
          color: white;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(255,107,0,0.3);
        }
        
        /* Contact Info */
        .contact-info {
          display: grid;
          gap: 20px;
        }
        
        .info-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          text-align: center;
        }
        
        .info-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #FF6B00 0%, #FEB47B 100%);
          color: white;
          border-radius: 50%;
          font-size: 20px;
        }
        
        .info-card h4 {
          font-size: 18px;
          margin-bottom: 10px;
          color: #333;
        }
        
        .info-card p {
          color: #666;
          font-size: 15px;
          margin-bottom: 5px;
        }
        
        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 36px;
          }
          
          .subtitle {
            font-size: 18px;
          }
          
          .support-highlights {
            grid-template-columns: 1fr;
          }
          
          .contact-form {
            padding: 25px;
          }
        }
      `}</style>
    </div>
  );
};

export default LiveSupport;