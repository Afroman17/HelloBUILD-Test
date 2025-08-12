export default function Hero() {
    return (
      <section className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto px-16 py-16">
        <div className="lg:w-1/2 mb-8 lg:mb-0 text-left">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-gray-500">Square for Retail</span><br />
            Your entire business on one Retail POS system
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded font-medium hover:bg-blue-700">
              Get started
            </button>
            <button className="border border-blue-700 text-blue-700 px-6 py-3 rounded font-medium hover:bg-gray-50">
              Contact sales
            </button>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="relative">
            <img 
              src="https://acnews.blob.core.windows.net/imgnews/extralarge/NAZ_bb5451ef5d2b435983d22c6b23f333ed.webp"
              alt="Retail store with Square POS system"
              className="rounded-lg shadow-lg"
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-2 rounded text-sm">
              Home goods and furniture
            </div>
          </div>
        </div>
      </section>
    );
  }