import { education } from '../../data/portfolioData';
import './Education.css';

const Education = () => {
    return (
        <section id="education" className="section education-section">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className="education-list">
                    {education.map((edu, index) => (
                        <div key={index} className="education-card">
                            <div className="education-header">
                                <h3>{edu.degree}</h3>
                                <span className="education-year">{edu.year}</span>
                            </div>
                            <h4>{edu.institution}</h4>
                            <p>{edu.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
