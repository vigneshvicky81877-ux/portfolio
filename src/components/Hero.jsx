import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[70vh] flex flex-col md:flex-row items-center justify-between gap-10 py-10"
    >
      {/* Left Side — Text Content */}
      <div className="md:w-1/2 w-full">
        <h2 className="text-4xl md:text-4xl font-extrabold italic  mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 tracking-wide">
  Hi, I'm Vignesh Perumal
</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
          Software Developer
        </p>
        <p className="max-w-2xl leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
         I'm a passionate Software Developer with hands-on experience in coding, designing, and developing responsive, user-centric web applications. I'm passionate about transforming ideas into efficient, scalable, and visually refined digital solutions. With a strong focus on code quality, performance, and user experience, I strive to deliver work that blends technical precision with creative problem-solving.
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
            href="https://github.com/vigneshvicky81877-ux" // <-- Replace with your actual GitHub profile link
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            View GitHub
          </a>
        </div>
      </div>

      {/* Right Side — Profile Image */}
      <div className="md:w-1/2 w-full flex justify-center vignes">
        <img
          src="/profile_image-1.JPG" // <-- Replace with your actual image path (e.g. /assets/profile.jpg)
          alt="Vignesh Perumal"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-lg border-4 border-blue-500"
        />
      </div>
    </section>
  );
}
