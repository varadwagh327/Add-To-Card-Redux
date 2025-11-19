import React from 'react';
import { useAppSelector } from '../hooks/hooks';
import type { Product } from '../features/products/productsTypes';

interface ProductTableProps {
  productsToDisplay?: Product[];
}

const ProductTable: React.FC<ProductTableProps> = ({ productsToDisplay }) => {
  const allProducts = useAppSelector((state) => state.products.products);
  const products = productsToDisplay || allProducts;

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Expiry Date</th>
          <th>Cost</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, index) => (
          <tr key={product.id}>
            <td>{index + 1}</td>
            <td>{product.name}</td>
            <td>{product.category}</td>
            <td>{product.expiryDate}</td>
            <td>${product.cost.toFixed(2)}</td>
          </tr>
        ))}
        {products.length === 0 && (
          <tr>
            <td colSpan={5}>No products found.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
