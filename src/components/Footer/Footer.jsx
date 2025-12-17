import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <p>&copy; {new Date().getFullYear()} Ashutosh Agrawal. All rights reserved.</p>
                <p>Built with React & Vanilla CSS</p>
            </div>
        </footer>
    );
};

export default Footer;
