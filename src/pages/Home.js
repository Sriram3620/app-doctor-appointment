import React, { useEffect, useState } from 'react';
import DoctorCard from '../components/DoctorCard';

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
  setLoading(true);
  fetch('/doctors.json')
    .then(res => res.json())
    .then(data => {
      setDoctors(data);
      setLoading(false);
    });
}, []);


  useEffect(() => {
    fetch('/doctors.json')
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="hero">
  <div className="hero-content">
    <h1>Your Health, Our Priority</h1>
    <p>Book appointments with top doctors in just a few clicks.</p>
  </div>
  <img
    src="https://graphicsfamily.com/wp-content/uploads/edd/2022/04/Social-Media-Banner-Design-for-Health-and-Medical-Promotion-scaled.jpg"
    alt="Healthcare Banner"
    className="hero-img"
  />
</div>

      <input
        type="text"
        placeholder="Search doctors..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      {loading ? (
  <div className="loader-container">
    <div className="spinner"></div>
    <p>Loading doctors...</p>
  </div>
            ) : (
            <>
            <div className="doctor-list">
                    {filteredDoctors.map((doctor) => (
                    <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                </div>
                </>
            )
                }

                
                </div>
  );
}

export default Home;
