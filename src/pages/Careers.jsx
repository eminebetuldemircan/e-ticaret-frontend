import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaBriefcase, FaUsers, FaLightbulb, FaChartLine, FaHandsHelping, FaBalanceScale } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div className="careers-page">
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
              <FaBriefcase />
            </div>
            <h1>Kariyer Fırsatları</h1>
            <p className="subtitle">Yeteneğinizi geleceğin e-ticaret platformuna taşıyın</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Why Join Section */}
          <section className="join-section">
            <div className="section-header">
              <h2>Neden ModernMağaza?</h2>
              <p className="section-description">
                Türkiye'nin en hızlı büyüyen e-ticaret platformunda kariyerinizi
                şekillendirin. Yenilikçi projelerde yer alın ve yeteneklerinizi
                geliştirin.
              </p>
            </div>

            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="card-icon">
                  <FaLightbulb />
                </div>
                <h3>Yenilikçi Projeler</h3>
                <p>Son teknolojiyi kullanan projelerde aktif rol alın</p>
              </div>
              
              <div className="benefit-card">
                <div className="card-icon">
                  <FaChartLine />
                </div>
                <h3>Kariyer Gelişimi</h3>
                <p>Kişiselleştirilmiş eğitimlerle kendinizi geliştirin</p>
              </div>
              
              <div className="benefit-card">
                <div className="card-icon">
                  <FaUsers />
                </div>
                <h3>Dinamik Ekip</h3>
                <p>Alanında uzman profesyonellerle çalışma fırsatı</p>
              </div>
              
              <div className="benefit-card">
                <div className="card-icon">
                  <FaHandsHelping />
                </div>
                <h3>Esnek Çalışma</h3>
                <p>Hybrid çalışma modeli ve esnek saat seçenekleri</p>
              </div>
            </div>
          </section>

          {/* Open Positions */}
          <section className="positions-section">
            <div className="section-header">
              <h2>Açık Pozisyonlar</h2>
              <p className="section-description">
                Aşağıdaki pozisyonlardan biri sizin için uygun mu? Hemen başvurun!
              </p>
            </div>

            <div className="positions-list">
              <div className="position-card">
                <div className="position-header">
                  <h3>Frontend Developer</h3>
                  <span className="badge">Teknoloji</span>
                </div>
                <div className="position-details">
                  <div className="detail-item">
                    <span className="detail-label">Lokasyon:</span>
                    <span>İstanbul (Hybrid)</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Tecrübe:</span>
                    <span>3+ Yıl</span>
                  </div>
                </div>
                <p className="position-description">
                  React.js ve Next.js kullanarak kullanıcı dostu arayüzler
                  geliştirecek, e-ticaret platformumuzun frontend altyapısını
                  iyileştirecek takım arkadaşları arıyoruz.
                </p>
                <Link to="/kariyer/basvuru" className="apply-button">
                  Başvur
                </Link>
              </div>
              
              <div className="position-card">
                <div className="position-header">
                  <h3>Digital Marketing Specialist</h3>
                  <span className="badge">Pazarlama</span>
                </div>
                <div className="position-details">
                  <div className="detail-item">
                    <span className="detail-label">Lokasyon:</span>
                    <span>İstanbul</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Tecrübe:</span>
                    <span>2+ Yıl</span>
                  </div>
                </div>
                <p className="position-description">
                  Dijital pazarlama kampanyalarını yönetecek, performans analizi
                  yapacak ve marka bilinirliğimizi artıracak pazarlama uzmanı
                  arıyoruz.
                </p>
                <Link to="/kariyer/basvuru" className="apply-button">
                  Başvur
                </Link>
              </div>
              
              <div className="position-card">
                <div className="position-header">
                  <h3>Müşteri Deneyimi Uzmanı</h3>
                  <span className="badge">Operasyon</span>
                </div>
                <div className="position-details">
                  <div className="detail-item">
                    <span className="detail-label">Lokasyon:</span>
                    <span>Uzaktan</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Tecrübe:</span>
                    <span>1+ Yıl</span>
                  </div>
                </div>
                <p className="position-description">
                  Müşteri memnuniyetini artırmak için çözümler üretecek, müşteri
                  geri bildirimlerini analiz edecek ekip arkadaşları arıyoruz.
                </p>
                <Link to="/kariyer/basvuru" className="apply-button">
                  Başvur
                </Link>
              </div>
            </div>
          </section>

          {/* Culture Section */}
          <section className="culture-section">
            <div className="section-header">
              <h2>Çalışma Kültürümüz</h2>
              <p className="section-description">
                ModernMağaza'da çalışma deneyimi sizi neler bekliyor?
              </p>
            </div>

            <div className="culture-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <FaBalanceScale />
                </div>
                <div className="feature-content">
                  <h3>Denge</h3>
                  <p>
                    İş-yaşam dengesini önemsiyoruz. Esnek çalışma saatleri ve
                    uzaktan çalışma seçenekleri sunuyoruz.
                  </p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <FaLightbulb />
                </div>
                <div className="feature-content">
                  <h3>Yenilik</h3>
                  <p>
                    Fikirlerinizi dinliyor ve uygulamaya alıyoruz. Her seviyeden
                    çalışanın yaratıcı fikirlerine değer veriyoruz.
                  </p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <FaChartLine />
                </div>
                <div className="feature-content">
                  <h3>Büyüme</h3>
                  <p>
                    Kişisel ve profesyonel gelişiminiz için eğitim bütçesi,
                    mentorluk programları ve kariyer koçluğu sağlıyoruz.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .careers-page {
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
        
        /* Benefits Grid Styles */
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }
        
        .benefit-card {
          background: white;
          border-radius: 12px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .benefit-card:hover {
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
        
        .benefit-card h3 {
          font-size: 22px;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .benefit-card p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.7;
        }
        
        /* Positions List Styles */
        .positions-list {
          margin-top: 50px;
        }
        
        .position-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease;
        }
        
        .position-card:hover {
          transform: translateY(-5px);
        }
        
        .position-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .position-header h3 {
          font-size: 22px;
          color: #2d3748;
        }
        
        .badge {
          background: #f0f4f8;
          color: #6a11cb;
          padding: 5px 15px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
        }
        
        .position-details {
          display: flex;
          gap: 30px;
          margin-bottom: 20px;
        }
        
        .detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
        }
        
        .detail-label {
          font-weight: 600;
          color: #4a5568;
        }
        
        .position-description {
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 25px;
        }
        
        .apply-button {
          display: inline-block;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          padding: 12px 30px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .apply-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
        }
        
        /* Culture Section Styles */
        .culture-features {
          margin-top: 50px;
        }
        
        .feature-item {
          display: flex;
          gap: 30px;
          align-items: flex-start;
          margin-bottom: 40px;
        }
        
        .feature-icon {
          flex-shrink: 0;
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          border-radius: 50%;
          font-size: 28px;
        }
        
        .feature-content h3 {
          font-size: 22px;
          margin-bottom: 10px;
          color: #2d3748;
        }
        
        .feature-content p {
          color: #4a5568;
          line-height: 1.8;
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
          
          .benefits-grid {
            grid-template-columns: 1fr;
          }
          
          .position-details {
            flex-direction: column;
            gap: 10px;
          }
          
          .feature-item {
            flex-direction: column;
            gap: 20px;
          }
          
          .benefit-card,
          .position-card {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Careers;