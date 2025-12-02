import React, { useState } from 'react';

function ShippingMethod({ onShippingChange }) {
  const [selectedShipping, setSelectedShipping] = useState('ground');
  
  const shippingCosts = {
    ground: 19.60,
    nextDay: 42.60
  };

  const handleShippingChange = (e) => {
    const value = e.target.value;
    setSelectedShipping(value);
    
    // Pass the shipping cost to parent component
    if (onShippingChange) {
      onShippingChange(value, shippingCosts[value]);
    }
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">Shipping</h5>
        <div className="form-check">
          <input 
            className="form-check-input" 
            type="radio" 
            name="shipping" 
            id="ground" 
            value="ground" 
            checked={selectedShipping === 'ground'}
            onChange={handleShippingChange}
          />
          <label className="form-check-label" htmlFor="ground">
            UPS Ground (Business Day) <span className="float-end">${shippingCosts.ground.toFixed(2)}</span>
          </label>
        </div>
        <div className="form-check">
          <input 
            className="form-check-input" 
            type="radio" 
            name="shipping" 
            id="nextDay" 
            value="nextDay"
            checked={selectedShipping === 'nextDay'}
            onChange={handleShippingChange}
          />
          <label className="form-check-label" htmlFor="nextDay">
            UPS Next Business Day Air (Order by 12pm MT) <span className="float-end">${shippingCosts.nextDay.toFixed(2)}</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default ShippingMethod;