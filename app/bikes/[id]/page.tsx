import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBikeById } from '@/data/bikes';

export default function BikeDetails({ params }: { params: { id: string } }) {
  const bike = getBikeById(params.id);

  if (!bike) {
    notFound();
  }

  return (
    <div className="bg-dark min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href={bike.status === 'new' ? '/new-bikes' : '/used-bikes'} className="text-primary hover:text-primary-light">
            ← Back to {bike.status === 'new' ? 'New' : 'Used'} Bikes
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="bg-dark-card rounded-xl overflow-hidden border border-gray-800 mb-4">
              <img
                src={bike.image}
                alt={bike.name}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[bike.image, bike.image, bike.image].map((img, idx) => (
                <div key={idx} className="bg-dark-card rounded-lg overflow-hidden border border-gray-800 cursor-pointer hover:border-primary transition-colors">
                  <img
                    src={img}
                    alt={`${bike.name} view ${idx + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              {bike.status === 'new' && (
                <span className="inline-block bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                  NEW BIKE
                </span>
              )}
              {bike.financeAvailable && (
                <span className="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold mb-3 ml-2">
                  Finance Available
                </span>
              )}
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">{bike.name}</h1>
            <p className="text-gray-400 text-xl mb-6">{bike.brand}</p>

            <div className="bg-dark-card p-6 rounded-xl border border-gray-800 mb-6">
              <div className="text-3xl font-bold text-primary mb-2">
                ₹{bike.price.toLocaleString()}
              </div>
              <p className="text-gray-400">On-Road Price (Chennai)</p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Description</h2>
              <p className="text-gray-400 leading-relaxed">{bike.description}</p>
            </div>

            {/* Specifications */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Specifications</h2>
              <div className="bg-dark-card rounded-xl border border-gray-800 overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-y divide-gray-800">
                  <div className="p-4">
                    <p className="text-gray-400 text-sm mb-1">Engine</p>
                    <p className="text-white font-semibold">{bike.specifications.engine}</p>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-400 text-sm mb-1">Mileage</p>
                    <p className="text-white font-semibold">{bike.specifications.mileage}</p>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-400 text-sm mb-1">Color</p>
                    <p className="text-white font-semibold">{bike.specifications.color}</p>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-400 text-sm mb-1">Year</p>
                    <p className="text-white font-semibold">{bike.year}</p>
                  </div>
                  {bike.status === 'used' && (
                    <>
                      <div className="p-4">
                        <p className="text-gray-400 text-sm mb-1">Kilometers</p>
                        <p className="text-white font-semibold">{bike.km.toLocaleString()} km</p>
                      </div>
                      <div className="p-4">
                        <p className="text-gray-400 text-sm mb-1">Owners</p>
                        <p className="text-white font-semibold">{bike.specifications.owners}</p>
                      </div>
                    </>
                  )}
                  <div className="p-4 col-span-2">
                    <p className="text-gray-400 text-sm mb-1">Registration</p>
                    <p className="text-white font-semibold">{bike.specifications.registration}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <a
                href="tel:09841576000"
                className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                📞 Call Now: 098415 76000
              </a>
              <a
                href="https://wa.me/919841576000"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                💬 WhatsApp Us
              </a>
              <Link
                href="/finance"
                className="block w-full bg-dark-card border border-primary text-white text-center py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors"
              >
                Get Finance Details
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-dark-card p-6 rounded-xl border border-gray-800">
              <h3 className="text-white font-semibold mb-3">What You Get</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Complete Documentation
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  {bike.status === 'new' ? 'Manufacturer Warranty' : 'Service History Available'}
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Insurance Assistance
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Finance Options Available
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2">✓</span>
                  Test Ride Available
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
