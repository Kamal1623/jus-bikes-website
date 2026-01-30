'use client';

import { useState } from 'react';
import BikeCard from '@/components/BikeCard';
import { getNewBikes } from '@/data/bikes';

export default function NewBikes() {
  const allBikes = getNewBikes();
  const [filteredBikes, setFilteredBikes] = useState(allBikes);
  const [filters, setFilters] = useState({
    brand: 'all',
    priceRange: 'all',
  });

  const brands = ['all', ...Array.from(new Set(allBikes.map(b => b.brand)))];
  const priceRanges = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under ₹1,00,000', value: '0-100000' },
    { label: '₹1,00,000 - ₹1,50,000', value: '100000-150000' },
    { label: '₹1,50,000 - ₹2,00,000', value: '150000-200000' },
    { label: 'Above ₹2,00,000', value: '200000-999999' },
  ];

  const applyFilters = (newFilters: typeof filters) => {
    let filtered = [...allBikes];

    if (newFilters.brand !== 'all') {
      filtered = filtered.filter(b => b.brand === newFilters.brand);
    }

    if (newFilters.priceRange !== 'all') {
      const [min, max] = newFilters.priceRange.split('-').map(Number);
      filtered = filtered.filter(b => b.price >= min && b.price <= max);
    }

    setFilteredBikes(filtered);
    setFilters(newFilters);
  };

  return (
    <div className="bg-dark min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            New <span className="text-primary">Bikes</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Latest models from top brands with manufacturer warranty
          </p>
        </div>

        {/* Filters */}
        <div className="bg-dark-card p-6 rounded-xl border border-gray-800 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Brand Filter */}
            <div>
              <label className="block text-gray-400 mb-2 text-sm">Brand</label>
              <select
                value={filters.brand}
                onChange={(e) => applyFilters({ ...filters, brand: e.target.value })}
                className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>
                    {brand === 'all' ? 'All Brands' : brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-gray-400 mb-2 text-sm">Price Range</label>
              <select
                value={filters.priceRange}
                onChange={(e) => applyFilters({ ...filters, priceRange: e.target.value })}
                className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={() => {
              setFilters({ brand: 'all', priceRange: 'all' });
              setFilteredBikes(allBikes);
            }}
            className="mt-4 text-primary hover:text-primary-light transition-colors text-sm font-semibold"
          >
            Clear All Filters
          </button>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-dark-card p-6 rounded-xl border border-gray-800">
            <div className="text-primary text-3xl mb-3">✓</div>
            <h3 className="text-white font-semibold mb-2">Manufacturer Warranty</h3>
            <p className="text-gray-400 text-sm">All new bikes come with official warranty</p>
          </div>
          <div className="bg-dark-card p-6 rounded-xl border border-gray-800">
            <div className="text-primary text-3xl mb-3">💰</div>
            <h3 className="text-white font-semibold mb-2">Easy Finance</h3>
            <p className="text-gray-400 text-sm">Flexible EMI options available</p>
          </div>
          <div className="bg-dark-card p-6 rounded-xl border border-gray-800">
            <div className="text-primary text-3xl mb-3">🔧</div>
            <h3 className="text-white font-semibold mb-2">Free Service</h3>
            <p className="text-gray-400 text-sm">Complimentary first service included</p>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing <span className="text-white font-semibold">{filteredBikes.length}</span> bikes
          </p>
        </div>

        {/* Bikes Grid */}
        {filteredBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBikes.map((bike) => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No bikes found matching your filters</p>
            <button
              onClick={() => {
                setFilters({ brand: 'all', priceRange: 'all' });
                setFilteredBikes(allBikes);
              }}
              className="mt-4 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
