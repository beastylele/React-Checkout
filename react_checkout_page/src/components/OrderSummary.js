import React from 'react';

function OrderSummary({ shippingCost = 19.60, onSubmit }) {
  const productData = {
    item: {
      name: 'Network Video Recorder',
      quantity: 1,
      price: 199.00
    },
    tax: 15.86
  };

  // Calculate total
  const calculateTotal = () => {
    return productData.item.price + shippingCost + productData.tax;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit();
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">
          Order Details 
          <a href="#" className="float-end">Edit Cart</a>
        </h5>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>{productData.item.name}</div>
          <div>{productData.item.quantity}</div>
          <div>${productData.item.price.toFixed(2)}</div>
        </div>
        <hr />
        <div className="d-flex justify-content-between">
          <div>Subtotal</div>
          <div>${productData.item.price.toFixed(2)}</div>
        </div>
        <div className="d-flex justify-content-between">
          <div>Shipping</div>
          <div>${shippingCost.toFixed(2)}</div>
        </div>
        <div className="d-flex justify-content-between">
          <div>Tax</div>
          <div>${productData.tax.toFixed(2)}</div>
        </div>
        <hr />
        <div className="d-flex justify-content-between fw-bold">
          <div>Total</div>
          <div>${calculateTotal().toFixed(2)}</div>
        </div>
        <button 
          className="btn btn-primary w-100 mt-3"
          onClick={handleSubmit}
        >
          Place Order
        </button>
        <a href="#" className="d-block text-center mt-2">Gift Code</a>
        <p className="text-muted text-center mt-2">
          <small>By placing order, you agree to the Store Terms and Conditions</small>
        </p>
      </div>
    </div>
  );
}

export default OrderSummary;