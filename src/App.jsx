import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import ContactAdd from "./pages/ContactAdd";
import ServiceAdd from "./pages/ServiceAdd";
import PortfolioAdd from "./pages/PortfolioAdd";



function App() {
  

  return (
    <>
     <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactAdd />} />
        <Route path="/portfolio" element={<PortfolioAdd />} />
        <Route path="/services" element={<ServiceAdd />} />
      </Routes>
      <Footer />
    </Router>
    </>
  )
}

export default App
