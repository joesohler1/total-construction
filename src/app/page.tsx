export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="flex flex-col items-center justify-center py-24 px-8">
        <div className="text-center max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black tracking-wider text-white mb-8 leading-tight">
            WE BUILD
            <br />
            <span className="bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent">
              YOUR DREAMS
            </span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl leading-relaxed text-gray-400 font-medium max-w-2xl mx-auto">
            Residential construction specialists. From kitchen remodels to custom homes, we bring your family's vision to life.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="/contact"
              className="bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg tracking-wide shadow-2xl"
            >
              GET A QUOTE
            </a>
            <a 
              href="/portfolio" 
              className="text-gray-300 hover:text-white font-bold text-lg border-2 border-gray-600 hover:border-gray-400 py-4 px-8 rounded-lg transition-all duration-300 tracking-wide"
            >
              SEE OUR WORK →
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-white mb-16 tracking-wider">
            WHY CHOOSE TOTAL CONSTRUCTION
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-lg text-center shadow-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-lg mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 3L4 14h7v7l9-11h-7V3z"/>
                </svg>
              </div>
              <h3 className="text-xl font-black text-white mb-4 tracking-wide">FAST DELIVERY</h3>
              <p className="text-gray-400 font-medium">Projects completed on time, every time. Track progress in real-time.</p>
            </div>
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-lg text-center shadow-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-lg mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 16L3 14l5.5-5.5L10 10l9-9 1 1-9 9 1.5 1.5L8 17l-3-1zm2.5-5.5L10 8l8-8 1 1-8 8-1.5-2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-black text-white mb-4 tracking-wide">PREMIUM QUALITY</h3>
              <p className="text-gray-400 font-medium">Using only the finest materials and expert craftsmanship.</p>
            </div>
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-lg text-center shadow-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-lg mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-black text-white mb-4 tracking-wide">TRANSPARENCY</h3>
              <p className="text-gray-400 font-medium">Real-time updates, clear pricing, and open communication.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
