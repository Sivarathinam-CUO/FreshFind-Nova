import React from 'react';
import { Tag, Clock, ArrowRight } from 'lucide-react';

const SpecialOffers = () => {
  // TODO: Connect to backend API when ready
  // const fetchOffers = async () => {
  //   try {
  //     const response = await fetch('http://localhost:8000/api/home/offers');
  //     const data = await response.json();
  //     setOffers(data);
  //   } catch (error) {
  //     console.error('Error fetching offers:', error);
  //   }
  // };

  // Mock special offers data
  const offers = [
    {
      id: 1,
      title: 'Summer Fresh Sale',
      description: 'Get 30% off on all organic fruits and vegetables',
      discount: '30% OFF',
      validUntil: '2024-08-31',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=300&fit=crop',
      bgColor: 'from-green-400 to-green-600'
    },
    {
      id: 2,
      title: 'Weekly Bundle Deal',
      description: 'Mix & match any 5 items for just $25',
      discount: '$25 ONLY',
      validUntil: '2024-07-28',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500&h=300&fit=crop',
      bgColor: 'from-emerald-400 to-emerald-600'
    },
    {
      id: 3,
      title: 'Free Delivery Weekend',
      description: 'No delivery charges on orders above $40',
      discount: 'FREE SHIPPING',
      validUntil: '2024-07-29',
      image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=500&h=300&fit=crop',
      bgColor: 'from-teal-400 to-teal-600'
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-green-100 rounded-full px-4 py-2 mb-4">
            <Tag className="h-5 w-5 text-green-600 mr-2" />
            <span className="text-green-800 font-medium">Limited Time Offers</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Special Deals Just for You</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Don't miss out on these amazing deals! Save big on your favorite organic products.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-40 object-cover"
                />
                <div className={`absolute top-4 right-4 bg-gradient-to-r ${offer.bgColor} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg`}>
                  {offer.discount}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{offer.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{offer.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Valid until {formatDate(offer.validUntil)}</span>
                </div>
                
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium flex items-center justify-center group">
                  Claim Offer
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">Want More Exclusive Deals?</h3>
            <p className="text-green-100 mb-6">Subscribe to our newsletter and never miss a special offer</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;