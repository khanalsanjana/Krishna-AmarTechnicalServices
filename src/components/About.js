
import React from 'react';
import './About.css';


function About() {
  return (
    <div id="about" className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>Delivering Reliable Technical Services with Excellence</p>
      </section>

      {/* Company Overview */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          <strong>Krishna & Amar Technical Services L.L.C</strong> is a trusted Dubai-based 
          company specializing in electrical, plumbing, HVAC, painting, renovation, 
          and general maintenance services. 
          We combine technical expertise with a customer-first approach, 
          ensuring reliable solutions for both residential and commercial clients.
        </p>

        {/* Mission */}
        <h2>Our Mission</h2>
        <p>
          To provide high-quality, affordable, and timely technical services 
          that bring comfort, safety, and efficiency to our clients’ spaces. 
          We aim to build long-term relationships based on trust and satisfaction.
        </p>

        {/* Values */}
        <h2>Our Core Values</h2>
        <ul className="values-list">
          <li><strong>Reliability:</strong> Always on time, always professional.</li>
          <li><strong>Quality:</strong> Using the best practices and materials for lasting results.</li>
          <li><strong>Customer Focus:</strong> Your comfort and satisfaction come first.</li>
          <li><strong>Integrity:</strong> Honest pricing and transparent communication.</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
