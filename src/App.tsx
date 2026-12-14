import React, {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CV_CONFIG, PROFILE} from './data/portfolioData';
import {
  AboutMeSection,
  CertificatesSection,
  ContactAndCvSection,
  EducationAndExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from './components/PortfolioSections';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'experience',
  'certificates',
  'contact',
] as const;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleDownloadCv = async () => {
    try {
      const response = await fetch(CV_CONFIG.filePath);
      if (!response.ok) {
        throw new Error('Failed to fetch CV PDF');
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = CV_CONFIG.downloadFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = CV_CONFIG.filePath;
      fallbackLink.download = CV_CONFIG.downloadFilename;
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const navItems = [
    {id: 'home', href: '#home', label: 'Home'},
    {id: 'about', href: '#about', label: 'About Me'},
    {id: 'skills', href: '#skills', label: 'Skills'},
    {id: 'projects', href: '#projects', label: 'Projects'},
    {id: 'education', href: '#education', label: 'Education'},
    {id: 'experience', href: '#experience', label: 'Experience'},
    {id: 'certificates', href: '#certificates', label: 'Certificates'},
    {id: 'contact', href: '#contact', label: 'Contact'},
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      {/* Complete Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="text-base sm:text-lg font-display font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0"
          >
            {PROFILE.fullName}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2.5 lg:gap-5 text-xs lg:text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[#2563EB] border-[#2563EB] font-semibold'
                      : 'text-[#64748B] border-transparent hover:text-[#1E293B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadCv}
              className="hidden sm:inline-flex items-center px-3.5 lg:px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Download CV
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-[#1E293B] hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-[#FFFFFF] px-4 py-4 space-y-1 shadow-md"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#2563EB]/10 text-[#2563EB] font-semibold'
                      : 'text-[#1E293B] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleDownloadCv();
              }}
              className="w-full mt-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 cursor-pointer"
            >
              Download CV
            </button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection onDownloadCv={handleDownloadCv} />
        <AboutMeSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationAndExperienceSection />
        <CertificatesSection />
        <ContactAndCvSection onDownloadCv={handleDownloadCv} />
      </main>

      {/* Clean Footer */}
      <footer className="bg-[#FFFFFF] border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#64748B]">
          <div>
            <p className="text-sm font-display font-bold text-[#1E293B]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1">
              {PROFILE.careerTitle} · {PROFILE.universityFull} · {PROFILE.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className="hover:text-[#2563EB] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
