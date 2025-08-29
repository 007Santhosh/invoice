import React, { useState } from "react";

const ProductForm = ({ onChange }) => {
  const [product, setProduct] = useState({ name: "", quantity: 1, price: 0 });
  const [productList, setProductList] = useState([]);

  const addProduct = () => {
    const updatedList = [...productList, product];
    setProductList(updatedList);
    onChange(updatedList);
    setProduct({ name: "", quantity: 1, price: 0 });
  };

  const handleChange = (e) => {
    setProduct((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Product Details</h5>
      <div className="row">
        <div className="col-md-4">
          <input
            name="name"
            className="form-control mb-2"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3">
          <input
            name="quantity"
            type="number"
            min="1"
            className="form-control mb-2"
            placeholder="Quantity"
            value={product.quantity}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3">
          <input
            name="price"
            type="number"
            min="0"
            className="form-control mb-2"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <button onClick={addProduct} className="btn btn-primary w-100">
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
