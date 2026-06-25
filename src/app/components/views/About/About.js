'use client';

import React from 'react';

export default function AboutPage({ moodyBeatsFontSize, setCurrentPage }) {
  return (
    <main className="min-h-screen relative overflow-hidden mb-[100px] md:mb-0">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-[#4176D6] to-[#7B9685] rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-gradient-to-r from-[#C3D34B] to-[#E0B15B] rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-36 h-36 bg-gradient-to-r from-[#D86C97] to-[#B23AC7] rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-[#A05ACF] to-[#E25B3C] rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-16">
          <div className="hidden md:flex items-center justify-center mb-6">
            <h1
              className="text-3xl md:text-6xl font-bold text-white tracking-tight mr-6"
              style={{
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                lineHeight: 1.1,
                display: 'flex',
                alignItems: 'center',
                marginBottom: 0
              }}
            >
              About
            </h1>

            <div className="flex-shrink-0 flex items-center" style={{ marginTop: '4px' }}>
              <svg width="300" height="40" viewBox="0 0 900 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '-10px', position: 'relative', zIndex: 1 }}>
                <text x="0" y="90" fontFamily="Montserrat, Arial, sans-serif" fontSize={moodyBeatsFontSize} fontWeight="500" letterSpacing="8">
                  <tspan fill="#4176D6">M</tspan>
                  <tspan fill="#7B9685">o</tspan>
                  <tspan fill="#C3D34B">o</tspan>
                  <tspan fill="#E0B15B">d</tspan>
                  <tspan fill="#D86C97">y</tspan>
                  <tspan fill="#B23AC7">B</tspan>
                  <tspan fill="#B23AC7">e</tspan>
                  <tspan fill="#A05ACF">a</tspan>
                  <tspan fill="#A05ACF">t</tspan>
                  <tspan fill="#E25B3C">s</tspan>
                </text>
              </svg>
            </div>
          </div>

          <div className="md:hidden mb-6">
            <h1 className="text-4xl font-black text-white mb-2 text-center" style={{
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }}>
              About
            </h1>
            <div className="flex justify-center mb-4">
              <span className="text-3xl font-extrabold text-center" style={{
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                background: 'linear-gradient(90deg, #4176D6, #7B9685, #C3D34B, #E0B15B, #D86C97, #B23AC7, #A05ACF, #E25B3C)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                MoodyBeats
              </span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Where your emotions meet the perfect melody. Discover music that resonates with your mood.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4176D6] to-[#7B9685] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] rounded-2xl p-8 border border-gray-800 hover:border-[#4176D6]/50 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To create a personalized music experience that adapts to your emotional state,
                providing the perfect soundtrack for every moment of your life.
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#C3D34B] to-[#E0B15B] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] rounded-2xl p-8 border border-gray-800 hover:border-[#C3D34B]/50 transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-2xl font-bold text-white mb-4">The Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                A world where music seamlessly integrates with your emotions,
                enhancing your mood and creating meaningful connections through sound.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white text-center mb-12">What Makes Us Special</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '😊', title: 'Mood-Based Curation', desc: 'Intelligent algorithms that understand your emotional state', color: '#4176D6' },
              { icon: '🎯', title: 'Personalized Experience', desc: 'Create custom playlists and build your perfect library', color: '#7B9685' },
              { icon: '⚡', title: 'Smart Features', desc: 'Advanced playback controls and seamless synchronization', color: '#C3D34B' },
              { icon: '💖', title: 'Like & Save', desc: 'Save your favorite tracks and discover new ones', color: '#D86C97' }
            ].map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r rounded-xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity" style={{ background: `linear-gradient(to right, ${feature.color}, ${feature.color}80)` }}></div>
                <div className="relative bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] rounded-xl p-6 border border-gray-800 hover:border-current transition-all duration-300 hover:scale-105 text-center" style={{ borderColor: feature.color + '40' }}>
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h4 className="text-lg font-semibold text-white mb-3">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4176D6] via-[#C3D34B] to-[#D86C97] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative bg-gradient-to-r from-[#4176D6] via-[#C3D34B] to-[#D86C97] rounded-3xl p-8 md:p-12 overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Experience MoodyBeats?</h3>
                <p className="text-gray-200 mb-8 text-lg max-w-2xl mx-auto">
                  Join the musical journey where every emotion finds its perfect soundtrack.
                </p>
                <button
                  onClick={() => setCurrentPage('home')}
                  className="bg-white text-[#4176D6] px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl"
                >
                  Start Listening
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
