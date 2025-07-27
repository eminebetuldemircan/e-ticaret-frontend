import React from 'react';
import { FaChevronLeft, FaShoppingBag, FaPenAlt, FaComment, FaArrowRight, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Blog = () => {
  // Örnek blog verileri
  const blogPosts = [
    {
      id: 1,
      date: '15 Haziran 2023',
      category: 'Teknoloji',
      title: '2023\'ün En Çok Satan Teknoloji Ürünleri',
      excerpt: 'Yılın ilk yarısında en çok satan teknoloji ürünlerini ve trendleri keşfedin...',
      commentCount: 24,
      slug: '2023-en-cok-satan-teknoloji-urunleri'
    },
    {
      id: 2,
      date: '10 Haziran 2023',
      category: 'Moda',
      title: 'Yaz Modasında Öne Çıkan 5 Trend',
      excerpt: 'Bu yaz gardırobunuzu yenilemek için mutlaka sahip olmanız gereken parçalar...',
      commentCount: 0,
      slug: 'yaz-modasinda-one-cikan-5-trend'
    },
    {
      id: 3,
      date: '5 Haziran 2023',
      category: 'Trendler',
      title: 'Online Alışverişte Tasarruf Etmenin 10 Yolu',
      excerpt: 'İnternetten alışveriş yaparken daha fazla tasarruf etmek için pratik ipuçlar...',
      commentCount: 0,
      slug: 'online-alisveriste-tasarruf-etmenin-10-yolu'
    },
    {
      id: 4,
      date: '1 Haziran 2023',
      category: 'Teknoloji',
      title: 'Yeni Nesil Akıllı Saatler ve Özellikleri',
      excerpt: '2023 yılında piyasaya çıkan en iyi akıllı saatleri ve öne çıkan özelliklerini inceledik...',
      commentCount: 12,
      slug: 'yeni-nesil-akilli-saatler-ve-ozellikleri'
    },
    {
      id: 5,
      date: '28 Mayıs 2023',
      category: 'Moda',
      title: 'Erkek Giyiminde Yaz Trendleri',
      excerpt: 'Bu yaz erkek modasında öne çıkan stiller ve kombin önerileri...',
      commentCount: 5,
      slug: 'erkek-giyiminde-yaz-trendleri'
    },
    {
      id: 6,
      date: '20 Mayıs 2023',
      category: 'Trendler',
      title: 'Sürdürülebilir Moda Markaları',
      excerpt: 'Çevre dostu üretim yapan ve sürdürülebilir modayı destekleyen markalar...',
      commentCount: 8,
      slug: 'surdurulebilir-moda-markalari'
    }
  ];

  return (
    <div className="all-posts-page">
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
              <FaPenAlt />
            </div>
            <h1>Tüm Yazılar</h1>
            <p className="subtitle">ModernMağaza blogunda yayınlanan tüm içerikler</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Search and Filters */}
          <div className="blog-controls">
            <div className="search-container">
              <input type="text" placeholder="Yazılarda ara..." className="search-input" />
              <FaSearch className="search-icon" />
            </div>
            
            <div className="category-filters">
              <Link to="/blog/tum-yazilar" className="filter-link active">Tümü</Link>
              <Link to="/blog/tum-yazilar/trendler" className="filter-link">Trendler</Link>
              <Link to="/blog/tum-yazilar/teknoloji" className="filter-link">Teknoloji</Link>
              <Link to="/blog/tum-yazilar/moda" className="filter-link">Moda</Link>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="blog-posts-grid">
            {blogPosts.map(post => (
              <article className="blog-post-card" key={post.id}>
                <div className="post-meta">
                  <span className="post-date">{post.date}</span>
                  <span className="post-category">{post.category}</span>
                </div>
                <h2 className="post-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-footer">
                  <div className="post-comments">
                    <FaComment className="icon" />
                    <span>{post.commentCount} Yorum</span>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="read-more">
                    Devamını Oku <FaArrowRight className="icon" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="pagination-button disabled">&laquo; Önceki</button>
            <button className="pagination-button active">1</button>
            <button className="pagination-button">2</button>
            <button className="pagination-button">3</button>
            <button className="pagination-button">Sonraki &raquo;</button>
          </div>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .all-posts-page {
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
        
        /* Blog Controls Styles */
        .blog-controls {
          display: flex;
          flex-direction: column;
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .search-container {
          position: relative;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
        }
        
        .search-input {
          width: 100%;
          padding: 15px 20px 15px 50px;
          border: 1px solid #e2e8f0;
          border-radius: 50px;
          font-size: 16px;
          transition: all 0.3s ease;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #6a11cb;
          box-shadow: 0 0 0 3px rgba(106, 17, 203, 0.1);
        }
        
        .search-icon {
          position: absolute;
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
          color: #a0aec0;
        }
        
        .category-filters {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .filter-link {
          color: #4a5568;
          text-decoration: none;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 50px;
          transition: all 0.3s ease;
        }
        
        .filter-link:hover, .filter-link.active {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
        }
        
        /* Blog Posts Grid Styles */
        .blog-posts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        
        .blog-post-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border: 1px solid #edf2f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .blog-post-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }
        
        .post-meta {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
          font-size: 14px;
          color: #718096;
        }
        
        .post-category {
          color: #6a11cb;
          font-weight: 500;
        }
        
        .post-title {
          font-size: 20px;
          margin-bottom: 15px;
          color: #2d3748;
        }
        
        .post-title a {
          color: inherit;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .post-title a:hover {
          color: #6a11cb;
        }
        
        .post-excerpt {
          color: #4a5568;
          margin-bottom: 20px;
          line-height: 1.7;
        }
        
        .post-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid #edf2f7;
        }
        
        .post-comments {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #718096;
          font-size: 14px;
        }
        
        .post-comments .icon {
          color: #6a11cb;
        }
        
        .read-more {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #6a11cb;
          text-decoration: none;
          font-weight: 500;
          transition: transform 0.3s ease;
        }
        
        .read-more:hover {
          transform: translateX(5px);
        }
        
        .read-more .icon {
          font-size: 12px;
        }
        
        /* Pagination Styles */
        .pagination {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 50px;
        }
        
        .pagination-button {
          padding: 8px 16px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .pagination-button:hover {
          border-color: #6a11cb;
          color: #6a11cb;
        }
        
        .pagination-button.active {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          border-color: transparent;
        }
        
        .pagination-button.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Responsive Styles */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 32px;
          }
          
          .subtitle {
            font-size: 18px;
          }
          
          .blog-posts-grid {
            grid-template-columns: 1fr;
          }
          
          .blog-post-card {
            padding: 25px 20px;
          }
          
          .pagination {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
};

export default Blog;