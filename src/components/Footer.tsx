import { Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="text-3xl">🏝️</span>
              <span className="ml-2 text-2xl font-bold text-blue-400">Wisata Bali</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Platform informasi wisata terlengkap untuk membantu Anda merencanakan liburan sempurna di Pulau Dewata. 
              Temukan destinasi-destinasi menakjubkan dan pengalaman tak terlupakan di Bali.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Link Cepat</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition-colors">Destinasi</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Kontak</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tentang Kami</a></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="font-bold text-lg mb-4">Destinasi Populer</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Nusa Penida</li>
              <li className="text-gray-400">Jatiluwih Rice Terrace</li>
              <li className="text-gray-400">GWK Cultural Park</li>
              <li className="text-gray-400">Taman Ujung</li>
              <li className="text-gray-400">Tukad Arca</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 Wisata Bali. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="font-bold text-lg mb-1">Newsletter</h3>
              <p className="text-gray-400 text-sm">Dapatkan info destinasi terbaru dan promo spesial</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Email Anda"
                className="px-4 py-2 rounded-l-lg bg-gray-700 text-white border-none focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 md:w-64"
              />
              <button className="bg-blue-600 px-6 py-2 rounded-r-lg hover:bg-blue-700 transition-colors font-bold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
