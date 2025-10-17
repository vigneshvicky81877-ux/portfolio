import React, { useState, useEffect, useRef } from "react";

// Example background images for cards
const cardBackgrounds = [
  "/23226.jpg",
  "/12245.jpg",
  "/12335.jpg",
  "/12345.jpg",
  "/12445.jpg",
  "/13621.jpg",
];

const cards = [
  {
    title: "Quick learner, always exploring new technologies.",
  },
  {
    title: "Passionate about building scalable and responsive web applications.",
    // description: "PHP, MySQL, WordPress, API integrations",
  },
  {
    title: "Strong problem-solving and debugging skills.",
    // description: "BigCommerce customization, custom apps, widgets",
  },
  {
    title: "Collaborative team player with excellent communication.",
    // description: "Agile workflow, team projects, client solutions",
  },
  {
    title: "Always aiming to improve code quality and workflow efficiency.",
    // description: "Agile workflow, team projects, client solutions",
  },
   {
    title: "Adaptable, efficient, and goal-oriented in fast-paced environments.",
    // description: "Agile workflow, team projects, client solutions",
  },
];

export default function About() {
  const [activeCard, setActiveCard] = useState(0);
  const cardContainerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % cards.length);
    }, 3000); // Show each card for 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="py-10 px-4 md:px-16 bg-gray-50 dark:bg-gray-900 flex flex-col justify-center"
      style={{ minHeight: "100vh" }} // Make About section fill the viewport
    >
      <div className="md:flex md:items-center md:justify-between md:min-h-[400px]">
        {/* About Text */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">About Me</h2>

          <p className="text-gray-700 dark:text-gray-300 max-w-3xl leading-relaxed mb-4">
            I'm Vignesh Perumal, a passionate Software Developer with nearly 3 years of experience in web development and eCommerce platform customization. I specialize in building responsive, user-friendly web applications using React.js, WordPress, and PHP, with strong hands-on experience in BigCommerce, including custom app development, widget creation, and API integrations.
          </p>
          <p className="text-gray-700 dark:text-gray-300 max-w-3xl leading-relaxed mb-4">
            Throughout my career, I've worked on end-to-end development — from crafting interactive front-end interfaces with HTML, CSS/SCSS, JavaScript, jQuery and Vue.js, to developing secure and scalable back-end systems using PHP and SQL. I take pride in creating efficient, maintainable code and solutions that improve performance and user experience.
          </p>
          <p className="text-gray-700 dark:text-gray-300 max-w-3xl leading-relaxed mb-10">
            I thrive in fast-paced, collaborative environments where I can continuously learn, solve real-world problems, and deliver measurable value to clients and teams. My goal is to grow as a full-stack developer while contributing to impactful, scalable digital solutions.
          </p>
        </div>

        {/* Card Display */}
        <div
          ref={cardContainerRef}
          className="md:w-1/2 flex justify-center items-center relative h-80 md:h-96 overflow-hidden"
        >
          {cards.map((card, index) => (
            <div
              key={index}
              className={`absolute h-full bg-cover bg-center text-white shadow-xl flex flex-col justify-center items-center p-6 text-center transition-transform duration-700 ease-in-out`}
              style={{
                width: cardContainerRef.current
                  ? `${cardContainerRef.current.clientWidth * 0.9}px`
                  : "100%", // fallback
                borderRadius: "50px 50px 50px 50px / 20px 20px 20px 20px",
                backgroundImage: `url(${cardBackgrounds[index]})`,
                transform:
                  index === activeCard
                    ? "translateX(0) scale(1)"
                    : "translateX(100%) scale(0.9)",
                opacity: index === activeCard ? 1 : 0,
                zIndex: index === activeCard ? 10 : 1,
              }}
            >
              <h3 className="text-lg md:text-xl font-semibold mb-2 drop-shadow-lg">
                {card.title}
              </h3>
              {/* <p className="text-sm md:text-base drop-shadow-md">{card.description}</p> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
