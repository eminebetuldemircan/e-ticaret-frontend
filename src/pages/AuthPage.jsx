import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope, FaPhone, FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Giriş yapılıyor:', formData.email, formData.password);
      // Giriş yap işlemleri
    } else {
      console.log('Kayıt olunuyor:', formData);
      // Kayıt ol işlemleri
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>MODERN MAĞAZA</h1>
          <h2>{isLogin ? 'Hesabınıza Giriş Yapın' : 'Yeni Hesap Oluşturun'}</h2>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <div className="input-icon">
                <FaUser />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Ad Soyad"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <div className="input-icon">
              <FaEnvelope />
            </div>
            <input
              type="email"
              name="email"
              placeholder="E-posta Adresi"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <div className="input-icon">
                <FaPhone />
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="Telefon Numarası"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <div className="input-icon">
              <FaLock />
            </div>
            <input
              type="password"
              name="password"
              placeholder={isLogin ? 'Şifre' : 'Şifre (Min. 6 karakter)'}
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          {isLogin && (
            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" /> Beni Hatırla
              </label>
              <Link to="/sifremi-unuttum" className="forgot-password">
                Şifremi Unuttum?
              </Link>
            </div>
          )}

          <button type="submit" className="auth-button">
            {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
          </button>

          <div className="social-login">
            <p>VEYA</p>
            <div className="social-buttons">
              <button type="button" className="social-button google">
                <FaGoogle /> Google ile {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
              </button>
              <button type="button" className="social-button facebook">
                <FaFacebook /> Facebook ile {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
              </button>
            </div>
          </div>

          <div className="auth-footer">
            {isLogin ? (
              <p>
                Hesabınız yok mu?{' '}
                <button type="button" onClick={() => setIsLogin(false)} className="toggle-auth">
                  Kayıt Ol
                </button>
              </p>
            ) : (
              <p>
                Zaten hesabınız var mı?{' '}
                <button type="button" onClick={() => setIsLogin(true)} className="toggle-auth">
                  Giriş Yap
                </button>
              </p>
            )}
          </div>
        </form>
      </div>

      <style jsx>{`
        :root {
          --primary: #fcca7bff;
          --primary-dark: #e09c5dff;
          --secondary: #4ECDC4;
          --dark: #333333;
          --light: #F8F9FA;
          --gray: #6C757D;
          --white: #FFFFFF;
          --black: #000000;
          --border: #e0e0e0;
        }
        
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--light);
          padding: 20px;
        }
        
        .auth-container {
          background-color: var(--white);
          border-radius: 10px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 450px;
          padding: 40px;
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .auth-header h1 {
          color: var(--primary);
          font-size: 2rem;
          margin-bottom: 5px;
        }
        
        .auth-header h2 {
          color: var(--dark);
          font-size: 1.3rem;
          font-weight: 500;
        }
        
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          position: relative;
        }
        
        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray);
        }
        
        .auth-form input {
          width: 100%;
          padding: 12px 15px 12px 45px;
          border: 1px solid var(--border);
          border-radius: 5px;
          font-size: 1rem;
          transition: all 0.3s;
        }
        
        .auth-form input:focus {
          border-color: var(--primary);
          outline: none;
          box-shadow: 0 0 0 3px rgba(252, 202, 123, 0.2);
        }
        
        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
        }
        
        .remember-me {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--gray);
        }
        
        .forgot-password {
          color: var(--primary);
          text-decoration: none;
        }
        
        .forgot-password:hover {
          text-decoration: underline;
        }
        
        .auth-button {
          background-color: var(--primary);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .auth-button:hover {
          background-color: var(--primary-dark);
        }
        
        .social-login {
          text-align: center;
          margin: 20px 0;
        }
        
        .social-login p {
          position: relative;
          color: var(--gray);
          margin: 20px 0;
        }
        
        .social-login p::before,
        .social-login p::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 30%;
          height: 1px;
          background-color: var(--border);
        }
        
        .social-login p::before {
          left: 0;
        }
        
        .social-login p::after {
          right: 0;
        }
        
        .social-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .social-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px;
          border-radius: 5px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          border: 1px solid var(--border);
          background-color: transparent;
        }
        
        .social-button.google:hover {
          background-color: #f1f1f1;
        }
        
        .social-button.facebook {
          background-color: #3b5998;
          color: white;
          border-color: #3b5998;
        }
        
        .social-button.facebook:hover {
          background-color: #344e86;
        }
        
        .auth-footer {
          text-align: center;
          margin-top: 20px;
          color: var(--gray);
        }
        
        .toggle-auth {
          background: none;
          border: none;
          color: var(--primary);
          cursor: pointer;
          font-weight: 600;
          padding: 0;
        }
        
        .toggle-auth:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 576px) {
          .auth-container {
            padding: 30px 20px;
          }
          
          .auth-header h1 {
            font-size: 1.8rem;
          }
          
          .auth-header h2 {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthPage;