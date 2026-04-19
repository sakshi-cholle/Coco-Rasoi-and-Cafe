import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { CartProvider } from "./context/CartContext";

import Navbar from './component/navbar/Navbar';
import Footer from './component/footer/Footer';
import Home from './component/home/Home';
import Menu from './component/menu/Menu';
import About from './component/about/About';
import Login from './component/login/Login';
import Cart from './component/cart/Cart';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <CartProvider>
      <Router>
        {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

        <Routes>
          <Route
            path="/"
            element={isLoggedIn ? <Navigate to="/home" /> : <Login setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/home" element={isLoggedIn ? <Home /> : <Navigate to="/" />} />
          <Route path="/menu" element={isLoggedIn ? <Menu /> : <Navigate to="/" />} />
          <Route path="/about" element={isLoggedIn ? <About /> : <Navigate to="/" />} />
          <Route path="/cart" element={isLoggedIn ? <Cart /> : <Navigate to="/" />} />
        </Routes>

        {isLoggedIn && <Footer />}
      </Router>
    </CartProvider>
  );
}

export default App;
