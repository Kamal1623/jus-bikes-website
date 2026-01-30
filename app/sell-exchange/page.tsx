'use client';

import { useState } from 'react';

export default function SellExchange() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    bikeBrand: '',
    bikeModel: '',
    year: '',
    km: '',
    expectedPrice: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (connect to API later)
    alert('Thank you! We will contact you shortly.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-dark min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sell or Exchange Your <span className="text-primary">Bike</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get the best value for your bike. We offer competitive prices and instant evaluation.
          </p>
        </div>

        {/* How It Works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Submit Details</h3>
            <p className="text-gray-400">Fill out the form with your bike details</p>
          </div>
          <div className="text-center">
            <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Get Evaluation</h3>
            <p className="text-gray-400">We'll assess your bike and provide a quote</p>
          </div>
          <div className="text-center">
            <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Instant Payment</h3>
            <p className="text-gray-400">Get paid immediately after verification</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-dark-card p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Bike Details Form</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Enter your email"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Bike Brand *</label>
                  <select
                    name="bikeBrand"
                    value={formData.bikeBrand}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">Select Brand</option>
                    <option value="Royal Enfield">Royal Enfield</option>
                    <option value="Honda">Honda</option>
                    <option value="Yamaha">Yamaha</option>
                    <option value="KTM">KTM</option>
                    <option value="TVS">TVS</option>
                    <option value="Bajaj">Bajaj</option>
                    <option value="Hero">Hero</option>
                    <option value="Suzuki">Suzuki</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Model *</label>
                  <input
                    type="text"
                    name="bikeModel"
                    value={formData.bikeModel}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                    placeholder="e.g., Classic 350"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Year *</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  >
                    <option value="">Select Year</option>
                    {Array.from({ length: 15 }, (_, i) => 2024 - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2 text-sm">Kilometers Driven *</label>
                  <input
                    type="number"
                    name="km"
                    value={formData.km}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                    placeholder="e.g., 15000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">Expected Price (₹)</label>
                <input
                  type="number"
                  name="expectedPrice"
                  value={formData.expectedPrice}
                  onChange={handleChange}
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="e.g., 75000"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">Additional Information</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary resize-none"
                  placeholder="Any additional details about your bike..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Submit Details
              </button>
            </form>
          </div>

          {/* Information */}
          <div className="space-y-6">
            {/* Why Sell to Us */}
            <div className="bg-dark-card p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6">Why Sell to Us?</h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-primary text-2xl mr-4">💰</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Best Price Guaranteed</h3>
                    <p className="text-gray-400 text-sm">We offer competitive market rates for your bike</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary text-2xl mr-4">⚡</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Quick Process</h3>
                    <p className="text-gray-400 text-sm">Fast evaluation and instant payment</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary text-2xl mr-4">📄</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Hassle-Free Documentation</h3>
                    <p className="text-gray-400 text-sm">We handle all the paperwork</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary text-2xl mr-4">🔄</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Exchange Options</h3>
                    <p className="text-gray-400 text-sm">Upgrade to a new bike with exchange benefits</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Documents Required */}
            <div className="bg-dark-card p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6">Documents Required</h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  RC (Registration Certificate)
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Insurance Papers
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  PUC Certificate
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Owner's ID Proof
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Service History (if available)
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-primary p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h3>
              <p className="mb-6 opacity-90">Call us directly for instant bike evaluation</p>
              <a
                href="tel:09841576000"
                className="block w-full bg-white text-primary text-center py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                📞 Call: 098415 76000
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
