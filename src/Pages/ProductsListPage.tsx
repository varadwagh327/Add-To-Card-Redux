import React, { useState, useMemo } from 'react';
import { useAppSelector } from '../hooks/hooks';
import SearchBar from '../Components/SearchBar';
import ProductTable from '../Components/ProductTable';

const ProductsListPage: React.FC = () => {
  const allProducts = useAppSelector(state => state.products.products);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return allProducts;
    }
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allProducts, searchTerm]);

  return (
    <div>
      <h2>Products</h2>
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <div className="product-count">
        <span>{filteredProducts.length} products</span>
      </div>
      <ProductTable productsToDisplay={filteredProducts} />
    </div>
  );
};

export default ProductsListPage;
