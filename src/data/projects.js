import bunianPreview from '../assets/previews/bunian.png';
import flightPreview from '../assets/previews/flight-reservation.jpg';
import ecommercePreview from '../assets/previews/e-commerce.png';
import breastCancerPreview from '../assets/previews/breast-cancer.svg';
import elFulkPreview from '../assets/previews/el-fulk.png';

export const PROJECT_CATEGORIES = [
  { key: 'all', label: 'All Work' },
  { key: 'frontend', label: 'Frontend Development' },
  { key: 'uiux', label: 'UI/UX Design' },
];

export const PROJECTS = [
  {
    id: 'bunian',
    category: 'frontend',
    type: 'implementation',
    title: 'Bunian — Algerian Tech Makers',
    subtitle: 'Landing Page · Frontend Implementation',
    description:
      'Modern web platform for the Algerian Tech Makers initiative, presenting its community programs, workshops, and services through a responsive, accessible interface.',
    longDescription:
      'Bunian is the frontend implementation of the landing page for the Algerian Tech Makers initiative. Designed to communicate the community mission with clarity, it organizes events, cohorts, and builder initiatives in a clean responsive layout built with React.js and Tailwind CSS.',
    image: bunianPreview,
    imageAlt: 'Bunian — Algerian Tech Makers landing page preview',
    tech: ['Next.js', 'Typescript', 'Tailwind CSS',],
    links: {demo: 'https://bunian.online/',},
    featured: true,
  },
  {
    id: 'flight-reservation',
    category: 'frontend',
    type: 'implementation',
    title: 'Flight Reservation System',
    subtitle: 'Graduation Project (PFE)',
    description:
      'Full-stack flight booking platform enabling route search, interactive seat selection, reservation management, and automated e-ticket generation.',
    longDescription:
      'Built as my Bachelor capstone graduation project, this platform connects a responsive React frontend to a RESTful Node.js & Express API backed by MySQL. Features include live seat availability, e-ticket generation, and an administrative management dashboard.',
    image: flightPreview,
    imageAlt: 'Flight Reservation System interface preview',
    tech: ['React.js', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    links: {
      github: 'https://github.com/zitounidalila20-stack/ManageAirportReservationSystem',
    },
    featured: true,
  },
  {
    id: 'e-commerce',
    category: 'frontend',
    type: 'implementation',
    title: 'Responsive E-Commerce UI',
    subtitle: 'Storefront Implementation',
    description:
      'Minimalist clothing storefront featuring category filtering, dynamic shopping cart state, and a mobile-optimized checkout flow.',
    longDescription:
      'A responsive e-commerce storefront focused on clean visual hierarchy, fast product discovery, and intuitive cart state management across desktop and mobile viewports.',
    image: ecommercePreview,
    imageAlt: 'Responsive E-Commerce UI storefront preview',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    links: {
      github: 'https://github.com/zitounidalila20-stack/Clothes-E-SHOPPING-',
      demo: 'https://clothes-e-shopping.vercel.app/',
    },
  },
  {
    id: 'breast-cancer',
    category: 'frontend',
    type: 'implementation',
    title: 'Breast Cancer Awareness',
    subtitle: 'Educational Web Platform',
    description:
      'Accessible health awareness platform focused on early detection education, clear prevention guidance, and readable information architecture.',
    longDescription:
      'An informative web application built to raise awareness about breast cancer prevention and early screening. Prioritizes clear typography, approachable visual pacing, and straightforward access to vital health guidance.',
    image: breastCancerPreview,
    imageAlt: 'Breast Cancer Awareness platform preview',
    tech: ['React.js', 'CSS3'],
    links: {
      github: 'https://github.com/zitounidalila20-stack/BreastcancerAwarness',
    },
  },
  {
    id: 'el-fulk',
    category: 'uiux',
    type: 'case-study',
    title: 'El Fulk — A Safer Digital Platform for Children',
    subtitle: 'UI/UX Design · Case Study',
    description:
      'End-to-end UI/UX design case study centered on creating a safe, intuitive, and age-appropriate digital environment for children with thoughtful parental guardrails.',
    longDescription:
      'El Fulk is a UI/UX case study published on Behance addressing online child safety. It explores child-friendly navigation patterns, readable visual hierarchy, moderated media discovery, and transparent parental control interfaces.',
    image: elFulkPreview,
    imageAlt: 'El Fulk — A Safer Digital Platform for Children UI/UX case study cover',
    tools: ['Figma', 'UI/UX Research', 'Prototyping'],
    links: {
      caseStudy:
        'https://www.behance.net/gallery/258979963/El-Fulk-A-Safer-Digital-Platform-for-Children',
    },
    featured: true,
  },
];

export function getProjectsByCategory(category) {
  if (category === 'all') return PROJECTS;
  return PROJECTS.filter((project) => project.category === category);
}
