import React, { useState } from 'react';

function ShippingDetails() {
  // State for shipping address
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });

  // State for billing address
  const [billingAddress, setBillingAddress] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });

  // State for same address checkbox 
  const [sameAddress, setSameAddress] = useState(true);

  // State for field validation
  const [fieldValidation, setFieldValidation] = useState({
    shippingName: true,
    shippingZip: true,
    billingName: true,
    billingZip: true
  });

  // Validation 
  const validateName = (value) => {
    return /^[a-zA-Z\s]*$/.test(value);
  };

  const validateZip = (value) => {
    return /^(\d{5}|\d{5}-\d{4}|)$/.test(value);
  };

  const handleShippingChange = (field, value) => {
    setShippingAddress(prev => ({
      ...prev,
      [field]: value
    }));

    // Validate name and zip fields
    if (field === 'name') {
      setFieldValidation(prev => ({
        ...prev,
        shippingName: validateName(value)
      }));
    } else if (field === 'zip') {
      setFieldValidation(prev => ({
        ...prev,
        shippingZip: validateZip(value)
      }));
    }
  };

  // Handle billing address 
  const handleBillingChange = (field, value) => {
    setBillingAddress(prev => ({
      ...prev,
      [field]: value
    }));

    if (field === 'name') {
      setFieldValidation(prev => ({
        ...prev,
        billingName: validateName(value)
      }));
    } else if (field === 'zip') {
      setFieldValidation(prev => ({
        ...prev,
        billingZip: validateZip(value)
      }));
    }
  };

  const handleSameAddressChange = (e) => {
    setSameAddress(e.target.checked);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">Shipping Details</h5>
        <div id="shipping-address-container">
          <h6 className="card-title">Shipping Address</h6>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input 
              type="text" 
              className={`form-control ${!fieldValidation.shippingName ? 'invalid-input' : ''}`}
              id="name" 
              value={shippingAddress.name}
              onChange={(e) => handleShippingChange('name', e.target.value)}
              required 
            />
          </div>
          <div className="mb-3">
            <label htmlFor="address" className="form-label">Address</label>
            <input 
              type="text" 
              className="form-control" 
              id="address" 
              value={shippingAddress.address}
              onChange={(e) => handleShippingChange('address', e.target.value)}
              required 
            />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="city" className="form-label">City</label>
              <input 
                type="text" 
                className="form-control" 
                id="city" 
                value={shippingAddress.city}
                onChange={(e) => handleShippingChange('city', e.target.value)}
                required 
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="state" className="form-label">State</label>
              <input 
                type="text" 
                className="form-control" 
                id="state" 
                value={shippingAddress.state}
                onChange={(e) => handleShippingChange('state', e.target.value)}
                required 
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="zip" className="form-label">ZIP Code</label>
              <input 
                type="text" 
                className={`form-control ${!fieldValidation.shippingZip ? 'invalid-input' : ''}`}
                id="zip" 
                value={shippingAddress.zip}
                onChange={(e) => handleShippingChange('zip', e.target.value)}
                required 
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="country" className="form-label">Country</label>
              <input 
                type="text" 
                className="form-control" 
                id="country" 
                value={shippingAddress.country}
                onChange={(e) => handleShippingChange('country', e.target.value)}
                required 
              />
            </div>
          </div>
        </div>
        
        <div className="form-check mt-2">
          <input 
            type="checkbox" 
            className="form-check-input" 
            id="sameAddress" 
            checked={sameAddress}
            onChange={handleSameAddressChange}
          />
          <label className="form-check-label" htmlFor="sameAddress">
            Billing Address same as Shipping Address
          </label>
        </div>

        {/* Billing Address Form - Show/hide based on checkbox, same as Assignment 2 */}
        {!sameAddress && (
          <div id="billing-address-form-container">
            <hr />
            <h6 className="card-title">Billing Address</h6>
            <div className="mb-3">
              <label htmlFor="billing-name" className="form-label">Name</label>
              <input 
                type="text" 
                className={`form-control ${!fieldValidation.billingName ? 'invalid-input' : ''}`}
                id="billing-name" 
                value={billingAddress.name}
                onChange={(e) => handleBillingChange('name', e.target.value)}
                required 
              />
            </div>
            <div className="mb-3">
              <label htmlFor="billing-address" className="form-label">Address</label>
              <input 
                type="text" 
                className="form-control" 
                id="billing-address" 
                value={billingAddress.address}
                onChange={(e) => handleBillingChange('address', e.target.value)}
                required 
              />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="billing-city" className="form-label">City</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="billing-city" 
                  value={billingAddress.city}
                  onChange={(e) => handleBillingChange('city', e.target.value)}
                  required 
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="billing-state" className="form-label">State</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="billing-state" 
                  value={billingAddress.state}
                  onChange={(e) => handleBillingChange('state', e.target.value)}
                  required 
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="billing-zip" className="form-label">ZIP Code</label>
                <input 
                  type="text" 
                  className={`form-control ${!fieldValidation.billingZip ? 'invalid-input' : ''}`}
                  id="billing-zip" 
                  value={billingAddress.zip}
                  onChange={(e) => handleBillingChange('zip', e.target.value)}
                  required 
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="billing-country" className="form-label">Country</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="billing-country" 
                  value={billingAddress.country}
                  onChange={(e) => handleBillingChange('country', e.target.value)}
                  required 
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShippingDetails;