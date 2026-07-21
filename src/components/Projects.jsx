import React from "react";
import { motion } from "framer-motion";

// Placeholder images for each project (replace with real screenshots)
import bigcommerceImg from '../assets/migration.png';
import b2bImg from "../assets/mapping.png";
import pimImg from "../assets/pim.jpg";
import widgetsImg from "../assets/widgets.png";
import skucorpImg from "../assets/skucorp.jpg";
import psylliumImg from "../assets/psylliumlab.png";

const projects = [
  {
  title: "PIM Product Management System",
  description:
    "Built a full-stack Product Information Management (PIM) system for managing and synchronizing Shopify products. Supports bulk CSV/Excel/ZIP uploads, product image management, and advanced search with secure authentication.",
  tech: [
    "React.js",
    "Node.js",
    "Express.js",
    "Shopify API",
    "PoatgreSQL",
    "AWS S3",
    "JWT"
  ],
  image: pimImg,
  live: null,
  github: null,
},
  {
    title: "BigCommerce Product Migration Tool",
    description:
      "Automated product migration from CSV to BigCommerce using PHP. Handles images, variants and categories. Improved migration speed and reduced manual errors.",
    tech: ["PHP", "BigCommerce", "CSV"],
    image: bigcommerceImg,
    live: null,
    github: null,
  },
  {
    title: "B2B Customer Mapping App",
    description:
      "Custom application for login and salesperson assignment using PHP and PostgreSQL. Improved sales workflows and reporting.",
    tech: ["PHP", "PostgreSQL", "BigCommerce"],
    image: b2bImg,
    live: null,
    github: null,
  },
  {
    title: "Custom BigCommerce Widgets",
    description:
      "Developed dynamic, editable home page widgets for BigCommerce themes to allow marketing teams to update content without developer intervention.",
    tech: ["Stencil", "JavaScript","jQuery", "HTML", "CSS"],
    image: widgetsImg,
    live: null,
    github: null,
  },
  {
    title: "SKU Corp Website",
    description:
      "Built a modern, responsive WordPress website for SKU Corp. Focused on easy content management, SEO optimization, and client-friendly design.",
    tech: ["WordPress","JavaScript", "PHP", "HTML", "CSS"],
    image: skucorpImg,
    live: "https://skucorp.com/",
    github: null,
  },
  {
    title: "Psyllium Labs Website",
    description:
      "Developed a WordPress site for Psyllium Labs with emphasis on responsive design, SEO, and user-friendly content management.",
    tech: ["WordPress","JavaScript", "PHP", "HTML", "CSS"],
    image: psylliumImg,
    live: "https://psylliumlabs.com/",
    github: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-white dark:bg-gray-800"
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0px 15px 30px rgba(59,130,246,0.2), 0px 10px 10px rgba(59,130,246,0.1)",
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            {/* Project Image */}
            <img
              src={p.image}
              alt={p.title}
              className={`w-full object-cover ${
                p.title.includes("Website") ? "h-30" : "h-48"
              }`}
            />

            {/* Card Content */}
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                {p.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-3">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 border rounded bg-gray-100 dark:bg-gray-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Live button only for WordPress projects */}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Live
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}