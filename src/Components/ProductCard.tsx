import React from 'react';
import type { Product } from '../features/products/productsTypes';
import { useAppDispatch } from '../hooks/hooks';
import { addToCart } from '../features/cart/cartSlice';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <h4>{product.name}</h4>
      <span className="badge">{product.category}</span>
      <p className="price">${product.cost.toFixed(2)}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
