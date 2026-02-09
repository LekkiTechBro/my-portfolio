import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Menu, X, Moon, Sun, ExternalLink, Code, Palette, Server, Download, ChevronUp, Star } from 'lucide-react';

export default function WebDeveloperPortfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);

      const sections = ['home', 'about', 'skills', 'portfolio', 'experience', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize theme from localStorage or system preference and persist changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') {
        setDarkMode(true);
        document.documentElement.classList.add('dark');
      } else if (saved === 'light') {
        setDarkMode(false);
        document.documentElement.classList.remove('dark');
      } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDarkMode(prefersDark);
        if (prefersDark) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      // ignore (e.g., localStorage not available)
    }
  }, []);

  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    } catch (e) {
      // ignore
    }
  }, [darkMode]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Format message for WhatsApp
    const whatsappMessage = `*New Contact Form Message*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A%0A*Message:*%0A${formData.message}`;

    // Your WhatsApp number (include country code without + or spaces)
    const whatsappNumber = '2348153194222';

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');

    // Clear form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const skills = [
    { name: 'HTML/CSS', level: 95, category: 'Frontend' },
    { name: 'JavaScript', level: 90, category: 'Frontend' },
    { name: 'React', level: 88, category: 'Frontend' },
    { name: 'TypeScript', level: 85, category: 'Frontend' },
    { name: 'Node.js', level: 87, category: 'Backend' },
    { name: 'Git', level: 90, category: 'Tools' },
    { name: 'Docker', level: 75, category: 'Tools' },
  ];

  const projects = [
    {
      title: 'github.com/LekkiTechBro/upwork.com',
      //description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBpAgjyTmbZqNifhkIsHXtr3clSdPvxQ5kIg&s',
      tech: ['React', 'Node.js', 'Html', 'Css', 'Javascript', 'Tailwind'],
      demo: '',  // Add your demo link here
      github: 'https://github.com/repos'  // Add your GitHub repo link here
    },
    // {
    //   title: 'Task Management App',
    //   description: 'Collaborative project management tool with real-time updates, team chat, and file sharing.',
    //   image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    //   tech: ['React', 'Firebase', 'Tailwind'],
    //   demo: '',  // Add your demo link here
    //   github: 'https://github.com/repos'  // Add your GitHub repo link here
    // },
    // {
    //   title: 'Social Media Dashboard',
    //   description: 'Analytics dashboard for tracking social media performance across multiple platforms.',
    //   image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    //   tech: ['Vue.js', 'Express', 'PostgreSQL'],
    //   demo: '',  // Add your demo link here
    //   github: ''  // Add your GitHub repo link here
    // },
    // {
    //   title: 'Weather Forecast App',
    //   description: 'Beautiful weather application with 7-day forecasts, location search, and interactive maps.',
    //   image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop',
    //   tech: ['React', 'API Integration', 'Chart.js'],
    //   demo: '',  // Add your demo link here
    //   github: ''  // Add your GitHub repo link here
    // },
    // {
    //   title: 'Portfolio CMS',
    //   description: 'Content management system for photographers and artists to showcase their work.',
    //   image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop',
    //   tech: ['Next.js', 'Sanity', 'Vercel'],
    //   demo: '',  // Add your demo link here
    //   github: ''  // Add your GitHub repo link here
    // },
    // {
    //   title: 'Fitness Tracking App',
    //   description: 'Mobile-responsive fitness tracker with workout plans, progress charts, and nutrition logging.',
    //   image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop',
    //   tech: ['React Native', 'Node.js', 'MongoDB'],
    //   demo: '',  // Add your demo link here
    //   github: ''  // Add your GitHub repo link here
    // }
  ];

  const experience = [
    {
      year: '2024 - Present',
      title: 'Full-Stack Developer ',
      company: 'SQI College of ICT',
      description: 'Leading development of enterprise web applications, mentoring junior developers, and architecting scalable solutions.'
    },
    // {
    //   year: '2020 - 2022',
    //   title: 'Full-Stack Developer',
    //   company: 'Digital Innovations Inc.',
    //   description: 'Developed and maintained multiple client projects using React, Node.js, and cloud services.'
    // },
    {
      year: '2023 - 2024',
      title: 'Frontend Developer',
      company: 'SQI College of ICT',
      description: 'Built responsive websites and web applications with focus on user experience and performance.'
    },
    {
      year: '2020 - 2024',
      title: 'Bachelor of Political Science',
      company: 'Prince Abubakar Audu University, Kogi State',
      description: 'Graduated with honors. Focused on software engineering and web technologies.'
    }
  ];

  // const testimonials = [
  //   {
  //     name: 'Sarah Johnson',
  //     role: 'CEO, StartupHub',
  //     text: 'Exceptional developer! Delivered our project ahead of schedule with outstanding quality. Highly recommended.',
  //     rating: 5
  //   },
  //   {
  //     name: 'Michael Chen',
  //     role: 'Product Manager, TechCorp',
  //     text: 'Great communication skills and technical expertise. Made our complex requirements seem easy.',
  //     rating: 5
  //   },
  //   {
  //     name: 'Emily Rodriguez',
  //     role: 'Marketing Director, BrandWise',
  //     text: 'Professional, creative, and always goes the extra mile. Our website looks amazing!',
  //     rating: 5
  //   }
  // ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">

        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-md z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                DevPortfolio
              </div>

              <div className="hidden md:flex space-x-8">
                {['home', 'about', 'skills', 'portfolio', 'experience', 'testimonials', 'contact'].map(section => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize hover:text-blue-500 transition-colors ${activeSection === section ? 'text-blue-500 font-semibold' : ''
                      }`}
                  >
                    {section}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {darkMode ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <div className="px-4 py-4 space-y-3">
                {['home', 'about', 'skills', 'portfolio', 'experience', 'testimonials', 'contact'].map(section => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left capitalize py-2 hover:text-blue-500 transition-colors"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 px-4 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center">
              <div className="mb-8 animate-fade-in">
                <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Ogundipe Joseph
                </h1>
                <h2 className="text-2xl md:text-4xl text-gray-600 dark:text-gray-300 mb-6">
                  Full-Stack Web Developer
                </h2>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                  Crafting beautiful, responsive, and user-friendly web experiences with modern technologies
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Contact Me
                </button>
                <button className="px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-2">
                  <Download size={20} />
                  Resume
                </button>
              </div>

              <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                  <Github size={28} />
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                  <Linkedin size={28} />
                </a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                  <Mail size={28} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="../src/assets/image.png
"
                  alt="Profile"
                  className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
                />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Hi, I'm Ogundipe Joseph</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Full-Stack Engineer specialized in bridging the gap between complex backend logic and intuitive frontend systems. With over a year of experience in the [HTML, CSS JAVASCRIPT, TAILWIND, BOOTSTRAP, REACT/NODES.JS] ecosystem, I focus on building resilient architectures that scale with user growth. I don't just write code; I design solutions that prioritize performance, maintainability, and seamless user journeys.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  My journey in web development started with a curiosity about how websites work, and it has evolved into a career where I get to solve complex problems and bring ideas to life through code.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-blue-500" />
                    <span>Ibadan Nigeria</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={20} className="text-blue-500" />
                    <span>Lekkitechbro@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={20} className="text-blue-500" />
                    <span>+234 815 319 4222</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Code size={20} className="text-blue-500" />
                    <span>1+ Years Experience</span>
                  </div>
                </div>

                <div className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                  ✓ Available for Freelance
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Skills & Technologies</h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code size={32} className="text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Frontend Development</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Building responsive and interactive user interfaces with modern frameworks
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Server size={32} className="text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Backend Development</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Creating robust APIs and server-side applications with scalable architecture
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette size={32} className="text-pink-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">UI/UX Design</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Designing intuitive interfaces with focus on user experience and accessibility
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-sm text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">{skill.category}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Featured Projects</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Here are some of my recent works that showcase my skills and experience
            </p>

            <div className="flex justify-center items-center min-h-[400px]">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 mx-auto w-full max-w-sm"
                  >
                    <div className="relative overflow-hidden group">
                      <img
                        src={project.image}
                        //src={github.com/LekkiTechBro/upwork.com}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-blue-500 rounded-full hover:bg-blue-600 transition-colors"
                          >
                            <ExternalLink size={20} />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
                          >
                            <Github size={20} />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Experience & Education</h2>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-500"></div>

              {experience.map((item, index) => (
                <div
                  key={index}
                  className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                    }`}
                >
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-50 dark:border-gray-900"></div>

                  <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="text-blue-500 font-semibold mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <div className="text-gray-600 dark:text-gray-400 font-medium mb-2">
                      {item.company}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section
        <section id="testimonials" className="py-20 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Client Testimonials</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
              What clients say about working with me
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                    "{testimonial.text}"
                  </p>  
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">Get In Touch</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
              Have a project in mind? Let's work together!
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Mail className="text-blue-500" />
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-gray-600 dark:text-gray-400">Lekkitechbro@gmail.com</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Phone className="text-blue-500" />
                    </div>
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="text-gray-600 dark:text-gray-400">+234 815 319 4222</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <MapPin className="text-blue-500" />
                    </div>
                    <div>
                      <div className="font-semibold">Location</div>
                      <div className="text-gray-600 dark:text-gray-400">Ibadan Nigeria</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-400">
              © 2026 Ogundipe Joseph. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Built with React & Tailwind CSS
            </p>
          </div>
        </footer>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg transition-all transform hover:scale-110 z-50"
          >
            <ChevronUp size={24} />
          </button>
        )}
      </div>
    </div>
  );
}
