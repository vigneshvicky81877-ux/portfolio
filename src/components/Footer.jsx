import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
        {/* Copyright */}
        <p className="text-gray-700 dark:text-gray-400 text-sm md:text-base">
          © {new Date().getFullYear()} Vignesh Perumal
        </p>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-gray-700 dark:text-gray-300 text-sm md:text-base">
          <p>Email: <a href="mailto:vigneshvicky81877@gmail.com" className="underline hover:text-blue-600">vigneshvicky81877@gmail.com</a></p>

          <a
            href="https://www.linkedin.com/in/vignesh-p-764a27221/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            <FaLinkedin /> LinkedIn
          </a>

          <a
            href="https://github.com/vigneshvicky81877-ux" // <-- Replace with your actual GitHub profile link
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-gray-800 dark:hover:text-white"
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
