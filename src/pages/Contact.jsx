import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="contact-page">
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
              <FaEnvelope />
            </div>
            <h1>Bize Ulaşın</h1>
            <p className="subtitle">Sorularınız, görüşleriniz ve önerileriniz için buradayız</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Contact Info Section */}
          <section className="contact-info-section">
            <div className="section-header">
              <h2>İletişim Bilgilerimiz</h2>
              <p className="section-description">
                Aşağıdaki kanallardan bize ulaşabilir veya ofisimizi ziyaret edebilirsiniz
              </p>
            </div>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="card-icon">
                  <FaPhone />
                </div>
                <h3>Telefon</h3>
                <div className="contact-details">
                  <a href="tel:+902123456789">+90 212 345 67 89</a>
                  <a href="tel:+905554443322">+90 555 444 33 22</a>
                </div>
              </div>
              
              <div className="contact-card">
                <div className="card-icon">
                  <FaEnvelope />
                </div>
                <h3>E-posta</h3>
                <div className="contact-details">
                  <a href="mailto:destek@modernmagaza.com">destek@modernmagaza.com</a>
                  <a href="mailto:info@modernmagaza.com">info@modernmagaza.com</a>
                </div>
              </div>
              
              <div className="contact-card">
                <div className="card-icon">
                  <FaMapMarkerAlt />
                </div>
                <h3>Adres</h3>
                <div className="contact-details">
                  <p>Levent Mah. Büyükdere Cad. No:123</p>
                  <p>34330 Beşiktaş/İstanbul</p>
                </div>
              </div>
              
              <div className="contact-card">
                <div className="card-icon">
                  <FaClock />
                </div>
                <h3>Çalışma Saatleri</h3>
                <div className="contact-details">
                  <p>Pazartesi - Cuma: 09:00 - 18:00</p>
                  <p>Cumartesi: 10:00 - 15:00</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="contact-form-section">
            <div className="section-header">
              <h2>Mesaj Gönderin</h2>
              <p className="section-description">
                Aşağıdaki formu doldurarak bize direkt mesaj gönderebilirsiniz
              </p>
            </div>

            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Adınız Soyadınız</label>
                  <input type="text" id="name" placeholder="Ad ve soyadınızı yazın" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">E-posta Adresiniz</label>
                  <input type="email" id="email" placeholder="E-posta adresinizi yazın" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Konu</label>
                <input type="text" id="subject" placeholder="Mesaj konusunu yazın" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Mesajınız</label>
                <textarea id="message" rows="5" placeholder="Mesajınızı detaylı şekilde yazın"></textarea>
              </div>
              
              <button type="submit" className="submit-button">
                <FaPaperPlane className="icon" />
                <span>Mesajı Gönder</span>
              </button>
            </form>
          </section>

          {/* Map Section */}
          <section className="map-section">
            <div className="section-header">
              <h2>Ofisimizi Ziyaret Edin</h2>
              <p className="section-description">
                Aşağıdaki haritadan ofis konumumuzu görebilirsiniz
              </p>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.674853147614!2d28.87681531572367!3d41.04422282588315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab1d021adf417%3A0xba3a3fdfdbb5f5d!2sLevent%2C%20B%C3%BCy%C3%BCkdere%20Cd.%20No%3A123%2C%2034330%20Be%C5%9Fikta%C5%9F%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str" 
                width="100%" 
                height="450" 
                style={{border:0}} 
                allowFullScreen="" 
                loading="lazy">
              </iframe>
            </div>
          </section>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .contact-page {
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
        
        /* Contact Cards Styles */
        .contact-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }
        
        .contact-card {
          background: white;
          border-radius: 12px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .contact-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .card-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          border-radius: 50%;
          font-size: 30px;
        }
        
        .contact-card h3 {
          font-size: 22px;
          margin-bottom: 20px;
          color: #2d3748;
        }
        
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .contact-details a, 
        .contact-details p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.7;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .contact-details a:hover {
          color: #6a11cb;
        }
        
        /* Contact Form Styles */
        .contact-form {
          max-width: 800px;
          margin: 50px auto 0;
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
        }
        
        .form-row {
          display: flex;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .form-group {
          flex: 1;
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 10px;
          font-weight: 600;
          color: #2d3748;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 15px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 16px;
          transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #6a11cb;
        }
        
        .submit-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          padding: 15px 40px;
          border: none;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .submit-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
        }
        
        .submit-button .icon {
          font-size: 18px;
        }
        
        /* Map Section Styles */
        .map-section {
          margin-top: 80px;
        }
        
        .map-container {
          margin-top: 50px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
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
          
          .contact-cards {
            grid-template-columns: 1fr;
          }
          
          .form-row {
            flex-direction: column;
            gap: 0;
          }
          
          .contact-form {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;