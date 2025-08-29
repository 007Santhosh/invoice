import React from "react";

const InvoicePreview = ({ customer, products }) => {
  const total = products.reduce(
    (acc, p) => acc + p.quantity * p.price,
    0
  );

  return (
    <div className="invoice-box card p-4">
      <h4>Invoice Preview</h4>
      {customer.name && (
        <>
          <p>
            <strong>Name:</strong> {customer.name}<br />
            <strong>Email:</strong> {customer.email}<br />
            <strong>Phone:</strong> {customer.phone}<br />
            <strong>Address:</strong> {customer.address}
          </p>
        </>
      )}

      {products.length > 0 && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Product</th>
              <th className="text-center">Qty</th>
              <th className="text-end">Price</th>
              <th className="text-end">Total</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td className="text-center">{p.quantity}</td>
                <td className="text-end">${p.price}</td>
                <td className="text-end">${p.quantity * p.price}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="3" className="text-end">Total</th>
              <th className="text-end">${total.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
};

export default InvoicePreview;
