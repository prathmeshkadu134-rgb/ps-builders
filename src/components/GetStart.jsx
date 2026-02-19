import React, { useState } from 'react'
import './GetStart.css'

const GetStart = () => {
  // State to track if the form is visible
  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => {
    setShowForm(!showForm);
  };

  return (
    <section className='Start'>
        <div className="start-container">
            <span className='first-span'>Get Started With Homzy</span><br/>
            <span className='second-span'>
              Subscribe and find super attractive price quotes from us <br/>
              Find your residence soon
            </span><br/>
            
            {/* Button triggers the toggle function */}
            <button onClick={toggleForm}>Get Started</button>
        </div>

        {/* The Enquiry Form Modal */}
        {showForm && (
          <div className="modal-overlay">
            <div className="enquiry-form">
              <button className="close-btn" onClick={toggleForm}>&times;</button>
              <h2>Enquiry Form</h2>
              <form>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <textarea placeholder="Your Message"></textarea>
                <button type="submit" className="submit-btn">Send Enquiry</button>
              </form>
            </div>
          </div>
        )}
    </section>
  )
}

export default GetStart