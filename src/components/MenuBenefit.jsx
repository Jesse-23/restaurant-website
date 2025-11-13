import helloGrapes from "../assets/images/hello-grapes.jpg";

const benefits = [
  {
    icon: "fa-utensils",
    title: "FRESH",
    description: "Plays a vital role in maintaining",
  },
  {
    icon: "fa-leaf",
    title: "VITAMIN",
    description: "Nourish skin, hair, and nails",
  },
  {
    icon: "fa-droplet",
    title: "ORGANIC",
    description: "Therapeutic vitamins",
  },
];

function MenuBenefit() {
  return (
    <section className="bg-[#0F1217] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Image */}
          <div>
            <img
              src={helloGrapes}
              alt="Hello grapes"
              className="w-full rounded-lg"
            />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
              OUR MENU BENEFIT
            </h2>

            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-6">
                  <div className="text-4xl text-[#FF6B35]">
                    <i className={`fas ${benefit.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MenuBenefit;
