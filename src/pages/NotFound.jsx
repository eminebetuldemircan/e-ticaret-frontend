import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaExclamationTriangle, FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page">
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
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="not-found-container">
            <div className="error-icon">
              <FaExclamationTriangle />
            </div>
            <h1>404 - Sayfa Bulunamadı</h1>
            <p className="error-description">
              Aradığınız sayfa mevcut değil veya taşınmış olabilir. <br />
              Ana sayfaya dönerek aradığınız içeriğe ulaşmayı deneyebilirsiniz.
            </p>
            <Link to="/" className="home-button">
              <FaHome className="icon" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .not-found-page {
          font-family: 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: #2d3748;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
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
          padding: 20px 0;
        }
        
        .page-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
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
        
        /* Main Content Styles */
        .main-content {
          flex: 1;
          display: flex;
          align-items: center;
          padding: 80px 0;
          background: white;
        }
        
        .not-found-container {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          padding: 40px;
        }
        
        .error-icon {
          font-size: 80px;
          color: #e53e3e;
          margin-bottom: 30px;
        }
        
        .not-found-container h1 {
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 20px;
          color: #2d3748;
        }
        
        .error-description {
          font-size: 18px;
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 30px;
        }
        
        .home-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          padding: 15px 30px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .home-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
        }
        
        .home-button .icon {
          font-size: 18px;
        }
        
        /* Responsive Styles */
        @media (max-width: 768px) {
          .not-found-container h1 {
            font-size: 32px;
          }
          
          .error-description {
            font-size: 16px;
          }
          
          .not-found-container {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default NotFound;