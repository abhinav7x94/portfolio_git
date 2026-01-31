import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Code2, 
  BarChart3, 
  GitBranch, 
  Brain,
  Layers,
  Terminal
} from 'lucide-react';

const skillCategories = [
  {
    name: 'Programming Languages',
    icon: Code2,
    color: '#6C63FF',
    skills: [
      { name: 'C++', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 88 },
    ],
  },
  {
    name: 'Web Technologies',
    icon: Layers,
    color: '#00D9FF',
    skills: [
      { name: 'ReactJS', level: 75 },
      { name: 'MongoDB', level: 70 },
      { name: 'MySQL', level: 85 },
    ],
  },
  {
    name: 'Data & Machine Learning',
    icon: Brain,
    color: '#10B981',
    skills: [
      { name: 'Pandas & NumPy', level: 90 },
      { name: 'CNN & ANN', level: 70 },
      { name: 'Transformers', level: 65 },
    ],
  },
  {
    name: 'Data Visualization',
    icon: BarChart3,
    color: '#F59E0B',
    skills: [
      { name: 'PowerBI', level: 88 },
      { name: 'MS Excel', level: 92 },
      { name: 'Matplotlib & Seaborn', level: 85 },
    ],
  },
  {
    name: 'Tools & Version Control',
    icon: GitBranch,
    color: '#EC4899',
    skills: [
      { name: 'Git', level: 80 },
      { name: 'GitHub', level: 82 },
      { name: 'Jupyter Notebook', level: 88 },
    ],
  },
  {
    name: 'Core Concepts',
    icon: Terminal,
    color: '#8B5CF6',
    skills: [
      { name: 'Data Structures', level: 85 },
      { name: 'OOPs', level: 80 },
      { name: 'DBMS', level: 82 },
    ],
  },
];

export function Skills() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gradient-to-br from-[#6C63FF]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#00D9FF] text-sm font-medium uppercase tracking-wider">
            My Expertise
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit of technical skills honed through academic projects, 
            internships, and self-driven learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className={`glass rounded-xl p-6 transition-all duration-700 hover:bg-white/10 hover:border-white/20 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100 + 200}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <category.icon
                    className="w-6 h-6"
                    style={{ color: category.color }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-white">{category.name}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">{skill.name}</span>
                      <span className="text-white/50">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          backgroundColor: category.color,
                          transitionDelay: `${categoryIndex * 100 + skillIndex * 150 + 400}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <div
          className={`mt-16 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-center text-xl font-semibold text-white mb-6">
            Tech Stack Overview
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Python', 'SQL', 'C++', 'ReactJS', 'MongoDB', 'MySQL', 'PowerBI',
              'Pandas', 'NumPy', 'Git', 'GitHub', 'Jupyter', 'Excel', 'CNN', 'ANN'
            ].map((tech, index) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-white/80 hover:bg-[#6C63FF]/20 hover:border-[#6C63FF]/50 hover:text-white transition-all duration-300"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
