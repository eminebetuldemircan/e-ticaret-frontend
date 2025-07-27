import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaFileContract, FaExclamationTriangle, FaBalanceScale, FaGavel } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TermsOfUse = () => {
  return (
    <div className="terms-page">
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
              <FaFileContract />
            </div>
            <h1>Kullanım Koşulları</h1>
            <p className="subtitle">ModernMağaza platformunu kullanmadan önce lütfen bu koşulları okuyunuz</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Terms Content */}
          <section className="terms-content">
            <div className="section-header">
              <h2>Kullanım Şartları ve Koşulları</h2>
              <p className="section-description">
                ModernMağaza web sitesi ve mobil uygulamasını kullanmadan önce aşağıdaki kullanım koşullarını
                dikkatlice okumanızı rica ederiz.
              </p>
            </div>

            <div className="terms-features">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaExclamationTriangle />
                </div>
                <h3>Genel Hükümler</h3>
                <p>
                  Bu siteyi kullanarak, aşağıda belirtilen şartlar ve koşulları kabul etmiş sayılırsınız.
                  ModernMağaza, bu koşullarda dilediği zaman değişiklik yapma hakkını saklı tutar.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <FaBalanceScale />
                </div>
                <h3>Hesap Sorumluluğu</h3>
                <p>
                  Kullanıcı hesabınızın güvenliğinden siz sorumlusunuz. Şifrenizi paylaşmayınız.
                  Hesabınız üzerinden yapılan tüm işlemlerden siz sorumlu olacaksınız.
                </p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <FaGavel />
                </div>
                <h3>Yasal Yükümlülükler</h3>
                <p>
                  Siteyi yasa dışı amaçlarla kullanamazsınız. Telif hakkı, ticari marka ve diğer
                  fikri mülkiyet haklarına saygı göstermek kullanıcının yükümlülüğündedir.
                </p>
              </div>
            </div>

            {/* Terms Details */}
            <div className="terms-details">
              <h3 className="terms-title">Detaylı Kullanım Koşulları</h3>
              
              <div className="terms-section">
                <h4>1. Kapsam ve Kabul</h4>
                <p>
                  ModernMağaza web sitesi ve mobil uygulaması ("Platform") üzerinden sunulan tüm hizmetlerin
                  kullanımı, aşağıda belirtilen şartlara tabidir. Platformu kullanan her kullanıcı ("Kullanıcı"),
                  bu şartları okumuş, anlamış ve kabul etmiş sayılır.
                </p>
              </div>
              
              <div className="terms-section">
                <h4>2. Hizmetlerin Kullanımı</h4>
                <p>
                  Platform, kullanıcıların çeşitli ürün ve hizmetleri satın alabileceği bir e-ticaret ortamı sunar.
                  ModernMağaza, önceden bildirimde bulunmaksızın hizmetlerin içeriğini değiştirme veya hizmetleri
                  durdurma hakkını saklı tutar.
                </p>
                <ul className="terms-list">
                  <li>18 yaşından küçükler platformu yasal velilerinin gözetiminde kullanmalıdır</li>
                  <li>Yanıltıcı veya yanlış bilgi girişi yapılamaz</li>
                  <li>Sistemin işleyişini bozacak eylemlerde bulunulamaz</li>
                </ul>
              </div>
              
              <div className="terms-section">
                <h4>3. Fikri Mülkiyet Hakları</h4>
                <p>
                  Platformda yer alan tüm içerikler (metin, görsel, logo, yazılım vb.) ModernMağaza'nın
                  ve/veya tedarikçilerinin mülkiyetindedir. İzinsiz kopyalama, dağıtma veya kullanım yasaktır.
                </p>
              </div>
              
              <div className="terms-section">
                <h4>4. Sorumluluklar ve Kısıtlamalar</h4>
                <p>
                  ModernMağaza, platformun kesintisiz ve hatasız çalışacağını garanti etmez. Kullanıcılar,
                  platformu kendi riskleriyle kullanırlar. ModernMağaza, dolaylı zararlardan sorumlu tutulamaz.
                </p>
                <p>
                  Kullanıcılar aşağıdaki eylemlerde bulunamaz:
                </p>
                <ul className="terms-list">
                  <li>Yasa dışı içerik paylaşmak</li>
                  <li>Virüs veya zararlı yazılım yaymak</li>
                  <li>Diğer kullanıcıların bilgilerine izinsiz erişmek</li>
                  <li>Platformun işleyişini bozmak</li>
                </ul>
              </div>
              
              <div className="terms-section">
                <h4>5. Değişiklikler ve Güncellemeler</h4>
                <p>
                  ModernMağaza, bu kullanım koşullarını dilediği zaman değiştirme hakkını saklı tutar.
                  Güncel koşullar her zaman platform üzerinde yayınlanacak olup, değişiklikler yayınlandığı
                  tarihte geçerli olacaktır.
                </p>
              </div>
              
              <div className="terms-section">
                <h4>6. Uygulanacak Hukuk ve Yetki</h4>
                <p>
                  Bu kullanım koşulları Türkiye Cumhuriyeti hukukuna tabidir. ModernMağaza ile kullanıcılar
                  arasında doğabilecek uyuşmazlıklarda İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.
                </p>
                <p className="terms-date">
                  Son güncellenme tarihi: 15 Haziran 2025
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .terms-page {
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
        
        /* Terms Features Styles */
        .terms-features {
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
        
        /* Terms Details Styles */
        .terms-details {
          max-width: 900px;
          margin: 80px auto 0;
        }
        
        .terms-title {
          font-size: 28px;
          margin-bottom: 40px;
          color: #2d3748;
          text-align: center;
          position: relative;
        }
        
        .terms-title::after {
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
        
        .terms-section {
          margin-bottom: 40px;
        }
        
        .terms-section h4 {
          font-size: 20px;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .terms-section p {
          color: #4a5568;
          font-size: 16px;
          line-height: 1.8;
          margin-bottom: 15px;
        }
        
        .terms-list {
          margin: 20px 0;
          padding-left: 20px;
          color: #4a5568;
        }
        
        .terms-list li {
          margin-bottom: 10px;
        }
        
        .terms-date {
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
          
          .terms-features {
            grid-template-columns: 1fr;
          }
          
          .feature-card {
            padding: 30px 20px;
          }
          
          .terms-title {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
};

export default TermsOfUse;