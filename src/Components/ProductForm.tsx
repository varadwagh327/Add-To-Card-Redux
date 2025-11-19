import React, { useState } from 'react';
import { useAppDispatch } from '../hooks/hooks';
import { addProduct } from '../features/products/productsSlice';
import type { Product } from '../features/products/productsTypes';

const ProductForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [cost, setCost] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !category || !cost || !expiryDate) {
      alert('Please fill in all fields');
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      category,
      cost: parseFloat(cost),
      expiryDate,
    };

    dispatch(addProduct(newProduct));
    
    setName('');
    setCategory('');
    setCost('');
    setExpiryDate('');
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
          />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category"
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Cost</label>
          <input
            type="number"
            step="0.01"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            placeholder="Enter cost"
          />
        </div>
        <div className="form-group">
          <label>Expiry Date</label>
          <input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
          />
        </div>
      </div>
      <button type="submit">Add Product</button>
    </form>
  );
};

export default ProductForm;
