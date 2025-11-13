import ProductCard from "../components/ProductCard.jsx";

function Menu() {
  return (
    <main className="min-h-screen bg-[#0F1217] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Our Menu</h1>
        <ProductCard />
      </div>
    </main>
  );
}

export default Menu;