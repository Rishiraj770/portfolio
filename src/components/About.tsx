
import { GraduationCap, MapPin, User } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about who I am and what drives my passion for web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start space-x-4 bg-slate-700/50 p-6 rounded-lg hover:bg-slate-700/70 transition-colors duration-300">
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <User className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Who I Am</h3>
                <p className="text-gray-300">
                  I'm a dedicated web developer with a passion for creating innovative digital solutions. 
                  I love turning complex problems into simple, beautiful designs.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 bg-slate-700/50 p-6 rounded-lg hover:bg-slate-700/70 transition-colors duration-300">
              <div className="bg-purple-500/20 p-3 rounded-lg">
                <GraduationCap className="text-purple-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Education</h3>
                <p className="text-gray-300">
                  Currently pursuing Computer Science at College of Technology and Engineering, Udaipur. 
                  Building strong foundations in programming and software development.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 bg-slate-700/50 p-6 rounded-lg hover:bg-slate-700/70 transition-colors duration-300">
              <div className="bg-green-500/20 p-3 rounded-lg">
                <MapPin className="text-green-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
                <p className="text-gray-300">
                  Based in Udaipur, Rajasthan. Open to remote opportunities and collaborations 
                  across different time zones.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-600/20 p-8 rounded-2xl border border-slate-600/50">
              <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  My journey in web development started during my college years when I discovered 
                  the power of code to bring ideas to life. What began as curiosity has evolved 
                  into a genuine passion for creating meaningful digital experiences.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I'm constantly learning new technologies and staying up-to-date with the latest 
                  trends in web development. My goal is to build applications that not only look 
                  great but also provide exceptional user experiences.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  When I'm not coding, you can find me exploring new design trends, contributing 
                  to open-source projects, or learning about emerging technologies in the tech space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
