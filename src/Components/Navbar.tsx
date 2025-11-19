import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/hooks';

const Navbar: React.FC = () => {
  const cartItemCount = useAppSelector(state =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link className="navbar-brand" to="/">My Store</Link>
        <ul className="navbar-nav">
          <li>
            <Link to="/">Products</Link>
          </li>
          <li>
            <Link to="/add-product">Add Products</Link>
          </li>
          <li>
            <Link to="/cart">
              Cart {cartItemCount > 0 && `(${cartItemCount})`}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
