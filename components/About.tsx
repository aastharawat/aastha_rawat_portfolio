export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/12 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
          <span className="text-cyan-600">About</span> Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Creative and detail-oriented Front-end Developer with <span className="text-cyan-600 font-semibold">5+ years</span> of experience building high-performance, responsive web applications using React, Next.js, and TypeScript.
            </p>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Experienced in developing scalable dashboards, reusable UI components, and modern design systems. I've worked across multiple domains including analytics, recommerce, and enterprise applications.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              My passion is creating intuitive user experiences and writing clean, maintainable code. I believe in continuous learning and staying updated with the latest technologies.
            </p>
          </div>

          <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-8 backdrop-blur-xl shadow-lg hover:shadow-xl transition hover:border-cyan-400">
            <div className="space-y-6">
              <div>
                <p className="text-cyan-700 font-semibold mb-2 text-sm">📍 LOCATION</p>
                <p className="text-cyan-700 text-lg">Gurgaon, India</p>
              </div>
              <div>
                <p className="text-cyan-700 font-semibold mb-2 text-sm">💼 EXPERIENCE</p>
                <p className="text-cyan-700 text-lg">5+ Years in Frontend Development</p>
              </div>
              <div>
                <p className="text-cyan-700 font-semibold mb-2 text-sm">🎯 FOCUS AREAS</p>
                <p className="text-cyan-700 text-lg">React, Next.js, Performance, UI/UX</p>
              </div>
              <div>
                <p className="text-cyan-700 font-semibold mb-2 text-sm">🚀 CURRENTLY</p>
                <p className="text-cyan-700 text-lg">Building scalable UI systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
