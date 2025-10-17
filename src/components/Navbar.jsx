import React from 'react'
import { Link } from 'react-scroll'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function Navbar({ dark, setDark }) {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-gray-800/60 border-b dark:border-gray-700">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo / Name */}
        <div className="font-bold text-lg">Vignesh | Portfolio</div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="home" smooth className="cursor-pointer hover:text-blue-600">
            Home
          </Link>
          <Link to="about" smooth className="cursor-pointer hover:text-blue-600">
            About
          </Link>
          <Link to="skills" smooth className="cursor-pointer hover:text-blue-600">
            Skills
          </Link>
          <Link to="experience" smooth className="cursor-pointer hover:text-blue-600">
            Experience
          </Link>
          <Link to="projects" smooth className="cursor-pointer hover:text-blue-600">
            Projects
          </Link>
          <Link to="contact" smooth className="cursor-pointer hover:text-blue-600">
            Contact
          </Link>
        </div>

        {/* Email Button + Dark Mode Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="mailto:vigneshvicky81877@gmail.com"
            className="hidden md:inline-block px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Email
          </a>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded border hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </nav>
  )
}
