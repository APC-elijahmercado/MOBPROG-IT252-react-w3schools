import React, { useState, useRef, forwardRef } from 'react';

// 1. forwardRef wrapper for direct DOM input access
const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.65rem',
      marginBottom: '1rem',
      borderRadius: '6px',
      border: '1px solid #ccc',
    }}
  />
));

CustomInput.displayName = 'CustomInput';

const ContactForm = () => {
  // 2. Form state and ref initialization
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email',
  });
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);

  // 3. Unified change and submit handlers.
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // 4. Form inputs: text, select, radio, textarea, and checkbox
  return (
    <div style={{ maxWidth: '540px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '0.5rem' }}>Connect with Me (Makati / Hybrid)</h2>
      <p style={{ marginBottom: '1.25rem', opacity: 0.85 }}>
        Looking for a 2nd-year SoCIT student for OJT or project collaboration? Send a message below.
      </p>

      {submitted && (
        <div style={{ padding: '1rem', background: '#d4edda', color: '#155724', borderRadius: '6px', marginBottom: '1rem' }}>
          Salamat, <strong>{formData.name}</strong>! Your <strong>{formData.inquiryType}</strong> inquiry has been logged via {formData.contactMethod}.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <button
          type="button"
          onClick={() => nameInputRef.current?.focus()}
          style={{ marginBottom: '0.75rem', padding: '0.35rem 0.75rem', borderRadius: '4px', border: '1px solid #888' }}
        >
          Quick Focus: Name Field
        </button>

        <CustomInput
          ref={nameInputRef}
          type="text"
          name="name"
          placeholder="Recruiter / Classmate Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="inquiryType" style={{ display: 'block', marginBottom: '0.35rem', fontWeight: '600' }}>
            Purpose:
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #ccc' }}
          >
            <option value="Internship">OJT / Internship Opportunity (Makati CBD)</option>
            <option value="Collab">APC Hackathon / Org Collab</option>
            <option value="Freelance">Freelance Web Project</option>
          </select>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <span style={{ fontWeight: '600', marginRight: '1rem' }}>Preferred Reply:</span>
          <label style={{ marginRight: '1rem' }}>
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={formData.contactMethod === 'Email'}
              onChange={handleChange}
            />{' '}
            Email
          </label>
          <label>
            <input
              type="radio"
              name="contactMethod"
              value="LinkedIn"
              checked={formData.contactMethod === 'LinkedIn'}
              onChange={handleChange}
            />{' '}
            LinkedIn
          </label>
        </div>

        <textarea
          name="message"
          rows="4"
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #ccc', marginBottom: '1rem' }}
        />

        <div style={{ marginBottom: '1.25rem' }}>
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />{' '}
            Send me a copy of your APC Resume (PDF)
          </label>
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;