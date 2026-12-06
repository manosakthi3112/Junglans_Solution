import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FounderSpotlight from '../components/FounderSpotlight';
import Seo from '../components/Seo';
import { SITE_URL } from '../config';

export default function OurTeamPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamMembers = [
    {
      id: 'member-1',
      name: 'Manosakthi Thiyagarajan',
      role: 'Founder & Lead AI Architect',
      department: 'leadership',
      badge: 'FOUNDER',
      avatar: 'MT',
      color: '#10B981',
      bio: 'B.Tech in Artificial Intelligence & Data Science. Co-Founder at AscendiaEdu. Architected local-first enterprise software repositories for Junglans Solutions.',
      skills: ['AI Systems Architecture', 'Rust / C++', 'LLM Quantization', 'Zero-Trust Protocol'],
      email: 'manot6114@gmail.com',
      ascendiaEduUrl: 'https://ascendiaedu.online',
      isFounder: true
    },
    {
      id: 'member-2',
      name: 'Sri Kanish P',
      role: 'Co-Founder & ROS Developer',
      department: 'leadership',
      badge: 'CO-FOUNDER',
      avatar: 'SK',
      color: '#059669',
      bio: 'Co-Founder of Junglans Solutions & ROS Developer. B.Tech in Artificial Intelligence & Data Science with Diploma in ROS from iHub School of Learning. Hands-on experience developing robotic software nodes (ROS1/ROS2), hardware automation, and sensor control.',
      skills: ['ROS1 / ROS2', 'Robotics & Automation', 'Python / C++', 'Machine Learning', 'Sensor Control', 'Hardware Integration'],
      email: 'kanishpatrick@gmail.com',
      linkedin: 'https://www.linkedin.com/in/srikanish-parthiban-56a783368/',
      isFounder: true
    },
    {
      id: 'member-3',
      name: 'Yashika P',
      role: 'Founder @ AscendiaEdu & Lead DevOps Engineer',
      department: 'leadership',
      badge: 'FOUNDER @ ASCENDIA',
      avatar: 'YP',
      color: '#10B981',
      bio: 'Founder at AscendiaEdu & Lead DevOps Engineer. B.Tech in Artificial Intelligence & Data Science. Junior DevOps Engineer Trainee (Mr Intelligence Inc). Specialist in building CI/CD pipelines, Docker, Terraform cloud automation, and data analytics.',
      skills: ['DevOps', 'CI/CD Pipelines', 'Docker', 'Terraform', 'Python / Go', 'Cloud Automation'],
      email: 'yashikayash193@gmail.com',
      linkedin: 'https://linkedin.com/in/yashikap21',
      ascendiaEduUrl: 'https://ascendiaedu.online',
      isFounder: true
    },
    {
      id: 'member-4',
      name: 'Govindarajan Selvaraj',
      role: 'ML Engineer',
      department: 'ai',
      badge: 'ML ENGINEER',
      avatar: 'GS',
      color: '#059669',
      bio: 'B.Tech AI & Data Science graduate with expertise in machine learning, deep learning, computer vision, and robotics. Skilled in end-to-end model development with Python, PyTorch, and TensorFlow.',
      skills: ['Python', 'PyTorch', 'TensorFlow', 'Computer Vision', 'NLP', 'Deep Learning'],
      email: 'govindarajan1305@gmail.com',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'member-5',
      name: 'Surya N',
      role: 'Full Stack Developer',
      department: 'engineering',
      badge: 'FULL STACK',
      avatar: 'SN',
      color: '#10B981',
      bio: 'B.Tech Information Technology graduate skilled in modern web development across MERN & PERN stacks. Hands-on experience building full-stack web applications using React, Node.js, Express, Next.js, and MongoDB.',
      skills: ['React', 'Node.js', 'Express.js', 'TypeScript', 'MongoDB', 'Next.js'],
      email: 'suryan2398@gmail.com',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'member-6',
      name: 'Vinoth M',
      role: 'Full Stack Developer',
      department: 'engineering',
      badge: 'FULL STACK',
      avatar: 'VM',
      color: '#059669',
      bio: 'Full Stack Developer specializing in responsive scalable web applications, RESTful microservices, and database modeling across MERN & PERN stacks.',
      skills: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Next.js', 'REST APIs'],
      email: 'vinoth@junglans.io',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'member-7',
      name: 'Sri Sakthi Sivani',
      role: 'HRIT Specialist',
      department: 'operations',
      badge: 'HRIT',
      avatar: 'SI',
      color: '#10B981',
      bio: 'M.Sc in Clinical Psychology. Specializes in Human Resources Information Technology (HRIT), behavioral dynamics, workplace wellness, talent development, and people analytics.',
      skills: ['HR Information Systems (HRIT)', 'Clinical Psychology', 'People Analytics', 'Talent Development', 'Organizational Psychology', 'Workplace Wellness'],
      email: 'srisakthisivani@junglans.io',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'member-aishwarya',
      name: 'Aishwarya S',
      role: 'AI & Machine Learning Engineer',
      department: 'ai',
      badge: 'ML & VISION',
      avatar: 'AS',
      color: '#059669',
      bio: 'M.Tech in Artificial Intelligence (Amrita Vishwa Vidyapeetham) & B.Tech in AI & Data Science (PACET). Specialist in deep learning, computer vision, video stream analytics, and predictive modeling.',
      skills: ['Python / C', 'PyTorch / TensorFlow', 'Computer Vision', 'Deep Learning', 'Predictive Modeling', 'OpenCV / Scikit-learn'],
      email: 'aishusenthilkumar09@gmail.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      id: 'member-siva',
      name: 'Siva S',
      role: 'AI & Automation Engineer',
      department: 'ai',
      badge: 'DATA & AUTOMATION',
      avatar: 'SV',
      color: '#10B981',
      bio: 'B.Tech in Artificial Intelligence & Data Science (PACET). Specialist in building automated ETL pipelines, Claude AI LLM workflows, REST API integrations, and Power BI interactive analytics dashboards.',
      skills: ['Python & Automation', 'ETL Pipelines', 'Claude AI / LLMs', 'Power BI / SQL', 'FastAPI', 'AWS / CI/CD'],
      email: 'sivavpy2005@gmail.com',
      linkedin: 'https://www.linkedin.com/in/siva-sankaravel-400145323',
      github: 'https://github.com/Siva-S-05'
    },
    {
      id: 'member-8',
      name: 'Akshaya Keerthi A V',
      role: 'UI/UX Developer',
      department: 'product',
      badge: 'UI/UX DEV',
      avatar: 'AK',
      color: '#059669',
      bio: 'UI/UX Developer crafting intuitive design systems, interactive prototypes, user journey workflows, and pixel-perfect responsive web interfaces.',
      skills: ['UI/UX Design', 'Figma', 'Design Systems', 'TailwindCSS', 'Frontend Architecture', 'Prototyping'],
      email: 'akshayakeerthi@junglans.io',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'member-9',
      name: 'Sharmila S',
      role: 'AI Engineer',
      department: 'ai',
      badge: 'AI ENGINEER',
      avatar: 'SS',
      color: '#10B981',
      bio: 'AI Engineer specialized in machine learning pipelines, deep learning model evaluation, natural language processing, and neural network optimization.',
      skills: ['Python', 'Deep Learning', 'PyTorch', 'NLP', 'Computer Vision', 'Model Evaluation'],
      email: 'sharmila@junglans.io',
      linkedin: 'https://linkedin.com'
    }
  ];

  const filteredMembers = teamMembers.filter((m) => {
    if (activeFilter === 'all') return true;
    return m.department === activeFilter;
  });

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-[#08090c] bg-precision-grid relative overflow-hidden">
      <div className="absolute top-20 left-1/3 w-[500px] sm:w-[650px] h-[500px] sm:h-[650px] bg-[#10B981]/12 rounded-full blur-[140px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute top-[600px] right-1/4 w-[400px] sm:w-[550px] h-[400px] sm:h-[550px] bg-[#34D399]/16 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-10 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-12 pb-4 border-b border-[#A7F3D0]/60">
          <Link
            to="/"
            className="font-mono text-xs text-slate-600 hover:text-[#059669] transition flex items-center gap-2 font-medium cursor-pointer w-fit"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Home &amp; Solutions
          </Link>
          <span className="font-mono text-[9px] sm:text-xs text-[#059669] bg-[#ECFDF5] px-3.5 py-1.5 rounded-full border border-[#A7F3D0] font-medium uppercase tracking-wider w-fit">
            JUNGLANS SOLUTIONS // OUR TEAM
          </span>
        </div>

        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-16 animate-fade-in-up">
          <Seo
            path="/team"
            title="Our Team — Engineers &amp; Architects Behind Junglans Solutions"
            description="Meet the Junglans Solutions team: AI architects, ROS robotics developers, ML engineers, and full-stack engineers building local-first enterprise software with zero cloud telemetry."
            keywords="Junglans team, software engineers Coimbatore, AI architect, ROS developer, enterprise software team"
            jsonLd={{
              '@context': 'https://schema.org',
              '@type': 'AboutPage',
              name: 'Junglans Solutions — Our Team',
              url: `${SITE_URL}/team`,
              description:
                'The Junglans Solutions team of AI architects, ROS robotics developers, ML engineers, and full-stack engineers.',
              mainEntity: teamMembers
                .filter((m) => m.isFounder)
                .map((m) => ({
                  '@type': 'Person',
                  name: m.name,
                  jobTitle: m.role,
                  email: m.email,
                  worksFor: { '@type': 'Organization', name: 'Junglans Solutions', url: SITE_URL }
                }))
            }}
          />
          <div className="inline-flex items-center gap-2 sm:gap-2.5 font-mono text-[10px] sm:text-xs text-[#08090c] bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 sm:px-4 py-1.5 rounded-full mb-4 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse-ring"></span>
            <span className="tracking-wider sm:tracking-widest uppercase font-medium text-[#059669]">
              PEOPLE &amp; ENGINEERING EXCELLENCE
            </span>
          </div>

          <h1 className="font-heading font-normal text-4xl min-[360px]:text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-[-0.025em] text-[#08090c] mb-4 sm:mb-6">
            Meet the architects behind <br className="hidden sm:inline" />
            <span className="text-[#059669] italic">
              Junglans Solutions.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Our multi-disciplinary team of AI architects, robotics developers, and systems engineers builds sovereign local-first enterprise software solutions from Coimbatore, India.
          </p>
        </div>

        <div className="mb-14">
          <div className="font-mono text-xs text-[#059669] mb-4 font-medium uppercase tracking-widest text-center sm:text-left">
            EXECUTIVE LEADERSHIP // FOUNDER &amp; LEAD ARCHITECT
          </div>
          <FounderSpotlight />
        </div>

        <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="font-heading font-normal text-3xl text-[#08090c]">
            Core Engineering &amp; Specialist Team
          </h2>

          <div className="flex flex-wrap items-center gap-2 max-w-full font-body text-xs">
            {[
              { id: 'all', label: 'All Team Members' },
              { id: 'leadership', label: 'Leadership' },
              { id: 'ai', label: 'AI & Data Science' },
              { id: 'engineering', label: 'Engineering' },
              { id: 'product', label: 'UI/UX & Product' },
              { id: 'operations', label: 'HRIT & Operations' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium border transition cursor-pointer whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-[#10B981] text-white border-[#10B981]'
                    : 'bg-white text-slate-600 hover:text-[#059669] border-[#A7F3D0] hover:bg-[#ECFDF5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="glow-card p-6 rounded-xl bg-white border border-[#A7F3D0] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full text-white font-body font-medium text-lg flex items-center justify-center"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.avatar}
                  </div>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                    {member.badge}
                  </span>
                </div>

                <h3 className="font-body text-xl font-medium text-[#08090c] group-hover:text-[#059669] transition-colors">
                  {member.name}
                </h3>
                <div className="font-mono text-xs text-[#059669] font-medium mt-1 mb-3">
                  {member.role}
                </div>

                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {member.bio}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="font-mono text-[10px] text-slate-400 font-medium uppercase">KEY EXPERTISE:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#F4FBF7] text-slate-700 border border-[#A7F3D0]/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-xs font-medium text-[#059669]">
                <a href={`mailto:${member.email}`} className="hover:text-[#10B981] transition flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  Email
                </a>
                <div className="flex items-center gap-3">
                  {member.github && (
                    <a href={member.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#10B981] transition">
                      GitHub ↗
                    </a>
                  )}
                  {member.ascendiaEduUrl ? (
                    <a href={member.ascendiaEduUrl} target="_blank" rel="noreferrer" className="text-[#10B981] hover:underline flex items-center gap-1">
                      AscendiaEdu ↗
                    </a>
                  ) : (
                    <a href={member.linkedin || 'https://linkedin.com'} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#10B981] transition">
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Light Green Callout Card */}
        <div className="rounded-xl p-8 sm:p-12 bg-gradient-to-r from-[#10B981] to-[#059669] text-white text-center relative overflow-hidden mb-10 shadow-lg">
          <div className="max-w-3xl mx-auto relative z-10">
            <span className="font-mono text-xs text-white font-medium uppercase tracking-widest bg-[#047857] px-3.5 py-1.5 rounded-full inline-block mb-4">
              JOIN OUR ENGINEERING TEAM
            </span>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-white tracking-[-0.02em] mb-4">
              Want to build local-first enterprise solutions with us?
            </h2>
            <p className="font-body text-base sm:text-lg text-emerald-50 mb-8 leading-relaxed">
              We are expanding our engineering team in Systems Rust/C++, AI Research, Cryptography, and Product Design. Work on high-impact sovereign enterprise applications.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:careers@junglans.io"
                className="font-body text-sm bg-white hover:bg-[#ECFDF5] text-[#059669] px-7 py-3.5 rounded-lg font-medium transition flex items-center gap-2 shadow-sm"
              >
                <span>Send Your Resume / CV</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <Link
                to="/contact"
                className="font-body text-sm bg-[#047857] hover:bg-[#065f46] text-white border border-emerald-300/40 px-7 py-3.5 rounded-lg font-medium transition"
              >
                Contact Enterprise Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
