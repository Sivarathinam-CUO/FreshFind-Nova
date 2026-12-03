import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Mock popular searches and suggestions
  const popularSearches = [
    'Organic Avocados',
    'Fresh Strawberries',
    'Green Tea',
    'Kale',
    'Spinach',
    'Mixed Berries'
  ];

  const suggestions = [
    'Organic Avocados',
    'Organic Apples',
    'Organic Bananas',
    'Organic Carrots',
    'Fresh Strawberries',
    'Fresh Spinach',
    'Green Tea Bundle',
    'Herbal Tea Mix',
    'Mixed Berries',
    'Bell Peppers',
    'Almond Milk',
    'Kale Leaves'
  ];

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Debounced search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (query.trim()) {
      searchTimeoutRef.current = setTimeout(() => {
        onSearch(query.trim());
      }, 300);
    } else {
      onSearch('');
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, onSearch]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      performSearch(query.trim());
    }
  };

  const performSearch = (searchQuery) => {
    // Add to recent searches
    const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
    
    onSearch(searchQuery);
    setShowSuggestions(false);
    setIsExpanded(false);
    inputRef.current?.blur();
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    performSearch(suggestion);
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const filteredSuggestions = suggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

  return (
    <div className="relative">
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className={`relative transition-all duration-300 ${
          isExpanded ? 'transform scale-105' : ''
        }`}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => {
              setIsExpanded(true);
              setShowSuggestions(true);
            }}
            onBlur={() => {
              setTimeout(() => {
                setIsExpanded(false);
                setShowSuggestions(false);
              }, 200);
            }}
            placeholder="Search for organic products..."
            className="w-full pl-10 pr-10 py-3 bg-white/90 backdrop-blur-md border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-500 text-gray-900 shadow-sm"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
            </button>
          )}
        </div>
      </form>

      {/* Search Suggestions Dropdown */}
      {showSuggestions && (isExpanded || query) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-green-100 z-50 max-h-96 overflow-y-auto">
          <div className="p-4">
            {/* Current query suggestion */}
            {query.trim() && (
              <div className="mb-4">
                <button
                  onClick={() => performSearch(query.trim())}
                  className="flex items-center w-full p-2 text-left hover:bg-green-50 rounded-lg transition-colors"
                >
                  <Search className="h-4 w-4 text-green-600 mr-3" />
                  <span className="text-gray-900">Search for "<span className="font-semibold">{query}</span>"</span>
                </button>
              </div>
            )}

            {/* Filtered Suggestions */}
            {query && filteredSuggestions.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Suggestions</h4>
                <div className="space-y-1">
                  {filteredSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="flex items-center w-full p-2 text-left hover:bg-green-50 rounded-lg transition-colors"
                    >
                      <Search className="h-4 w-4 text-gray-400 mr-3" />
                      <span className="text-gray-900">{suggestion}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Searches */}
            {!query && recentSearches.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Recent Searches</h4>
                  <button
                    onClick={clearRecentSearches}
                    className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-1">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(search)}
                      className="flex items-center w-full p-2 text-left hover:bg-green-50 rounded-lg transition-colors"
                    >
                      <Clock className="h-4 w-4 text-gray-400 mr-3" />
                      <span className="text-gray-900">{search}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            {!query && (
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Popular Searches</h4>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(search)}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;