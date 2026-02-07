export default function Hero() {
  return (
    <div className="relative h-screen">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1532186651327-6ac23687d189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwdGVtcGxlJTIwc3Vuc2V0JTIwcGFub3JhbWljfGVufDF8fHx8MTc3MDQ4MzQwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Temukan Surga Tersembunyi di Bali
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-md">
            Jelajahi 11 destinasi wisata menakjubkan dari pantai eksotis hingga pegunungan yang mempesona
          </p>
          <button 
            onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-colors shadow-xl"
          >
            Mulai Jelajahi
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-white text-center">
          <div className="mb-2">↓</div>
          <p className="text-sm">Scroll untuk melihat destinasi</p>
        </div>
      </div>
    </div>
  );
}
