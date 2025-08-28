import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import { BrowserRouter, Route, Routes } from "react-router-dom";


import { Home } from "./Pages/Home.jsx";
import { About } from "./Pages/About.jsx";
import { Contact } from "./Pages/Contact.jsx";
import Navbar from "./Components/Navbar.jsx";
import { Footer } from "./Components/Footer.jsx";
import { Service } from "./Pages/Service.jsx";
import { Gallery } from "./Pages/Gallery.jsx";


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/service" element={<Service />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
