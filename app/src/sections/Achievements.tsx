import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Users, 
  Heart, 
  Award, 
  Calendar, 
  TrendingUp,
  Building2,
  GraduationCap
} from 'lucide-react';

const achievements = [
  {
    title: 'Operations and Logistics Head',
    organization: "Moksha'24 | NSUT",
    period: '2024',
    icon: Users,
    color: '#6C63FF',
    highlights: [
      {
        icon: Users,
        text: 'Led and coordinated 15 cross-functional teams with 150+ members',
      },
      {
        icon: Building2,
        text: 'Oversaw end-to-end logistics for 30-40 sponsor companies',
      },
      {
        icon: TrendingUp,
        text: 'Drove 1,000+ app registrations through campus-wide engagement',
      },
    ],
  },
  {
    title: 'Member',
    organization: 'CRY (Child Rights and You) Foundation | Dwarka',
    period: 'Ongoing',
    icon: Heart,
    color: '#EC4899',
    highlights: [
      {
        icon: GraduationCap,
        text: 'Conducted weekly on-site sessions teaching underprivileged children',
      },
      {
        icon: Calendar,
        text: 'Organized Republic Day celebration for the community',
      },
      {
        icon: Building2,
        text: 'Helped families apply for EWS government scheme for school admissions',
      },
    ],
  },
  {
    title: 'Vice President',
    organization: 'Nakshatra',
    period: 'Previous',
    icon: Award,
    color: '#00D9FF',
    highlights: [
      {
        icon: Users,
        text: 'Led initiatives and coordinated cross-functional teams',
      },
      {
        icon: Calendar,
        text: 'Drove successful academic and cultural events',
      },
    ],
  },
];

export function Achievements() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-[#6C63FF]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#6C63FF] text-sm font-medium uppercase tracking-wider">
            Beyond Academics
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Leadership & <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Demonstrating leadership, teamwork, and social responsibility through 
            various roles and initiatives.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={`glass rounded-xl overflow-hidden transition-all duration-700 hover:bg-white/10 hover:border-white/20 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              {/* Header */}
              <div
                className="p-6 border-b border-white/10"
                style={{ backgroundColor: `${achievement.color}10` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${achievement.color}30` }}
                  >
                    <achievement.icon
                      className="w-6 h-6"
                      style={{ color: achievement.color }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{achievement.title}</h3>
                    <p className="text-white/70 text-sm">{achievement.organization}</p>
                    <span
                      className="inline-block mt-2 text-xs font-medium px-2 py-1 rounded"
                      style={{ 
                        backgroundColor: `${achievement.color}20`,
                        color: achievement.color 
                      }}
                    >
                      {achievement.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="p-6 space-y-4">
                {achievement.highlights.map((highlight, hIndex) => (
                  <div
                    key={hIndex}
                    className="flex items-start gap-3"
                  >
                    <highlight.icon
                      className="w-4 h-4 mt-1 flex-shrink-0"
                      style={{ color: achievement.color }}
                    />
                    <p className="text-white/60 text-sm leading-relaxed">
                      {highlight.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div
          className={`mt-16 glass rounded-2xl p-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-center text-xl font-semibold text-white mb-8">
            Impact at a Glance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '150+', label: 'Team Members Led', icon: Users },
              { value: '30-40', label: 'Sponsor Companies', icon: Building2 },
              { value: '1000+', label: 'App Registrations', icon: TrendingUp },
              { value: '3', label: 'Leadership Roles', icon: Award },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#6C63FF]" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
