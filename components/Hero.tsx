export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center pt-24 px-6 pb-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left side - Content */}
          <div className="z-10 order-2 md:order-1">
            <div className="mb-6">
              <span className="text-cyan-600 font-semibold text-sm bg-cyan-100 px-4 py-2 rounded-full inline-block">Hello! 👋</span>
            </div>
            
            <h1 className="text-5xl md:text-5xl lg:text-6xl font-bold mb-2 text-gray-900 leading-tight">
              I'm <span className="text-cyan-600">Aastha</span>
            </h1>
            <h2 className="text-4xl md:text-4xl lg:text-5xl font-bold mb-10 text-gray-900 leading-tight">Frontend Developer</h2>
            
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-700 font-semibold">5+ Years</span>
            </div>
            
            <p className="text-gray-700 text-base md:text-lg mb-10 leading-relaxed max-w-lg">
              Building high-performance, responsive web applications with React, Next.js, and TypeScript. Specialized in creating scalable UI systems and modern dashboards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#experience" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition text-center text-lg transform hover:scale-105">
                Portfolio →
              </a>
              <a href="#contact" className="px-8 py-4 border-2 border-cyan-600 text-cyan-600 font-semibold rounded-full hover:bg-cyan-50 transition text-center text-lg transform hover:scale-105">
                Hire Me
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-gray-700 text-sm md:text-base">
              <a href="tel:+919557505625" className="hover:text-cyan-600 transition flex items-center gap-2">
                <span>📞</span> +91-9557505625
              </a>
              <a href="mailto:rawataastha25@gmail.com" className="hover:text-cyan-600 transition flex items-center gap-2">
                <span>✉️</span> rawataastha25@gmail.com
              </a>
            </div>
          </div>

          {/* Right side - Image with circular background */}
          <div className="flex justify-center items-center relative w-full order-1 md:order-2">
            {/* Large circular background gradient - Increased size */}
            <div className="absolute w-96 h-96 md:w-[450px] md:h-[450px] lg:w-[600px] lg:h-[600px] bg-gradient-to-b from-cyan-400/25 to-cyan-500/12 rounded-full blur-2xl"></div>
            
            {/* Secondary circle - Increased size */}
            <div className="absolute w-80 h-80 md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] bg-gradient-to-br from-cyan-300/20 to-cyan-500/12 rounded-full blur-3xl"></div>
            
            {/* Image container - Increased from 64/80/96 to 80/96/128 */}
            <div className="relative z-10 w-80 h-80 md:w-[400px] md:h-[400px] lg:w-[512px] lg:h-[512px]">
              <img 
                src="/profile.png" 
                alt="Aastha Rawat" 
                className="w-full h-full object-cover rounded-full border-8 border-white shadow-2xl hover:shadow-cyan-500/30 transition duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}