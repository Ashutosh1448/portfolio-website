import { personalDetails } from '../../data/portfolioData';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Hello! I'm <strong>{personalDetails.name}</strong>, a computer science student specializing in
                            <strong> Artificial Intelligence and Machine Learning</strong>. I have a strong foundation in Java, Python, and full-stack development.
                        </p>
                        <p>
                            My journey involves exploring the depths of AI models, optimizing algorithms, and building user-centric web applications.
                            I enjoy solving complex problems using Data Structures and Algorithms and am always eager to learn new technologies.
                        </p>
                        <p>
                            When I'm not coding, I'm likely researching the latest trends in AI or working on my next big project.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
