import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaHistory, FaShippingFast, FaShieldAlt, FaSmile, FaLeaf, FaTrophy, FaHeadset } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <div className="about-us">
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
              <FaHistory />
            </div>
            <h1>Yeni Nesil Alışveriş Deneyimi</h1>
            <p className="subtitle">Teknoloji ve güvenin buluştuğu adres</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* About Section */}
          <section className="about-section">
            <div className="section-header">
              <h2>Biz Kimiz?</h2>
              <p className="section-description">
                2023 yılında kurulan ModernMağaza, dijital alışveriş deneyimini yeniden tanımlamak için yola çıktı.
                Genç ve dinamik ekibimizle müşteri memnuniyetini merkeze alan bir e-ticaret platformu inşa ediyoruz.
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">10.000+</div>
                <div className="stat-label">Mutlu Müşteri</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">500+</div>
                <div className="stat-label">Marka</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">7/24</div>
                <div className="stat-label">Destek</div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="values-section">
            <div className="section-header">
              <h2>Sizi Neden Tercih Etmeliyiz?</h2>
              <p className="section-description">ModernMağaza farkını oluşturan değerlerimiz</p>
            </div>

            <div className="values-grid">
              <div className="value-card">
                <div className="card-icon">
                  <FaShippingFast />
                </div>
                <h3>Hızlı Teslimat</h3>
                <p>İstanbul içi aynı gün, diğer şehirlere ertesi gün teslimat</p>
              </div>
              
              <div className="value-card">
                <div className="card-icon">
                  <FaShieldAlt />
                </div>
                <h3>Güvenli Alışveriş</h3>
                <p>256-bit SSL şifreleme ile %100 güvenli ödeme</p>
              </div>
              
              <div className="value-card">
                <div className="card-icon">
                  <FaSmile />
                </div>
                <h3>Kolay İade</h3>
                <p>30 gün içinde kolay iade ve değişim garantisi</p>
              </div>

              <div className="value-card">
                <div className="card-icon">
                  <FaLeaf />
                </div>
                <h3>Çevreci Yaklaşım</h3>
                <p>Sürdürülebilir ve geri dönüştürülebilir paketleme</p>
              </div>

              <div className="value-card">
                <div className="card-icon">
                  <FaTrophy />
                </div>
                <h3>Kalite Garantisi</h3>
                <p>Tüm ürünlerde %100 orijinal ürün garantisi</p>
              </div>

              <div className="value-card">
                <div className="card-icon">
                  <FaHeadset />
                </div>
                <h3>Uzman Destek</h3>
                <p>Alışveriş danışmanlarımız size yardımcı olmaktan mutluluk duyar</p>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="team-section">
            <div className="section-header">
              <h2>Ekibimiz</h2>
              <p className="section-description">Alanında uzman ekibimizle sizlere en iyi alışveriş deneyimini sunmak için çalışıyoruz</p>
            </div>

            <div className="team-grid">
              <div className="team-member">
                <div className="member-photo">
                  <div className="photo-placeholder"></div>
                </div>
                <h3>Ahmet Yılmaz</h3>
                <p className="position">Kurucu & CEO</p>
                <p className="bio">15 yıllık e-ticaret deneyimi ile sektörün öncülerinden</p>
              </div>
              
              <div className="team-member">
                <div className="member-photo">
                  <div className="photo-placeholder"></div>
                </div>
                <h3>Ayşe Demir</h3>
                <p className="position">Pazarlama Müdürü</p>
                <p className="bio">Dijital pazarlama ve marka yönetimi uzmanı</p>
              </div>
              
              <div className="team-member">
                <div className="member-photo">
                  <div className="photo-placeholder"></div>
                </div>
                <h3>Mehmet Kaya</h3>
                <p className="position">Teknoloji Lideri</p>
                <p className="bio">Yazılım mühendisliği ve sistem mimarisi uzmanı</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .about-us {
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
        
        /* Stats Grid Styles */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin: 60px 0;
        }
        
        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 40px 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .stat-value {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 10px;
          background: linear-gradient(to right, #6a11cb, #2575fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .stat-label {
          font-size: 18px;
          color: #4a5568;
          font-weight: 500;
        }
        
        /* Values Grid Styles */
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }
        
        .value-card {
          background: white;
          border-radius: 12px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .value-card:hover {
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
        
        .value-card h3 {
          font-size: 22px;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .value-card p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.7;
        }
        
        /* Team Grid Styles */
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
          margin-top: 60px;
        }
        
        .team-member {
          background: white;
          border-radius: 12px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease;
        }
        
        .team-member:hover {
          transform: translateY(-10px);
        }
        
        .member-photo {
          width: 160px;
          height: 160px;
          border-radius: 50%;
          margin: 0 auto 25px;
          overflow: hidden;
          position: relative;
        }
        
        .photo-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #f6f9fc 0%, #e9f0f9 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #a0aec0;
          font-size: 60px;
          font-weight: 300;
        }
        
        .team-member h3 {
          font-size: 22px;
          margin-bottom: 5px;
          color: #2d3748;
        }
        
        .position {
          color: #6a11cb;
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 16px;
        }
        
        .bio {
          color: #4a5568;
          font-size: 15px;
          line-height: 1.7;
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
          
          .stats-grid,
          .values-grid,
          .team-grid {
            grid-template-columns: 1fr;
          }
          
          .stat-card,
          .value-card,
          .team-member {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;