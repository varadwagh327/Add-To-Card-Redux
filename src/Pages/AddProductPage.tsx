import React from 'react';
import ProductForm from '../Components/ProductForm';
import ProductTable from '../Components/ProductTable';

const AddProductPage: React.FC = () => {
  return (
    <div>
      <h2>Add New Product</h2>
      <ProductForm />
      <hr />
      <h2>All Products</h2>
      <ProductTable />
    </div>
  );
};

export default AddProductPage;
