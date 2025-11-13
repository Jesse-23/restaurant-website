import slicedOrange from '../assets/images/sliced-orange.jpg';
import jugOrange from '../assets/images/jug-orange-juice.jpg';

function OrangeBenefit() {
  return (
    <section className="bg-[17212B] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">
              Orange Benefit
            </h2>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Orange Image on the left */}
              <div className="shrink-0">
                <img
                  src={slicedOrange}
                  alt="Sliced orange"
                  className="w-32 h-32 rounded-full"
                />
              </div>

              <div className="flex-1">
                <p className="text-gray-500 mb-4 leading-relaxed">
                  Just imagine seeds and summer in gelled sunsump.
                </p>
                <button className="bg-orange-700 text-white px-8 py-3 rounded font-semibold hover:bg-opacity-90 transition">
                  LEARN MORE
                </button>
              </div>
            </div>
          </div>

          {/* Right Jug-orange-juice Image */}
          <div className="bg-secondary rounded-lg p-8 flex items-center justify-center">
            <img
              src={jugOrange}
              alt="Jug of orange juice"
              className="w-full max-w-sm rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrangeBenefit;
