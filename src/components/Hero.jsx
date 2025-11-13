import grapeHero from '../assets/images/grape-hero-image.jpg';

function Hero() {
    return (
        <section className="bg-background py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <p className="text-gray-500 text-sm md:text-base mb-4">Premium Restaurant</p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">Anida Dedelay</h1>
            <p className="text-gray-500 text-sm md:text-base mb-8 uppercase tracking-wide">
              BEST HEALTHY SALAD SERVED
              <br />
              IN OUR RESTAURANT
            </p>
            <button className="bg-orange-700 text-white px-8 py-3 rounded font-semibold hover:bg-opacity-90 transition w-fit">
              LEARN MORE
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img src={grapeHero} alt="Grape hero" className="rounded-lg" />
          </div>
        </div>
      </div>
    </section>
    )
}

export default Hero;