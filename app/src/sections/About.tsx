import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const educationData = [
  {
    degree: 'B.Tech',
    institution: 'Netaji Subhas University of Technology',
    year: '2026',
    score: 'CGPA: 7.3',
    icon: GraduationCap,
  },
  {
    degree: 'CBSE (Class XII)',
    institution: 'Golden Bell Public School, Nalanda',
    year: '2021',
    score: '75.8%',
    icon: Award,
  },
  {
    degree: 'CBSE (Class X)',
    institution: 'Golden Bell Public School, Nalanda',
    year: '2019',
    score: '92.4%',
    icon: Award,
  },
];

export function About() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-[#6C63FF]/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* About Text */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="space-y-2">
              <span className="text-[#6C63FF] text-sm font-medium uppercase tracking-wider">
                About Me
              </span>
              <h2 className="text-4xl font-bold text-white">
                Passionate About{' '}
                <span className="text-gradient">Data & Insights</span>
              </h2>
            </div>

            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                I'm a data-driven professional currently pursuing my B.Tech at Netaji Subhas 
                University of Technology. My journey in data analytics began with a curiosity 
                to understand patterns and has evolved into a passion for transforming raw data 
                into meaningful business insights.
              </p>
              <p>
                During my internship at BeyondTech, I successfully improved conversion rates by 20% 
                and reduced student churn by 15% through strategic data analysis and dashboard 
                creation. I specialize in Python, SQL, and data visualization tools like PowerBI 
                and Excel.
              </p>
              <p>
                Beyond technical skills, I've honed my leadership abilities as Operations Head 
                for Moksha'24, managing 150+ team members and coordinating logistics for major 
                sponsor companies. I believe in the power of data to drive informed decisions 
                and create measurable impact.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="glass rounded-lg px-6 py-4">
                <div className="text-2xl font-bold text-[#6C63FF]">3+</div>
                <div className="text-sm text-white/60">Years of Study</div>
              </div>
              <div className="glass rounded-lg px-6 py-4">
                <div className="text-2xl font-bold text-[#00D9FF]">5+</div>
                <div className="text-sm text-white/60">Projects Completed</div>
              </div>
              <div className="glass rounded-lg px-6 py-4">
                <div className="text-2xl font-bold text-[#10B981]">1</div>
                <div className="text-sm text-white/60">Internship</div>
              </div>
            </div>
          </div>

          {/* Education Cards */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
            {educationData.map((edu, index) => (
              <div
                key={edu.degree}
                className={`glass rounded-xl p-6 transition-all duration-700 hover:bg-white/10 hover:border-white/20 ${
                  isVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: `${index * 150 + 200}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#6C63FF]/20 to-[#00D9FF]/20">
                    <edu.icon className="w-6 h-6 text-[#6C63FF]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                    <p className="text-white/70">{edu.institution}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-white/50">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {edu.year}
                      </span>
                      <span className="text-[#00D9FF] font-medium">{edu.score}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
