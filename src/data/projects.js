// ============================================================================
// PROJECTS DATA
// Placeholder projects — replace title, description, tech, and links
// with your real project details. Image paths point to /public/projects/.
// ============================================================================

export const projects = [
  {
    id: 'project-01',
    title: 'EventSphere AI',
    category: 'Full Stack',
    description:
      'A full-stack e-commerce platform with real-time inventory,  and an admin dashboard for analytics and order management.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    image: 'https://eventsphere-roan.vercel.app',
    github: 'https://github.com/tanwarjaiveer42-sys',
    live: '#',
    featured: true,
  },
  {
    id: 'project-02',
    title: 'PulseBoard',
    category: 'Web App',
    description:
      'A collaborative project management tool with drag-and-drop kanban boards, live updates via WebSockets, and team workspaces.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    image: '/projects/project-02.jpg',
    github: 'https://github.com/tanwarjaiveer42-sys',
    live: '#',
    featured: true,
  },
  // {
  //   id: 'project-03',
  //   title: 'Aurora UI Kit',
  //   category: 'Frontend',
  //   description:
  //     'An open-source React component library with glassmorphism design, dark mode, and full accessibility support out of the box.',
  //   tech: ['React', 'TailwindCSS', 'Framer Motion'],
  //   image: '/projects/project-03.jpg',
  //   github: 'https://github.com/tanwarjaiveer42-sys',
  //   live: '#',
  //   featured: false,
  // },
  // {
  //   id: 'project-04',
  //   title: 'DataForge API',
  //   category: 'Backend',
  //   description:
  //     'A RESTful API service with JWT authentication, rate limiting, and automated documentation, built for scalable microservices.',
  //   tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
  //   image: '/projects/project-04.jpg',
  //   github: 'https://github.com/tanwarjaiveer42-sys',
  //   live: '#',
  //   featured: false,
  // },
  // {
  //   id: 'project-05',
  //   title: 'Voxel Portfolio Engine',
  //   category: '3D / Creative',
  //   description:
  //     'An experimental Three.js engine for building interactive 3D portfolio scenes with physics-based interactions and custom shaders.',
  //   tech: ['Three.js', 'React Three Fiber', 'GLSL'],
  //   image: '/projects/project-05.jpg',
  //   github: 'https://github.com/tanwarjaiveer42-sys',
  //   live: '#',
  //   featured: true,
  // },
  // {
  //   id: 'project-06',
  //   title: 'TaskFlow Mobile',
  //   category: 'Cross-Platform',
  //   description:
  //     'A productivity app with habit tracking, smart reminders, and offline-first data sync built for daily task management.',
  //   tech: ['React', 'Node.js', 'MongoDB'],
  //   image: '/projects/project-06.jpg',
  //   github: 'https://github.com/tanwarjaiveer42-sys',
  //   live: '#',
  //   featured: false,
  // },
];

export const projectFilters = [
  'All',
  'Full Stack',
  'Web App',
  'Frontend',
  'Backend',
  '3D / Creative',
  'Cross-Platform',
];
