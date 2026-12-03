import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const ProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // TODO: Connect to backend API when ready
  // const fetchProducts = async () => {
  //   try {
  //     const response = await fetch('http://localhost:8000/api/home/products');
  //     const data = await response.json();
  //     setProducts(data);
  //   } catch (error) {
  //     console.error('Error fetching products:', error);
  //   }
  // };

  // Mock featured products data
  const products = [
    {
      id: 1,
      name: 'Organic Avocados',
      price: '$4.99',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop',
      rating: 4.8,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Fresh Strawberries',
      price: '$6.99',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop',
      rating: 4.9,
      badge: 'Organic'
    },
    {
      id: 3,
      name: 'Green Tea Bundle',
      price: '$12.99',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop',
      rating: 4.7,
      badge: 'Premium'
    },
    {
      id: 4,
      name: 'Kale Leaves',
      price: '$3.99',
      image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400&h=400&fit=crop',
      rating: 4.6,
      badge: 'Fresh'
    },
    {
      id: 5,
      name: 'Spinach Bundle',
      price: '$2.99',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop',
      rating: 4.5,
      badge: 'Local'
    },
    {
      id: 6,
      name: 'Mixed Berries',
      price: '$8.99',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      rating: 4.8,
      badge: 'Seasonal'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(products.length / 4));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? Math.ceil(products.length / 4) - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const visibleProducts = products.slice(currentIndex * 4, (currentIndex * 4) + 4);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-green-600">GreenMart</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our fresh, organic products delivered straight from farm to your table
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-semibold text-gray-900">Featured Products</h3>
            <div className="flex space-x-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:bg-green-50 transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-green-600" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:bg-green-50 transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-green-600" />
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {product.badge}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-green-600">{product.price}</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(products.length / 4) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;