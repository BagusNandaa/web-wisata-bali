import { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail, Clock, DollarSign, Star } from 'lucide-react';
import Hero from './components/Hero';
import DestinationCard from './components/DestinationCard';
import Footer from './components/Footer';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const destinations = [
    {
      id: 1,
      name: "Peninsula Island (Nusa Penida)",
      description: "Peninsula Island atau Nusa Penida adalah pulau kecil yang terletak di sebelah tenggara Bali. Terkenal dengan pemandangan tebing-tebing dramatis, pantai berpasir putih, dan air laut yang jernih berwarna turquoise.",
      highlights: [
        "Kelingking Beach dengan tebing ikonik berbentuk T-Rex",
        "Angel's Billabong - kolam alami dengan air jernih",
        "Broken Beach dengan lengkungan batu alami",
        "Crystal Bay untuk snorkeling dan diving",
        "Atuh Beach dengan formasi batu karang menakjubkan"
      ],
      bestTime: "April - Oktober (musim kering)",
      duration: "Full day trip (8-10 jam)",
      priceRange: "Rp 500.000 - Rp 1.500.000",
      image: "https://images.unsplash.com/photo-1567569073344-e29d16246fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwYmVhY2glMjBwZW5pbnN1bGF8ZW58MXx8fHwxNzcwNDgzNDA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Nusa Penida, Klungkung, Bali"
    },
    {
      id: 2,
      name: "Nyang Nyang Beach",
      description: "Pantai tersembunyi yang masih sangat alami dan belum terlalu ramai wisatawan. Untuk mencapainya, pengunjung harus menuruni sekitar 500 anak tangga, namun pemandangan yang ditawarkan sangat sepadan dengan usaha tersebut.",
      highlights: [
        "Pantai berpasir putih yang panjang dan luas",
        "Pemandangan tebing tinggi yang megah",
        "Suasana tenang dan privat",
        "Spot sunset yang menakjubkan",
        "Sisa-sisa pesawat tua sebagai spot foto unik"
      ],
      bestTime: "Mei - September",
      duration: "3-4 jam",
      priceRange: "Rp 10.000 - Rp 50.000 (parkir)",
      image: "https://images.unsplash.com/photo-1515862313161-889d84b4b1fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOeWFuZyUyME55YW5nJTIwYmVhY2glMjBCYWxpJTIwYWVyaWFsfGVufDF8fHx8MTc3MDQ4MzQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Pecatu, Badung, Bali"
    },
    {
      id: 3,
      name: "Watersport Adventures",
      description: "Bali menawarkan berbagai aktivitas olahraga air yang memacu adrenalin di pantai-pantai seperti Tanjung Benoa, Sanur, dan Nusa Dua. Cocok untuk pemula hingga profesional dengan instruktur berpengalaman.",
      highlights: [
        "Jet Ski - meluncur di atas ombak dengan kecepatan tinggi",
        "Parasailing - terbang di udara dengan parasut",
        "Banana Boat - wahana berkelompok yang seru",
        "Flyboard - terbang di atas air dengan teknologi modern",
        "Seawalker - berjalan di dasar laut tanpa perlu diving",
        "Snorkeling & Diving - eksplorasi kehidupan bawah laut"
      ],
      bestTime: "Sepanjang tahun (terbaik April - Oktober)",
      duration: "15-30 menit per aktivitas",
      priceRange: "Rp 100.000 - Rp 500.000 per aktivitas",
      image: "https://images.unsplash.com/photo-1586228041075-5e5529cf4427?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwd2F0ZXIlMjBzcG9ydHMlMjBzdXJmaW5nfGVufDF8fHx8MTc3MDQ4MzQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Tanjung Benoa, Nusa Dua, Sanur"
    },
    {
      id: 4,
      name: "Bukit Asah",
      description: "Destinasi wisata alam yang menawarkan perpaduan sempurna antara pantai, tebing, dan perbukitan. Terkenal dengan spot sunrise terbaik dan pemandangan 360 derajat yang memukau. Tempat yang sempurna untuk fotografi landscape.",
      highlights: [
        "Sunrise terbaik di Bali Timur",
        "Pemandangan 360° dari puncak bukit",
        "Pantai dengan batu karang hitam eksotis",
        "Spot foto Instagram-worthy",
        "Camping ground dengan view laut",
        "Suasana yang masih sangat asri"
      ],
      bestTime: "April - Oktober",
      duration: "2-3 jam",
      priceRange: "Rp 10.000 - Rp 20.000",
      image: "https://images.unsplash.com/photo-1606445095804-9a481fc612bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwY2xpZmYlMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzcwNDgzNDA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Bugbug, Karangasem, Bali"
    },
    {
      id: 5,
      name: "Tukad Arca (Hidden Canyon)",
      description: "Canyon tersembunyi dengan dinding batu alami yang menjulang tinggi, sungai jernih yang mengalir di dasarnya, dan formasi bebatuan yang unik. Petualangan yang menantang namun sangat berkesan dengan trekking di sungai dan tebing.",
      highlights: [
        "Trekking menyusuri canyon dengan air jernih",
        "Dinding tebing setinggi 25-30 meter",
        "Formasi batuan alami yang artistik",
        "Air terjun kecil di dalam canyon",
        "Pengalaman menelusuri sungai yang menantang",
        "Spot fotografi yang sangat unik"
      ],
      bestTime: "Mei - Oktober (hindari musim hujan)",
      duration: "2-3 jam",
      priceRange: "Rp 150.000 - Rp 300.000 (termasuk guide)",
      image: "https://images.unsplash.com/photo-1558699692-65505eece6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwd2F0ZXJmYWxsJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzA0ODM0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Bebandem, Karangasem, Bali"
    },
    {
      id: 6,
      name: "Jatiluwih Rice Terrace",
      description: "Situs Warisan Dunia UNESCO yang menampilkan sistem subak tradisional Bali. Hamparan sawah berundak seluas 636 hektar dengan pemandangan Gunung Batukaru sebagai latar belakang. Contoh sempurna dari harmoni antara manusia dan alam.",
      highlights: [
        "Sawah terasering terluas di Bali (636 hektar)",
        "Sistem irigasi Subak UNESCO World Heritage",
        "Pemandangan Gunung Batukaru",
        "Trekking di antara sawah hijau",
        "Fotografi landscape yang menakjubkan",
        "Restoran dengan view sawah",
        "Budaya pertanian tradisional Bali"
      ],
      bestTime: "Maret - Agustus (padi menghijau)",
      duration: "2-4 jam",
      priceRange: "Rp 40.000 per orang",
      image: "https://images.unsplash.com/photo-1674975459853-5db8a969dba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxKYXRpbHV3aWglMjByaWNlJTIwdGVycmFjZSUyMEJhbGl8ZW58MXx8fHwxNzcwNDgzNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Tabanan, Bali"
    },
    {
      id: 7,
      name: "Patung GWK (Garuda Wisnu Kencana)",
      description: "Landmark ikonik Bali berupa patung raksasa setinggi 121 meter yang menggambarkan Dewa Wisnu mengendarai Garuda. Salah satu patung tertinggi di dunia dan simbol budaya Hindu Bali yang megah dengan kompleks taman budaya yang luas.",
      highlights: [
        "Patung tertinggi ke-3 di dunia (121 meter)",
        "Plaza dengan kapasitas 10.000 orang",
        "Pertunjukan tari Bali harian",
        "Museum dan galeri seni",
        "Teater outdoor yang megah",
        "Viewing deck dengan panorama Bali Selatan",
        "Street Theater dan cultural performances"
      ],
      bestTime: "Sepanjang tahun",
      duration: "2-3 jam",
      priceRange: "Rp 125.000 - Rp 250.000",
      image: "https://images.unsplash.com/photo-1578990628374-d339c891a7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHV0slMjBzdGF0dWUlMjBCYWxpJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcwNDgzNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Ungasan, Badung, Bali"
    },
    {
      id: 8,
      name: "Hutan Pinus Glagalinggah Lestari",
      description: "Hutan pinus seluas 30 hektar yang telah dikembangkan menjadi destinasi wisata alam dengan suasana sejuk dan asri. Tempat yang sempurna untuk bersantai, piknik, dan berfoto dengan latar belakang pepohonan pinus yang menjulang tinggi.",
      highlights: [
        "Hutan pinus seluas 30 hektar",
        "Udara sejuk dan segar",
        "Spot foto dengan ornamen unik (ayunan, jembatan gantung)",
        "Area camping yang nyaman",
        "Viewing deck dengan pemandangan laut",
        "Jalur trekking di antara pohon pinus",
        "Gazebo dan area piknik"
      ],
      bestTime: "Sepanjang tahun (terbaik pagi hari)",
      duration: "2-3 jam",
      priceRange: "Rp 10.000 - Rp 20.000",
      image: "https://images.unsplash.com/photo-1770122611224-3a0db751b387?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5lJTIwZm9yZXN0JTIwSW5kb25lc2lhJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3MDQ4MzQwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Sambangan, Karangasem, Bali"
    },
    {
      id: 9,
      name: "Marine Safari Bali",
      description: "Destinasi wisata bahari yang menawarkan pengalaman interaktif dengan kehidupan laut. Menampilkan berbagai spesies ikan, penyu, hiu, dan mamalia laut dalam akuarium modern dengan program edukasi konservasi laut yang menarik.",
      highlights: [
        "Akuarium raksasa dengan ribuan spesies",
        "Tunnel bawah laut untuk pengalaman immersive",
        "Program interaksi dengan penyu dan hiu",
        "Pertunjukan lumba-lumba",
        "Feeding session dengan berbagai hewan laut",
        "Edukasi konservasi laut",
        "Touch pool untuk anak-anak"
      ],
      bestTime: "Sepanjang tahun",
      duration: "3-4 jam",
      priceRange: "Rp 200.000 - Rp 400.000",
      image: "https://images.unsplash.com/photo-1637264296018-2ec3ea67230b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmRlcndhdGVyJTIwZGl2aW5nJTIwY29yYWwlMjByZWVmfGVufDF8fHx8MTc3MDQ4MzQwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Serangan, Denpasar, Bali"
    },
    {
      id: 10,
      name: "Taman Ujung Karangasem",
      description: "Kompleks taman air megah yang dulunya merupakan tempat peristirahatan Raja Karangasem. Perpaduan arsitektur Bali, Eropa, dan Tiongkok dengan kolam-kolam yang indah, paviliun bersejarah, dan taman yang tertata rapi dengan pemandangan laut dan Gunung Agung.",
      highlights: [
        "Arsitektur campuran Bali, Eropa, dan Tiongkok",
        "Kolam-kolam air dengan paviliun di tengahnya",
        "Taman yang luas dan tertata rapi",
        "Pemandangan Gunung Agung dan laut",
        "Bangunan bersejarah peninggalan kerajaan",
        "Spot foto yang sangat instagramable",
        "Suasana tenang dan damai"
      ],
      bestTime: "Sepanjang tahun (terbaik pagi/sore)",
      duration: "1-2 jam",
      priceRange: "Rp 50.000 per orang",
      image: "https://images.unsplash.com/photo-1687859846973-56a5894530bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwd2F0ZXIlMjBwYWxhY2UlMjBnYXJkZW58ZW58MXx8fHwxNzcwNDgzNDA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      location: "Tumbu, Karangasem, Bali"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl">🏝️</span>
              <span className="ml-2 text-xl font-bold text-blue-600">Wisata Bali</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('destinations')} className="text-gray-700 hover:text-blue-600 transition-colors">
                Destinasi
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">
                Kontak
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('destinations')} className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors">
                Destinasi
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors">
                Kontak
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div id="home">
        <Hero />
      </div>

      {/* About Section */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Jelajahi Keindahan Bali</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Bali bukan hanya tentang pantai yang indah. Dari tebing-tebing dramatis, sawah terasering hijau, 
              hingga hutan pinus yang sejuk - Pulau Dewata menawarkan pengalaman wisata yang lengkap dan tak terlupakan. 
              Temukan destinasi-destinasi tersembunyi dan populer yang akan membuat liburan Anda berkesan.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">🏖️</div>
                <h3 className="font-bold text-xl mb-2">10 Destinasi</h3>
                <p className="text-gray-600">Pilihan wisata terlengkap</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="font-bold text-xl mb-2">Pengalaman Terbaik</h3>
                <p className="text-gray-600">Dari adventure hingga relaksasi</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🌅</div>
                <h3 className="font-bold text-xl mb-2">Keindahan Alam</h3>
                <p className="text-gray-600">Pemandangan yang memukau</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Destinasi Wisata Pilihan</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Eksplorasi 10 destinasi wisata terbaik di Bali dengan informasi lengkap untuk membantu perencanaan liburan Anda
            </p>
          </div>

          <div className="space-y-12">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-b from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Rencanakan Liburan Anda</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Butuh bantuan merencanakan perjalanan ke destinasi-destinasi indah ini? Hubungi kami untuk informasi lebih lanjut!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Phone className="mx-auto mb-4" size={32} />
              <h3 className="font-bold text-xl mb-2">Telepon</h3>
              <p className="text-blue-100">+62 361 123 4567</p>
              <p className="text-blue-100">+62 812 3456 7890</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Mail className="mx-auto mb-4" size={32} />
              <h3 className="font-bold text-xl mb-2">Email</h3>
              <p className="text-blue-100">info@wisatabali.com</p>
              <p className="text-blue-100">booking@wisatabali.com</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <MapPin className="mx-auto mb-4" size={32} />
              <h3 className="font-bold text-xl mb-2">Lokasi</h3>
              <p className="text-blue-100">Jl. Raya Ubud No. 123</p>
              <p className="text-blue-100">Gianyar, Bali 80571</p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg">
              Hubungi Kami Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}