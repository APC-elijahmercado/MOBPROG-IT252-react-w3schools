import React, { forwardRef, useContext, useRef, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';

// 1. Custom text input forwarding ref for focus management
const CustomTextInput = forwardRef(({ label, id, ...props }, ref) => (
  <div style={{ marginBottom: '1rem' }}>
    <label htmlFor={id} style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
      {label}
    </label>
    <input
      ref={ref}
      id={id}
      type="text"
      {...props}
      style={{
        width: '100%',
        padding: '0.6rem 0.75rem',
        borderRadius: '6px',
        border: '1px solid #666',
      }}
    />
  </div>
));

CustomTextInput.displayName = 'CustomTextInput';

// 2. Guestbook & Survey form with 1-5 star rating and clean focus management
const ContactForm = () => {
  const { state } = useContext(ThemeContext);
  const nameInputRef = useRef(null);
  const goldTextColor = state.darkMode ? '#f2a900' : '#9a6500';

  const [formData, setFormData] = useState({
    name: '',
    message: '',
    role: 'Recruiter / OJT Coordinator',
    updatesOptIn: false,
    rating: '5',
  });

  // 3. Update state immutably using spread operator
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // 4. Focus name field programmatically via useRef when clicking the label or container
  const handleFocusName = () => {
    nameInputRef.current?.focus();
  };

  // 5. Submit form with alert and without page reload
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thanks, ${formData.name || 'Guest'}! Role: ${formData.role} | Rating: ${formData.rating}/5 Stars | Updates: ${formData.updatesOptIn ? 'Yes' : 'No'}`
    );
  };

  return (
    <section className="container" style={{ maxWidth: '680px' }}>
      <p
        style={{
          color: goldTextColor,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          fontSize: '0.85rem',
        }}
      >
        Guestbook &amp; Inquiry
      </p>
      <h2 style={{ margin: '0.35rem 0 1.25rem' }}>Get in Touch</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
          color: state.darkMode ? '#f5f3ee' : '#141416',
          border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
          borderTop: '4px solid #003366',
          borderRadius: '10px',
          padding: '1.5rem',
        }}
      >
        {/* Text input via forwardRef with ref focus helper */}
        <div onClick={handleFocusName}>
          <CustomTextInput
            ref={nameInputRef}
            id="guest-name"
            label="Your Name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Select dropdown */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="guest-role" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
            Visitor Type
          </label>
          <select
            id="guest-role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px' }}
          >
            <option value="Recruiter / OJT Coordinator">Recruiter / OJT Coordinator</option>
            <option value="Fellow APC Student">Fellow APC Student</option>
            <option value="Faculty / Reviewer">Faculty / Reviewer</option>
            <option value="Visitor">Visitor</option>
          </select>
        </div>

        {/* 1 to 5 star rating radio buttons */}
        <fieldset style={{ border: 'none', marginBottom: '1rem' }}>
          <legend style={{ fontWeight: 600, marginBottom: '0.4rem' }}>
            Portfolio Rating (1 to 5 Stars)
          </legend>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {['1', '2', '3', '4', '5'].map((starValue) => {
              const numericStar = Number(starValue);
              const selectedStar = Number(formData.rating);
              const isFilled = numericStar <= selectedStar;

              return (
                <label
                  key={starValue}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer',
                    fontWeight: formData.rating === starValue ? 700 : 500,
                  }}
                >
                  <input
                    type="radio"
                    name="rating"
                    value={starValue}
                    checked={formData.rating === starValue}
                    onChange={handleChange}
                  />
                  <span style={{ color: isFilled ? goldTextColor : 'inherit', fontSize: '1.05rem' }}>
                    {isFilled ? '★' : '☆'}
                  </span>
                  <span>{starValue}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Textarea */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="guest-message" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
            Message / Guestbook Note
          </label>
          <textarea
            id="guest-message"
            name="message"
            rows="4"
            placeholder="Write a note, feedback, or message..."
            value={formData.message}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px' }}
          />
        </div>

        {/* Checkbox */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <input
            type="checkbox"
            name="updatesOptIn"
            checked={formData.updatesOptIn}
            onChange={handleChange}
          />
          <span>Send me future portfolio updates</span>
        </label>

        {/* Submit button matching unified style */}
        <button type="submit" className="btn-unified">
          Submit Guestbook
        </button>
      </form>
    </section>
  );
};

export default ContactForm;