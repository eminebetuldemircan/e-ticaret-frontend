export const mockProducts = [
  {
    id: 1,
    name: "Akıllı Telefon Model X",
    price: 7999,
    originalPrice: 8999,
    discount: 11,
    rating: 4.5,
    reviewCount: 124,
    image: "/images/slide1.jpg",
    isNew: true
  },
  {
    id: 2,
    name: "Kablosuz Kulaklık Pro",
    price: 599,
    originalPrice: 799,
    discount: 25,
    rating: 4.2,
    reviewCount: 87,
    image: "/images/slide2.jpg",
    isNew: false
  },
  {
    id: 3,
    name: "Dizüstü Bilgisayar Ultra",
    price: 12999,
    originalPrice: 14999,
    discount: 13,
    rating: 4.8,
    reviewCount: 56,
    image: "/images/slide3.jpg",
    isNew: true
  },
  {
    id: 4,
    name: "Akıllı Saat Serisi 5",
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    rating: 4.3,
    reviewCount: 203,
    image: "/images/slide1.jpg",
    isNew: false
  },
  {
    id: 5,
    name: "Tablet Pro 10.5 inç",
    price: 4599,
    originalPrice: 4999,
    discount: 8,
    rating: 4.1,
    reviewCount: 42,
    image: "/images/slide2.jpg",
    isNew: true
  },
  {
    id: 6,
    name: "Bluetooth Hoparlör",
    price: 899,
    originalPrice: 999,
    discount: 10,
    rating: 4.4,
    reviewCount: 78,
    image: "/images/slide3.jpg",
    isNew: false
  },
  {
    id: 7,
    name: "Oyuncu Klavyesi",
    price: 699,
    originalPrice: 799,
    discount: 13,
    rating: 4.6,
    reviewCount: 91,
    image: "/images/slide1.jpg",
    isNew: false
  },
  {
    id: 8,
    name: "Gaming Mouse",
    price: 499,
    originalPrice: 599,
    discount: 17,
    rating: 4.7,
    reviewCount: 65,
    image: "/images/slide2.jpg",
    isNew: true
  }
];

export const getFeaturedProducts = () => {
  return mockProducts.slice(0, 4);
};

export const getBestSellers = () => {
  return mockProducts.slice(4, 8);
};