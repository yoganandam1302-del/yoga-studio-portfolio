import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="projects-title" style={{ marginBottom: '20px' }}>Initiate Protocol: Contact</h2>
        <p style={{ textAlign: 'center', marginBottom: '40px', opacity: 0.8 }}>
          Interested in collaborating or have a question? Send a transmission through the secure form below.
        </p>
        
        <form className="contact-form" action="YOUR_FORMSPREE_ENDPOINT_HERE" method="POST">
          <div className="form-group">
            <label htmlFor="name">IDENTIFIER (Name)</label>
            <input type="text" id="name" name="name" required placeholder="Enter your name..." />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">COMMS LINK (Email)</label>
            <input type="email" id="email" name="email" required placeholder="Enter your email address..." />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">TRANSMISSION (Message)</label>
            <textarea id="message" name="message" rows="5" required placeholder="Type your message here..."></textarea>
          </div>
          
          <button type="submit" className="submit-btn">SEND TRANSMISSION</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
