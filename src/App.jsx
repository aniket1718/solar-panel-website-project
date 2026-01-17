import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import GetAQuote from "./pages/GetaQuote.jsx"; 

function App() {
  return (
    <Router>
      {/* Navbar stays fixed at the top */}
      <NavBar />
      
      {/* Main content area */}
      <main style={{ width: "100%", margin: 0, padding: 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-quote" element={<GetAQuote />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;