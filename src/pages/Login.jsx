import React, { useState } from "react";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFacebookF,
  FaGoogle,
  FaApple,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Login } from "../redux/actions/AuthAction";


const LoginPage = () => {
  const [formState, setFormState] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const isLoading = useSelector((state) => state.auth.loading);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);

  const setFormStateField = (field, value) => {
    setFormState((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    console.log(formState);
    dispatch(Login(formState))
  };

  useEffect(() => {
    if (auth.authenticate) {
      navigate("/");
    }
    if (!auth.authenticate) {
      navigate("/login");
    }
  }, [auth, auth.authenticate]);

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo">
          <span>Modern Mağaza</span>
        </div>

        <div className="auth-header">
          <h2>Hesabınıza Giriş Yapın</h2>
          <p>
            ModernMağaza'ya hoş geldiniz. Lütfen bilgilerinizi girerek giriş
            yapın.
          </p>
        </div>

        {error && (
          <div className="auth-error">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form  className="auth-form">
          <div className="form-group">
            <label htmlFor="email">E-posta Adresi</label>
            <div className="input-group">
              <span className="input-icon">
                <FaUser />
              </span>
              <input
                type="email"
                id="email"
                placeholder="ornek@email.com"
                value={formState.email}
                onChange={(e) => setFormStateField("email", e.target.value)}
                className={error && !formState.email ? "input-error" : ""}
              />
            </div>
            {error && !formState.email && (
              <span className="input-error-message">
                E-posta adresi gereklidir
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <div className="input-group">
              <span className="input-icon">
                <FaLock />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="••••••••"
                value={formState.password}
                onChange={(e) => setFormStateField("password", e.target.value)}
                className={error && !formState.password ? "input-error" : ""}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {error && !formState.password && (
              <span className="input-error-message">Şifre gereklidir</span>
            )}
          </div>

          <div className="form-options">
            <div className="remember-me">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="remember">Beni Hatırla</label>
            </div>
            <Link to="/sifremi-unuttum" className="forgot-password">
              Şifremi Unuttum?
            </Link>
          </div>

          <button  className="auth-btn" onClick={handleSubmitLogin} disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Giriş Yapılıyor...
              </>
            ) : (
              "Giriş Yap" 
            )}
          </button>
        </form>

        <div className="auth-footer">
          Hesabınız yok mu?{" "}
          <Link to="/register" className="auth-link">
            Hemen Kayıt Olun
          </Link>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8fafc;
          padding: 20px;
        }

        .auth-container {
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);
          padding: 40px;
          width: 100%;
          max-width: 480px;
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
        }

        .auth-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 6px;
          background: linear-gradient(90deg, #8a68a8, #9164b8);
        }

        .auth-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 1.75rem;
          font-weight: 700;
          color: #8a68a8;
          margin-bottom: 32px;
        }

        .auth-logo .logo-icon {
          width: 40px;
          height: 40px;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .auth-header h2 {
          font-size: 1.75rem;
          color: #1f2937;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .auth-header p {
          color: #6b7280;
          font-size: 1rem;
          line-height: 1.5;
        }

        .auth-error {
          background: #fee2e2;
          color: #ef4444;
          padding: 14px 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .auth-error svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.95rem;
          font-weight: 500;
          color: #1f2937;
        }

        .input-group {
          position: relative;
          width: 100%;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #6b7280;
          font-size: 1rem;
        }

        .input-group input {
          width: 100%;
          padding: 14px 16px 14px 48px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
          height: 52px;
        }

        .input-group input.input-error {
          border-color: #ef4444;
          background-color: #fee2e2;
        }

        .input-group input:focus {
          border-color: #8a68a8;
          outline: none;
          box-shadow: 0 0 0 3px rgba(138, 104, 168, 0.2);
        }

        .input-error-message {
          color: #ef4444;
          font-size: 0.85rem;
          margin-top: 4px;
        }

        .password-toggle {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #6b7280;
          cursor: pointer;
          font-size: 1.1rem;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .password-toggle:hover {
          color: #1f2937;
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.95rem;
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .remember-me input {
          width: 18px;
          height: 18px;
          accent-color: #8a68a8;
          cursor: pointer;
        }

        .remember-me label {
          cursor: pointer;
          user-select: none;
        }

        .forgot-password {
          color: #8a68a8;
          transition: all 0.3s ease;
          text-decoration: none;
          font-weight: 500;
        }

        .forgot-password:hover {
          color: #9164b8;
          text-decoration: underline;
        }

        .auth-btn {
          background: #8a68a8;
          color: #ffffff;
          border: none;
          padding: 16px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          height: 52px;
        }

        .auth-btn:hover {
          background: #9164b8;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(138, 104, 168, 0.2);
        }

        .auth-btn:disabled {
          background: #6b7280;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #ffffff;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .auth-divider {
          position: relative;
          margin: 28px 0;
          text-align: center;
        }

        .auth-divider::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #e5e7eb;
          z-index: 1;
        }

        .auth-divider span {
          position: relative;
          z-index: 2;
          background: #ffffff;
          padding: 0 16px;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .social-auth {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
          font-weight: 500;
          height: 52px;
        }

        .auth-footer {
          text-align: center;
          font-size: 0.95rem;
          color: #6b7280;
        }

        .auth-link {
          color: #8a68a8;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .auth-link:hover {
          color: #9164b8;
          text-decoration: underline;
        }

        @media (max-width: 576px) {
          .auth-container {
            padding: 32px 24px;
            border-radius: 0;
          }

          .auth-header h2 {
            font-size: 1.5rem;
          }

          .auth-header p {
            font-size: 0.95rem;
          }

          .input-group input {
            padding: 12px 16px 12px 48px;
            height: 48px;
          }

          .auth-btn {
            height: 48px;
          }

          .social-btn {
            height: 48px;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
