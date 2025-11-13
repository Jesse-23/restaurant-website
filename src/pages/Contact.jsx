import React from "react";
import { Link } from "react-router-dom";
import mapImage from "../assets/images/map.jpg";

function Contact() {
  return (
    <main className="min-h-screen bg-[#0F1217] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Title */}
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get in touch with us
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Questions, catering requests or feedback — we’re here to help. Reach
            out and we’ll get back to you as soon as we can.
          </p>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact form (main) */}
          <div className="lg:col-span-2 bg-[#131720] rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Send us a message</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                className="px-4 py-3 bg-transparent border border-white/10 rounded text-white placeholder-gray-400"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                className="px-4 py-3 bg-transparent border border-white/10 rounded text-white placeholder-gray-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="md:col-span-2 px-4 py-3 bg-transparent border border-white/10 rounded text-white placeholder-gray-400"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="md:col-span-2 px-4 py-3 bg-transparent border border-white/10 rounded text-white placeholder-gray-400"
              />
              <textarea
                name="message"
                rows="6"
                placeholder="Your message"
                className="md:col-span-2 px-4 py-3 bg-transparent border border-white/10 rounded text-white placeholder-gray-400"
              ></textarea>
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-orange-700 px-6 py-3 rounded font-semibold"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar: Contact details + hours + small map */}
          <aside className="bg-[#131720] rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">Contact details</h3>
            <p className="text-gray-300 mb-2">
              123 Anida Street
              <br />
              Foodville, FV 12345
            </p>
            <p className="text-gray-300 mb-2">
              Phone:{" "}
              <Link to="#" className="text-orange-700">
                +1 (555) 123-4567
              </Link>
            </p>
            <p className="text-gray-300 mb-4">
              Email:{" "}
              <Link to="#" className="text-orange-700">
                hello@anida.example
              </Link>
            </p>

            <h4 className="text-lg font-semibold mb-2">Opening hours</h4>
            <ul className="text-gray-300 mb-4">
              <li>Mon–Fri: 9:00 — 21:00</li>
              <li>Sat: 10:00 — 22:00</li>
              <li>Sun: 10:00 — 20:00</li>
            </ul>

            <img
              src={mapImage}
              alt="Our location map"
              className="w-full h-40 md:h-64 object-cover rounded"
            />
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Contact;
