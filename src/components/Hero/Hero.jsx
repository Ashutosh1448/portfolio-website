import { personalDetails } from '../../data/portfolioData';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
    const { name, role, intro, socialLinks, resume } = personalDetails;

    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Hi, I'm <span className="highlight">{name}</span>
                    </h1>
                    <h2 className="hero-role">{role}</h2>
                    <p className="hero-intro">{intro}</p>

                    <div className="hero-cta">
                        <a href={resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            <FaFileDownload /> Resume
                        </a>
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                            <FaGithub /> GitHub
                        </a>
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                            <FaLinkedin /> LinkedIn
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Contact Me
                        </a>
                    </div>
                </div>

                <div className="hero-img-container">
                    <img src="/profile.jpg" alt={name} className="hero-img" onError={(e) => e.target.style.display = 'none'} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
