import React, { useState } from 'react';
import { 
  FaChevronLeft, 
  FaShoppingBag, 
  FaShoppingCart, 
  FaCheck, 
  FaCreditCard, 
  FaTruck,
  FaPhone,
  FaQuestionCircle,
  FaSearch,
  FaStar,
  FaRegStar,
  FaThumbsUp
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const HowToOrder = () => {
  const [activeTab, setActiveTab] = useState('steps');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const steps = [
    {
      icon: <FaShoppingCart className="text-white text-xl" />,
      title: "Sepete Ekle",
      description: "Beğendiğiniz ürünleri sepete ekleyin",
      color: "bg-indigo-500"
    },
    {
      icon: <FaCreditCard className="text-white text-xl" />,
      title: "Ödeme Bilgileri",
      description: "Güvenli ödeme sayfasında bilgilerinizi girin",
      color: "bg-purple-500"
    },
    {
      icon: <FaCheck className="text-white text-xl" />,
      title: "Sipariş Onayı",
      description: "Sipariş onay e-postası alacaksınız",
      color: "bg-emerald-500"
    },
    {
      icon: <FaTruck className="text-white text-xl" />,
      title: "Kargoya Verilme",
      description: "Siparişiniz en kısa sürede kargoya verilir",
      color: "bg-amber-500"
    }
  ];

  const faqs = [
    {
      question: "Siparişimi nasıl takip edebilirim?",
      answer: "Siparişinizi 'Hesabım' bölümünden veya sipariş onay e-postasındaki takip bağlantısından takip edebilirsiniz. Kargo bilgileri siparişiniz kargoya verildikten sonra güncellenir."
    },
    {
      question: "Ödeme seçenekleri nelerdir?",
      answer: "Kredi kartı, banka havalesi ve kapıda ödeme seçeneklerimiz bulunmaktadır. Tüm ödeme işlemleri 256 bit SSL şifreleme ile korunmaktadır."
    },
    {
      question: "Siparişimi ne zaman teslim alabilirim?",
      answer: "Standart teslimat süresi 1-3 iş günüdür. Hafta içi saat 15:00'e kadar verilen siparişler aynı gün kargoya verilir."
    }
  ];

  const submitFeedback = (e) => {
    e.preventDefault();
    alert(`Teşekkür ederiz! ${rating} yıldız ve "${feedback}" geri bildiriminiz kaydedildi.`);
    setRating(0);
    setFeedback('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white pt-8 pb-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between mb-12">
            <Link to="/" className="flex items-center text-2xl font-bold">
              <FaShoppingBag className="mr-2" />
              <span>ModernMağaza</span>
            </Link>
            <Link 
              to="/" 
              className="flex items-center px-4 py-2 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 backdrop-blur-sm"
            >
              <FaChevronLeft className="mr-2 text-sm" />
              <span>Ana Sayfa</span>
            </Link>
          </nav>

          <div className="text-center max-w-3xl mx-auto relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Nasıl Sipariş Verilir</h1>
            <p className="text-xl opacity-90">
              ModernMağaza'da sipariş vermek sadece birkaç adımda tamamlanır
            </p>
          </div>
        </div>
        
        {/* Wave shape at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gray-50 transform skew-y-2 origin-bottom-left"></div>
      </section>

      {/* Content Tabs */}
      <div className="container mx-auto px-4 -mt-16 mb-12">
        <div className="flex justify-center">
          <div className="bg-white rounded-lg shadow-lg p-1 inline-flex">
            <button
              onClick={() => setActiveTab('steps')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${activeTab === 'steps' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Sipariş Adımları
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${activeTab === 'faq' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Sık Sorulan Sorular
            </button>
            <button
              onClick={() => setActiveTab('info')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${activeTab === 'info' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Önemli Bilgiler
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        {activeTab === 'steps' && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 p-8">
              {steps.map((step, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center text-center"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className={`${step.color} w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg`}>
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 p-8 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Sipariş Süreci Hakkında</h3>
              <p className="text-gray-600 mb-6">
                ModernMağaza'da alışveriş yapmak çok kolay. Sadece birkaç adımda siparişinizi tamamlayabilirsiniz. 
                Siparişiniz kargoya verildikten sonra size bildirim gönderilecektir.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/urunler" 
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors duration-300 text-center"
                >
                  Alışverişe Başla
                </Link>
                <button 
                  onClick={() => setActiveTab('faq')}
                  className="px-6 py-3 bg-white hover:bg-gray-100 text-gray-800 font-medium rounded-lg border border-gray-300 transition-colors duration-300 text-center"
                >
                  SSS Gözat
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-2/3">
                  <div className="relative mb-8">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Sipariş süreci hakkında soru ara..."
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button className="w-full p-4 text-left flex justify-between items-center bg-gray-50 hover:bg-gray-100">
                          <h3 className="font-medium text-gray-800">{faq.question}</h3>
                          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                          </svg>
                        </button>
                        <div className="p-4 bg-white border-t border-gray-200">
                          <p className="text-gray-600">{faq.answer}</p>
                          <div className="mt-4 flex items-center">
                            <span className="text-sm text-gray-500 mr-3">Bu cevap yardımcı oldu mu?</span>
                            <button className="flex items-center text-sm text-indigo-600 hover:text-indigo-800">
                              <FaThumbsUp className="mr-1" /> Evet (124)
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="md:w-1/3">
                  <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-100">
                    <div className="flex items-center mb-4">
                      <FaQuestionCircle className="text-indigo-600 mr-2" />
                      <h3 className="font-bold text-gray-800">Yardım Merkezi Puanı</h3>
                    </div>
                    <p className="text-gray-600 mb-4">Deneyiminizi nasıl buldunuz?</p>
                    
                    <div className="flex mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          onClick={() => setRating(star)}
                          className="text-2xl mr-1 focus:outline-none"
                        >
                          {star <= rating ? (
                            <FaStar className="text-yellow-400" />
                          ) : (
                            <FaRegStar className="text-gray-400 hover:text-yellow-400" />
                          )}
                        </button>
                      ))}
                    </div>
                    
                    <form onSubmit={submitFeedback}>
                      <textarea
                        placeholder="Görüşleriniz bizim için değerli..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        rows="4"
                      />
                      <button 
                        type="submit" 
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                      >
                        Gönder
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Sipariş Süreci Hakkında Önemli Bilgiler</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Genel Bilgiler
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Siparişleriniz 7/24 alınabilir. Hafta içi saat 15:00'e kadar verilen siparişler aynı gün kargoya verilir.</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Ödeme işlemi tamamlandıktan sonra sipariş iptali yapılamaz.</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Stok durumuna göre kargo süresi değişebilir.</p>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 rounded-xl p-6 border border-purple-100">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <svg className="w-6 h-6 text-purple-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                    Güvenlik & Gizlilik
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Tüm ödeme işlemleri 256 bit SSL şifreleme ile korunmaktadır.</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Kart bilgileriniz asla sistemimizde saklanmaz.</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <p className="ml-3 text-gray-700">Kişisel verileriniz yalnızca sipariş sürecinde kullanılır.</p>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-amber-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Teslimat Süreleri
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">İstanbul</h4>
                    <p className="text-gray-600">1 iş günü (Aynı gün kargo)</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Diğer Şehirler</h4>
                    <p className="text-gray-600">1-3 iş günü</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Support Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Yardıma mı ihtiyacınız var?</h2>
            <p className="text-xl opacity-90 mb-8">Canlı destek ekibimiz sorularınızı yanıtlamak için hazır bekliyor.</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="tel:+908502550645" 
                className="flex items-center justify-center px-6 py-4 bg-white text-indigo-600 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-300"
              >
                <FaPhone className="mr-2" /> 0850 255 06 45
              </a>
              <Link 
                to="/iletisim" 
                className="flex items-center justify-center px-6 py-4 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
              >
                İletişim Formu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link to="/" className="flex items-center text-xl font-bold text-gray-800 mb-4 md:mb-0">
              <FaShoppingBag className="mr-2 text-indigo-600" />
              ModernMağaza
            </Link>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <Link to="/kullanim-kosullari" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
                Kullanım Koşulları
              </Link>
              <Link to="/gizlilik-politikasi" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
                Gizlilik Politikası
              </Link>
              <Link to="/hakkimizda" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
                Hakkımızda
              </Link>
              <Link to="/sss" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
                SSS
              </Link>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} ModernMağaza. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HowToOrder;