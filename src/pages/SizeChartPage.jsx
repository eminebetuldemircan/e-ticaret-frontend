import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHome, FaTshirt, FaFemale, FaMale, 
  FaChevronDown, FaChevronRight, FaQuestionCircle 
} from 'react-icons/fa';

const SizeChartPage = () => {
  const womenSizes = [
    { size: 'XS', bust: '78-81', waist: '60-63', hip: '86-89', int: '32' },
    { size: 'S', bust: '82-85', waist: '64-67', hip: '90-93', int: '34' },
    { size: 'M', bust: '86-89', waist: '68-71', hip: '94-97', int: '36' },
    { size: 'L', bust: '90-93', waist: '72-75', hip: '98-101', int: '38' },
    { size: 'XL', bust: '94-97', waist: '76-79', hip: '102-105', int: '40' },
    { size: 'XXL', bust: '98-101', waist: '80-83', hip: '106-109', int: '42' }
  ];

  const menSizes = [
    { size: 'S', chest: '92-96', waist: '76-80', neck: '38-40', int: '36-38' },
    { size: 'M', chest: '96-100', waist: '80-84', neck: '40-42', int: '38-40' },
    { size: 'L', chest: '100-104', waist: '84-88', neck: '42-44', int: '40-42' },
    { size: 'XL', chest: '104-108', waist: '88-92', neck: '44-46', int: '42-44' },
    { size: 'XXL', chest: '108-112', waist: '92-96', neck: '46-48', int: '44-46' }
  ];

  const shoeSizes = [
    { eu: '36', uk: '3.5', us: '5.5', length: '23 cm' },
    { eu: '37', uk: '4', us: '6', length: '23.5 cm' },
    { eu: '38', uk: '5', us: '7', length: '24 cm' },
    { eu: '39', uk: '5.5', us: '7.5', length: '24.5 cm' },
    { eu: '40', uk: '6.5', us: '8.5', length: '25.5 cm' },
    { eu: '41', uk: '7.5', us: '9.5', length: '26 cm' },
    { eu: '42', uk: '8', us: '10', length: '26.5 cm' },
    { eu: '43', uk: '9', us: '11', length: '27.5 cm' }
  ];

  return (
    <div className="size-chart-page">
      {/* Breadcrumbs */}
      <div className="breadcrumbs container">
        <Link to="/" className="breadcrumb-link">
          <FaHome /> Ana Sayfa
        </Link>
        <FaChevronRight className="breadcrumb-separator" />
        <span className="breadcrumb-current">Beden Tablosu</span>
      </div>

      {/* Main Content */}
      <div className="container">
        <div className="size-chart-header">
          <h1>Beden Tablosu</h1>
          <p>Doğru bedeni seçebilmeniz için hazırladığımız beden tablomuzu inceleyebilirsiniz.</p>
        </div>

        <div className="size-chart-tabs">
          <div className="tab active">
            <FaFemale /> Kadın Bedenleri
          </div>
          <div className="tab">
            <FaMale /> Erkek Bedenleri
          </div>
          <div className="tab">
            <FaTshirt /> Ayakkabı Bedenleri
          </div>
        </div>

        {/* Women's Size Chart */}
        <div className="size-chart-section">
          <h2><FaFemale /> Kadın Giyim Beden Tablosu (cm)</h2>
          <p>Kadın giyim ürünlerinde beden seçimi yaparken aşağıdaki tabloyu referans alabilirsiniz.</p>
          
          <div className="size-table-container">
            <table className="size-table">
              <thead>
                <tr>
                  <th>Beden</th>
                  <th>Göğüs</th>
                  <th>Bel</th>
                  <th>Kalça</th>
                  <th>Uluslararası</th>
                </tr>
              </thead>
              <tbody>
                {womenSizes.map((item, index) => (
                  <tr key={index}>
                    <td>{item.size}</td>
                    <td>{item.bust}</td>
                    <td>{item.waist}</td>
                    <td>{item.hip}</td>
                    <td>{item.int}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Men's Size Chart */}
        <div className="size-chart-section">
          <h2><FaMale /> Erkek Giyim Beden Tablosu (cm)</h2>
          <p>Erkek giyim ürünlerinde beden seçimi yaparken aşağıdaki tabloyu referans alabilirsiniz.</p>
          
          <div className="size-table-container">
            <table className="size-table">
              <thead>
                <tr>
                  <th>Beden</th>
                  <th>Göğüs</th>
                  <th>Bel</th>
                  <th>Yaka</th>
                  <th>Uluslararası</th>
                </tr>
              </thead>
              <tbody>
                {menSizes.map((item, index) => (
                  <tr key={index}>
                    <td>{item.size}</td>
                    <td>{item.chest}</td>
                    <td>{item.waist}</td>
                    <td>{item.neck}</td>
                    <td>{item.int}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shoe Size Chart */}
        <div className="size-chart-section">
          <h2><FaTshirt /> Ayakkabı Beden Tablosu</h2>
          <p>Ayakkabı bedenlerinizi aşağıdaki tablodan öğrenebilirsiniz.</p>
          
          <div className="size-table-container">
            <table className="size-table">
              <thead>
                <tr>
                  <th>EU</th>
                  <th>UK</th>
                  <th>US</th>
                  <th>Uzunluk</th>
                </tr>
              </thead>
              <tbody>
                {shoeSizes.map((item, index) => (
                  <tr key={index}>
                    <td>{item.eu}</td>
                    <td>{item.uk}</td>
                    <td>{item.us}</td>
                    <td>{item.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Measurement Guide */}
        <div className="measurement-guide">
          <h2><FaQuestionCircle /> Nasıl Ölçü Alınır?</h2>
          <div className="guide-steps">
            <div className="guide-step">
              <h3>Göğüs Ölçüsü</h3>
              <p>Vücudunuzun en geniş kısmından, koltuk altlarınızın hemen altından mezura ile ölçün.</p>
            </div>
            <div className="guide-step">
              <h3>Bel Ölçüsü</h3>
              <p>Göbek deliğinizin üzerinden mezura ile ölçün.</p>
            </div>
            <div className="guide-step">
              <h3>Kalça Ölçüsü</h3>
              <p>Kalçanızın en geniş kısmından mezura ile ölçün.</p>
            </div>
          </div>
          <div className="guide-note">
            <p><strong>Not:</strong> Ölçülerinizi alırken mezuranın vücudunuza tam oturduğundan emin olun, ancak sıkmayın.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        :root {
          --primary: #8a68a8;
          --primary-light: #f7f7f7;
          --primary-dark: #6a4d89;
          --secondary: #ffffff;
          --dark: #2f3542;
          --dark-light: #57606f;
          --light: #f1f2f6;
          --light-dark: #dfe4ea;
          --white: #ffffff;
          --black: #000000;
          --success: #2ed573;
          --danger: #ff4757;
          --warning: #eccc68;
          --border: #dfe6e9;
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.12);
          --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
          --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
          --transition: all 0.3s ease;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }
        
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        a {
          text-decoration: none;
          color: inherit;
        }
        
        /* Breadcrumbs */
        .breadcrumbs {
          padding: 20px 0;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--dark-light);
        }
        
        .breadcrumb-link {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--dark-light);
          transition: var(--transition);
        }
        
        .breadcrumb-link:hover {
          color: var(--primary);
        }
        
        .breadcrumb-separator {
          font-size: 0.7rem;
          color: var(--dark-light);
        }
        
        .breadcrumb-current {
          color: var(--dark);
        }
        
        /* Size Chart Header */
        .size-chart-header {
          text-align: center;
          margin: 30px 0 40px;
        }
        
        .size-chart-header h1 {
          font-size: 2rem;
          color: var(--dark);
          margin-bottom: 10px;
        }
        
        .size-chart-header p {
          font-size: 1rem;
          color: var(--dark-light);
          max-width: 700px;
          margin: 0 auto;
        }
        
        /* Tabs */
        .size-chart-tabs {
          display: flex;
          border-bottom: 1px solid var(--border);
          margin-bottom: 30px;
        }
        
        .tab {
          padding: 12px 20px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-weight: bold;
          color: var(--dark-light);
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .tab:hover {
          color: var(--primary);
        }
        
        .tab.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }
        
        /* Size Chart Sections */
        .size-chart-section {
          margin-bottom: 50px;
          background: var(--white);
          padding: 25px;
          border-radius: 8px;
          box-shadow: var(--shadow-sm);
        }
        
        .size-chart-section h2 {
          font-size: 1.3rem;
          color: var(--dark);
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .size-chart-section p {
          font-size: 0.95rem;
          color: var(--dark-light);
          margin-bottom: 20px;
        }
        
        /* Size Tables */
        .size-table-container {
          overflow-x: auto;
          margin-top: 20px;
        }
        
        .size-table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
          font-size: 0.9rem;
        }
        
        .size-table th, .size-table td {
          padding: 12px 15px;
          text-align: center;
          border: 1px solid var(--border);
        }
        
        .size-table th {
          background-color: var(--primary-light);
          color: var(--dark);
          font-weight: 600;
        }
        
        .size-table tr:nth-child(even) {
          background-color: var(--light);
        }
        
        .size-table tr:hover {
          background-color: rgba(138, 104, 168, 0.1);
        }
        
        /* Measurement Guide */
        .measurement-guide {
          background: var(--primary-light);
          padding: 30px;
          border-radius: 8px;
          margin-top: 40px;
        }
        
        .measurement-guide h2 {
          font-size: 1.3rem;
          color: var(--dark);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .guide-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .guide-step {
          background: var(--white);
          padding: 20px;
          border-radius: 6px;
          box-shadow: var(--shadow-sm);
        }
        
        .guide-step h3 {
          font-size: 1rem;
          color: var(--primary-dark);
          margin-bottom: 10px;
        }
        
        .guide-step p {
          font-size: 0.9rem;
          color: var(--dark-light);
          line-height: 1.6;
        }
        
        .guide-note {
          font-size: 0.9rem;
          color: var(--dark);
          padding: 10px;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 4px;
          border-left: 3px solid var(--primary);
        }
        
        /* Responsive Styles */
        @media (max-width: 768px) {
          .size-chart-header h1 {
            font-size: 1.7rem;
          }
          
          .size-chart-tabs {
            overflow-x: auto;
            white-space: nowrap;
            padding-bottom: 5px;
          }
          
          .tab {
            padding: 10px 15px;
          }
          
          .size-chart-section {
            padding: 20px 15px;
          }
          
          .measurement-guide {
            padding: 20px 15px;
          }
        }
        
        @media (max-width: 576px) {
          .size-chart-header h1 {
            font-size: 1.5rem;
          }
          
          .size-table th, .size-table td {
            padding: 8px 10px;
            font-size: 0.85rem;
          }
          
          .guide-steps {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default SizeChartPage;