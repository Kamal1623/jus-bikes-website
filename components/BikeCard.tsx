import Link from 'next/link';
import { Bike } from '@/data/bikes';

interface BikeCardProps {
  bike: Bike;
}

export default function BikeCard({ bike }: BikeCardProps) {
  return (
    <Link href={`/bikes/${bike.id}`}>
      <div className="bg-dark-card rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-gray-800 hover:border-primary">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={bike.image}
            alt={bike.name}
            className="w-full h-full object-cover"
          />
          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            {bike.status === 'new' && (
              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                NEW
              </span>
            )}
            {bike.status === 'sold' && (
              <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                SOLD
              </span>
            )}
          </div>
          {/* Finance Badge */}
          {bike.financeAvailable && (
            <div className="absolute top-4 right-4">
              <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                Finance Available
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-white mb-2">{bike.name}</h3>
          <p className="text-gray-400 text-sm mb-3">{bike.brand}</p>
          
          {/* Specs */}
          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
            <span>{bike.year}</span>
            {bike.status === 'used' && <span>{bike.km.toLocaleString()} km</span>}
            <span>{bike.specifications.engine}</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary">
                ₹{bike.price.toLocaleString()}
              </span>
            </div>
            <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
