import React from 'react'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp } from 'react-icons/fa'

const skills = [
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS / SCSS', icon: <FaCss3Alt /> },
  { name: 'JavaScript', icon: <FaJs /> },
  { name: 'React.js', icon: <FaReact /> },
  { name: 'jQuery', icon: <FaJs /> },
  { name: 'PHP', icon: <FaPhp /> },
  { name: 'WordPress', icon: <FaPhp /> },
  { name: 'BigCommerce', icon: <FaPhp /> },
  { name: 'SQL', icon: <FaJs /> },
]

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-4 p-4 border rounded hover:shadow transition"
          >
            <div className="text-2xl text-blue-600">{skill.icon}</div>
            <div className="font-semibold">{skill.name}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
