import React, { useState, useRef } from 'react';

const ContactForm = () => {
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    purpose: 'Project Collaboration',
    replyMethod: 'Email',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section style={{ maxWidth: '600px', padding: '2rem 0' }}>
      <h2>Connect with Me</h2>
      <p style={{ marginBottom: '1.25rem', opacity: 0.9 }}>
        Want to collaborate on a project, talk tech, or just say hi? Send a message below.
      </p>

      <button
        type="button"
        onClick={() => nameInputRef.current?.focus()}
        style={{ marginBottom: '1rem', padding: '0.4rem 0.8rem', cursor: 'pointer' }}
      >
        Quick Focus: Name Field
      </button>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          ref={nameInputRef}
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
        />

        <label htmlFor="purpose" style={{ fontWeight: 'bold' }}>
          Purpose:
        </label>
        <select
          id="purpose"
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
        >
          <option value="Project Collaboration">Project Collaboration</option>
          <option value="Study Group / Coursework">Study Group / Coursework</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontWeight: 'bold' }}>Preferred Reply:</span>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <input
              type="radio"
              name="replyMethod"
              value="Email"
              checked={formData.replyMethod === 'Email'}
              onChange={handleChange}
            />
            Email
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <input
              type="radio"
              name="replyMethod"
              value="LinkedIn"
              checked={formData.replyMethod === 'LinkedIn'}
              onChange={handleChange}
            />
            LinkedIn
          </label>
        </div>

        <textarea
          name="message"
          placeholder="Write your message here..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
        />

        <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
          Send Message
        </button>
      </form>

      {submitted && (
        <p style={{ marginTop: '1rem', color: '#2e7d32', fontWeight: 'bold' }}>
          Thanks, {formData.name}! Your message ({formData.purpose}) has been recorded.
        </p>
      )}
    </section>
  );
};

export default ContactForm;