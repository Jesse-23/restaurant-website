import berries from "../assets/images/red-berries.jpg";

function JustImagine() {
  return (
    <section className="bg-[#0F1217] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* layout: stack on mobile, three items in one row on md+ (heading | image | benefit) */}
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8">
          {/* Left: heading */}
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4 md:mb-0 text-center md:text-left">
              Just imagine seeds and summer in gell sunshine.
            </h2>
          </div>

          {/* Middle: image (centered between heading and benefit on large screens) */}
          <div className="shrink-0">
            <img
              src={berries}
              alt="Red berries"
              className="w-full h-auto md:h-56 object-cover rounded-lg mx-auto"
            />
          </div>

          {/* Right: benefit box */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm">
              <h3 className="text-black font-bold text-2xl mb-4">EREE WOUS</h3>
              <p className="text-black font-bold mb-2">BENEFIT.</p>
              <p className="text-muted text-black text-sm mb-6">
                With a lot, 10+ different amino acids and minerals.
              </p>
              <button className="bg-orange-700 text-white px-6 py-2 rounded font-semibold hover:bg-opacity-90 transition">
                READ MORE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JustImagine;
