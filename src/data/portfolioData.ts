export interface SkillItem {
  name: string;
  category: 'Programming Languages' | 'Data Analysis & Analytical Skills';
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  timeline: string;
  image: string;
  imageAlt: string;
  description: string;
  highlightsLabel: string;
  highlights: string[];
  tools: string[];
  githubUrl: string;
}

export type CertificateCategory =
  | 'Programming & Technical Certificates'
  | 'Career Guidance, Language, Life Skills & Academic Recognition';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  conductedBy?: string;
  category: CertificateCategory;
  dateOrDuration?: string;
  verificationCode?: string;
  verificationUrl?: string;
  note?: string;
  imageUrl?: string;
  pdfUrl: string;
  pdfPage: number;
  downloadName: string;
}

export const PROFILE = {
  fullName: 'A. Fathima Maha',
  location: 'Ampara, Sri Lanka',
  university: 'University of Vavuniya',
  universityFull: 'University of Vavuniya, Sri Lanka',
  degree: 'Bachelor of Information and Communication Technology (BICT)',
  academicStatus: 'Second Year Undergraduate',
  overallGpa: '3.62',
  careerTitle: 'Aspiring Data Engineer',
  careerInterest: 'Data Engineering',
  tagline: 'Building Reliable Data Solutions – Turning Raw Data into Structured Systems.',
  heroIntro:
    'Second-year B.I.C.T. (Hons) undergraduate at the University of Vavuniya, Sri Lanka, and an Aspiring Data Engineer focused on data processing, databases, and building reliable data solutions.',
  aboutParagraphs: [
    'I am A. Fathima Maha, a dedicated second-year B.I.C.T. (Hons) undergraduate at the University of Vavuniya, Sri Lanka, aspiring to build a career in Data Engineering.',
    'I have a strong academic foundation in Mathematics, Statistics, Programming, and Information Technology, with a strong interest in Data Engineering, structured data processing, and database systems.',
    'I am passionate about organizing, cleaning, and transforming raw data into dependable datasets and building reliable data solutions that solve real-world problems.',
    'Through my academic coursework and practical university projects, I am continuously strengthening my technical foundation in programming, data handling, and systematic problem solving.',
    'Career Objective: As an Aspiring Data Engineer, my goal is to design clean data workflows, manage structured databases, and deliver scalable, reliable data solutions.',
  ],
  languages: ['Tamil', 'English', 'Sinhala'],
};

export const EDUCATION_HISTORY = [
  {
    id: 'university-of-vavuniya',
    institution: 'University of Vavuniya',
    location: 'Sri Lanka',
    qualification: 'Bachelor of Information and Communication Technology (BICT)',
    status: 'Second Year Undergraduate',
    detail: 'Current Overall GPA: 3.62',
  },
  {
    id: 'ak-mmv-school',
    institution: 'AK/MMV National School',
    location: 'Sri Lanka',
    qualification: 'G.C.E. Advanced Level – Bio for Technology Stream',
    status: 'Secondary Education',
    detail: 'Completed G.C.E. Advanced Level in the Bio for Technology Stream.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming Languages',
    context: 'Core programming logic, problem solving, and beginner-to-intermediate coursework',
  },
  {
    name: 'Java',
    category: 'Programming Languages',
    context: 'Object-oriented programming fundamentals and university coursework',
  },
  {
    name: 'C',
    category: 'Programming Languages',
    context: 'Procedural programming, control flow, and structured problem solving',
  },
  {
    name: 'C++',
    category: 'Programming Languages',
    context: 'Foundational syntax and algorithmic exercises',
  },
  {
    name: 'JavaScript',
    category: 'Programming Languages',
    context: 'Web interactivity and front-end scripting fundamentals',
  },
  {
    name: 'Microsoft Excel',
    category: 'Data Analysis & Analytical Skills',
    context: 'Data cleaning, Pivot Tables, KPI cards, charts, and interactive dashboards',
  },
  {
    name: 'Data Analysis',
    category: 'Data Analysis & Analytical Skills',
    context: 'Cleaning raw datasets, identifying patterns, and summarizing structured records',
  },
  {
    name: 'Mathematics',
    category: 'Data Analysis & Analytical Skills',
    context: 'Quantitative foundations supporting analytical reasoning',
  },
  {
    name: 'Statistics',
    category: 'Data Analysis & Analytical Skills',
    context: 'Descriptive analysis, distributions, and academic data interpretation',
  },
  {
    name: 'Problem Solving',
    category: 'Data Analysis & Analytical Skills',
    context: 'Breaking down practical and technical challenges into structured steps',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-performance-attendance-analysis',
    title: 'Student Performance & Attendance Analysis',
    category: 'Data Analysis Project',
    timeline: 'Academic Project',
    image: '/src/assets/images/project_excel_dashboard_1797189934677.jpg',
    imageAlt: 'Student Performance and Attendance Analysis interactive Excel dashboard preview',
    description:
      'A data analysis project focused on cleaning academic records and analysing student performance and attendance trends in Microsoft Excel.',
    highlightsLabel: 'Key Activities & Deliverables',
    highlights: [
      'Data cleaning using Microsoft Excel.',
      'Student performance analysis.',
      'Attendance analysis.',
      'Pivot tables.',
      'Interactive dashboard.',
      'KPI cards and data visualization.',
    ],
    tools: ['Microsoft Excel', 'Pivot Tables', 'KPI Cards', 'Data Visualization'],
    githubUrl: 'https://github.com/mahaabdu0306-ai',
  },
  {
    id: 'smart-washroom-entry-time-control',
    title: 'Smart Washroom Entry Time Control System',
    category: 'Human Computer Interaction (HCI) Group Project',
    timeline: 'University Group Project',
    image: '/src/assets/images/project_smart_washroom_1797189934730.jpg',
    imageAlt: 'Smart Washroom Entry Time Control System concept with countdown display and occupied/vacant indicators',
    description:
      'A university Human Computer Interaction group project designed to improve shared washroom management and reduce waiting times through clear status feedback.',
    highlightsLabel: 'Key Features',
    highlights: [
      'University Human Computer Interaction group project.',
      'Timed entry control concept.',
      'Occupied/Vacant indicators.',
      'Countdown display and alert system.',
      'Improving shared washroom management.',
    ],
    tools: ['Human-Computer Interaction', 'Timed Entry Control', 'Status Indicators', 'Alert System'],
    githubUrl: 'https://github.com/mahaabdu0306-ai',
  },
];

export const VOLUNTEER_EXPERIENCE = [
  {
    id: 'al-muneera-volunteer',
    badge: 'Volunteer Experience',
    role: 'Volunteer – Computer and Documentation Support',
    organization: 'AK/AL-Muneera Girls’ High School, Addalaichenai',
    period: 'October 2024 – January 2025',
    responsibilities: [
      'Assisted with computer-related technical and classroom/office support tasks.',
      'Prepared, formatted, and organized school documentation.',
      'Provided administrative and digital record-keeping support.',
    ],
    certificateTitle: 'Volunteer Work Certificate – AK/AL- Muneera Girl’s High School',
    certificateImage: '/assets/certificates/volunteer_work_school.jpg',
    certificatePdfUrl: '/assets/aistudio/Volanteer_work_school_edee7fb0.pdf',
    certificateDownloadName: 'Volanteer_work_school_edee7fb0.pdf',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-python-programming',
    title: 'Python Programming',
    issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa, Sri Lanka',
    conductedBy: 'Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa',
    category: 'Programming & Technical Certificates',
    verificationCode: 'fqbpzX7rv0',
    verificationUrl: 'https://open.uom.lk/verify',
    pdfUrl: '/assets/aistudio/Python_Programming_E-Certificate_57a57317.pdf',
    pdfPage: 1,
    downloadName: 'Python_Programming_E-Certificate_57a57317.pdf',
  },
  {
    id: 'cert-python-beginners',
    title: 'Python for Beginners',
    issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa, Sri Lanka',
    conductedBy: 'Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa',
    category: 'Programming & Technical Certificates',
    dateOrDuration: 'Issued: November 22, 2026',
    verificationCode: 'z4tqGLKOq3',
    verificationUrl: 'https://open.uom.lk/verify',
    pdfUrl: '/assets/aistudio/Python_for_Beginners_E-Certificate_aa54328b.pdf',
    pdfPage: 1,
    downloadName: 'Python_for_Beginners_E-Certificate_aa54328b.pdf',
  },
  {
    id: 'cert-career-guidance',
    title: 'Tertiary Education through Career Guidance',
    issuer: 'Ministry of Education',
    conductedBy: 'In collaboration with National Institute of Education and Tertiary & Vocational Education Commission',
    category: 'Career Guidance, Language, Life Skills & Academic Recognition',
    dateOrDuration: '05/03/2024 to 03/05/2024',
    note: 'Selected vocational sector: Architecture & construction sector',
    imageUrl: '/assets/certificates/career_guidance_course.jpg',
    pdfUrl: '/assets/aistudio/Career_guidance_Course_5706575f.pdf',
    pdfPage: 1,
    downloadName: 'Career_guidance_Course_5706575f.pdf',
  },
  {
    id: 'cert-life-skills',
    title: 'The Capacity Building Program on Pre-Marital Counselling and Life Skills',
    issuer: 'Divisional Secretariat, Addalaichenai',
    conductedBy: 'District Secretariat, Ampara & Divisional Secretariat, Addalaichenai',
    category: 'Career Guidance, Language, Life Skills & Academic Recognition',
    dateOrDuration: '2024.05.28 to 2024.08.23 (03 Months)',
    imageUrl: '/assets/certificates/pre_marital_capacity_building.jpg',
    pdfUrl: '/assets/aistudio/Pre_Marital_Counseling_Course_a48ac615.pdf',
    pdfPage: 1,
    downloadName: 'Pre_Marital_Counseling_Course_a48ac615.pdf',
  },
  {
    id: 'cert-english-skill',
    title: 'Skill Development Programme – 2019 (English)',
    issuer: 'Ministry of Buddhasasana, Cultural and Religious Affairs',
    conductedBy: 'Conducted by the Cultural Centre, Akkaraipattu',
    category: 'Career Guidance, Language, Life Skills & Academic Recognition',
    dateOrDuration: '05.03.2019 to 30.11.2019',
    imageUrl: '/assets/certificates/english_skill_development.jpg',
    pdfUrl: '/assets/aistudio/English_course_fda40756.pdf',
    pdfPage: 1,
    downloadName: 'English_course_fda40756.pdf',
  },
];

export const CONTACT_LINKS = {
  email: 'mahaabdu03036@gmail.com',
  emailUrl: 'mailto:mahaabdu03036@gmail.com',
  linkedinUrl: 'https://lk.linkedin.com/in/fathimamaha0625',
  linkedinLabel: 'lk.linkedin.com/in/fathimamaha0625',
  githubUrl: 'https://github.com/mahaabdu0306-ai',
  githubLabel: 'github.com/mahaabdu0306-ai',
};

export const CV_CONFIG = {
  filePath: '/A_Fathima_Maha_CV.pdf',
  downloadFilename: 'A_Fathima_Maha_CV.pdf',
};
