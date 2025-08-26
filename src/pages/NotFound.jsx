import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaExclamationTriangle, FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="auth-page">
      <div className="auth-container not-found-container">
        <div className="auth-logo">
          <FaShoppingBag /> <span>Modern Mağaza</span>
        </div>
        
        <div className="error-icon">
          <FaExclamationTriangle />
        </div>
        
        <div className="auth-header">
          <h2>404 - Sayfa Bulunamadı</h2>
          <p>
            Aradığınız sayfa mevcut değil veya taşınmış olabilir.<br />
            Ana sayfaya dönerek aradığınız içeriğe ulaşmayı deneyebilirsiniz.
          </p>
        </div>
        
        <Link to="/" className="auth-btn">
          <FaHome className="icon" />
          <span>Ana Sayfaya Dön</span>
        </Link>
        
        <div className="auth-footer">
          <Link to="/" className="auth-link">
            <FaChevronLeft /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--light);
          padding: 20px;
        }
        
        .auth-container {
          background: var(--white);
          border-radius: 10px;
          box-shadow: var(--shadow);
          padding: 40px;
          width: 100%;
          max-width: 500px;
          box-sizing: border-box;
          text-align: center;
        }
        
        .auth-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--primary);
          margin-bottom: 20px;
        }
        
        .error-icon {
          font-size: 4rem;
          color: var(--danger);
          margin-bottom: 1.5rem;
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .auth-header h2 {
          font-size: 1.8rem;
          color: var(--dark);
          margin-bottom: 15px;
        }
        
        .auth-header p {
          color: var(--gray);
          font-size: 0.9rem;
          line-height: 1.6;
        }
        
        .auth-btn {
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 12px 20px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          margin-bottom: 20px;
        }
        
        .auth-btn:hover {
          background: var(--primary-dark);
        }
        
        .auth-btn .icon {
          font-size: 1rem;
        }
        
        .auth-footer {
          text-align: center;
          font-size: 0.9rem;
          color: var(--gray);
          margin-top: 20px;
        }
        
        .auth-link {
          color: var(--primary);
          font-weight: 500;
          transition: var(--transition);
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        
        .auth-link:hover {
          color: var(--primary-dark);
          text-decoration: underline;
        }
        
        .not-found-container {
          padding: 40px;
        }
        
        @media (max-width: 576px) {
          .auth-container {
            padding: 30px 20px;
          }
          
          .auth-header h2 {
            font-size: 1.5rem;
          }
          
          .error-icon {
            font-size: 3rem;
          }
        }
      `}</style>
    </div>
  );
};

export default NotFound;