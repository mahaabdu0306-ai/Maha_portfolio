import React, {useState} from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  HeartHandshake,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import {
  CertificateCategory,
  CERTIFICATES,
  CONTACT_LINKS,
  EDUCATION_HISTORY,
  PROFILE,
  ProjectItem,
  PROJECTS,
  TECHNICAL_SKILLS,
  VOLUNTEER_EXPERIENCE,
} from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadCv: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({onDownloadCv}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="home" className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#2563EB] tracking-wide">
              {PROFILE.careerTitle}
            </p>
            <h1 className="mt-2.5 text-4xl sm:text-5xl font-bold tracking-tight text-[#1E293B] leading-[1.12]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-4 text-lg sm:text-xl font-medium text-[#1E293B]">
              “{PROFILE.tagline}”
            </p>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed max-w-2xl">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
              >
                <ArrowDownToLine className="w-4 h-4" />
                Download CV
              </button>
              <a
                href={CONTACT_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#1E293B] bg-[#FFFFFF] hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs"
              >
                <Linkedin className="w-4 h-4 text-[#2563EB]" />
                LinkedIn Profile
                <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
              </a>
              <a
                href={CONTACT_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#1E293B] bg-[#FFFFFF] hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs"
              >
                <Github className="w-4 h-4 text-[#1E293B]" />
                GitHub Profile
                <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#1E293B] bg-[#FFFFFF] hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs"
              >
                View Projects
                <ArrowRight className="w-4 h-4 text-[#2563EB]" />
              </a>
            </div>
          </div>

          {/* Right Column Circular Profile Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative rounded-full p-2.5 bg-[#FFFFFF] border border-slate-200 shadow-md">
              {!heroImgFailed ? (
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.04.14_PM_f7cec8f3.jpeg"
                  alt="A. Fathima Maha profile photo"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full object-cover object-top"
                />
              ) : (
                <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-blue-900 to-[#2563EB] flex flex-col items-center justify-center p-6 text-center text-white">
                  <Database className="w-10 h-10 text-blue-100 mb-2" />
                  <p className="font-display font-semibold text-base">{PROFILE.fullName}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Personal Information Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/90 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-sm transition-shadow duration-200">
            <p className="text-xs font-medium text-[#64748B]">Degree &amp; Academic Status</p>
            <p className="mt-1.5 text-sm font-semibold text-[#1E293B]">
              BICT · {PROFILE.academicStatus}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">{PROFILE.university}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/90 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-sm transition-shadow duration-200">
            <p className="text-xs font-medium text-[#64748B]">Current Overall GPA</p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#2563EB]">
              {PROFILE.overallGpa}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">University of Vavuniya</p>
          </div>
          <div className="rounded-2xl border border-slate-200/90 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-sm transition-shadow duration-200">
            <p className="text-xs font-medium text-[#64748B]">Career Title</p>
            <p className="mt-1.5 text-sm font-semibold text-[#1E293B]">
              {PROFILE.careerTitle}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">Data Processing &amp; Databases</p>
          </div>
          <div className="rounded-2xl border border-slate-200/90 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-sm transition-shadow duration-200">
            <p className="text-xs font-medium text-[#64748B]">Location &amp; Languages</p>
            <p className="mt-1.5 text-sm font-semibold text-[#1E293B]">
              {PROFILE.languages.join(' · ')}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
              {PROFILE.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AboutMeSection: React.FC = () => (
  <section id="about" className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#FFFFFF]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-[#2563EB]">Introduction &amp; Career Objective</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">About Me</h2>
          <div className="mt-6 space-y-4 text-base text-[#1E293B] leading-relaxed">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Right Side: Data Engineering Focus + Profile Snapshot */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#2563EB]">
              <Database className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#1E293B]">
                {PROFILE.careerTitle}
              </h3>
            </div>
            <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
              Second-year B.I.C.T. (Hons) undergraduate at the University of Vavuniya aspiring to build a career in Data Engineering—focused on structured data processing, databases, and building reliable data solutions.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#1E293B]">Personal Profile</h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">Full Name</dt>
                <dd className="font-semibold text-[#1E293B] text-right">{PROFILE.fullName}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">Location</dt>
                <dd className="font-semibold text-[#1E293B] text-right">{PROFILE.location}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">University</dt>
                <dd className="font-semibold text-[#1E293B] text-right">{PROFILE.university}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">Career Title</dt>
                <dd className="font-semibold text-[#2563EB] text-right">{PROFILE.careerTitle}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">Academic Status</dt>
                <dd className="font-semibold text-[#1E293B] text-right">{PROFILE.academicStatus}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2 border-b border-slate-200/80">
                <dt className="text-[#64748B]">Overall GPA</dt>
                <dd className="font-mono font-bold tabular-nums text-[#2563EB] text-right">
                  {PROFILE.overallGpa}
                </dd>
              </div>
              <div className="flex justify-between gap-3 pt-1">
                <dt className="text-[#64748B]">Languages</dt>
                <dd className="font-semibold text-[#1E293B] text-right">
                  {PROFILE.languages.join(', ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const SkillsSection: React.FC = () => {
  const [filter, setFilter] = useState<
    'All' | 'Programming Languages' | 'Data Analysis & Analytical Skills'
  >('All');

  const programmingSkills = TECHNICAL_SKILLS.filter(
    (skill) => skill.category === 'Programming Languages'
  );
  const analyticalSkills = TECHNICAL_SKILLS.filter(
    (skill) => skill.category === 'Data Analysis & Analytical Skills'
  );

  const showProgramming = filter === 'All' || filter === 'Programming Languages';
  const showAnalytical = filter === 'All' || filter === 'Data Analysis & Analytical Skills';

  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Skills</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
              Technical &amp; Analytical Capabilities
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-2xl">
              Organized across programming languages, data analysis tools, and quantitative problem-solving foundations.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFFFFF] border border-slate-200 shadow-xs">
            {(
              ['All', 'Data Analysis & Analytical Skills', 'Programming Languages'] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {showAnalytical && (
            <div>
              <div className="flex items-center gap-2 text-[#1E293B] mb-4">
                <BarChart3 className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-lg font-bold">Data Analysis &amp; Analytical Skills</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {analyticalSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-slate-200 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-md hover:border-[#2563EB]/30 transition-all duration-200"
                  >
                    <h4 className="text-base font-bold text-[#1E293B]">{skill.name}</h4>
                    <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">{skill.context}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showProgramming && (
            <div>
              <div className="flex items-center gap-2 text-[#1E293B] mb-4">
                <Code2 className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-lg font-bold">Programming Languages</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {programmingSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-slate-200 bg-[#FFFFFF] p-5 shadow-xs hover:shadow-md hover:border-[#2563EB]/30 transition-all duration-200"
                  >
                    <h4 className="text-base font-bold text-[#1E293B]">{skill.name}</h4>
                    <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">{skill.context}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Projects</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
            Academic &amp; Analytical Projects
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-2xl">
            Applied projects highlighting Microsoft Excel data cleaning and KPI dashboard development alongside Human-Computer Interaction system design.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-slate-200 bg-[#FFFFFF] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({...prev, [project.id]: true}))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-[#2563EB] flex flex-col items-center justify-center p-6 text-center text-white">
                      <Layers className="w-9 h-9 text-blue-100 mb-2" />
                      <span className="text-sm font-semibold">{project.title}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#2563EB]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.timeline}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#1E293B] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-[#1E293B]">
                    {project.highlightsLabel}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#64748B]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-[#64748B]">
                    Tools &amp; Concepts:{' '}
                    <span className="font-medium text-[#1E293B]">{project.tools.join(' · ')}</span>
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 transition-colors duration-200"
                >
                  <Github className="w-3.5 h-3.5 text-[#1E293B]" />
                  GitHub Profile
                  <ExternalLink className="w-3 h-3 text-[#64748B]" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-[#FFFFFF] shadow-xl">
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  {selectedProject.category} · {selectedProject.timeline}
                </p>
                <h3 id="project-modal-title" className="mt-1 text-xl font-bold text-[#1E293B]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="p-2 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {!failedImages[selectedProject.id] && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-60 object-cover rounded-xl border border-slate-200"
                />
              )}
              <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
                {selectedProject.description}
              </p>
              <div>
                <h4 className="text-sm font-semibold text-[#1E293B]">
                  {selectedProject.highlightsLabel}
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-[#64748B]">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#64748B]">
                  Tools &amp; Concepts:{' '}
                  <span className="text-[#1E293B] font-medium">
                    {selectedProject.tools.join(' · ')}
                  </span>
                </p>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const EducationAndExperienceSection: React.FC = () => (
  <section className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#F8FAFC]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Education Timeline */}
        <div id="education" className="lg:col-span-6 scroll-mt-24">
          <p className="text-sm font-semibold text-[#2563EB]">Education</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
            Academic Journey
          </h2>

          <div className="mt-8 relative pl-8 space-y-6 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
            {EDUCATION_HISTORY.map((edu, index) => (
              <div key={edu.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 top-6 w-6 h-6 rounded-full flex items-center justify-center border ${
                    index === 0
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-[#FFFFFF] border-slate-300 text-[#2563EB]'
                  }`}
                >
                  {index === 0 ? (
                    <GraduationCap className="w-3.5 h-3.5" />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5" />
                  )}
                </span>

                <div className="rounded-2xl border border-slate-200 bg-[#FFFFFF] p-6 shadow-xs hover:shadow-md transition-shadow duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#2563EB]">{edu.status}</span>
                    <span>{edu.location}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#1E293B]">{edu.institution}</h3>
                  <p className="mt-1 text-sm font-medium text-[#1E293B]">{edu.qualification}</p>
                  <p className="mt-3 pt-3 border-t border-slate-100 text-sm font-medium text-[#64748B]">
                    {edu.id === 'university-of-vavuniya' ? (
                      <span>
                        Current Overall GPA:{' '}
                        <span className="font-mono font-bold tabular-nums text-[#2563EB]">
                          {PROFILE.overallGpa}
                        </span>
                      </span>
                    ) : (
                      edu.detail
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience & Volunteering Timeline */}
        <div id="experience" className="lg:col-span-6 scroll-mt-24">
          <p className="text-sm font-semibold text-[#2563EB]">Experience</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
            Experience &amp; Volunteering
          </h2>

          <div className="mt-8 relative pl-8 space-y-6 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
            {VOLUNTEER_EXPERIENCE.map((exp) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-6 w-6 h-6 rounded-full bg-[#2563EB] border border-[#2563EB] text-white flex items-center justify-center"
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                </span>

                <div className="rounded-2xl border border-slate-200 bg-[#FFFFFF] p-6 shadow-xs hover:shadow-md transition-shadow duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#2563EB]">{exp.badge}</span>
                    <span>{exp.period}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#1E293B]">{exp.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[#1E293B]">{exp.organization}</p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-[#64748B]">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.certificateImage && exp.certificatePdfUrl && (
                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                      <p className="text-xs font-semibold text-[#1E293B]">
                        {exp.certificateTitle}
                      </p>
                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-2">
                        <img
                          src={exp.certificateImage}
                          alt={exp.certificateTitle || `${exp.organization} volunteer certificate`}
                          className="w-full max-h-72 object-contain mx-auto rounded-lg"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={exp.certificatePdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Certificate
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={exp.certificatePdfUrl}
                          download={exp.certificateDownloadName}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#1E293B] bg-[#FFFFFF] hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors duration-200 whitespace-nowrap shrink-0"
                        >
                          <ArrowDownToLine className="w-3.5 h-3.5 text-[#2563EB]" />
                          Download PDF
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CERTIFICATE_GROUPS: {
  category: CertificateCategory;
  description: string;
}[] = [
  {
    category: 'Programming & Technical Certificates',
    description:
      'University of Moratuwa (CODL) online learning programme e-certificates in Python.',
  },
  {
    category: 'Career Guidance, Language, Life Skills & Academic Recognition',
    description:
      'Official certificates in career guidance, English skill development, life skills, and school attendance recognition.',
  },
];

export const CertificatesSection: React.FC = () => (
  <section id="certificates" className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#FFFFFF]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold text-[#2563EB]">Certificates</p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
          Certificates &amp; Completed Programmes
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-2xl">
          Official certificates organized by subject area with direct PDF viewing in a new tab and original file downloads.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {CERTIFICATE_GROUPS.map((group) => {
          const items = CERTIFICATES.filter((cert) => cert.category === group.category);
          if (items.length === 0) return null;

          return (
            <div key={group.category}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200/80">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1E293B]">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">{group.description}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map((cert) => {
                  const viewHref = cert.pdfUrl.endsWith('Pre_Marital_Counseling_Course_a48ac615.pdf')
                    ? `${cert.pdfUrl}#page=${cert.pdfPage}`
                    : cert.pdfUrl;

                  return (
                    <article
                      key={cert.id}
                      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs hover:shadow-md hover:bg-[#FFFFFF] transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB]">
                            <Award className="w-4 h-4 shrink-0" />
                            Official Certificate
                          </span>
                          {cert.dateOrDuration && (
                            <span className="font-mono tabular-nums">{cert.dateOrDuration}</span>
                          )}
                        </div>

                        <h4 className="mt-3 text-lg font-bold text-[#1E293B] leading-snug">
                          {cert.title}
                        </h4>

                        <p className="mt-2 text-sm font-medium text-[#1E293B] leading-relaxed">
                          {cert.issuer}
                        </p>

                        {cert.conductedBy && (
                          <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                            {cert.conductedBy}
                          </p>
                        )}

                        {cert.verificationCode && (
                          <p className="mt-3 text-xs text-[#64748B]">
                            Verification Code:{' '}
                            <span className="font-mono font-semibold text-[#1E293B]">
                              {cert.verificationCode}
                            </span>
                            {cert.verificationUrl && (
                              <>
                                {' · '}
                                <a
                                  href={cert.verificationUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#2563EB] hover:underline font-medium"
                                >
                                  Verify
                                </a>
                              </>
                            )}
                          </p>
                        )}

                        {cert.note && (
                          <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                            {cert.note}
                          </p>
                        )}

                        {cert.imageUrl && (
                          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#FFFFFF] p-2">
                            <img
                              src={cert.imageUrl}
                              alt={`${cert.title} certificate`}
                              className="w-full h-56 object-contain mx-auto rounded-lg"
                            />
                          </div>
                        )}
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                        <a
                          href={viewHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Certificate
                          <ExternalLink className="w-3 h-3" />
                        </a>

                        <a
                          href={cert.pdfUrl}
                          download={cert.downloadName}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#1E293B] bg-[#FFFFFF] hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors duration-200 whitespace-nowrap shrink-0"
                        >
                          <ArrowDownToLine className="w-3.5 h-3.5 text-[#2563EB]" />
                          Download PDF
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

interface ContactAndCvSectionProps {
  onDownloadCv: () => void;
}

export const ContactAndCvSection: React.FC<ContactAndCvSectionProps> = ({onDownloadCv}) => (
  <section id="contact" className="py-16 sm:py-20 bg-[#F8FAFC]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Download CV Card */}
      <div className="rounded-2xl border border-slate-200 bg-[#FFFFFF] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Curriculum Vitae</p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#1E293B]">
            Download A. Fathima Maha’s CV
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B] max-w-2xl">
            Academic background (Current Overall GPA: {PROFILE.overallGpa}), technical skills, projects, volunteer experience, certificates, and languages ({PROFILE.languages.join(', ')}).
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadCv}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
        >
          <ArrowDownToLine className="w-4 h-4" />
          Download CV
        </button>
      </div>

      {/* Contact Information Cards */}
      <div>
        <p className="text-sm font-semibold text-[#2563EB]">Contact</p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1E293B]">
          Get in Touch
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#64748B]">
          Connect directly via email or visit my LinkedIn and GitHub profiles.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={CONTACT_LINKS.emailUrl}
            className="rounded-2xl border border-slate-200 bg-[#FFFFFF] hover:border-[#2563EB]/40 hover:shadow-md p-6 shadow-xs transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1E293B]">Email</h3>
              <p className="mt-1 text-sm text-[#64748B] break-all">{CONTACT_LINKS.email}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
              Send Email
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={CONTACT_LINKS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-slate-200 bg-[#FFFFFF] hover:border-[#2563EB]/40 hover:shadow-md p-6 shadow-xs transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Linkedin className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1E293B]">LinkedIn</h3>
              <p className="mt-1 text-sm text-[#64748B] break-all">{CONTACT_LINKS.linkedinLabel}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
              Open LinkedIn Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={CONTACT_LINKS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-slate-200 bg-[#FFFFFF] hover:border-[#2563EB]/40 hover:shadow-md p-6 shadow-xs transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Github className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1E293B]">GitHub</h3>
              <p className="mt-1 text-sm text-[#64748B] break-all">{CONTACT_LINKS.githubLabel}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
              Open GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
);
