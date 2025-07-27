import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaStore, FaMapMarkerAlt, FaPhone, FaClock, FaCar, FaWheelchair } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const OurStores = () => {
  return (
    <div className="stores-page">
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
              <FaStore />
            </div>
            <h1>Mağazalarımız</h1>
            <p className="subtitle">Fiziksel mağazalarımızda aynı kalite ve hizmetle hizmetinizdeyiz</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Stores Section */}
          <section className="stores-section">
            <div className="section-header">
              <h2>Mağazalarımızı Keşfedin</h2>
              <p className="section-description">
                ModernMağaza deneyimini yakından yaşamak için mağazalarımızı ziyaret edebilirsiniz
              </p>
            </div>

            <div className="stores-grid">
              {/* Store 1 */}
              <div className="store-card">
                <div className="store-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)'}}>
                  <div className="store-badge">Flagship</div>
                </div>
                <div className="store-info">
                  <h3>ModernMağaza İstanbul</h3>
                  <div className="store-details">
                    <div className="detail-item">
                      <FaMapMarkerAlt className="icon" />
                      <span>İstinye Park AVM, İstanbul</span>
                    </div>
                    <div className="detail-item">
                      <FaPhone className="icon" />
                      <a href="tel:+902123456789">(0212) 345 67 89</a>
                    </div>
                    <div className="detail-item">
                      <FaClock className="icon" />
                      <span>Pzt-Cmr: 10:00-22:00 | Pzr: 11:00-20:00</span>
                    </div>
                  </div>
                  <div className="store-features">
                    <div className="feature">
                      <FaCar className="icon" />
                      <span>Otopark</span>
                    </div>
                    <div className="feature">
                      <FaWheelchair className="icon" />
                      <span>Engelsiz Erişim</span>
                    </div>
                  </div>
                  <Link to="/magazalar/istanbul" className="view-button">
                    Mağaza Detayları
                  </Link>
                </div>
              </div>

              {/* Store 2 */}
              <div className="store-card">
                <div className="store-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)'}}>
                  <div className="store-badge">Yeni</div>
                </div>
                <div className="store-info">
                  <h3>ModernMağaza Ankara</h3>
                  <div className="store-details">
                    <div className="detail-item">
                      <FaMapMarkerAlt className="icon" />
                      <span>Ankamall AVM, Ankara</span>
                    </div>
                    <div className="detail-item">
                      <FaPhone className="icon" />
                      <a href="tel:+903124567890">(0312) 456 78 90</a>
                    </div>
                    <div className="detail-item">
                      <FaClock className="icon" />
                      <span>Pzt-Cmr: 10:00-22:00 | Pzr: 11:00-20:00</span>
                    </div>
                  </div>
                  <div className="store-features">
                    <div className="feature">
                      <FaCar className="icon" />
                      <span>Otopark</span>
                    </div>
                    <div className="feature">
                      <FaWheelchair className="icon" />
                      <span>Engelsiz Erişim</span>
                    </div>
                  </div>
                  <Link to="/magazalar/ankara" className="view-button">
                    Mağaza Detayları
                  </Link>
                </div>
              </div>

              {/* Store 3 */}
              <div className="store-card">
                <div className="store-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)'}}>
                  <div className="store-badge">Açılıyor</div>
                </div>
                <div className="store-info">
                  <h3>ModernMağaza İzmir</h3>
                  <div className="store-details">
                    <div className="detail-item">
                      <FaMapMarkerAlt className="icon" />
                      <span>Forum Bornova AVM, İzmir</span>
                    </div>
                    <div className="detail-item">
                      <FaPhone className="icon" />
                      <a href="tel:+902324567890">(0232) 456 78 90</a>
                    </div>
                    <div className="detail-item">
                      <FaClock className="icon" />
                      <span>Yakında Hizmetinizde</span>
                    </div>
                  </div>
                  <div className="store-features">
                    <div className="feature">
                      <FaCar className="icon" />
                      <span>Otopark</span>
                    </div>
                    <div className="feature">
                      <FaWheelchair className="icon" />
                      <span>Engelsiz Erişim</span>
                    </div>
                  </div>
                  <Link to="/magazalar/izmir" className="view-button">
                    Mağaza Detayları
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Map Section */}
          <section className="map-section">
            <div className="section-header">
              <h2>Mağazalarımızın Konumları</h2>
              <p className="section-description">
                Aşağıdaki haritadan tüm mağazalarımızın konumlarını görebilirsiniz
              </p>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120637.627254158!2d28.813020799999998!3d41.0054865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa7040068086b%3A0xe1ccfe98bc01b0d0!2s%C4%B0stanbul!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str" 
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
        .stores-page {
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
        
        /* Stores Grid Styles */
        .stores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
          margin-top: 50px;
        }
        
        .store-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .store-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .store-image {
          height: 200px;
          background-size: cover;
          background-position: center;
          position: relative;
        }
        
        .store-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #6a11cb;
          color: white;
          padding: 5px 15px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
        }
        
        .store-info {
          padding: 30px;
        }
        
        .store-info h3 {
          font-size: 22px;
          margin-bottom: 20px;
          color: #2d3748;
        }
        
        .store-details {
          margin-bottom: 25px;
        }
        
        .detail-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
          font-size: 15px;
        }
        
        .detail-item .icon {
          color: #6a11cb;
          margin-top: 3px;
          flex-shrink: 0;
        }
        
        .detail-item a {
          color: #4a5568;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .detail-item a:hover {
          color: #6a11cb;
        }
        
        .store-features {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          padding-top: 15px;
          border-top: 1px solid #edf2f7;
        }
        
        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #4a5568;
        }
        
        .feature .icon {
          color: #6a11cb;
        }
        
        .view-button {
          display: inline-block;
          width: 100%;
          text-align: center;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          padding: 12px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .view-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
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
          
          .stores-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default OurStores;