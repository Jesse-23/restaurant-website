import React from "react";
import { Link } from "react-router-dom";

function About() {
	return (
		<main className="min-h-screen bg-[#0F1217] text-white py-12">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Hero Statement */}
				<section className="text-center mb-12">
					<h1 className="text-4xl md:text-5xl font-bold mb-4">Fresh flavors, crafted with care</h1>
					<p className="text-gray-300 text-lg md:text-xl">We bring seasonal, locally sourced ingredients together to create memorable, wholesome dishes — served with warmth.</p>
				</section>

				{/* Our Story */}
				<section className="bg-[#131720] rounded-lg p-8 mb-8">
					<h2 className="text-2xl font-semibold mb-4">Our Story</h2>
					<p className="text-gray-300 leading-relaxed">
						What started as a small kitchen and a big idea has grown into a community-powered restaurant focused on sustainability,
						flavor and hospitality. We believe in slow food done right: sourcing from nearby farms, preparing food thoughtfully, and
						welcoming everyone to the table.
					</p>
				</section>

				{/* What We Do */}
				<section className="grid md:grid-cols-2 gap-6 mb-8">
					<div className="bg-[#131720] rounded-lg p-6">
						<h3 className="text-xl font-semibold mb-3">What we do</h3>
						<p className="text-gray-300 leading-relaxed">
							We craft seasonal menus inspired by local produce, offer chef-curated tasting options, and maintain a welcoming
							atmosphere where friends and families can connect. Our team focuses on quality, consistency, and a little bit of
							culinary curiosity.
						</p>
					</div>

					<div className="bg-[#131720] rounded-lg p-6">
						<h3 className="text-xl font-semibold mb-3">Sourcing & sustainability</h3>
						<p className="text-gray-300 leading-relaxed">
							We partner with nearby farms and suppliers to reduce food miles and support local growers. Seasonal menus help us
							minimize waste and highlight the best ingredients available each month.
						</p>
					</div>
				</section>

				{/* Values / CTA */}
				<section className="text-center">
					<h4 className="text-lg font-medium mb-3">Join us</h4>
					<p className="text-gray-300 mb-6">Stop by for a meal, book a table for a special occasion, or order takeout — we can't wait to serve you.</p>
					<div className="flex justify-center gap-4">
						<Link to="/" className="bg-transparent border border-white/20 text-white px-6 py-2 rounded hover:bg-white/5 transition">Home</Link>
						<Link to="/menu" className="bg-orange-700 text-white px-6 py-2 rounded hover:bg-orange-600 transition">View Menu</Link>
					</div>
				</section>
			</div>
		</main>
	);
}

export default About;
