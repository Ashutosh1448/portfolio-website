import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { personalDetails } from '../../data/portfolioData';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("sending");

        emailjs.sendForm(
            'service_cstf4qd',
            'template_74wepzq',
            form.current,
            'U-CWHhFYczkf8Zdjd'
        )
            .then((result) => {
                console.log(result.text);
                setStatus("success");
                alert("Thank you! Your message has been sent.");
                e.target.reset();
            }, (error) => {
                console.log(error.text);
                setStatus("error");
                alert("Oops! Something went wrong. Please try again.");
            });
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Let's Talk</h3>
                        <p>I'm open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>

                        <div className="info-item">
                            <FaEnvelope className="icon" />
                            <span>{personalDetails.email}</span>
                        </div>
                        <div className="info-item">
                            <FaPhone className="icon" />
                            <span>{personalDetails.phone}</span>
                        </div>
                        <div className="info-item">
                            <FaMapMarkerAlt className="icon" />
                            <span>{personalDetails.address || "India"}</span>
                        </div>

                        <div className="social-links">
                            <a href={personalDetails.socialLinks.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                            <a href={personalDetails.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                        </div>
                    </div>

                    <form ref={form} className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input type="text" name="name" placeholder="Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" name="email" placeholder="Email" required />
                        </div>
                        <div className="form-group">
                            <input type="text" name="subject" placeholder="Subject" required />
                        </div>
                        <div className="form-group">
                            <textarea name="message" placeholder="Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
