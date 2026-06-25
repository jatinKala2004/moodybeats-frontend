'use client';

import React from 'react';

export default function ContactPage({
  contactForm,
  contactSubmitting,
  contactSubmitted,
  contactSuccess,
  contactError,
  handleContactInputChange,
  handleContactSubmit
}) {
  return (
    <main>
      <div className="flex flex-col items-center justify-center h-full rounded-lg p-8 text-white w-full max-w-xl mx-auto mb-[100px] md:mb-0" style={{ background: '#232323', opacity: 1, position: 'relative', zIndex: 1 }}>
        <h2 className="text-4xl font-extrabold text-white mb-4">Contact Us</h2>
        <p className="text-lg text-neutral-400 max-w-2xl text-center mb-2">We'd love to hear from you! Please fill out the form below and our team will get back to you as soon as possible.</p>
        <p className="text-base text-neutral-400 max-w-2xl text-center mb-6">Whether you have feedback, questions, or partnership ideas, your message matters to us.</p>
        {contactSubmitted ? (
          <div className="flex flex-col items-center justify-center py-12">
            <span className="text-3xl mb-4">🎉</span>
            <h3 className="text-2xl font-bold mb-2 text-green-400">Thank you for reaching out!</h3>
            <p className="text-neutral-300 text-center">We've received your message and will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="w-full flex flex-col gap-4 mt-2 rounded-xl p-6 shadow-lg" style={{ background: '#111', position: 'relative', zIndex: 2 }}>
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold mb-1">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={contactForm.name}
                onChange={handleContactInputChange}
                className="w-full rounded-lg px-4 py-2 bg-[#181818] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your Name"
                disabled={contactSubmitting}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold mb-1">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={contactForm.email}
                onChange={handleContactInputChange}
                className="w-full rounded-lg px-4 py-2 bg-[#181818] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@email.com"
                disabled={contactSubmitting}
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold mb-1">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={contactForm.message}
                onChange={handleContactInputChange}
                className="w-full rounded-lg px-4 py-2 bg-[#181818] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type your message here..."
                disabled={contactSubmitting}
              />
            </div>
            <button
              type="submit"
              className={`mt-2 w-full py-3 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg bg-gradient-to-r from-blue-500 to-blue-800 text-white hover:from-blue-600 hover:to-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${contactSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}
              disabled={contactSubmitting}
            >
              {contactSubmitting ? 'Submitting...' : 'Send Message'}
            </button>
          </form>
        )}
        {contactSuccess && (
          <div className="text-green-400 text-center mb-4">{contactSuccess}</div>
        )}
        {contactError && (
          <div className="text-red-400 text-center mb-4">{contactError}</div>
        )}
      </div>
    </main>
  );
}
