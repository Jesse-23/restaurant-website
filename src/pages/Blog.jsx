import React, { useState } from "react";
import { Link } from "react-router-dom";
import grapeHero from "../assets/images/grape-hero-image.jpg";
import slicedOrange from "../assets/images/sliced-orange.jpg";
import jugOrange from "../assets/images/jug-orange-juice.jpg";
import watermelon from "../assets/images/watermelon.jpg";


const samplePosts = [
  {
    id: 1,
    title: "How we choose seasonal ingredients",
    excerpt: "A peek into our sourcing process and why seasonality matters for flavor and sustainability.",
    category: "Kitchen",
    date: "Oct 20, 2025",
  image: grapeHero,
  },
  {
    id: 2,
    title: "5 ways to enjoy citrus this fall",
    excerpt: "Quick recipes and pairing suggestions using our signature oranges.",
    category: "Recipes",
    date: "Oct 10, 2025",
  image: slicedOrange,
  },
  {
    id: 3,
    title: "Behind the scenes with our chefs",
    excerpt: "Meet the team and learn how dishes go from idea to plate.",
    category: "People",
    date: "Sep 30, 2025",
  image: jugOrange,
  },
  {
    id: 4,
    title: "Local farms we partner with",
    excerpt: "Supporting nearby growers is at the heart of what we do.",
    category: "Sourcing",
    date: "Sep 12, 2025",
  image: watermelon,
  },
  {
    id: 5,
    title: "Holiday catering: tips and menu ideas",
    excerpt: "Planning a gathering? Here's how we help make it easy and delicious.",
    category: "Events",
    date: "Nov 02, 2025",
  image: grapeHero,
  },
  {
    id: 6,
    title: "Simple dessert: citrus panna cotta",
    excerpt: "A light, elegant dessert that's perfect year-round.",
    category: "Recipes",
    date: "Oct 01, 2025",
  image: slicedOrange,
  },
];

const categories = ["All", "Recipes", "Kitchen", "People", "Sourcing", "Events"];

function Blog() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = samplePosts.filter((p) => {
    const matchesCategory = active === "All" || p.category === active;
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-[#0F1217] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero header + search */}
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Stories from our kitchen</h1>
          <p className="text-gray-300 mb-6">Recipes, behind-the-scenes, and the ideas that inspire our menu.</p>
          <div className="max-w-xl mx-auto">
            <div className="flex items-center bg-[#131720] rounded overflow-hidden">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts, recipes or topics..."
                className="w-full px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
              />
              <button className="bg-orange-700 px-4 py-3 font-semibold">Search</button>
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Featured Post */}
            <article className="bg-[#131720] rounded-lg overflow-hidden mb-8">
              <div className="md:flex">
                <img src={samplePosts[0].image} alt={samplePosts[0].title} className="w-full md:w-1/3 h-56 object-cover" />
                <div className="p-6 md:w-2/3">
                  <div className="text-sm text-gray-400 mb-2">{samplePosts[0].category} • {samplePosts[0].date}</div>
                  <h2 className="text-2xl font-bold mb-2">{samplePosts[0].title}</h2>
                  <p className="text-gray-300 mb-4">{samplePosts[0].excerpt}</p>
                  <Link to="#" className="text-orange-700 font-semibold">Read article →</Link>
                </div>
              </div>
            </article>

            {/* Category filters */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`px-3 py-1 rounded ${active === c ? "bg-orange-700" : "bg-[#131720]"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((post) => (
                <article key={post.id} className="bg-[#131720] rounded-lg overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <div className="text-sm text-gray-400 mb-1">{post.category} • {post.date}</div>
                    <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                    <p className="text-gray-300 text-sm mb-3">{post.excerpt}</p>
                    <Link to="#" className="text-orange-700 font-medium">Read more →</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar / Newsletter / Popular posts */}
          <aside className="lg:col-span-1">
            <div className="bg-[#131720] rounded-lg p-6 mb-6">
              <h4 className="text-lg font-semibold mb-2">Subscribe to our newsletter</h4>
              <p className="text-gray-300 text-sm mb-4">Get new recipes and stories delivered to your inbox.</p>
              <div className="flex gap-2">
                <input placeholder="Email address" className="flex-1 px-3 py-2 bg-transparent border border-white/10 rounded text-white placeholder-gray-400" />
                <button className="bg-orange-700 px-4 py-2 rounded font-semibold">Subscribe</button>
              </div>
            </div>

            <div className="bg-[#131720] rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-4">Popular posts</h4>
              <ul className="space-y-4">
                {samplePosts.slice(1, 4).map((p) => (
                  <li key={p.id} className="flex gap-3">
                    <img src={p.image} alt="thumb" className="w-16 h-12 object-cover rounded" />
                    <div>
                      <div className="text-sm font-medium">{p.title}</div>
                      <div className="text-xs text-gray-400">{p.date}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Blog;
