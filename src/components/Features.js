import React, { useState } from "react";
import "./Features.css";

const services = [
  
  {
    title: 'Electrical Installation & Repair',
    text: 'Expert electrical wiring, fitting, and troubleshooting for homes and offices.',
    img: process.env.PUBLIC_URL + '/services/Electrical Installation and Repair.jpeg'
  },
  {
    title: 'Plumbing Maintenance',
    text: 'Reliable leak repair, drainage, bathroom and kitchen plumbing services.',
    img: process.env.PUBLIC_URL + '/services/Plumbing and Maintenance.jpeg'
  },
  {
    title: 'AC & HVAC Systems',
    text: 'Annual servicing, duct cleaning, and emergency AC repair by professionals.',
    img: process.env.PUBLIC_URL + '/services/download (3).jpeg'
  },
  {
    title: 'Painting & Renovation',
    text: 'Interior and exterior painting with quality finish and on-time delivery.',
    img: process.env.PUBLIC_URL + '/services/Painting and Renovation.jpeg'
  },
  {
    title: 'Gypsum & Ceiling Works',
    text: 'False ceilings, gypsum partitions, and decorative ceiling installations.',
    img: process.env.PUBLIC_URL + '/services/Gypsum and Ceiling Works.jpeg'
  },
  {
    title: 'General Maintenance',
    text: 'Full property care and routine checkups for homes, shops, and offices.',
    img: process.env.PUBLIC_URL + '/services/General Maintenance.jpeg'
  }
];

function Features() {
  const [showAll, setShowAll] = useState(false);

  // Show only first 3 if not expanded
  const visibleServices = showAll ? services : services.slice(0, 3);

  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-sub">
          Comprehensive technical solutions for homes, offices, and businesses.
        </p>

        <div className="feature-grid">
          {visibleServices.map((service, i) => (
            <div className="card" key={i}>
              <img src={service.img} alt={service.title} className="card-img" />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>

        {/* Button to toggle more/less */}
        <div className="more-btn-container">
          {!showAll ? (
            <button className="more-btn" onClick={() => setShowAll(true)}>
              + {services.length - 3} More
            </button>
          ) : (
            <button className="more-btn" onClick={() => setShowAll(false)}>
              Show Less
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Features;
