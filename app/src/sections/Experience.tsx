import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase, TrendingUp, Users, BarChart2, Target } from 'lucide-react';

const experiences = [
  {
    role: 'Business and Product Intern',
    company: 'BeyondTech',
    period: 'May 2025 - July 2025',
    location: 'Remote',
    achievements: [
      {
        icon: TrendingUp,
        text: 'Improved conversion rate by 20% by analyzing lead-to-enrollment funnel and identifying drop-off points',
      },
      {
        icon: Users,
        text: 'Reduced student churn by 15% through retention and cohort engagement analysis',
      },
      {
        icon: BarChart2,
        text: 'Built dashboards tracking conversion, retention, and CAC to support strategic decisions',
      },
      {
        icon: Target,
        text: 'Collaborated with product, marketing, and brand teams to analyze lead funnel performance and user engagement data',
      },
    ],
  },
];

export function Experience() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#6C63FF]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#6C63FF] text-sm font-medium uppercase tracking-wider">
            Work Experience
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Professional <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Hands-on experience in data analytics and business strategy, driving 
            measurable results through data-driven decision making.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#6C63FF] via-[#00D9FF] to-transparent hidden md:block" />

          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`relative mb-12 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200 + 200}ms` }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Left side - Company Info (on desktop) */}
                <div className="md:text-right md:pr-12">
                  <div className="glass rounded-xl p-6 inline-block">
                    <div className="flex items-center gap-3 md:justify-end mb-2">
                      <Briefcase className="w-5 h-5 text-[#6C63FF]" />
                      <span className="text-white/60 text-sm">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-[#00D9FF] font-medium">{exp.company}</p>
                    <p className="text-white/50 text-sm mt-1">{exp.location}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 top-6 -translate-x-1/2 hidden md:block">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D9FF] border-4 border-black" />
                </div>

                {/* Right side - Achievements */}
                <div className="md:pl-12">
                  <div className="space-y-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div
                        key={achIndex}
                        className="flex items-start gap-4 glass rounded-lg p-4 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="p-2 rounded-lg bg-[#6C63FF]/20 flex-shrink-0">
                          <achievement.icon className="w-5 h-5 text-[#6C63FF]" />
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">
                          {achievement.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Metrics */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { value: '20%', label: 'Conversion Improvement', color: '#6C63FF' },
            { value: '15%', label: 'Churn Reduction', color: '#00D9FF' },
            { value: '3', label: 'Months Experience', color: '#10B981' },
            { value: '4+', label: 'Dashboards Built', color: '#F59E0B' },
          ].map((metric, index) => (
            <div
              key={metric.label}
              className="glass rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ color: metric.color }}
              >
                {metric.value}
              </div>
              <div className="text-sm text-white/60">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
