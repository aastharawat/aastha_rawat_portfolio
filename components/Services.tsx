export default function Services() {
  const services = [
    {
      icon: "⚡",
      title: "High Performance",
      description: "Optimized code and fast loading times for better user experience"
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and intuitive interfaces that users love to interact with"
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "Perfect experience on all devices - mobile, tablet, and desktop"
    },
    {
      icon: "⚙️",
      title: "Scalability",
      description: "Building systems that grow with your business needs"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-4 text-center text-gray-900">
          <span className="text-cyan-600">My</span> Services
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Comprehensive frontend solutions tailored to your project needs
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const colors = [
              { bg: 'bg-teal-50', border: 'border-teal-200 hover:border-teal-400', title: 'text-teal-700' },
              { bg: 'bg-cyan-50', border: 'border-cyan-200 hover:border-cyan-400', title: 'text-cyan-700' },
              { bg: 'bg-teal-50', border: 'border-teal-200 hover:border-teal-400', title: 'text-teal-700' },
              { bg: 'bg-cyan-50', border: 'border-cyan-200 hover:border-cyan-400', title: 'text-cyan-700' },
            ];
            const color = colors[idx % colors.length];
            return (
              <div key={idx} className={`${color.bg} border ${color.border} rounded-2xl p-6 transition backdrop-blur-sm hover:transform hover:scale-105 duration-300 shadow-md hover:shadow-lg`}>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className={`text-xl font-bold ${color.title} mb-2`}>{service.title}</h3>
                <p className={color.title}>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
