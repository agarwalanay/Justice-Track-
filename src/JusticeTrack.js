import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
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

  // Form modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [verificationForm, setVerificationForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    dob: '',
    permanentAddress: '',
    idProof: '',
    selfDeclaration: false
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

  const formatExcelDate = (value) => {
    if (typeof value === 'number') {
      const utcDays = Math.floor(value - 25569);
      const date = new Date(utcDays * 86400 * 1000);
      return date.toISOString().split('T')[0];
    }
    return String(value ?? '');
  };

  const fetchCriminalRecords = async (id) => {
    const response = await fetch('/Petty_Crime_Records_With_Personal_ID.xlsx');
    if (!response.ok) {
      throw new Error('Failed to load Excel file');
    }

    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const sheet = workbook.Sheets['Records'];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

    const query = id.trim();

    return rows
      .filter((row) => String(row['Personal ID']).trim() === query)
      .map((row) => ({
        personalID: String(row['Personal ID']),
        caseID: String(row['Case ID']),
        firstName: row['First Name'],
        lastName: row['Last Name'],
        offense: row['Offense'],
        date: formatExcelDate(row['Date']),
        fineINR: row['Fine (INR)'],
        status: row['Status'],
      }));
  };

  const handleScrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    console.log('Contact Info:', contactInfo);
    setContactInfo({ name: '', email: '', message: '' });
  };

  const handleOpenForm = (event) => {
    event.preventDefault();
    setIsFormOpen(true);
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
          <a href="#form-modal" onClick={handleOpenForm} className="nav-link">Form</a>
        </nav>
      </header>

      {isFormOpen && (
        <div
          className="form-modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px'
          }}
        >
          <div
            className="form-modal-card"
            style={{
              backgroundColor: '#fff',
              color: '#111',
              width: '100%',
              maxWidth: '540px',
              maxHeight: '90vh',
              overflowY: 'auto',
              borderRadius: '8px',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ margin: 0 }}>Verification Form</h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                style={{ cursor: 'pointer', padding: '4px 10px' }}
              >
                ✕
              </button>
            </div>

            <form
              action="https://formsubmit.co/YOUR_EMAIL@gmail.com"
              method="POST"
              target="_blank"
              className="verification-form"
            >
              <input
                type="hidden"
                name="_subject"
                value={`JusticeTrack Verification Form - ${verificationForm.firstName} ${verificationForm.lastName}`}
              />
              <input type="hidden" name="_captcha" value="false" />

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-firstName" className="form-label">First Name:</label>
                <input
                  type="text"
                  id="vf-firstName"
                  name="First Name"
                  value={verificationForm.firstName}
                  onChange={(e) => setVerificationForm({ ...verificationForm, firstName: e.target.value })}
                  required
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-lastName" className="form-label">Last Name:</label>
                <input
                  type="text"
                  id="vf-lastName"
                  name="Last Name"
                  value={verificationForm.lastName}
                  onChange={(e) => setVerificationForm({ ...verificationForm, lastName: e.target.value })}
                  required
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-age" className="form-label">Age:</label>
                <input
                  type="number"
                  id="vf-age"
                  name="Age"
                  min="1"
                  max="150"
                  value={verificationForm.age}
                  onChange={(e) => setVerificationForm({ ...verificationForm, age: e.target.value })}
                  required
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-dob" className="form-label">Date of Birth (DOB):</label>
                <input
                  type="date"
                  id="vf-dob"
                  name="Date of Birth"
                  value={verificationForm.dob}
                  onChange={(e) => setVerificationForm({ ...verificationForm, dob: e.target.value })}
                  required
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-address" className="form-label">Permanent Address (Will Verify):</label>
                <textarea
                  id="vf-address"
                  name="Permanent Address (Will Verify)"
                  value={verificationForm.permanentAddress}
                  onChange={(e) => setVerificationForm({ ...verificationForm, permanentAddress: e.target.value })}
                  required
                  className="form-textarea"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label htmlFor="vf-idProof" className="form-label">ID Proof (Type & Number):</label>
                <input
                  type="text"
                  id="vf-idProof"
                  name="ID Proof"
                  placeholder="e.g., Passport / National ID / License Number"
                  value={verificationForm.idProof}
                  onChange={(e) => setVerificationForm({ ...verificationForm, idProof: e.target.value })}
                  required
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label htmlFor="vf-declaration" style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    id="vf-declaration"
                    name="Self Declaration"
                    value="Agreed (Will Verify)"
                    checked={verificationForm.selfDeclaration}
                    onChange={(e) => setVerificationForm({ ...verificationForm, selfDeclaration: e.target.checked })}
                    required
                  />
                  <span>
                    <strong>Self Declaration:</strong> I declare that the details provided above are true and accurate, and I understand that information will be verified.
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  style={{ padding: '8px 14px', cursor: 'pointer' }}
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="submit-button"
                  style={{ padding: '8px 16px', cursor: 'pointer' }}
                >
                  Submit Form
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
                  <strong>Personal ID:</strong> {record.personalID} <br />
                  <strong>Case ID:</strong> {record.caseID} <br />
                  <strong>Name:</strong> {record.firstName} {record.lastName} <br />
                  <strong>Offense:</strong> {record.offense} <br />
                  <strong>Date:</strong> {record.date} <br />
                  <strong>Fine (INR):</strong> {record.fineINR} <br />
                  <strong>Status:</strong> {record.status}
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
            <img src="/images/Teams-3.jpeg" alt="Team Member 3" className="team-image" />
            <p className="team-name">Arpit Baliyan</p>
            <p className="team-description">Skilled in legal defense and prosecution.</p>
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