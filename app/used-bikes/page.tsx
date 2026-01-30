'use client';

import { useState } from 'react';
import BikeCard from '@/components/BikeCard';
import { getUsedBikes } from '@/data/bikes';

export default function UsedBikes() {
  const allBikes = getUsedBikes();
  const [filteredBikes, setFilteredBikes] = useState(allBikes);
  const [filters, setFilters] = useState({
    brand: 'all',
    priceRange: 'all',
    year: 'all',
  });

  const brands = ['all', ...Array.from(new Set(allBikes.map(b => b.brand)))];
  const priceRanges = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under ₹75,000', value: '0-75000' },
    { label: '₹75,000 - ₹1,50,000', value: '75000-150000' },
    { label: '₹1,50,000 - ₹2,00,000', value: '150000-200000' },
    { label: 'Above ₹2,00,000', value: '200000-999999' },
  ];
  const years = ['all', '2023', '2022', '2021', '2020'];

  const applyFilters = (newFilters: typeof filters) => {
    let filtered = [...allBikes];

    if (newFilters.brand !== 'all') {
      filtered = filtered.filter(b => b.brand === newFilters.brand);
    }

    if (newFilters.priceRange !== 'all') {
      const [min, max] = newFilters.priceRange.split('-').map(Number);
      filtered = filtered.filter(b => b.price >= min && b.price <= max);
    }

    if (newFilters.year !== 'all') {
      filtered = filtered.filter(b => b.year === parseInt(newFilters.year));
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
            Used <span className="text-primary">Bikes</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Quality pre-owned bikes with complete documentation and service history
          </p>
        </div>

        {/* Filters */}
        <div className="bg-dark-card p-6 rounded-xl border border-gray-800 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            {/* Year Filter */}
            <div>
              <label className="block text-gray-400 mb-2 text-sm">Year</label>
              <select
                value={filters.year}
                onChange={(e) => applyFilters({ ...filters, year: e.target.value })}
                className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
              >
                {years.map(year => (
                  <option key={year} value={year}>
                    {year === 'all' ? 'All Years' : year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={() => {
              setFilters({ brand: 'all', priceRange: 'all', year: 'all' });
              setFilteredBikes(allBikes);
            }}
            className="mt-4 text-primary hover:text-primary-light transition-colors text-sm font-semibold"
          >
            Clear All Filters
          </button>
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
                setFilters({ brand: 'all', priceRange: 'all', year: 'all' });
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
