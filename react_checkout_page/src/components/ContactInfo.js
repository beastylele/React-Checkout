import React, { useState } from 'react';

function ContactInfo() {
  // State for email value and validation
  const [email, setEmail] = useState('');
  const [emailOffers, setEmailOffers] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(true);

  // Email validation 
  const validateEmail = (value) => {
    const emailRegex = /^[a-zA-Z0-9.@]*$/;
    const isValid = emailRegex.test(value);
    setIsEmailValid(isValid);
    return isValid;
  };

  // Email input change
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handleOffersChange = (e) => {
    setEmailOffers(e.target.checked);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">Contact information</h5>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input 
            type="email" 
            className={`form-control ${!isEmailValid ? 'invalid-input' : ''}`}
            id="email" 
            placeholder="Your email address"
            value={email}
            onChange={handleEmailChange}
          />
        </div>
        <div className="form-check">
          <input 
            type="checkbox" 
            className="form-check-input" 
            id="offers"
            checked={emailOffers}
            onChange={handleOffersChange}
          />
          <label className="form-check-label" htmlFor="offers">
            Keep me up to date on news and exclusive offers
          </label>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;