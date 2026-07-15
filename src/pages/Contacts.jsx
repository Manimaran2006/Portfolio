import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Contacts.css";
  import Resume from "../images/Manimaran_resume.pdf";

function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("✅ Message sent successfully!");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const openResume = () => {
    window.open("/Manimaran_resume.pdf", "_blank");
  };

  return (
    <>
      <Navbar />

      <section className="contact-section">
        <div className="container">

          <div className="section-header">
            <h2>Get In Touch</h2>
            <p>
              I'm always open to discussing new opportunities and interesting projects.
              Let's create something amazing together!
            </p>
          </div>

          <div className="contact-content">

            {/* FORM */}
            <div className="contact-form">
              <h3>Send me a message</h3>

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="something ..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

                <button type="submit">Send Message ✉️</button>
              </form>

              {msg && <div className="form-message">{msg}</div>}
            </div>

            {/* INFO */}
            <div className="contact-info">
              <h3>Contact Information</h3>

              <ul>
                <li><strong>Email:</strong> manimaran04600@gmail.com</li>
                <li><strong>Phone:</strong> +91 81109 30736</li>
                <li><strong>Location:</strong> Coimbatore, Tamil Nadu</li>
              </ul>

              <h3>Let's Connect</h3>
              <div className="social-links">
                <a href="https://github.com/Manimaran2006" target="_blank" rel="noreferrer">
                  <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub"/>
                </a>
                <a href="https://www.linkedin.com/in/manimaran07" target="_blank" rel="noreferrer">
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn"/>
                </a>
                <a href="https://www.instagram.com/maa_ran__07/" target="_blank" rel="noreferrer">
                  <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram"/>
                </a>
              </div>

              <div className="resume-download">
                <h3>Resume</h3>
                <p>Get a detailed overview of my skills, experience, and achievements.</p>
                <a className="resume-btn" href={Resume} target="_blank" rel="noreferrer" download="Manimaran_resume">Download Resume</a>
                {/* <button onClick={openResume}>View Resume</button> */}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;