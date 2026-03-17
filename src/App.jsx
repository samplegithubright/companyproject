import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ServiceAdd from "./pages/ServiceAdd";
import PortfolioAdd from "./pages/PortfolioAdd"
function App() {
  

  return (
    <>
     <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<PortfolioAdd />} />

        <Route path="/services" element={<ServiceAdd />} />
      </Routes>
      <Footer />
    </Router>
    </>
  )
}

export default App
