import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import theme from '../theme';

function Footer() {
  const paymentMethods = [
    '/images/visa.png',
    '/images/mastercard.png',
    '/images/amex.png',
    '/images/paypal.png',
    '/images/apple-pay.png'
  ];

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>ModernMağaza</h3>
          <p style={styles.footerText}>
            ModernMağaza, en kaliteli ürünleri en uygun fiyatlarla sunmayı hedefleyen bir e-ticaret platformudur.
          </p>
          <div style={styles.socialIcons}>
            <a href="#" style={styles.socialLink}><FaFacebook /></a>
            <a href="#" style={styles.socialLink}><FaTwitter /></a>
            <a href="#" style={styles.socialLink}><FaInstagram /></a>
            <a href="#" style={styles.socialLink}><FaLinkedin /></a>
            <a href="#" style={styles.socialLink}><FaYoutube /></a>
          </div>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Hakkımızda</h3>
          <ul style={styles.footerList}>
            <li><a href="/about" style={styles.footerLink}>Şirketimiz</a></li>
            <li><a href="/careers" style={styles.footerLink}>Kariyer</a></li>
            <li><a href="/press" style={styles.footerLink}>Basın</a></li>
            <li><a href="/blog" style={styles.footerLink}>Blog</a></li>
          </ul>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Yardım</h3>
          <ul style={styles.footerList}>
            <li><a href="/help" style={styles.footerLink}>Müşteri Hizmetleri</a></li>
            <li><a href="/track-order" style={styles.footerLink}>Sipariş Takibi</a></li>
            <li><a href="/returns" style={styles.footerLink}>İade Politikası</a></li>
            <li><a href="/faq" style={styles.footerLink}>SSS</a></li>
          </ul>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>İletişim</h3>
          <ul style={styles.footerList}>
            <li style={styles.contactItem}>Adres: Örnek Mah. 123. Sokak No:45 İstanbul</li>
            <li style={styles.contactItem}>Telefon: 0 (212) 123 45 67</li>
            <li style={styles.contactItem}>E-posta: info@modernmagaza.com</li>
          </ul>
        </div>
      </div>
      
      <div style={styles.paymentMethods}>
        {paymentMethods.map((method, index) => (
          <img 
            key={index} 
            src={method} 
            alt="Payment method" 
            style={styles.paymentMethod} 
          />
        ))}
      </div>
      
      <div style={styles.footerBottom}>
        <div style={styles.footerLinks}>
          <a href="/privacy" style={styles.bottomLink}>Gizlilik Politikası</a>
          <a href="/terms" style={styles.bottomLink}>Kullanım Şartları</a>
          <a href="/cookies" style={styles.bottomLink}>Çerez Politikası</a>
        </div>
        <div style={styles.copyright}>
          &copy; {new Date().getFullYear()} ModernMağaza. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: theme.colors.dark,
    color: theme.colors.white,
    padding: '50px 5% 20px',
    fontFamily: theme.fonts.main
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
    marginBottom: '40px'
  },
  footerSection: {
    marginBottom: '20px'
  },
  footerTitle: {
    fontSize: '1.2rem',
    marginBottom: '20px',
    fontWeight: '600',
    color: theme.colors.white
  },
  footerText: {
    fontSize: '0.9rem',
    lineHeight: '1.6',
    color: '#aaa',
    marginBottom: '20px'
  },
  socialIcons: {
    display: 'flex',
    gap: '15px'
  },
  socialLink: {
    color: theme.colors.white,
    fontSize: '1.2rem',
    transition: 'color 0.3s',
    '&:hover': {
      color: theme.colors.primary
    }
  },
  footerList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  footerLink: {
    color: '#aaa',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s',
    '&:hover': {
      color: theme.colors.primary
    }
  },
  contactItem: {
    fontSize: '0.9rem',
    color: '#aaa',
    marginBottom: '10px',
    lineHeight: '1.5'
  },
  paymentMethods: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    padding: '20px 0',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    marginBottom: '20px'
  },
  paymentMethod: {
    height: '25px',
    filter: 'brightness(0) invert(1)',
    opacity: 0.7,
    transition: 'opacity 0.3s',
    '&:hover': {
      opacity: 1
    }
  },
  footerBottom: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px',
    '@media (min-width: 768px)': {
      flexDirection: 'row',
      justifyContent: 'space-between'
    }
  },
  footerLinks: {
    display: 'flex',
    gap: '20px',
    order: 2,
    '@media (min-width: 768px)': {
      order: 1
    }
  },
  bottomLink: {
    color: '#aaa',
    textDecoration: 'none',
    fontSize: '0.8rem',
    transition: 'color 0.3s',
    '&:hover': {
      color: theme.colors.primary
    }
  },
  copyright: {
    fontSize: '0.8rem',
    color: '#666',
    order: 1,
    '@media (min-width: 768px)': {
      order: 2
    }
  }
};

export default Footer;