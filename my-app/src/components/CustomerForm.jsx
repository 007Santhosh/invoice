import React from "react";

const CustomerForm = ({ onChange }) => {
  const handleChange = (e) => {
    onChange((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Customer Information</h5>
      <div className="row">
        <div className="col-md-6">
          <input
            name="name"
            className="form-control mb-2"
            placeholder="Customer Name"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <input
            name="email"
            className="form-control mb-2"
            placeholder="Email"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <input
            name="phone"
            className="form-control mb-2"
            placeholder="Phone"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <input
            name="address"
            className="form-control mb-2"
            placeholder="Address"
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomerForm;
