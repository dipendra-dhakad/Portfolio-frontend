// frontend/src/pages/About.jsx
import React from "react";  
const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">About Me</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-700 mb-4">
          I'm a passionate MERN Stack Developer with 6 months of professional
          experience at Mansharp Technologies Pvt Ltd. I specialize in building
          responsive and dynamic web applications using React, Node.js, Express,
          and MongoDB.
        </p>
        <p className="text-gray-700">
          My journey in web development started with a strong foundation in
          Computer Science, and I've since worked on various projects including
          educational portals, e-commerce websites, and AI-powered applications.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Education</h2>

        <div className="mb-4">
          <h3 className="font-medium text-lg">
            Bachelor of Technology – Computer Science and Information Technology
          </h3>
          <p className="text-gray-600">
            2020-2024 | Institute of Engineering and Science, IPS Academy,
            Indore
          </p>
          <p className="text-gray-600">CGPA: 7.54</p>
        </div>

        <div className="mb-4">
          <h3 className="font-medium text-lg">
            Higher Secondary School (Class XII) – Science
          </h3>
          <p className="text-gray-600">
            2019-2020 | Dalauda Public School, Dalauda
          </p>
          <p className="text-gray-600">Percentage: 60%</p>
        </div>

        <div>
          <h3 className="font-medium text-lg">
            High School (Class X) – MP Board
          </h3>
          <p className="text-gray-600">
            2017-2018 | Dalauda Public School, Dalauda
          </p>
          <p className="text-gray-600">Percentage: 90%</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          Certifications & Achievements
        </h2>

        <ul className="list-disc pl-5 space-y-2">
          <li>Project Management Fundamentals (IBM)</li>
          <li>
            Lead a team in the National Level Hackathon (KRIYETA, 2023) at
            Acropolis Institute of Technology & Research, Indore
          </li>
          <li>
            Lead a team in an Inter-College Project Competition (UDAAN 2024),
            where the team was awarded the runner-up position
          </li>
          <li>
            Served as the captain of the school cricket team, demonstrating
            leadership and teamwork skills
          </li>
        </ul>
      </div>
    </div>
  );
};

export default About;
