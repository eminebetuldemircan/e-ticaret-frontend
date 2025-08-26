import { FaSearch, FaUser, FaShoppingCart, FaHeart } from "react-icons/fa";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/logo.png" alt="Mağaza" className="h-10" />
          <span className="ml-2 text-xl font-bold">MODERN MAĞAZA</span>
        </div>

        {/* Arama Çubuğu */}
        <div className="hidden md:flex flex-1 mx-8">
          <div className="relative w-full max-w-xl">
            <input
              type="text"
              placeholder="Ürün, kategori veya marka ara..."
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="absolute right-3 top-2 text-gray-500">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Kullanıcı İşlemleri */}
        <div className="flex items-center space-x-4">
          <a href="/login" className="flex items-center space-x-1">
            <FaUser />
            <span className="hidden md:inline">Giriş Yap</span>
          </a>
          <button className="flex items-center space-x-1">
            <FaHeart />
            <span className="hidden md:inline">Favoriler</span>
          </button>
          <button className="flex items-center space-x-1 relative">
            <FaShoppingCart />
            <span className="hidden md:inline">Sepet</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>

      {/* Kategori Menüsü */}
      <nav className="bg-blue-600 text-white">
        <div className="container mx-auto px-4 py-2 flex overflow-x-auto">
          {[
            "Elektronik",
            "Moda",
            "Ev & Yaşam",
            "Spor",
            "Kozmetik",
            "Petshop",
            "Kitap",
            "Market",
          ].map((cat) => (
            <a
              key={cat}
              href="#"
              className="px-4 py-1 whitespace-nowrap hover:bg-blue-700 rounded"
            >
              {cat}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
