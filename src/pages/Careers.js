import React from 'react';
import './Careers.css';

const Careers = () => {
  const jobOpenings = [
    {
      id: 1,
      title: 'Delivery Driver',
      type: 'Full-time',
      location: 'Delhi',
      description: 'Join our delivery team and be the face of OnMyPlate to our customers.'
    },
    {
      id: 2,
      title: 'Customer Support',
      type: 'Full-time',
      location: 'Remote',
      description: 'Help our customers have the best experience with our service.'
    },
    {
      id: 3,
      title: 'Frontend Developer',
      type: 'Full-time',
      location: 'Bangalore',
      description: 'Build amazing user experiences for our web and mobile platforms.'
    },
    {
      id: 4,
      title: 'Restaurant Partner Manager',
      type: 'Full-time',
      location: 'Mumbai',
      description: 'Help onboard and manage relationships with our restaurant partners.'
    }
  ];

  return (
    <div className="careers">
      <div className="container">
        <div className="page-header">
          <h1>Join Our Team</h1>
          <p>Help us deliver happiness, one meal at a time</p>
        </div>

        <div className="careers-intro">
          <h2>Why Work With Us?</h2>
          <p>
            At OnMyPlate, we're building more than just a food delivery service. 
            We're creating experiences that bring people together through great food. 
            Join us in our mission to make food delivery better for everyone.
          </p>
        </div>

        <div className="benefits">
          <h2>What We Offer</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">💰</div>
              <h3>Competitive Pay</h3>
              <p>Great compensation with performance bonuses</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🏠</div>
              <h3>Flexible Work</h3>
              <p>Remote and flexible working options</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🎯</div>
              <h3>Growth Opportunities</h3>
              <p>Clear career paths and development programs</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🍕</div>
              <h3>Food Benefits</h3>
              <p>Discounted meals and food allowances</p>
            </div>
          </div>
        </div>

        <div className="job-openings">
          <h2>Current Openings</h2>
          <div className="jobs-grid">
            {jobOpenings.map(job => (
              <div key={job.id} className="job-card">
                <h3>{job.title}</h3>
                <div className="job-meta">
                  <span className="job-type">{job.type}</span>
                  <span className="job-location">{job.location}</span>
                </div>
                <p className="job-description">{job.description}</p>
                <button className="btn btn-primary">Apply Now</button>
              </div>
            ))}
          </div>
        </div>

        <div className="cta-section">
          <h2>Don't see the perfect role?</h2>
          <p>We're always looking for talented people. Send us your resume!</p>
          <button className="btn btn-secondary">Send General Application</button>
        </div>
      </div>
    </div>
  );
};

export default Careers;