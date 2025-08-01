// frontend/src/pages/Experience.jsx
import React from "react";
const experiences = [
  {
    company: "Mansharp Technologies Pvt Ltd",
    position: "MERN Stack Developer",
    duration: "6 months",
    description: [
      "Developed and maintained responsive web applications using React.js, Node.js, Express, and MongoDB",
      "Implemented admin panels for content management systems",
      "Worked on AI integration for law management systems",
      "Collaborated with cross-functional teams to deliver high-quality products",
    ],
    projects: [
      {
        name: "Government Women's Polytechnic College, Sehore",
        link: "https://gwpcs.org/",
        description:
          "Developed the frontend with responsive UI and dynamic content management through admin panel.",
      },
      {
        name: "Monu Electronics",
        link: "https://www.monuelectronics.com/",
        description:
          "Created an e-commerce website with product listings and user-friendly interface.",
      },
      {
        name: "Law Management System",
        link: "https://kanoon.manasvitech.in/",
        description:
          "Worked on AI-powered law management system for case handling and legal documentation.",
      },
    ],
  },
  {
    company: "Reflon IT Solutions",
    position: "Frontend Development Intern",
    duration: "March 2024 - May 2024",
    description: [
      "Completed a comprehensive 2-month internship focused on frontend development fundamentals",
      "Enhanced proficiency in React JS, HTML, CSS, Tailwind CSS and JavaScript",
      "Gained practical experience in responsive design and component-based architecture",
    ],
  },
];

const Experience = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">My Experience</h1>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">{exp.position}</h2>
                <h3 className="text-lg text-indigo-600">{exp.company}</h3>
              </div>
              <span className="text-gray-500">{exp.duration}</span>
            </div>

            <ul className="list-disc pl-5 mb-4 space-y-1">
              {exp.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            {exp.projects && (
              <div className="mt-4">
                <h4 className="font-medium mb-2">Key Projects:</h4>
                <div className="space-y-3">
                  {exp.projects.map((project, pIndex) => (
                    <div
                      key={pIndex}
                      className="pl-4 border-l-2 border-indigo-200"
                    >
                      <h5 className="font-medium">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:underline"
                          >
                            {project.name}
                          </a>
                        ) : (
                          project.name
                        )}
                      </h5>
                      <p className="text-gray-600 text-sm">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
