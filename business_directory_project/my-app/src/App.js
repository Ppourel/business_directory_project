import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from "./components/Login";
import Register from "./components/Register";
import StoreDirectory from './components/Directory';
import VendorDashboard from './components/VendorDashboard';






function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/directory" element={<StoreDirectory />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/vendor" element={<VendorDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
