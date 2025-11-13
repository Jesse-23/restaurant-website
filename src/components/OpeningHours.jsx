const hours = [
  { day: "Monday", time: "17.00 ore +11" },
  { day: "Thursday", time: "19.40 ore +11" },
  { day: "Wednesday", time: "19.00 ore +11" },
  { day: "Friday", time: "19.00 ore +11" },
];

function OpeningHours() {
  return (
    <section className="bg-[#0F1217] py-12 md:py-20 border-t-[0.5px] border-white/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Opening Hours */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">OPENING HOURS</h2>
            <div className="space-y-4">
              {hours.map((item, index) => (
                <div key={index} className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-foreground font-semibold">{item.day}</span>
                  <span className="text-gray-500">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Quick Links */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">QUICK LINKS</h2>
            <div className="grid grid-cols-2 gap-4">
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                About Us
              </a>
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                Menu
              </a>
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                Reservations
              </a>
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                Contact
              </a>
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                Gallery
              </a>
              <a href="#" className="text-[#FF6B35] hover:text-opacity-80 transition">
                Blog
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OpeningHours;
