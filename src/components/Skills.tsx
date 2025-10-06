
import { Code, Database, Globe, Smartphone, Zap, Cpu } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="text-blue-400" size={24} />,
      title: "Frontend Development",
      skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
      color: "from-blue-500/20 to-blue-600/20"
    },
    {
      icon: <Database className="text-green-400" size={24} />,
      title: "Backend & Database",
      skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"],
      color: "from-green-500/20 to-green-600/20"
    },
    {
      icon: <Globe className="text-purple-400" size={24} />,
      title: "Web Technologies",
      skills: ["Next.js", "Vite", "Webpack", "Git", "Docker", "AWS"],
      color: "from-purple-500/20 to-purple-600/20"
    },
    {
      icon: <Smartphone className="text-orange-400" size={24} />,
      title: "Mobile & Tools",
      skills: ["React Native", "Flutter", "VS Code", "Figma", "Adobe XD", "Postman"],
      color: "from-orange-500/20 to-orange-600/20"
    },
    {
      icon: <Zap className="text-yellow-400" size={24} />,
      title: "Performance",
      skills: ["Optimization", "SEO", "PWA", "Web Vitals", "Lighthouse", "Analytics"],
      color: "from-yellow-500/20 to-yellow-600/20"
    },
    {
      icon: <Cpu className="text-red-400" size={24} />,
      title: "Programming",
      skills: ["C++", "Python", "Java", "Data Structures", "Algorithms", "Problem Solving"],
      color: "from-red-500/20 to-red-600/20"
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Technologies</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and the technologies I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${category.color} p-6 rounded-xl border border-slate-600/50 hover:border-slate-500/50 transition-all duration-300 hover:scale-105`}
            >
              <div className="flex items-center mb-4">
                <div className="bg-slate-700/50 p-3 rounded-lg mr-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="bg-slate-700/70 text-gray-300 px-3 py-1 rounded-full text-sm font-medium hover:bg-slate-600/70 transition-colors duration-200"
                  >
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
};

export default Skills;
