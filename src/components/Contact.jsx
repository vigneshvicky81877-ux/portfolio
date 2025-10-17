import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Open default mail client with prefilled email
    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
    window.location.href = `mailto:vigneshvicky81877@gmail.com?subject=${subject}&body=${body}`;

    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-16 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center">
        Contact
      </h2>

      <div className="grid md:grid-cols-2 gap-8 items-center px-4 md:px-16">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 border rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full p-3 border rounded h-32 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button className="px-5 py-2 bg-blue-600 text-white rounded hover:opacity-90 transition">
            Send Message
          </button>
        </form>

        {/* Google Map with Floating, Rotate, Hover Scale, Creative Border */}
        <div className="w-full h-96 md:h-[400px] rounded-xl overflow-hidden shadow-lg animate-float-rotate hover:scale-105 transition-transform duration-500 border-4 border-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.165824448438!2d80.18282207482307!3d13.061180690745962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267cd1baf4d21%3A0x1fa2c9f9e7f9b71c!2sNo%3A%202%2F7%2C%206th%20Street%2C%20Dhanalakshmi%20Nagar%2C%20Maduravoyal%2C%20Chennai%20-%2095%2C%20India!5e0!3m2!1sen!2sin!4v1697572000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
