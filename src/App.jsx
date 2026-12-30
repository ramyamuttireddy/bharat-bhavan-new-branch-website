
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import MenuItems from "./pages/MenuItems";
import Gallery from "./pages/Gallery";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">

        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/all" element={<MenuItems />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}
