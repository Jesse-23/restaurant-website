import oneOrange2 from "../assets/images/one-orange-2-slices.jpg";
import oneOrange1 from "../assets/images/one-orange-1-slice.jpg";
import strawberries from "../assets/images/red-strawberrries.jpg";
import banana from "../assets/images/banana.jpg";
import apple from "../assets/images/apple.jpg";
import cherry from "../assets/images/cherries.jpg";
import watermelon from "../assets/images/watermelon.jpg";
import coconut from "../assets/images/coconut.jpg";
import mango from "../assets/images/mango.jpg";

const products = [
  {
    id: 1,
    name: "ARCU VOLUT FAT VITAE",
    subtitle: "Phasellus Ipsum",
    price: "$18.99, 80.99€",
    image: oneOrange2,
  },
  {
    id: 2,
    name: "OVIATE PAST BROGA",
    subtitle: "Oviate past broga",
    price: "$19.99, 90.99€",
    image: oneOrange1,
  },
  {
    id: 3,
    name: "SRIELY TUN DENARD",
    subtitle: "Ongand sunters",
    price: "$17.99, 70.99€",
    image: strawberries,
  },
  {
    id: 4,
    name: "APPLE DE SWEET",
    subtitle: "Apple sweet",
    price: "$12.99, 20.99€",
    image: apple,
  },
  {
    id: 5,
    name: "BANANA DE YUMMY",
    subtitle: "Banana yummy",
    price: "$14.99, 40.99€",
    image: banana,
  },
  {
    id: 6,
    name: "CHERRY DE DELI",
    subtitle: "Cherry delight",
    price: "$11.99, 11.99€",
    image: cherry,
  },
  {
    id: 7,
    name: "WATERMELON DE FRESH",
    subtitle: "Fresh and juicy watermelon",
    price: "$10.99, 10.99€",
    image: watermelon,
  },
  {
    id: 8,
    name: "COCONUT DE TROPICAL",
    subtitle: "Coconut refreshment",
    price: "$15.99, 50.99€",
    image: coconut,
  },
  {
    id: 9,
    name: "MANGO EXOTIC",
    subtitle: "Mango juicy delight",
    price: "$13.99, 30.99€",
    image: mango,
  },
];

function ProductCard({ limit }) {
  const displayProducts =
    typeof limit === "number" ? products.slice(0, limit) : products;

  return (
    <section className="bg-[#0F1217] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#1A2332] rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-white font-bold text-lg mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{product.subtitle}</p>
                <p className="text-[#FF6B35] font-semibold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default ProductCard;
