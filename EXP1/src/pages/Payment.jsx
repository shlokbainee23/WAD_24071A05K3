import { useState } from 'react';
import '../styles/forms.css';

function Payment() {
  const [form, setForm] = useState({
    cardHolder: '',
    cardNumber: '',
    cvv: '',
    expiry: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.cardHolder.trim()) {
      alert('Please enter card holder name.');
      return;
    }

    const cardDigits = form.cardNumber.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cardDigits)) {
      alert('Card number must be 16 digits.');
      return;
    }

    if (!/^\d{3}$/.test(form.cvv)) {
      alert('CVV must be 3 digits.');
      return;
    }

    if (!form.expiry) {
      alert('Please enter expiry date.');
      return;
    }

    const [year, month] = form.expiry.split('-').map(Number);
    const expiryEnd = new Date(year, month, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (expiryEnd < today) {
      alert('Card has expired. Please use a valid expiry date.');
      return;
    }

    alert('Payment successful! Thank you, ' + form.cardHolder + '.');
    setForm({ cardHolder: '', cardNumber: '', cvv: '', expiry: '' });
  };

  return (
    <div className="page form-page">
      <div className="form-card">
        <h1>Payment</h1>
        <form onSubmit={handleSubmit} className="simple-form">
          <div className="form-group">
            <label htmlFor="cardHolder">Card Holder Name</label>
            <input
              type="text"
              id="cardHolder"
              name="cardHolder"
              value={form.cardHolder}
              onChange={handleChange}
              placeholder="Name on card"
            />
          </div>
          <div className="form-group">
            <label htmlFor="cardNumber">Card Number</label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              value={form.cardNumber}
              onChange={handleChange}
              placeholder="16 digit card number"
              maxLength="16"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                type="password"
                id="cvv"
                name="cvv"
                value={form.cvv}
                onChange={handleChange}
                placeholder="123"
                maxLength="3"
              />
            </div>
            <div className="form-group">
              <label htmlFor="expiry">Expiry Date</label>
              <input
                type="month"
                id="expiry"
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Payment;
