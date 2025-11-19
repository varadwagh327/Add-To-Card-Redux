import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddProductPage from './Pages/AddProductPage';
import ProductsListPage from './Pages/ProductsListPage';
import CartPage from './Pages/CartPage';
import Navbar from './Components/Navbar';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ProductsListPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
