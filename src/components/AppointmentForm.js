import React, { useState } from 'react';
import './AppointmentForm.css'; // new styles

function AppointmentForm({ doctorName }) {
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.datetime) {
      alert('Please fill in all fields');
      return;
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm({ name: '', email: '', datetime: '' });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        <h3>Book Appointment with {doctorName}</h3>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="datetime-local"
          name="datetime"
          value={form.datetime}
          onChange={handleChange}
        />
        <button type="submit">Book Now</button>
      </form>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
              alt="success"
              className="success-icon"
            />
            <h2>Appointment Booked!</h2>
            <p>We’ve booked your appointment with <strong>{doctorName}</strong>.</p>
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default AppointmentForm;
