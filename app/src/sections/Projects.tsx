import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, Github, BarChart3, PieChart, Coffee, Database, Smartphone } from 'lucide-react';

const projects = [
  {
    title: 'Walmart Sales Data Analysis',
    description: 'Analyzed sales transactions across 3 branches to identify high-performing product lines, branches, and customer segments. Delivered actionable insights on monthly revenue trends, payment methods, and customer targeting strategies.',
    image: '/images/project-walmart.jpg',
    tech: ['Python', 'Pandas', 'SQL', 'Matplotlib', 'Seaborn'],
    icon: BarChart3,
    color: '#6C63FF',
    github: '#',
    demo: '#',
  },
  {
    title: 'Fresh Bites Profitability Case',
    description: 'Conducted comprehensive profitability analysis for a food delivery company using MECE Framework. Identified rising labor and delivery costs as key drivers of margin drop and recommended strategic changes.',
    image: '/images/project-freshbites.jpg',
    tech: ['Excel', 'Financial Modeling', 'MECE Framework'],
    icon: PieChart,
    color: '#00D9FF',
    github: '#',
    demo: '#',
  },
  {
    title: 'Coffee Shop Sales Dashboard',
    description: 'Designed a comprehensive PowerBI dashboard for coffee shop sales analysis. Features monthly analysis on sales, orders, and quantities with calendar filters, product insights, and time-based heatmaps.',
    image: '/images/project-coffee.jpg',
    tech: ['PowerBI', 'Excel', 'DAX', 'Data Modeling'],
    icon: Coffee,
    color: '#F59E0B',
    github: '#',
    demo: '#',
  },
  {
    title: 'Swiggy Data Analysis (SQL)',
    description: 'Executed detailed analysis on a 50,000-row Swiggy dataset. Designed 15+ SQL queries to generate insights on restaurant popularity, order patterns, and customer preferences for data-driven decision-making.',
    image: '/images/project-swiggy-sql.jpg',
    tech: ['SQL', 'PostgreSQL', 'Data Analysis'],
    icon: Database,
    color: '#10B981',
    github: '#',
    demo: '#',
  },
  {
    title: 'Product Teardown - Swiggy Bolt',
    description: 'Analyzed Swiggy Bolt through comprehensive product teardown, studying user personas, pain points, and customer journey. Proposed improvements to enhance adoption and user experience.',
    image: '/images/project-swiggy-bolt.jpg',
    tech: ['Product Analysis', 'UX Research', 'Customer Journey'],
    icon: Smartphone,
    color: '#EC4899',
    github: '#',
    demo: '#',
  },
];

export function Projects() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-gradient-to-br from-[#6C63FF]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#00D9FF] text-sm font-medium uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            A collection of data analysis projects showcasing my skills in Python, SQL, 
            PowerBI, and business analytics.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative glass rounded-xl overflow-hidden transition-all duration-700 hover:bg-white/10 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Icon overlay */}
                <div
                  className="absolute top-4 left-4 p-3 rounded-lg"
                  style={{ backgroundColor: `${project.color}30` }}
                >
                  <project.icon
                    className="w-6 h-6"
                    style={{ color: project.color }}
                  />
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-white/70 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#00D9FF] rounded-lg hover:opacity-90 transition-all duration-300"
                  >
                    <ExternalLink size={16} />
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-white font-medium border border-white/20 rounded-lg hover:bg-white/5 hover:border-white/40 transition-all duration-300"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
