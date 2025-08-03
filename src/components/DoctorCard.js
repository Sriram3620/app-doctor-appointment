import React from 'react';
import { useNavigate } from 'react-router-dom';

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/doctor/${doctor.id}`)}>
      <img src={doctor.image} alt={doctor.name} />
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p>Status: <span style={{ color: doctor.available ? 'green' : 'red' }}>{doctor.available ? 'Available' : 'Unavailable'}</span></p>
    </div>
  );
}

export default DoctorCard;
