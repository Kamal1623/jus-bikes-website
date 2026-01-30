'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-dark-lighter sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              <span className="text-white">JUS'</span>
              <span className="text-primary"> BIKES</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/new-bikes" className="text-gray-300 hover:text-primary transition-colors">
              New Bikes
            </Link>
            <Link href="/used-bikes" className="text-gray-300 hover:text-primary transition-colors">
              Used Bikes
            </Link>
            <Link href="/sell-exchange" className="text-gray-300 hover:text-primary transition-colors">
              Sell/Exchange
            </Link>
            <Link href="/finance" className="text-gray-300 hover:text-primary transition-colors">
              Finance
            </Link>
          </div>

          {/* Call Button */}
          <a
            href="tel:09841576000"
            className="hidden md:flex items-center space-x-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <span className="font-semibold">098415 76000</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-dark-card border-t border-gray-800">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-3 text-gray-300 hover:bg-dark-lighter hover:text-primary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/new-bikes"
              className="block px-4 py-3 text-gray-300 hover:bg-dark-lighter hover:text-primary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              New Bikes
            </Link>
            <Link
              href="/used-bikes"
              className="block px-4 py-3 text-gray-300 hover:bg-dark-lighter hover:text-primary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Used Bikes
            </Link>
            <Link
              href="/sell-exchange"
              className="block px-4 py-3 text-gray-300 hover:bg-dark-lighter hover:text-primary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sell/Exchange
            </Link>
            <Link
              href="/finance"
              className="block px-4 py-3 text-gray-300 hover:bg-dark-lighter hover:text-primary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Finance
            </Link>
            <a
              href="tel:09841576000"
              className="block px-4 py-3 bg-primary text-white text-center rounded-lg font-semibold"
            >
              📞 Call: 098415 76000
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
