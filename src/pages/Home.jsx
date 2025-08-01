import React from "react";
import profile from "../assets/photo.jpg"
// import profile from "../assets/profile.jpg"c:\Users\dhaka\Downloads\LexpertAI Logo 2.jpg

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <div className="w-full md:w-1/3">
          <div className="bg-gray-200 rounded-full overflow-hidden w-64 h-64 mx-auto">
            <img
              src={profile}
              alt="Dipendra Dhakad"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="w-full md:w-2/3">
          <h1 className="text-4xl font-bold mb-4">Dipendra Dhakad</h1>
          <h2 className="text-2xl text-indigo-600 font-semibold mb-4">
            MERN Stack Developer
          </h2>

          <p className="text-lg mb-6">
            Self-motivated Software Developer with 6 months of professional
            experience at Mansharp Technologies Pvt Ltd. Passionate about
            delivering innovation, knowledge and determination for
            organizational growth while committing to excellence in performance.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:dipdhakad@gmail.com"
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
              dipdhakad01@gmail.com
            </a>

            <a
              href="tel:7566378530"
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                ></path>
              </svg>
              7566378530
            </a>

            <span className="flex items-center gap-2 text-gray-700">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Indore, MP
            </span>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 border-b pb-2">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">
              Programming Languages
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> C++
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> JavaScript
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Web Technologies</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> HTML, CSS
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> React.js, Redux
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> Axios, Bootstrap
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> Tailwind CSS
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Other Tools</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> Git, GitHub
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> VS Code
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Course Work</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> Data Structures &
                Algorithms
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">✧</span> Object Oriented
                Programming
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 border-b pb-2">Experience</h2>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-1">MERN Stack Developer</h3>
          <p className="text-gray-600 mb-2">
            Mansharp Technologies Pvt Ltd (6 months)
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Developed the frontend for Government Women's Polytechnic College,
              Sehore website (https://gwpcs.org/) with responsive UI and dynamic
              content management through admin panel
            </li>
            <li>
              Created Monu Electronics e-commerce website
              (https://www.monuelectronics.com/)
            </li>
            <li>
              Worked on AI-powered law management system
              (https://kanoon.manasvitech.in/)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
