const experiences = [
  {
    title: "Software Engineer",
    company: "Current Company",
    period: "Mar 2023 – Present",
    highlights: [
      "Developed and maintained interactive dashboards for manufacturing and analytics platforms using React.js, Redux, and Ant Design",
      "Created reusable UI components and optimized existing ones to improve performance and consistency across modules",
      "Collaborated with business teams for requirement gathering, translating functional needs into technical solutions",
      "Implemented POCs for new UI features and libraries to evaluate performance and scalability",
      "Styled applications with Tailwind CSS, ensuring responsive design and modern visual appeal"
    ]
  },
  {
    title: "Frontend Engineer",
    company: "Previous Company",
    period: "Jul 2021 – Mar 2023",
    highlights: [
      "Built frontend modules for recommerce and diagnostic platforms using React.js and Next.js",
      "Designed and maintained a data management console for device diagnostics and internal workflows",
      "Developed POS and vendor dashboards with localization and RTL support for international users",
      "Enhanced system performance through component optimization, code reusability, and API integrations"
    ]
  },
  {
    title: "Software Engineer",
    company: "Earlier Company",
    period: "Jan 2019 – Jun 2021",
    highlights: [
      "Designed and implemented responsive UIs for enterprise-scale web platforms using React.js and Redux",
      "Created modular, reusable component libraries in a monorepo architecture",
      "Participated in agile development cycles, sprint planning, and QA coordination",
      "Performed unit testing and bug fixes to ensure stable, production-ready deployments"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
          <span className="text-cyan-600">Work</span> Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, idx) => {
            const colors = [
              { bg: 'bg-teal-50', border: 'border-teal-200 hover:border-teal-400', title: 'text-teal-700', text: 'text-teal-600', bullet: 'text-teal-600', line: 'from-teal-600 to-teal-400' },
              { bg: 'bg-cyan-50', border: 'border-cyan-200 hover:border-cyan-400', title: 'text-cyan-700', text: 'text-cyan-600', bullet: 'text-cyan-600', line: 'from-cyan-600 to-cyan-400' },
              { bg: 'bg-teal-50', border: 'border-teal-200 hover:border-teal-400', title: 'text-teal-700', text: 'text-teal-600', bullet: 'text-teal-600', line: 'from-teal-600 to-teal-400' },
            ];
            const color = colors[idx % colors.length];
            return (
              <div key={idx} className="relative">
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${color.line}`}></div>
                
                <div className={`ml-6 ${color.bg} border ${color.border} rounded-lg p-6 transition backdrop-blur-xl shadow-md hover:shadow-lg`}>
                  <div className="flex justify-between items-start mb-4 flex-col sm:flex-row">
                    <div>
                      <h3 className={`text-2xl font-bold ${color.title}`}>{exp.title}</h3>
                      <p className={`${color.text} font-semibold`}>{exp.company}</p>
                      <p className={`${color.text} text-sm`}>{exp.period}</p>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className={`${color.text} flex gap-3`}>
                        <span className={`${color.bullet} flex-shrink-0`}>▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
