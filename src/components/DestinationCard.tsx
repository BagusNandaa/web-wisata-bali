import { MapPin, Clock, DollarSign, Star } from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  description: string;
  highlights: string[];
  bestTime: string;
  duration: string;
  priceRange: string;
  image: string;
  location: string;
}

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative h-64 lg:h-auto overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
            #{destination.id}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 lg:p-10">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">{destination.name}</h3>
          
          <div className="flex items-start mb-4 text-gray-600">
            <MapPin className="mr-2 flex-shrink-0 mt-1" size={20} />
            <p className="text-sm">{destination.location}</p>
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">{destination.description}</p>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="font-bold text-lg text-gray-900 mb-3 flex items-center">
              <Star className="mr-2 text-yellow-500" size={20} />
              Highlights
            </h4>
            <ul className="space-y-2">
              {destination.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start text-gray-700 text-sm">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-start">
              <Clock className="mr-2 text-blue-600 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-xs text-gray-500 font-semibold mb-1">Waktu Terbaik</p>
                <p className="text-sm text-gray-800">{destination.bestTime}</p>
              </div>
            </div>
            <div className="flex items-start">
              <Clock className="mr-2 text-green-600 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-xs text-gray-500 font-semibold mb-1">Durasi</p>
                <p className="text-sm text-gray-800">{destination.duration}</p>
              </div>
            </div>
            <div className="flex items-start">
              <DollarSign className="mr-2 text-purple-600 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-xs text-gray-500 font-semibold mb-1">Harga</p>
                <p className="text-sm text-gray-800">{destination.priceRange}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
