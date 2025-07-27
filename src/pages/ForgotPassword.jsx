import React, { useState } from 'react';
import { FaEnvelope, FaChevronLeft, FaShoppingBag, FaCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (email) {
        setSuccess(true);
      } else {
        setError('Lütfen e-posta adresinizi giriniz.');
      }
      setIsLoading(false);
    }, 1500);
  };

  if (success) {
    return (
      <div className="login-page">
        <header className="header-fullwidth">
          <div className="header-container">
            <div className="logo">
              <FaShoppingBag /> <span>ModernMağaza</span>
            </div>
            
            <div className="user-actions">
              <Link to="/" className="back-to-home">
                <FaChevronLeft />
                <span>Ana Sayfa</span>
              </Link>
            </div>
          </div>
        </header>

        <section className="login-section full-width">
          <div className="section-container">
            <div className="login-container success-container">
              <div className="success-icon">
                <FaCheck />
              </div>
              <div className="login-header">
                <h2>Şifre Sıfırlama Bağlantısı Gönderildi</h2>
                <p>{email} adresine şifre sıfırlama bağlantısı gönderdik.</p>
              </div>
              <div className="success-message">
                <p>E-postanızı kontrol edin ve gelen bağlantıya tıklayarak şifrenizi sıfırlayın.</p>
                <p>E-postayı bulamıyorsanız spam klasörünü kontrol edin.</p>
                <Link to="/giris-yap" className="login-btn">
                  Giriş Sayfasına Dön
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="login-page">
      <header className="header-fullwidth">
        <div className="header-container">
          <div className="logo">
            <FaShoppingBag /> <span>ModernMağaza</span>
          </div>
          
          <div className="user-actions">
            <Link to="/" className="back-to-home">
              <FaChevronLeft />
              <span>Ana Sayfa</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="login-section full-width">
        <div className="section-container">
          <div className="login-container">
            <div className="login-header">
              <h2>Şifremi Unuttum</h2>
              <p>Şifrenizi sıfırlamak için e-posta adresinizi girin</p>
            </div>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">E-posta Adresi*</label>
                <div className="input-group">
                  <span className="input-icon"><FaEnvelope /></span>
                  <input
                    type="email"
                    id="email"
                    placeholder="Kayıtlı e-posta adresiniz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="login-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Gönderiliyor...' : 'Şifre Sıfırlama Bağlantısı Gönder'}
              </button>

              <div className="register-link">
                <Link to="/giris-yap" className="text-link">
                  Giriş sayfasına dön
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      <style jsx global>{`
        /* Ana sayfayla aynı global stiller */
        :root {
           --primary: #fcca7bff;
          --primary-light: #f3ba74ff;
          --primary-dark: #e0a000ff;
          --secondary: #2E86AB;
          --dark: #333333;
          --light: #F8F9FA;
          --gray: #6C757D;
          --white: #FFFFFF;
          --black: #000000;
          --success: #28A745;
          --danger: #DC3545;
          --warning: #FFC107;
          --info: #17A2B8;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }
        
        body {
          background-color: var(--light);
          color: var(--dark);
        }
        
        a {
          text-decoration: none;
          color: inherit;
        }
        
        /* Geniş Tam Sayfa Stilleri */
        .full-width {
          width: 100%;
          max-width: 100vw;
          overflow-x: hidden;
        }
        
        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        /* Header - Ana sayfayla aynı */
        .header-fullwidth {
          width: 100%;
          background: var(--white);
          box-shadow: 0 2px 15px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 15px 15px;
          gap: 15px;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--primary);
        }
        
        .user-actions {
          display: flex;
          gap: 15px;
        }
        
        .back-to-home {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--dark);
          transition: all 0.3s;
        }
        
        .back-to-home:hover {
          color: var(--primary);
        }
        
        /* Login Bölümü */
        .login-section {
          padding: 60px 0;
          background: var(--light);
          min-height: calc(100vh - 70px);
          display: flex;
          align-items: center;
        }
        
        .login-container {
          max-width: 500px;
          margin: 0 auto;
          background: var(--white);
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 5px 30px rgba(0,0,0,0.1);
        }
        
        .success-container {
          text-align: center;
        }
        
        .success-icon {
          width: 60px;
          height: 60px;
          background: rgba(40, 167, 69, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: var(--success);
          font-size: 1.5rem;
        }
        
        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .login-header h2 {
          font-size: 1.8rem;
          margin-bottom: 10px;
          color: var(--dark);
        }
        
        .login-header p {
          color: var(--gray);
          font-size: 0.9rem;
        }
        
        .success-message {
          margin-top: 20px;
        }
        
        .success-message p {
          margin-bottom: 15px;
          color: var(--gray);
        }
        
        .login-error {
          background: rgba(220, 53, 69, 0.1);
          color: var(--danger);
          padding: 10px 15px;
          border-radius: 5px;
          margin-bottom: 20px;
          font-size: 0.9rem;
        }
        
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .form-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--dark);
        }
        
        .input-group {
          position: relative;
        }
        
        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
        }
        
        .input-group input {
          width: 100%;
          padding: 12px 15px 12px 45px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 0.9rem;
          transition: all 0.3s;
        }
        
        .input-group input:focus {
          border-color: var(--primary);
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.2);
        }
        
        .login-btn {
          background: var(--primary);
          color: var(--white);
          border: none;
          padding: 12px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .login-btn:hover {
          background: var(--primary-dark);
        }
        
        .login-btn:disabled {
          background: var(--gray);
          cursor: not-allowed;
        }
        
        .register-link {
          text-align: center;
          font-size: 0.9rem;
          color: var(--gray);
        }
        
        .register-link a {
          color: var(--primary);
          font-weight: 500;
          transition: all 0.3s;
        }
        
        .register-link a:hover {
          text-decoration: underline;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .login-container {
            padding: 30px 20px;
          }
          
          .login-header h2 {
            font-size: 1.5rem;
          }
        }
        
        @media (max-width: 576px) {
          .login-section {
            padding: 30px 0;
          }
          
          .login-header h2 {
            font-size: 1.4rem;
          }
          
          .login-header p {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ForgotPassword;