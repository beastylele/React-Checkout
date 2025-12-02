import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import ContactInfo from './components/ContactInfo';
import ShippingDetails from './components/ShippingDetails';
import ShippingMethod from './components/ShippingMethod';
import PaymentMethod from './components/PaymentMethod';
import OrderSummary from './components/OrderSummary';

function App() {
  const [shippingCost, setShippingCost] = useState(19.60);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleShippingChange = (method, cost) => {
    setShippingCost(cost);
  };

  // Handle form submission
  const handleSubmit = () => {
    setShowConfirmation(true);
  };

  // If showing confirmation, display order confirmation
  if (showConfirmation) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <h2 className="text-success">Order Confirmation</h2>
          <p className="lead">Thank you for your order!</p>
          <p>Your order has been placed successfully.</p>
          <button 
            className="btn btn-secondary me-2" 
            onClick={() => setShowConfirmation(false)}
          >
            Back to Checkout
          </button>
          <button className="btn btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-7">
          <h2>Checkout</h2>
          
          {/* Contact Information Component */}
          <ContactInfo />
          
          {/* Shipping Details Component */}
          <ShippingDetails />
          
          {/* Shipping Method Component */}
          <ShippingMethod onShippingChange={handleShippingChange} />
          
          {/* Payment Method Component */}
          <PaymentMethod />
        </div>
        
        <div className="col-md-5">
          {/* Order Summary Component */}
          <OrderSummary shippingCost={shippingCost} onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}

export default App;