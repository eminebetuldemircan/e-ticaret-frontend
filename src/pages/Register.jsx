import React, { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaCheck } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/actions/AuthAction";

const RegisterPage = () => {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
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

  const handleSubmitRegister = (e) => {
    e.preventDefault();
    console.log(formState);
    dispatch(register(formState));
  };

  if (auth.authenticate) {
    return (
      <div className="auth-page">
        <div className="auth-container success-container">
          <div className="auth-logo">
            <span>Modern Mağaza</span>
          </div>
          <div className="success-animation">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
          <h2>Kayıt İşlemi Başarılı!</h2>
          <p className="success-message">
            Modern Mağaza'ya hoş geldiniz, {formState.firstName}!<br />
            Hesabınız başarıyla oluşturuldu.
          </p>
          <div className="success-actions">
            <Link to="/login" className="auth-btn success-btn">
              Giriş Yap
            </Link>
            <Link to="/" className="auth-btn secondary-btn">
              Ana Sayfaya Dön
            </Link>
          </div>
          
        </div>

        <style jsx>{`
          .success-container {
            text-align: center;
            padding: 40px;
          }
          
          .success-animation {
            margin: 0 auto 30px;
            width: 100px;
            height: 100px;
          }
          
          .checkmark {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            display: block;
            stroke-width: 4;
            stroke: #fff;
            stroke-miterlimit: 10;
            box-shadow: 0 0 0 rgba(138, 104, 168, 0.4);
            animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
          }
          
          .checkmark__circle {
            stroke-dasharray: 166;
            stroke-dashoffset: 166;
            stroke-width: 4;
            stroke-miterlimit: 10;
            stroke: #8a68a8;
            fill: none;
            animation: stroke .6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
          }
          
          .checkmark__check {
            transform-origin: 50% 50%;
            stroke-dasharray: 48;
            stroke-dashoffset: 48;
            animation: stroke .3s cubic-bezier(0.65, 0, 0.45, 1) .8s forwards;
          }
          
          @keyframes stroke {
            100% {
              stroke-dashoffset: 0;
            }
          }
          
          @keyframes scale {
            0%, 100% {
              transform: none;
            }
            50% {
              transform: scale3d(1.1, 1.1, 1);
            }
          }
          
          @keyframes fill {
            100% {
              box-shadow: inset 0 0 0 100px rgba(138, 104, 168, 0.1);
            }
          }
          
          .success-container h2 {
            font-size: 1.8rem;
            color: #1f2937;
            margin-bottom: 15px;
            font-weight: 700;
          }
          
          .success-message {
            color: #6b7280;
            margin-bottom: 30px;
            line-height: 1.6;
            max-width: 400px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .success-actions {
            display: flex;
            flex-direction: column;
            gap: 12px;
            max-width: 300px;
            margin: 0 auto 25px;
          }
          
          .success-btn {
            background: #8a68a8;
          }
          
          .secondary-btn {
            background: #f3f4f6;
            color: #1f2937;
          }
          
          .secondary-btn:hover {
            background: #e5e7eb;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          .email-note {
            font-size: 0.85rem;
            color: #9ca3af;
            margin-top: 20px;
          }
          
          @media (max-width: 576px) {
            .success-container {
              padding: 30px 20px;
            }
            
            .success-animation {
              width: 80px;
              height: 80px;
              margin-bottom: 20px;
            }
            
            .checkmark {
              width: 80px;
              height: 80px;
            }
            
            .success-container h2 {
              font-size: 1.5rem;
            }
            
            .success-message {
              font-size: 0.95rem;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo">
          <span>Modern Mağaza</span>
        </div>

        <div className="auth-header">
          <h2>Yeni Hesap Oluştur</h2>
          <p>Lütfen bilgilerinizi girin</p>
        </div>

        <form className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">Adınız</label>
              <div className="input-group">
                <span className="input-icon">
                  <FaUser />
                </span>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="Adınız"
                  value={formState.firstName}
                  onChange={(e) =>
                    setFormStateField("firstName", e.target.value)
                  }
                  className={errors.firstName ? "input-error" : ""}
                />
              </div>
              {errors.firstName && (
                <span className="input-error-message">{errors.firstName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Soyadınız</label>
              <div className="input-group">
                <span className="input-icon">
                  <FaUser />
                </span>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Soyadınız"
                  value={formState.lastName}
                  onChange={(e) =>
                    setFormStateField("lastName", e.target.value)
                  }
                  className={errors.lastName ? "input-error" : ""}
                />
              </div>
              {errors.lastName && (
                <span className="input-error-message">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <div className="input-group">
              <span className="input-icon">
                <FaEnvelope />
              </span>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="E-posta adresiniz"
                value={formState.email}
                onChange={(e) => setFormStateField("email", e.target.value)}
                className={errors.email ? "input-error" : ""}
              />
            </div>
            {errors.email && (
              <span className="input-error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <div className="input-group">
              <span className="input-icon">
                <FaLock />
              </span>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Şifreniz (min 6 karakter)"
                value={formState.password}
                onChange={(e) => setFormStateField("password", e.target.value)}
                className={errors.password ? "input-error" : ""}
              />
            </div>
            {errors.password && (
              <span className="input-error-message">{errors.password}</span>
            )}
          </div>

          <div className="form-group terms-group">
            <input type="checkbox" id="acceptTerms" name="acceptTerms" />
            <label htmlFor="acceptTerms">
              <a
                href="/kullanim-kosullari"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hüküm ve koşulları
              </a>{" "}
              okudum ve kabul ediyorum.
            </label>
          </div>

          <button
            type="button"
            onClick={handleSubmitRegister}
            className="auth-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Kayıt Olunuyor...
              </>
            ) : (
              "Kayıt Ol"
            )}
          </button>
        </form>

        <div className="auth-footer">
          Zaten hesabınız var mı?{" "}
          <Link to="/login" className="auth-link">
            Giriş Yapın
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
          max-width: 500px;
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

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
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

        .terms-group {
          flex-direction: row;
          align-items: center;
          gap: 10px;
          margin-top: 10px;
        }

        .terms-group input {
          accent-color: #8a68a8;
          min-width: 18px;
          height: 18px;
          cursor: pointer;
        }

        .terms-group input.input-error {
          outline: 2px solid #ef4444;
        }

        .terms-group label {
          font-size: 0.9rem;
          font-weight: normal;
          cursor: pointer;
        }

        .terms-group a {
          color: #8a68a8;
          text-decoration: underline;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .terms-group a:hover {
          color: #9164b8;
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
          margin-top: 10px;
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

        .auth-footer {
          text-align: center;
          font-size: 0.95rem;
          color: #6b7280;
          margin-top: 20px;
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

          .form-row {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;