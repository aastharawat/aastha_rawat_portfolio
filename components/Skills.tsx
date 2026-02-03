"use client";

const skillCategories = [
  {
    title: "Frontend Frameworks",
    skills: ["React.js", "Next.js", "TypeScript"]
  },
  {
    title: "State Management",
    skills: ["Redux", "Redux Toolkit", "Context API"]
  },
  {
    title: "Styling & Design",
    skills: ["Tailwind CSS", "Ant Design", "Material-UI"]
  },
  {
    title: "Backend Integration",
    skills: ["REST APIs", "JSON", "API Integration"]
  },
  {
    title: "Tools & Version Control",
    skills: ["Git", "GitHub", "npm/yarn"]
  },
  {
    title: "Other Skills",
    skills: ["Responsive Design", "Performance Optimization", "Component Reusability"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
          <span className="text-cyan-600">Skills</span> & Expertise
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-cyan-50 border border-cyan-200 hover:border-cyan-400 rounded-2xl p-6 transition backdrop-blur-sm shadow-md hover:shadow-lg">
              <h3 className="text-lg font-bold mb-4 text-cyan-700">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 rounded-full text-sm font-medium transition bg-cyan-100 text-cyan-700 hover:bg-cyan-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
