import React, { useState } from 'react';
import { 
  FaCreditCard, 
  FaMoneyBillWave, 
  FaWallet, 
  FaShieldAlt,
  FaLock,
  FaChevronDown,
  FaChevronUp,
  FaPhone,
  FaShoppingBag,
  FaChevronLeft,
  FaQuestionCircle,
  FaCheck,
  FaInfoCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PaymentOptions = () => {
  const [expandedItems, setExpandedItems] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState(null);

  const toggleItem = (id) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id) 
        : [...prev, id]
    );
  };

  const paymentMethods = [
    {
      id: 'credit-card',
      title: 'Kredi Kartı ile Ödeme',
      icon: <FaCreditCard className="text-blue-500" size={24} />,
      badge: 'En Popüler',
      badgeColor: 'bg-blue-100 text-blue-800',
      description: 'Tüm bankaların kredi kartlarıyla güvenli ödeme',
      details: [
        { icon: <FaCheck className="text-green-500" />, text: "Visa, Mastercard ve American Express" },
        { icon: <FaCheck className="text-green-500" />, text: "256-bit SSL şifreleme ile güvenli ödeme" },
        { icon: <FaCheck className="text-green-500" />, text: "3D Secure ile ek güvenlik" },
        { icon: <FaCheck className="text-green-500" />, text: "Kart bilgileriniz saklanmaz" }
      ],
      features: [
        { icon: '🔄', text: "Taksit imkanı" },
        { icon: '⚡', text: "Anında onay" },
        { icon: '🔒', text: "Güvenli işlem" }
      ],
      actionText: 'Kart Bilgilerini Gir'
    },
    {
      id: 'bank-transfer',
      title: 'Banka Havalesi / EFT',
      icon: <FaMoneyBillWave className="text-green-600" size={24} />,
      badge: 'Komisyonsuz',
      badgeColor: 'bg-green-100 text-green-800',
      description: 'Banka hesabınızdan direkt ödeme yapın',
      details: [
        { icon: <FaInfoCircle className="text-blue-500" />, text: "Yapı Kredi Bankası" },
        { icon: <FaInfoCircle className="text-blue-500" />, text: "Hesap No: 5678901234" },
        { icon: <FaInfoCircle className="text-blue-500" />, text: "IBAN: TR12 3456 7890 1234 5678 9012 34" },
        { icon: <FaInfoCircle className="text-blue-500" />, text: "Sipariş numaranızı açıklamaya yazın" }
      ],
      features: [
        { icon: '⏳', text: "1-3 iş günü" },
        { icon: '💰', text: "Komisyonsuz" },
        { icon: '📝', text: "Fatura kesilebilir" }
      ],
      actionText: 'Havale Talimatları'
    },
    {
      id: 'digital-wallet',
      title: 'Dijital Cüzdanlar',
      icon: <FaWallet className="text-purple-500" size={24} />,
      badge: 'Hızlı',
      badgeColor: 'bg-purple-100 text-purple-800',
      description: 'Hızlı ve kolay ödeme seçenekleri',
      details: [
        { icon: <FaCheck className="text-green-500" />, text: "PayPal, Payoneer ve diğerleri" },
        { icon: <FaCheck className="text-green-500" />, text: "Anında ödeme onayı" },
        { icon: <FaCheck className="text-green-500" />, text: "Düşük işlem ücretleri" },
        { icon: <FaCheck className="text-green-500" />, text: "Tek tıkla ödeme" }
      ],
      features: [
        { icon: '🌎', text: "Uluslararası" },
        { icon: '🔐', text: "Güvenli" },
        { icon: '💳', text: "Kolay kullanım" }
      ],
      actionText: 'Cüzdanla Öde'
    }
  ];

  const faqItems = [
    {
      id: 'faq1',
      question: "Ödeme işlemi ne kadar sürer?",
      answer: "Kredi kartı ödemeleri anında işleme alınır. Banka havalesi/EFT ödemeleri ise bankanıza göre 1-3 iş günü sürebilir. Dijital cüzdan ödemeleri genellikle anında işlenir."
    },
    {
      id: 'faq2',
      question: "Kredi kartı bilgilerim güvende mi?",
      answer: "Tüm ödeme işlemleri 256-bit SSL şifreleme ile korunmaktadır. Kart bilgileriniz sistemimizde saklanmaz. Ayrıca 3D Secure gibi ek güvenlik önlemleri uygulanmaktadır."
    },
    {
      id: 'faq3',
      question: "İade süreci nasıl işliyor?",
      answer: "İadeler orijinal ödeme yönteminize 3-5 iş günü içinde yapılır. Banka havalesi ile yapılan ödemelerde, iade için banka hesap bilgilerinizi paylaşmanız gerekebilir."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <Link to="/" className="flex items-center gap-3 text-xl font-bold hover:opacity-90 transition-opacity">
              <FaShoppingBag className="text-2xl" />
              <span>ModernMağaza</span>
            </Link>
            <Link to="/" className="flex items-center gap-2 text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all">
              <FaChevronLeft className="text-xs" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
          
          <div className="text-center py-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Ödeme Yöntemleri</h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">Siparişinizi tamamlamak için ödeme yönteminizi seçin</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Payment Methods */}
        <section className="mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            {paymentMethods.map(method => (
              <div 
                key={method.id} 
                className={`bg-white rounded-xl shadow-sm border ${selectedMethod === method.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} overflow-hidden transition-all hover:shadow-md`}
              >
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => {
                    toggleItem(method.id);
                    setSelectedMethod(method.id);
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-full ${method.badgeColor.replace('text', 'bg').split(' ')[0]}/10`}>
                        {method.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{method.title}</h3>
                        <p className="text-gray-600 text-sm">{method.description}</p>
                      </div>
                    </div>
                    {method.badge && (
                      <span className={`text-xs px-3 py-1 rounded-full ${method.badgeColor} font-medium`}>
                        {method.badge}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Expanded Content */}
                {expandedItems.includes(method.id) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-200 pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <FaInfoCircle className="text-blue-500" />
                        <span>Detaylar:</span>
                      </h4>
                      <ul className="space-y-3 mb-5">
                        {method.details.map((detail, index) => (
                          <li key={index} className="flex items-start gap-3 text-gray-600 text-sm">
                            <span className="mt-0.5">{detail.icon}</span>
                            <span>{detail.text}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <FaCheck className="text-green-500" />
                        <span>Avantajlar:</span>
                      </h4>
                      <div className="grid grid-cols-3 gap-3 mb-5">
                        {method.features.map((feature, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded-lg text-center">
                            <div className="text-lg mb-1">{feature.icon}</div>
                            <div className="text-xs font-medium text-gray-700">{feature.text}</div>
                          </div>
                        ))}
                      </div>

                      <button 
                        className={`w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2`}
                        onClick={() => console.log(`Selected: ${method.id}`)}
                      >
                        {method.actionText}
                      </button>
                    </div>
                  </div>
                )}
                
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex justify-center">
                  <button 
                    onClick={() => toggleItem(method.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-2 transition-colors"
                  >
                    {expandedItems.includes(method.id) ? (
                      <>
                        <FaChevronUp className="text-xs" />
                        <span>Daha az göster</span>
                      </>
                    ) : (
                      <>
                        <FaChevronDown className="text-xs" />
                        <span>Daha fazla bilgi</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security Info */}
        <section className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-blue-100">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-blue-100 p-4 rounded-full flex-shrink-0">
              <FaShieldAlt className="text-blue-600 text-3xl" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-2">Güvenli Ödeme Garantisi</h2>
              <p className="text-gray-600 mb-3">
                Tüm ödeme işlemleriniz banka standartlarında şifrelenerek korunmaktadır. 
                Ödeme bilgileriniz asla üçüncü şahıslarla paylaşılmaz.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <FaLock className="text-white text-sm" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">256-bit SSL</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <FaShieldAlt className="text-white text-sm" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">3D Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <FaCheck className="text-white text-sm" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">PCI DSS Uyumlu</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Sıkça Sorulan Sorular</h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {faqItems.map(item => (
              <div 
                key={item.id} 
                className={`border-b border-gray-200 last:border-b-0 transition-colors ${expandedItems.includes(item.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              >
                <div 
                  className="p-5 cursor-pointer flex justify-between items-center"
                  onClick={() => toggleItem(item.id)}
                >
                  <h3 className="font-medium text-gray-800">{item.question}</h3>
                  {expandedItems.includes(item.id) ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </div>
                {expandedItems.includes(item.id) && (
                  <div className="px-5 pb-5 text-gray-600 text-sm">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Support CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8 text-center shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-3">Yardıma mı ihtiyacınız var?</h2>
            <p className="mb-6 text-blue-100">Ödeme yöntemleri hakkında sorularınız için 7/24 destek ekibimiz hizmetinizde</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="tel:+908502550645" 
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium flex items-center gap-3 hover:bg-gray-100 transition shadow-sm"
              >
                <FaPhone />
                <span>0850 255 06 45</span>
              </a>
              <Link 
                to="/iletisim" 
                className="bg-blue-800 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-3 hover:bg-blue-900 transition shadow-sm"
              >
                <FaQuestionCircle />
                <span>Canlı Destek</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <div className="mb-4 md:mb-0">
              <Link to="/" className="flex items-center gap-3 text-xl font-bold hover:text-blue-300 transition-colors">
                <FaShoppingBag />
                <span>ModernMağaza</span>
              </Link>
              <p className="text-gray-400 text-sm mt-1">Güvenli alışverişin adresi</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/gizlilik-politikasi" className="text-gray-400 hover:text-white transition-colors text-sm">
                Gizlilik Politikası
              </Link>
              <Link to="/kullanim-kosullari" className="text-gray-400 hover:text-white transition-colors text-sm">
                Kullanım Koşulları
              </Link>
              <Link to="/sss" className="text-gray-400 hover:text-white transition-colors text-sm">
                SSS
              </Link>
              <Link to="/iade-politikasi" className="text-gray-400 hover:text-white transition-colors text-sm">
                İade Politikası
              </Link>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} ModernMağaza. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PaymentOptions;