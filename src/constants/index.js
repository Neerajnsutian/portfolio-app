export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
  },
];

export const myProjects = [
  {
    title: 'Draftly - AI Content Writer',
    desc: 'An AI-powered SaaS platform designed to streamline content creation for creators and small teams, enabling multi-platform drafts, real-time collaboration, and fact-checked AI-generated content to reduce revision cycles and boost productivity.',
    subdesc: 'Built with Node.js, Express, TypeScript, React, Tailwind CSS, Stream Chat, and integrated web search (Teav API), this platform features multi-session draft management, incremental streaming rendering, tool orchestration, and a scalable agent lifecycle system for robust high-performance content workflows.',
    href: 'https://ai-chat-app-frontend-wheat.vercel.app/',
    texture: '/textures/project/project5.mp4',
    logo: '/assets/project-logo5.png',
    logoStyle: {
      backgroundColor: '#1C1A43',
      border: '0.2px solid #252262',
      boxShadow: '0px 0px 60px 0px #635BFF4D',
    },
    spotlight: '/assets/spotlight5.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Node.js',
        path: '/assets/nodejs.svg',
      },
      {
        id: 4,
        name: 'Express.js',
        path: '/assets/express.svg',
      },
    ],
  },
  {
    title: 'Resumind - AI Resume Reviewer',
    desc: 'AI Resume Analyzer is an intelligent, client-first web application that evaluates resumes against job descriptions, providing ATS-style scoring, actionable feedback, and personalized improvement suggestions to help candidates optimize their applications.',
    subdesc: 'Built with React, TypeScript, Tailwind CSS, Zustand, and Puter.js, this platform runs fully in-browser without a backend, supporting PDF parsing, multi-resume tracking, AI-driven scoring, and in-app result storage for a fast, privacy-focused, and accessible resume analysis experience.',
    href: 'https://ai-codde-reviewer.vercel.app/auth?next=/',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/favicon.ico',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
    ],
  },
  {
    title: 'Comfy Store - Online Furniture Store',
    desc: 'A modern e-commerce platform for premium furniture, designed with an elegant and intuitive interface that elevates the shopping experience. It enables customers to seamlessly explore collections, and make confident purchase decisions.',
    subdesc: 'Built with React, Redux Toolkit, Axios, and React Query, the platform ensures efficient cart and inventory management, smooth API communication, and real-time updates on product availability and pricing. With optimized performance and state synchronization for premium user experience.',
    href: 'https://comfy-store-netlify.netlify.app/',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo5.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/javascript.svg',
      },
    ],
  }
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'SuperAGI',
    pos: 'Software Developer Engineer',
    duration: '( June 2025 - September 2025 )',
    title: "I engineered an automated Reddit monitoring system for targeted engagement, leveraging keyword-based parsing and bot-driven comment posting. I implement cron-scheduled jobs for API usage monitoring (Twilio, CrushData) with Slack webhook integrations for real-time alerts. I also build configurable Waterfall Enrichment workflows with vendor prioritization, account management, and custom key validation, enhancing flexibility and accuracy across enrichment processes.",
    icon: '/assets/company.png',
    animation: 'clapping',
  },
  {
    id: 2,
    name: 'Courpedia',
    pos: 'Full Stack Developer',
    duration: '( June 2024 - August 2024 )',
    title: "I engineered and deployed a scalable RESTful API ecosystem capable of handling 10K+ daily requests, integrating authentication, rate-limiting, and encryption protocols to enhance security. I designed advanced search functionality with dynamic filtering, leveraging indexing and caching to optimize performance and boost user engagement. Additionally, I modeled and optimized hybrid MongoDB + MySQL schemas to reduce redundancy and accelerate queries, ensuring high availability, maintainability, and scalability for enterprise-grade applications.",
    icon: '/assets/company.png',
    animation: 'salute',
  },
];
