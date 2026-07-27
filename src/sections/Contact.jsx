import React, { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'UI/UX & Web Engineering',
    budget: '$5k - $10k',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    // Simulate async API call
    setTimeout(() => {
      setSubmitting(false);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. Our lead engineer will reply within 24 hours.'
      });
      setFormData({
        name: '',
        email: '',
        service: 'UI/UX & Web Engineering',
        budget: '$5k - $10k',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          badge="Get in Touch"
          title="Let's Build Something Peak"
          subtitle="Have a project in mind or need a technical strategy consultation? Reach out below."
        />

        <div className="contact-grid">
          {/* Info Card */}
          <div className="contact-info-card">
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Project Inquiries</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                We work with founders and enterprise leaders worldwide. Tell us about your vision.
              </p>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <div className="info-details">
                <h4>Direct Email</h4>
                <p>contact@northpeakdigital.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaClock />
              </div>
              <div className="info-details">
                <h4>Response Time</h4>
                <p>Guaranteed response within 24 business hours</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="info-details">
                <h4>Headquarters</h4>
                <p>Remote Team, CA &amp; Remote Global Team</p>
              </div>
            </div>

            <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Prefer a direct calendar booking?
              </p>
              <a
                href="#contact"
                style={{ color: 'var(--accent-primary)', fontWeight: '600', fontSize: '0.92rem' }}
              >
                Schedule a 30-Min Strategy Call &rarr;
              </a>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {status.message && (
              <div className={`form-status ${status.type}`} role="alert">
                {status.message}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Sarah Jenkins"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="sarah@company.com"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Required Capability</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="form-select"
              >
                <option value="UI/UX & Web Engineering">UI/UX &amp; Web Engineering</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Cloud & Performance Audit">Cloud &amp; Performance Audit</option>
                <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                <option value="Retainer & Enterprise Design">Retainer &amp; Enterprise Support</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Project Overview *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project goals, timeline, and key features..."
                required
                className="form-textarea"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={FaPaperPlane}
              style={{ width: '100%' }}
              ariaLabel="Send message to NorthPeak Digital"
            >
              {submitting ? 'Sending Request...' : 'Send Project Brief'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
