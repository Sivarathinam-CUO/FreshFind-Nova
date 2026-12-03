import React from 'react';
import { X, Apple, Carrot, Coffee, Package } from 'lucide-react';

const CategorySidebar = ({ selectedCategory, onCategoryChange, onClose }) => {
  const categories = [
    {
      id: 'all',
      name: 'All Products',
      icon: Package,
      count: 50
    },
    {
      id: 'fruits',
      name: 'Fresh Fruits',
      icon: Apple,
      count: 18
    },
    {
      id: 'vegetables',
      name: 'Vegetables',
      icon: Carrot,
      count: 24
    },
    {
      id: 'beverages',
      name: 'Beverages',
      icon: Coffee,
      count: 8
    }
  ];

  const priceRanges = [
    { id: 'under-5', label: 'Under $5', min: 0, max: 5 },
    { id: '5-10', label: '$5 - $10', min: 5, max: 10 },
    { id: '10-20', label: '$10 - $20', min: 10, max: 20 },
    { id: 'over-20', label: 'Over $20', min: 20, max: Infinity }
  ];

  const features = [
    { id: 'organic', label: 'Organic' },
    { id: 'local', label: 'Locally Sourced' },
    { id: 'seasonal', label: 'Seasonal' },
    { id: 'sale', label: 'On Sale' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md h-full shadow-lg border-r border-green-100 overflow-y-auto">
      <div className="p-6">
        {/* Mobile Close Button */}
        <div className="lg:hidden flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Categories</h3>
          <div className="space-y-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg'
                      : 'hover:bg-green-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center">
                    <IconComponent className="h-5 w-5 mr-3" />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Price Range</h3>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <label key={range.id} className="flex items-center p-2 hover:bg-green-50 rounded-lg cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500 focus:ring-offset-0 mr-3"
                />
                <span className="text-gray-700 font-medium">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Special Features */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Features</h3>
          <div className="space-y-2">
            {features.map((feature) => (
              <label key={feature.id} className="flex items-center p-2 hover:bg-green-50 rounded-lg cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500 focus:ring-offset-0 mr-3"
                />
                <span className="text-gray-700 font-medium">{feature.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Customer Rating</h3>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center p-2 hover:bg-green-50 rounded-lg cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500 focus:ring-offset-0 mr-3"
                />
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span
                        key={index}
                        className={`text-sm ${
                          index < rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-700 font-medium">& Up</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        <div className="pt-4 border-t border-gray-200">
          <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-xl transition-colors">
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategorySidebar;