import React from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/hooks';
import { removeFromCart } from '../features/cart/cartSlice';

const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);

  const totalCost = cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);

  const handleRemove = (id: string) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. Go to Products page to add items!</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>${item.cost.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>${(item.cost * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={() => handleRemove(item.id)} className="remove-btn">
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-total">
            <h3>Total: ${totalCost.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;