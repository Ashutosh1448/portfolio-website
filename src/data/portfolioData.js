import { FaJava, FaPython, FaJs, FaReact, FaNodeJs, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiHtml5, SiCss3 } from 'react-icons/si';

export const personalDetails = {
    name: "Ashutosh Agrawal",
    role: "AI / ML Engineer | Java Developer | Full-Stack Learner",
    email: "ashutoshagrawal1448@gmail.com",
    phone: "+91 9425145676",
    address: "India",
    resume: "https://drive.google.com/file/d/1s8Bl6U0FsXopb-XmZOmBGzdJRvM5M66c/view?usp=drive_link",
    intro: "I am a 3rd-year B.Tech AIML student passionate about building intelligent systems and scalable web applications.",
    socialLinks: {
        github: "https://github.com/Ashutosh1448",
        linkedin: "https://www.linkedin.com/in/ashutosh-agrawal-b90a9a296",
        instagram: "https://instagram.com/"
    },
    img: null // will be replaced or set to "/profile.jpg" if in public
};

export const education = [
    {
        degree: "B.Tech in Artificial Intelligence & Machine Learning",
        institution: "Oriental College of Technology",
        year: "2023 - 2027", // Assuming 3rd year now
        desc: "Focusing on Machine Learning, Algorithms, and System Design."
    },
    {
        degree: "Higher Secondary (12th Grade)",
        institution: "Angels Abode Public School, Tikamgarh",
        year: "2023",
        desc: "Stream: PCM | Board: CBSE"
    },
    {
        degree: "Secondary (10th Grade)",
        institution: "Pushpa English Medium School, Tikamgarh",
        year: "2021",
        desc: "Board: CBSE"
    }
];

export const skills = [
    { name: "Java", icon: FaJava, level: "Advanced" },
    { name: "Python", icon: FaPython, level: "Advanced" },
    { name: "JavaScript", icon: FaJs, level: "Intermediate" },
    { name: "React", icon: FaReact, level: "Intermediate" },
    { name: "Node.js", icon: FaNodeJs, level: "Intermediate" },
    { name: "MongoDB", icon: SiMongodb, level: "Intermediate" },
    { name: "SQL", icon: FaDatabase, level: "Intermediate" },
    { name: "Git", icon: FaGitAlt, level: "Intermediate" },
];

export const projects = [
    {
        title: "AI-Based Crop Recommendation System",
        description: "ML model trained on soil and weather data to predict the best crop. Features a dashboard with charts and analytics.",
        stack: ["Python", "Flask/Django", "React", "ML"],
        github: "#"
    },
    {
        title: "Portfolio Website",
        description: "Modern personal portfolio website with dark/light mode and smooth animations.",
        stack: ["React", "Vanilla CSS", "Vite"],
        github: "#"
    },
    {
        title: "Java + DSA Practice",
        description: "Collection of solved problems and mini-projects demonstrating core concepts.",
        stack: ["Java"],
        github: "#"
    },
    {
        title: "MERN Stack Mini Apps",
        description: "Various small applications built while learning the MERN stack.",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        github: "#"
    }
];
