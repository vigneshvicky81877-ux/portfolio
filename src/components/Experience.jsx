import React from 'react'

export default function Experience() {
  return (
    <section id="experience" className="py-16">
      <h2 className="text-3xl md:text-4xl font-semibold mb-8">Experience</h2>

      {/* KM Digi Commerce */}
      <div className="mb-10">
        <h3 className="text-xl font-bold">KM Digi Commerce — Software Developer</h3>
        <p className="text-sm text-gray-500 mb-2">Oct 2024 - Jun 2025 | Chennai, India</p>
        <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
          <li>Developed responsive web applications using React.js ensuring cross-device compatibility.</li>
          <li>Customized WordPress themes and integrated plugins to enhance website functionality.</li>
          <li>Built reusable UI components using React.js for better maintainability and performance.</li>
          <li>Optimized website performance for SEO and speed enhancements.</li>
          <li>Collaborated with team members to deliver scalable and user-friendly web solutions.</li>
        </ul>
      </div>

      {/* VinsInfo Pvt. Ltd */}
      <div className="mb-10">
        <h3 className="text-xl font-bold">VinsInfo Pvt. Ltd — Associate Software Developer</h3>
        <p className="text-sm text-gray-500 mb-2">July 2022 - May 2024 | Chennai, India</p>
        <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
          <li>Developed custom PHP-based backend APIs delivering dynamic and secure data handling.</li>
          <li>Created front-end interfaces using HTML, CSS, jQuery, and Vue.js.</li>
          <li>Built private BigCommerce applications supporting B2B workflows, including customer login and salesperson mapping.</li>
          <li>Designed dynamic and editable home page widgets for BigCommerce themes.</li>
          <li>Implemented email notification systems using SMTP based on user and system events.</li>
          <li>Participated in requirements gathering, analysis, and deployment phases.</li>
        </ul>
      </div>

      {/* Education */}
      <div>
        <h3 className="text-xl font-bold">Education</h3>
        <p className="text-sm text-gray-500">Class XII — Bharathi Matriculation Higher Secondary School, Chennai | 2018</p>
      </div>
    </section>
  )
}
