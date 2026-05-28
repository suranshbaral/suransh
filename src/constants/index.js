import {
  dcreative,
  doctoratwork,
  e_commerce,
  eventlify,
  freelance,
  tiny_world_3d,
} from '../assets';
import algoforge from '../assets/algoforge.png';
import wastechecker from '../assets/wastechecker.png';
import asio from '../assets/asio.png';



import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const githubUser = 'suranshbaral';
const linkedinUser = 'suransh-baral-a296001b5';
const instagramUser = 'suransh_baral';

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'work', title: 'Experience' },
  { id: 'tech', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'contact', title: 'Contact' },
];

const technologies = [
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'Django',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'C++',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  },
  {
    name: 'PostgreSQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'Linux',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
  },
  {
    name: 'AWS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  },
  {
    name: 'TensorFlow',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
  },
];

const experiences = [
  {
    title: 'Freelance Full-Stack & Systems Developer',
    company_name: 'Custom Websites & Automation',
    url: 'https://bearcreek1.netlify.app/',
    icon: freelance,
    iconBg: '#383E56',
    date: '05/2025 – Present',
    points: [
      'Built custom business websites for real estate and property management clients, including responsive landing pages, service pages, chatbot integrations, and conversion-focused UI systems.',
      'Developed a confidential real-time audio signal visualizer using C, C++, and ASIO with a custom wrapper for audio capture, signal processing, and visualization.',
      'Worked directly with clients to transform business ideas into deployable products, polished branding, and modern user experiences.',
      'Integrated automation flows, contact systems, and lead-generation tooling for small business clients.',
    ],
  },
  {
    title: 'Backend Engineer',
    company_name: 'Scala Technology',
    icon: doctoratwork,
    iconBg: '#0b212d',
    date: '10/2024 – 06/2025',
    points: [
      'Designed and developed scalable backend systems using Node.js and Django for data-heavy business applications.',
      'Built and optimized REST APIs, authentication workflows, and database models using PostgreSQL and MongoDB.',
      'Debugged production issues, improved maintainability, and collaborated with teams to deliver reliable systems under deadlines.',
    ],
  },
  {
    title: 'Full Stack Software Engineer',
    company_name: 'Information Care Pvt. Ltd.',
    icon: freelance,
    iconBg: '#383E56',
    date: '08/2023 – 09/2024',
    points: [
      'Developed full-stack web applications using Node.js, Express, React, Next.js, and PostgreSQL.',
      'Connected frontend interfaces with backend APIs while focusing on clean architecture and reliable application behavior.',
      'Implemented testing and debugging workflows using Jest, unit tests, and integration testing.',
    ],
  },
  {
    title: 'Founder',
    company_name: 'Gharmai Tuition',
    icon: doctoratwork,
    iconBg: '#383E56',
    date: '09/2019 – 01/2021',
    points: [
      'Founded an ed-tech platform connecting students with tutors using React and Django.',
      'Led a small team while managing operations, marketing, and product direction.',
      'Learned early product ownership by solving real education-market problems in Nepal.',
    ],
  },
  {
    title: 'Event Manager',
    company_name: 'Major Concerts & Music Festivals',
    icon: freelance,
    iconBg: '#1f2937',
    date: '2022 – 2023',
    points: [
      'Managed teams of 100+ volunteers for large-scale events with 10,000+ attendees.',
      'Coordinated vendors, performers, operations, and security under high-pressure live-event environments.',
      'Built leadership, communication, and execution skills that continue to shape how I work as an engineer.',
    ],
  },
];

const projects = [
  {
    name: 'Retail Samadhan',
    description:
      'A retail intelligence platform inspired by real gas station operations, built with Django, React, and PostgreSQL to help retailers manage inventory, sales, forecasting, and operational insights.',
    tags: [
      { name: 'Django', color: 'blue-text-gradient' },
      { name: 'React', color: 'green-text-gradient' },
      { name: 'PostgreSQL', color: 'pink-text-gradient' },
      { name: 'Machine Learning', color: 'yellow-text-gradient' },
    ],
    image: e_commerce,
    source_code_link: 'https://github.com/suranshbaral/Retail-Samadhan',
    website_link: 'https://retailsamadhan.com',
  },
  {
    name: 'AlgoForge',
    description:
      'A low-latency systems engineering project focused on C++, Python, market data simulation, online statistics, ring buffers, and trading-style infrastructure.',
    tags: [
      { name: 'C++', color: 'blue-text-gradient' },
      { name: 'Python', color: 'green-text-gradient' },
      { name: 'ZeroMQ', color: 'pink-text-gradient' },
      { name: 'Low Latency', color: 'yellow-text-gradient' },
    ],
    image: algoforge,
    source_code_link: 'https://github.com/suranshbaral/AlgoForge',
    website_link: '',
  },
  {
    name: 'Waste Checker',
    description:
      'A Flutter, Django, and TensorFlow application that classifies waste using image recognition to support recycling and environmental sustainability.',
    tags: [
      { name: 'Flutter', color: 'blue-text-gradient' },
      { name: 'Django', color: 'green-text-gradient' },
      { name: 'TensorFlow', color: 'pink-text-gradient' },
      { name: 'Computer Vision', color: 'yellow-text-gradient' },
    ],
    image: wastechecker,
    source_code_link: '',
    website_link: '',
  },
  {
  name: 'ASIO Audio Visualizer',
  description:
    'A real-time audio signal visualizer built in C/C++ using ASIO and custom DSP abstractions for low-latency audio capture, signal processing, and waveform rendering.',
  tags: [
    { name: 'C++', color: 'blue-text-gradient' },
    { name: 'ASIO', color: 'green-text-gradient' },
    { name: 'DSP', color: 'pink-text-gradient' },
    { name: 'Real Time Audio', color: 'yellow-text-gradient' },
  ],
  image: asio,
  source_code_link: '',
  website_link: '',
},
  {
    name: 'Rapid',
    description:
      'A consulting and research website for sustainable urban development and renewable energy, built with a clean frontend experience and strong content structure.',
    tags: [
      { name: 'JavaScript', color: 'blue-text-gradient' },
      { name: 'HTML', color: 'green-text-gradient' },
      { name: 'SCSS', color: 'pink-text-gradient' },
      { name: 'Frontend', color: 'yellow-text-gradient' },
    ],
    image: dcreative,
    source_code_link: 'https://github.com/suranshbaral/rapid',
    website_link: 'http://rapidnepal.com/',
  },
  {
    name: 'Swastha Sathi',
    description:
      'A fitness application built using PHP and HTML that provides personalized workout plans, fitness tracking, and health-focused features.',
    tags: [
      { name: 'PHP', color: 'blue-text-gradient' },
      { name: 'HTML', color: 'green-text-gradient' },
      { name: 'Fitness', color: 'pink-text-gradient' },
      { name: 'Web App', color: 'yellow-text-gradient' },
    ],
    image: tiny_world_3d,
    source_code_link: '',
    website_link: '',
  },
];

const socials = [
  {
    name: 'linkedin',
    icon: FaLinkedin,
    link: `https://www.linkedin.com/in/${linkedinUser}/`,
  },
  {
    name: 'github',
    icon: FaGithub,
    link: `https://github.com/${githubUser}/`,
  },
  {
    name: 'instagram',
    icon: FaInstagram,
    link: `https://instagram.com/${instagramUser}/`,
  },
];

export { experiences, projects, socials, technologies };