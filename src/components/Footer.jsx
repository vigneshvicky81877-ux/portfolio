import React from 'react'

export default function Footer() {
  return (
    <footer className="py-8 text-center text-gray-500 dark:text-gray-400">
      © {new Date().getFullYear()} Vignesh Perumal. Built with React & Tailwind.
    </footer>
  )
}
