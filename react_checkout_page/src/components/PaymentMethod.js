import React, { useState } from 'react';

function PaymentMethod() {
  // State for card information
  const [cardInfo, setCardInfo] = useState({
    cardNumber: '',
    expirationDate: '',
    securityCode: ''
  });

  // State for validation
  const [cardValidation, setCardValidation] = useState({
    cardNumber: true,
    expirationDate: true,
    securityCode: true
  });

  // Card validation 
  const validateCardNumber = (value) => {
    const cleanValue = value.replace(/\s/g, '');
    return /^\d{13,19}$/.test(cleanValue) || value === '';
  };

  const validateExpirationDate = (value) => {
    return /^(0[1-9]|1[0-2])\/\d{2}$/.test(value) || value === '';
  };

  const validateSecurityCode = (value) => {
    return /^\d{3,4}$/.test(value) || value === '';
  };

  // Handle card number change with formatting
  const handleCardNumberChange = (e) => {
    let value = e.target.value;
    value = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
    
    if (value.length <= 23) { 
      setCardInfo(prev => ({
        ...prev,
        cardNumber: value
      }));
      
      setCardValidation(prev => ({
        ...prev,
        cardNumber: validateCardNumber(value)
      }));
    }
  };

  // Handle expiration date change with formatting
  const handleExpirationDateChange = (e) => {
    let value = e.target.value;
    value = value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    if (value.length <= 5) {
      setCardInfo(prev => ({
        ...prev,
        expirationDate: value
      }));
      
      setCardValidation(prev => ({
        ...prev,
        expirationDate: validateExpirationDate(value)
      }));
    }
  };

  // Handle security code change
  const handleSecurityCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); 
    
    if (value.length <= 4) {
      setCardInfo(prev => ({
        ...prev,
        securityCode: value
      }));
      
      setCardValidation(prev => ({
        ...prev,
        securityCode: validateSecurityCode(value)
      }));
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Payment Method</h5>
        <p>All transactions are secure and encrypted.</p>
        <div className="accordion" id="paymentAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="cardHeading">
              <button 
                className="accordion-button" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#cardCollapse" 
                aria-expanded="true" 
                aria-controls="cardCollapse"
              >
                Card
              </button>
            </h2>
            <div 
              id="cardCollapse" 
              className="accordion-collapse collapse show" 
              aria-labelledby="cardHeading" 
              data-bs-parent="#paymentAccordion"
            >
              <div className="accordion-body">
                <div className="mb-3">
                  <label htmlFor="card-number" className="form-label">Card Number</label>
                  <input 
                    type="text" 
                    className={`form-control ${!cardValidation.cardNumber ? 'invalid-input' : ''}`}
                    id="card-number" 
                    placeholder="1234 5678 9012 3456"
                    value={cardInfo.cardNumber}
                    onChange={handleCardNumberChange}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="expiration-date" className="form-label">Expiration Date</label>
                    <input 
                      type="text" 
                      className={`form-control ${!cardValidation.expirationDate ? 'invalid-input' : ''}`}
                      id="expiration-date" 
                      placeholder="MM/YY"
                      value={cardInfo.expirationDate}
                      onChange={handleExpirationDateChange}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="security-code" className="form-label">Security Code</label>
                    <input 
                      type="text" 
                      className={`form-control ${!cardValidation.securityCode ? 'invalid-input' : ''}`}
                      id="security-code" 
                      placeholder="123"
                      value={cardInfo.securityCode}
                      onChange={handleSecurityCodeChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethod;