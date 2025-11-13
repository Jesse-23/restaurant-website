import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import OrangeBenefit from "./components/OrangeBenefit.jsx";
import ProductCard from "./components/ProductCard.jsx";
import JustImagine from "./components/JustImagine.jsx";
import MenuBenefit from "./components/MenuBenefit.jsx";
import OpeningHours from "./components/OpeningHours.jsx";
import Footer from "./components/Footer.jsx";
import Menu from "./pages/Menu.jsx";
import About from "./pages/About.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#0F1217] text-white font-sans min-h-screen">
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <OrangeBenefit />
                <ProductCard limit={3} />
                <JustImagine />
                <MenuBenefit />
                <OpeningHours />
                <Footer />
              </>
            }
          />

          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
