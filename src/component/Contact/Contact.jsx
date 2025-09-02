import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "0206b1ab-6d29-4225-a4f1-8083478ca649");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully ✅");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message || "Something went wrong ❌");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setResult("Network error. Please try again later.");
    }
  };

  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send Us a Message <img src={msg_icon} alt="" /></h3>
        <p>
          Feel free to reach out through our contact form or find our contact information below. 
          Your feedback, questions, and suggestions are important to us as we strive to provide exceptional 
          service to our university community.
        </p>
        <ul>
          <li><img src={mail_icon} alt="Email" />ijobawayawaya@gmail.com</li>
          <li><img src={phone_icon} alt="Phone" />09161730362</li>
          <li><img src={location_icon} alt="Location" />29 Ikeja GRA, Lagos, Nigeria</li>
        </ul>
      </div>

      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name='name' placeholder='Enter your name' required />
          <label>Phone Number</label>
          <input type="tel" name='phone' placeholder='Enter your mobile number' required />
          <label>Write your message here</label>
          <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
          <button type='submit' className='btn dark-btn'>
            Submit now <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact

