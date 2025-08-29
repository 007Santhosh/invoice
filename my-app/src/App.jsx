import React, { useState } from "react";
import CustomerForm from "./components/CustomerForm";
import ProductForm from "./components/ProductForm";
import InvoicePreview from "./components/InvoicePreview";

const App = () => {
  const [customer, setCustomer] = useState({});
  const [products, setProducts] = useState([]);

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">Invoice Designer</h1>
      <CustomerForm onChange={setCustomer} />
      <ProductForm onChange={setProducts} />
      <InvoicePreview customer={customer} products={products} />
    </div>
  );
};

export default App;
