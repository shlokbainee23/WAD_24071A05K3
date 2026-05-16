import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/forms.css';

const destinations = [
  'Goa, India',
  'Manali, India',
  'Jaipur, India',
  'Rishikesh, India',
  'Jim Corbett, India',
  'Kerala, India',
  'Jaisalmer, India',
  'Ooty, India',
];

function Booking() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    destination: '',
    people: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert('Please enter your name.');
      return;
    }

    if (!form.destination) {
      alert('Please select a destination.');
      return;
    }

    const peopleCount = Number(form.people);
    if (!form.people || peopleCount < 1) {
      alert('Number of people must be at least 1.');
      return;
    }

    if (!form.date) {
      alert('Please select a travel date.');
      return;
    }

    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      alert('Travel date cannot be in the past.');
      return;
    }

    alert(
      'Booking saved!\nName: ' +
        form.name +
        '\nDestination: ' +
        form.destination +
        '\nPeople: ' +
        peopleCount +
        '\nDate: ' +
        form.date
    );
    navigate('/payment');
  };

  return (
    <div className="page form-page">
      <div className="form-card">
        <h1>Book Your Tour</h1>
        <form onSubmit={handleSubmit} className="simple-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="destination">Destination</label>
            <select
              id="destination"
              name="destination"
              value={form.destination}
              onChange={handleChange}
            >
              <option value="">Select destination</option>
              {destinations.map((place) => (
                <option key={place} value={place}>
                  {place}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="people">Number of People</label>
            <input
              type="number"
              id="people"
              name="people"
              min="1"
              value={form.people}
              onChange={handleChange}
              placeholder="e.g. 2"
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
