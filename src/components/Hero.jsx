import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="min-h-[70vh] flex items-center py-16">
      <div className="w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Hi, I'm Vignesh Perumal
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
          Software Developer
        </p>
        <p className="max-w-2xl leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
          I'm a Software Developer with 2.9 years of experience in web development and
          eCommerce platform customization. Proficient in building responsive web applications
          using React.js and WordPress, with strong expertise in PHP, BigCommerce, and plugin/theme
          customization. Skilled in both front-end and back-end technologies including HTML, CSS/SCSS,
          JavaScript, jQuery, and SQL. Adept at delivering scalable, user-centric digital solutions and
          collaborating effectively with cross-functional teams to achieve business objectives.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <a
            href="/VigneshPerumal_Resume.pdf"
            download
            className="px-6 py-3 bg-blue-600 text-white rounded shadow hover:opacity-90 transition"
          >
            Download Resume
          </a>
          <a
            href="GitHub.url"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            View GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
