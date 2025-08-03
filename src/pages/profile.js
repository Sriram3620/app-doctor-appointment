import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AppointmentForm from '../components/AppointmentForm';

function Profile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    fetch('/doctors.json')
      .then(res => res.json())
      .then(data => {
        const doc = data.find((d) => d.id === parseInt(id));
        setDoctor(doc);
      });
  }, [id]);

  if (!doctor) return <p>Loading...</p>;

  return (
    <div className="container">
      <img src={doctor.image} alt={doctor.name} className="profile-img" />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p>{doctor.bio}</p>
      <p><strong>Status:</strong> {doctor.available ? 'Available' : 'Unavailable'}</p>

      {doctor.available && <AppointmentForm doctorName={doctor.name} />}
    </div>
  );
}

export default Profile;
