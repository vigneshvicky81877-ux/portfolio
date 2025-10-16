import React from 'react'

const projects = [
  {
    title: 'BigCommerce Product Migration Tool',
    description:
      'Automated product migration from CSV to BigCommerce using PHP. Handles images, variants and categories. Improved migration speed and reduced manual errors.',
    tech: ['PHP', 'BigCommerce', 'CSV'],
    live: '#', // replace with live link
    github: '#', // replace with GitHub link
  },
  {
    title: 'B2B Customer Mapping App',
    description:
      'Custom application for login and salesperson assignment using PHP and PostgreSQL. Improved sales workflows and reporting.',
    tech: ['PHP', 'PostgreSQL', 'BigCommerce'],
    live: '#',
    github: '#',
  },
  {
    title: 'Custom BigCommerce Widgets',
    description:
      'Developed dynamic, editable home page widgets for BigCommerce themes to allow marketing teams to update content without developer intervention.',
    tech: ['Stencil', 'JavaScript', 'HTML', 'CSS'],
    live: '#',
    github: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <h2 className="text-3xl md:text-4xl font-semibold mb-8">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="border rounded hover:shadow transition overflow-hidden">
            <div className="p-4">
              <h3 className="font-bold text-lg">{p.title}</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 border rounded">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Live
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
