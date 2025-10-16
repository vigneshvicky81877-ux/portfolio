import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // You can integrate EmailJS or an API here
    alert('Thanks! I will get back to you soon.')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="py-16">
      <h2 className="text-3xl md:text-4xl font-semibold mb-8">Contact</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded"
          />
          <textarea
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full p-3 border rounded h-32"
          ></textarea>
          <button className="px-5 py-2 bg-blue-600 text-white rounded hover:opacity-90 transition">
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="space-y-3 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Email:</strong> vigneshvicky81877@gmail.com
          </p>
          <p>
            <strong>GitHub:</strong>{' '}
            <a href="GitHub.url" target="_blank" rel="noreferrer" className="underline hover:text-blue-600">
              GitHub.url
            </a>
          </p>
          <p>
            <strong>LinkedIn:</strong>{' '}
            <a
              href="https://www.linkedin.com/in/vignesh-p-764a27221?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BWkbHFY6wSempB0NvSPfAAA%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-blue-600"
            >
              Vignesh Perumal
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
