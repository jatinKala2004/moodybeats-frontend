'use client';

import React, { useState } from 'react';

export default function FAQPage() {
  const faqs = [
    {
      q: 'What is MoodyBeats?',
      a: 'MoodyBeats is a mood-based music player that lets you browse and play music by selecting your current mood.'
    },
    {
      q: 'How does mood selection work?',
      a: 'You choose your mood manually, and the app shows you a curated playlist for that mood.'
    },
    {
      q: 'Do I need an account?',
      a: 'You can listen to some music without an account, but creating an account lets you save playlists, like songs, and use Smart Shuffle.'
    },
    {
      q: 'What is Smart Shuffle?',
      a: 'Smart Shuffle lets you build a custom queue of songs and shuffle them in a smart way, avoiding recently played tracks.'
    },
    {
      q: 'What do I get with Premium?',
      a: 'Premium users can add unlimited songs to playlists and Smart Shuffle. Free users are limited to 20 songs per playlist/queue. (No offline mode, ad-free, or high-quality audio features.)'
    },
    {
      q: 'Is there offline listening?',
      a: 'No, offline listening is not currently supported.'
    },
    {
      q: 'Is my data safe?',
      a: 'Passwords are securely hashed, and your data is not shared with third parties.'
    },
    {
      q: 'How do I contact support?',
      a: 'Use the Contact Us page to send us a message.'
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <main className="min-h-screen flex flex-col items-center justify-start py-12 px-4" style={{ background: '#232323', opacity: 1, position: 'relative', zIndex: 1 }}>
      <h1 className="text-4xl font-bold text-white mb-8">Frequently Asked Questions</h1>
      <div className="w-full max-w-2xl mx-auto space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-[#404040] rounded-lg bg-[#232323]">
            <button
              className="w-full text-left px-6 py-4 text-lg font-semibold text-white focus:outline-none flex justify-between items-center"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              {faq.q}
              <span className="ml-4 text-2xl">{openIndex === idx ? '−' : '+'}</span>
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-4 text-gray-300 animate-fadeIn">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
