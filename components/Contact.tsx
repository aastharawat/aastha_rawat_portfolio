"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:rawataastha25@gmail.com?subject=Message from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
          <span className="text-cyan-600">Get In</span> Touch
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
            <div className="space-y-4">
              <a href="mailto:rawataastha25@gmail.com" className="flex items-center gap-3 text-cyan-700 hover:text-cyan-900 transition group font-medium">
                <span className="text-2xl group-hover:scale-125 transition">✉️</span>
                <span>rawataastha25@gmail.com</span>
              </a>
              <a href="tel:+919557505625" className="flex items-center gap-3 text-cyan-700 hover:text-cyan-900 transition group font-medium">
                <span className="text-2xl group-hover:scale-125 transition">📞</span>
                <span>+91-9557505625</span>
              </a>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-2xl">📍</span>
                <span>Gurgaon, India</span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center hover:bg-cyan-200 transition text-xl">
                🐙
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center hover:bg-cyan-200 transition text-xl">
                💼
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center hover:bg-cyan-200 transition text-xl">
                𝕏
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg focus:border-cyan-500 focus:outline-none text-cyan-900 placeholder-cyan-500 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg focus:border-cyan-500 focus:outline-none text-cyan-900 placeholder-cyan-500 transition"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg focus:border-cyan-500 focus:outline-none text-cyan-900 placeholder-cyan-500 transition"
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
