import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      company: "Tata Consultaney Services (Munvel Business Solutions Pvt. Ltd.)",
      role: "FullStack Developer",
      date: "June 2024 - Present | Bengaluru, India",
      points: [
        "Designed and developed a centralized Product Information Management (PIM) application using React.js, Node.js, and Express.js to manage product data across multiple eCommerce platforms.",
        "Built modules for product creation, inventory management, category management, bulk product uploads using CSV/Excel/ZIP files, and image processing.",
        "Integrated Shopify Admin APIs for automated product synchronization, inventory updates, and catalog publishing.",
        "Implemented JWT authentication, role-based access control, responsive dashboards, advanced search and AWS S3-based image storage while following Agile development practices.",
        "Collaborated with team members to deliver scalable and user-friendly web solutions.",
      ],
    },
    {
      company: "VinsInfo Pvt. Ltd",
      role: "Associate Software Developer",
      date: "July 2022 - May 2024 | Chennai, India",
      points: [
        "Developed custom PHP-based backend APIs delivering dynamic and secure data handling.",
        "Created front-end interfaces using HTML, CSS, jQuery, and Vue.js.",
        "Built private BigCommerce applications supporting B2B workflows, including customer login and salesperson mapping.",
        "Designed dynamic and editable home page widgets for BigCommerce themes.",
        "Implemented email notification systems using SMTP based on user and system events.",
        "Participated in requirements gathering, analysis, and deployment phases.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Experience
      </h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Vertical timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-500/30"></div>

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            className={`mb-12 flex flex-col md:flex-row items-center ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Connector Dot */}
            <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white shadow-md border-4 border-white dark:border-gray-900 md:mx-4">
              <span className="text-lg font-bold">
                {index + 1}
              </span>
            </div>

            {/* Card */}
            <motion.div
              className="relative bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 md:w-5/12"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3 className="text-xl font-bold mb-1">
                {exp.company} — {exp.role}
              </h3>
              <p className="text-sm text-gray-500 mb-3">{exp.date}</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}

        {/* Education Section */}
        <motion.div
          className="flex flex-col items-center mt-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-green-600 text-white shadow-md border-4 border-white dark:border-gray-900 mb-4">
            🎓
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 md:w-6/12 text-center">
            <h3 className="text-xl font-bold mb-1">Education</h3>
            <p className="text-sm text-gray-500">
              BE., (Computer Science and Engineering) — Alpha College of
              Engineering, Chennai | 2018 - 2022
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
