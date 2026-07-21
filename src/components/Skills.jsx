import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaWordpress,
  FaDatabase,
  FaNodeJs,
} from "react-icons/fa";
import { SiJquery, SiBigcommerce,SiExpress } from "react-icons/si";
import { motion } from "framer-motion";

const skills = [
  { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
 { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-700 dark:text-gray-300" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "jQuery", icon: <SiJquery className="text-blue-400" /> },
  { name: "SQL", icon: <FaDatabase className="text-teal-500" /> },
  { name: "PHP", icon: <FaPhp className="text-indigo-500" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS / SCSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "WordPress", icon: <FaWordpress className="text-sky-600" /> },
  { name: "BigCommerce", icon: <SiBigcommerce className="text-green-500" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
        Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl border border-gray-200 dark:border-gray-700 transition"
            whileHover={{
              scale: 1.08,
              rotate: [0, 2, -2, 0],
              boxShadow:
                "0px 10px 20px rgba(59,130,246,0.3), 0px 6px 6px rgba(59,130,246,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 250, damping: 15 }}
          >
            <div className="text-5xl mb-3 transition-transform duration-300">
              {skill.icon}
            </div>
            <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              {skill.name}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
