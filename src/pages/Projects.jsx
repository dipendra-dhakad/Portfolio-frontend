// frontend/src/pages/Projects.jsx
import React from "react";  
import gwpcs from "../assets/gwpc.png";
import monuElectronics from "../assets/monu.png";  
import law from "../assets/LexpertAI Logo 2.jpg";  
import flat from "../assets/flatRental.png";  
import course from "../assets/courseCloud.png";  


const projects = [
  {
    title: "Government Women's Polytechnic College, Sehore",
    description:
      "Developed the frontend for GWPCS website with responsive UI and dynamic content management through admin panel.",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://gwpcs.org/",
    image: gwpcs,
  },
  {
    title: "Monu Electronics",
    description:
      "Created an e-commerce website for Monu Electronics with product listings and user-friendly interface.",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://www.monuelectronics.com/",
    image: monuElectronics,
  },
  {
    title: "Law Management System",
    description:
      "Worked on AI-powered law management system for case handling and legal documentation.",
    technologies: ["React.js", "Node.js", "MongoDB", "AI Integration"],
    link: "https://kanoon.manasvitech.in/",
    image: law,
  },
  {
    title: "Course Cloud",
    description:
      "Full-stack web application enabling instructors to upload courses and students to purchase them.",
    technologies: ["MERN Stack", "RESTful APIs", "Tailwind CSS"],
    image: course,
  },
  {
    title: "Flat Rental System",
    description:
      "Full-stack flat-rental web application with admin product management and user viewing capabilities.",
    technologies: ["MERN Stack", "Authentication", "Responsive Design"],
    image: flat,
  },
];

const Projects = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">My Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="h-48 bg-gray-200 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
              <p className="text-gray-600 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center"
                >
                  Visit Website
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    ></path>
                  </svg>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
