import React, { useState, useEffect } from 'react';
import './JusticeTrack.css';

function JusticeTrack() {
  const [personalID, setPersonalID] = useState('');
  const [criminalRecords, setCriminalRecords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    message: ''
  });

  const testimonials = [
    {
      image: '/images/testimonial1.png',
      text: 'This service helped me clear my background in no time!',
      name: 'John Doe',
      rating: 5
    },
    {
      image: '/images/testimonial2.jpg',
      text: 'Efficient and reliable, highly recommend!',
      name: 'Jane Smith',
      rating: 4
    },
    {
      image: '/images/testimonial3.jpg',
      text: 'A seamless experience from start to finish.',
      name: 'Robert Johnson',
      rating: 5
    },
    {
      image: '/images/testimonial4.jpg',
      text: 'Great service with quick results.',
      name: 'Emily Davis',
      rating: 4
    },
    {
      image: '/images/testimonial5.jpg',
      text: 'Helped me get the information I needed fast.',
      name: 'Michael Brown',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNextTestimonial();
    }, 5000); // Slide every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [testimonials.length]);

  const handleNextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isLegitimateOrganization = () => {
    const approvedOrganizations = ['govAgency1', 'govAgency2', 'govAgency3'];
    const requestingOrganization = 'govAgency1';
    return approvedOrganizations.includes(requestingOrganization);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isLegitimateOrganization()) {
      setError('Unauthorized access detected. Full force of legal justice will be brought upon you.');
      return;
    }

    setLoading(true);
    setError('');

    fetchCriminalRecords(personalID)
      .then((records) => {
        setCriminalRecords(records);
      })
      .catch(() => {
        setError('Failed to fetch records. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchCriminalRecords = async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (id === '12345') {
          resolve([
            { caseID: '001', offense: 'Theft', date: '2021-01-01' },
            { caseID: '002', offense: 'Fraud', date: '2022-02-02' },
          ]);
        } else {
          resolve([]);
        }
      }, 1000);
    });
  };

  const handleScrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    console.log('Contact Info:', contactInfo);
    setContactInfo({ name: '', email: '', message: '' });
  };

  return (
    <div className="justice-track">
      <header className="banner">
        <img src="/images/new-banner.jpg.jpeg" alt="Justice Banner" className="banner-image" />
        <nav className="navigation">
          <a href="#services-section" onClick={() => handleScrollToSection('services-section')} className="nav-link">Services</a>
          <a href="#about-us-section" onClick={() => handleScrollToSection('about-us-section')} className="nav-link">About Us</a>
          <a href="#testimonials-section" onClick={() => handleScrollToSection('testimonials-section')} className="nav-link">Testimonials</a>
          <a href="#teams-section" onClick={() => handleScrollToSection('teams-section')} className="nav-link">Teams</a>
          <a href="#contact-section" onClick={() => handleScrollToSection('contact-section')} className="nav-link">Contact</a>
        </nav>
      </header>

      <section id="services-section" className="services-section">
        <h2 className="services-title">Our Services</h2>
        <div className="services-grid">
          <div className="service-item">
            <img src="/images/Services1.jpeg" alt="Service 1" className="service-image" />
            <p className="service-description">Comprehensive criminal record searches</p>
          </div>
          <div className="service-item">
            <img src="/images/Services2.jpeg" alt="Service 2" className="service-image" />
            <p className="service-description">Detailed case analysis for legal teams</p>
          </div>
          <div className="service-item">
            <img src="/images/Services3.jpeg" alt="Service 3" className="service-image" />
            <p className="service-description">Expert consultation on legal disputes</p>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="search-form">
        <label htmlFor="personalID" className="form-label">Justice Tracking:</label>
        <input
          type="text"
          id="personalID"
          value={personalID}
          onChange={(e) => setPersonalID(e.target.value)}
          required
          className="form-input"
        />
        <button type="submit" className="submit-button">Search Records</button>
      </form>

      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      {criminalRecords && (
        <div className="records">
          <h2 className="records-title">Criminal Records</h2>
          <img src="/images/court.jpg.jpg" alt="Court Room" className="court-image" />
          {criminalRecords.length > 0 ? (
            <ul className="records-list">
              {criminalRecords.map((record) => (
                <li key={record.caseID} className="record-item">
                  <strong>Offense:</strong> {record.offense} <br />
                  <strong>Date:</strong> {record.date}
                </li>
              ))}
            </ul>
          ) : (
            <p>No criminal records found.</p>
          )}
        </div>
      )}

      <section id="about-us-section" className="about-us-section">
        <div className="about-us-content">
          <img src="/images/aboutus.jpeg" alt="About Us" className="about-us-image" />
          <div className="about-us-text">
            <h2>About Us</h2>
            <p>
              <strong>
              We specialize in comprehensive criminal record searches, detailed case analysis, and expert consultations
              designed for legal professionals and organizations. Our primary goal is to assist you by providing accurate and timely information that is essential for navigating legal disputes.
              We pride ourselves on our commitment to quality and precision. Every report we produce is meticulously 
              researched and crafted to ensure that you receive reliable information that you can trust. This dedication to excellence equips you with the necessary tools to tackle even the most intricate legal challenges effectively.
              Trust us as your partner in achieving successful outcomes in your legal endeavors. With our comprehensive approach and unwavering support, you can confidently navigate the complexities of the legal system and focus on what matters most—delivering justice for your clients.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section id="testimonials-section" className="testimonials-section">
        <h2 className="testimonials-title">What Our Clients Say</h2>
        <div className="testimonial-container">
          <button className="testimonial-button prev" onClick={handlePrevTestimonial}>&lt;</button>
          
          <div className="testimonial-slider" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-slide">
                <img src={testimonial.image} alt={testimonial.name} className="testimonial-image" />
                <div className="testimonial-content">
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <p className="testimonial-name">{testimonial.name}</p>
                  <p className="testimonial-rating">
                    {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button className="testimonial-button next" onClick={handleNextTestimonial}>&gt;</button>
        </div>
      </section>

      <section id="teams-section" className="teams-section">
        <h2 className="teams-title">Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src="/images/Teams-1.jpeg" alt="Team Member 1" className="team-image" />
            <p className="team-name">Ananya Tyagi</p>
            <p className="team-description">Specializes in forensic analysis.</p>
          </div>
          <div className="team-member">
            <img src="/images/Teams-2.jpeg" alt="Team Member 2" className="team-image" />
            <p className="team-name">Anay Agarwal</p>
            <p className="team-description">Expert in criminal investigations.</p>
          </div>
          <div className="team-member">
            <img src="/images/Teams-3.jpeg" alt="Team Member 3" className="team-image" />
            <p className="team-name">Arpit Baliyan</p>
            <p className="team-description">Skilled in legal defense and prosecution.</p>
          </div>
          <div className="team-member">
            <img src="/images/Teams-4.jpg" alt="Team Member 4" className="team-image" />
            <p className="team-name">Sargam Arora</p>
            <p className="team-description">Specializes in cybercrime investigation.</p>
          </div>
        </div>
      </section>

      <section id="contact-section" className="contact-section">
        <h2 className="contact-title">Contact Us for Queries</h2>
        <form onSubmit={handleContactSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name:</label>
            <input
              type="text"
              id="name"
              value={contactInfo.name}
              onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              type="email"
              id="email"
              value={contactInfo.email}
              onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message:</label>
            <textarea
              id="message"
              value={contactInfo.message}
              onChange={(e) => setContactInfo({ ...contactInfo, message: e.target.value })}
              required
              className="form-textarea"
            />
          </div>
          <button type="submit" className="contact-button">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default JusticeTrack;
