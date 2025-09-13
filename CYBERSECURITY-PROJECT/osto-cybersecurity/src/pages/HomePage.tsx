import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation, AnimatePresence, easeInOut } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheckIcon, LockClosedIcon, ServerIcon, DocumentTextIcon, CpuChipIcon, CloudIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [cursorVisible, setCursorVisible] = useState(true);
  const statsControls = useAnimation();
  const particlesRef = useRef<HTMLDivElement>(null);
  
  // For particle system
  useEffect(() => {
    if (!particlesRef.current) return;
    
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // Random position
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      // Random size
      const size = Math.random() * 8 + 2;
      
      // Random opacity
      const opacity = Math.random() * 0.5 + 0.3;
      
      // Random duration
      const duration = Math.random() * 15 + 10;
      
      // Apply styles
      particle.style.left = `${x}%`;
      particle.style.top = `${y}%`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.opacity = opacity.toString();
      particle.style.animation = `float ${duration}s linear infinite`;
      
      particlesRef.current?.appendChild(particle);
      
      // Remove after animation
      setTimeout(() => {
        if (particlesRef.current?.contains(particle)) {
          particlesRef.current?.removeChild(particle);
        }
      }, duration * 1000);
    };
    
    // Create initial particles
    for (let i = 0; i < 30; i++) {
      createParticle();
    }
    
    // Add new particles periodically
    const interval = setInterval(() => {
      if (particlesRef.current) {
        createParticle();
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const textsToType = [
    'Enterprise-Grade Security',
    'Threat Detection',
    'Compliance Automation',
    'Zero Trust Access'
  ];

  useEffect(() => {
    const text = textsToType[currentTextIndex];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(text.substring(0, typedText.length + 1));
        setTypingSpeed(150);
        
        if (typedText === text) {
          setIsDeleting(true);
          setTypingSpeed(100);
          setTimeout(() => {
            setTypingSpeed(50);
          }, 1000);
        }
      } else {
        setTypedText(text.substring(0, typedText.length - 1));
        
        if (typedText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((currentTextIndex + 1) % textsToType.length);
        }
      }
    }, typingSpeed);
    
    return () => clearTimeout(timer);
  }, [typedText, currentTextIndex, isDeleting, typingSpeed]);
  
  // Blinking cursor effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530);
    
    return () => clearInterval(cursorInterval);
  }, []);
  
  // Animate stats when in view
  useEffect(() => {
    statsControls.start(i => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8 }
    }));
  }, [statsControls]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  
  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: easeInOut // Using imported easeInOut function
      }
    }
  };
  
  const pulseVariants = {
    initial: { scale: 1, opacity: 0.8 },
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };
  
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  
  const securityModules = [
    { 
      title: 'Endpoint Security', 
      icon: ShieldCheckIcon, 
      description: 'Protect all devices with advanced threat detection and response capabilities.',
      color: 'from-cyberpunk-blue to-cyberpunk-purple'
    },
    { 
      title: 'Network Security', 
      icon: ServerIcon, 
      description: 'Secure your network infrastructure with real-time monitoring and protection.',
      color: 'from-cyberpunk-purple to-cyberpunk-pink'
    },
    { 
      title: 'Cloud Security', 
      icon: CloudIcon, 
      description: 'Safeguard your cloud environments with comprehensive security solutions.',
      color: 'from-cyberpunk-pink to-cyberpunk-blue'
    },
    { 
      title: 'Compliance', 
      icon: DocumentTextIcon, 
      description: 'Meet regulatory requirements with automated compliance management tools.',
      color: 'from-cyberpunk-blue to-cyberpunk-teal'
    }
  ];
  
  const statsItems = [
    { value: '99.9%', label: 'Uptime', custom: '%' },
    { value: '3,500+', label: 'Threats Blocked Daily', custom: '+' },
    { value: '15', label: 'Min Response Time', custom: 'min' },
    { value: '24/7', label: 'Support', custom: '/7' }
  ];

  // Stats counter
  const [stats, setStats] = useState({
    threatsBlocked: 0,
    customersProtected: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => ({
        threatsBlocked: Math.min(prevStats.threatsBlocked + 123, 10000000),
        customersProtected: Math.min(prevStats.customersProtected + 1, 500)
      }));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-cyberpunk-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-cyberpunk-black text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-cyberpunk-darkBlue via-cyberpunk-blue to-cyberpunk-purple opacity-30"></div>
          <div className="absolute inset-0 hex-grid"></div>
          <div className="data-stream"></div>
        </div>
        
        <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Particles will be added here dynamically */}
        </div>
        
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div 
              variants={floatingVariants}
              initial="initial"
              animate="animate"
              className="mb-8 relative inline-block"
            >
              <motion.div 
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 opacity-75 blur-sm"
                variants={pulseVariants}
                initial="initial"
                animate="animate"
              />
              <div className="relative bg-cyber-darkGray rounded-full p-1 border border-accent-500 cyber-border">
                <div className="w-24 h-24 flex items-center justify-center">
                  <ShieldCheckIcon className="w-16 h-16 text-accent-500 cyber-glow" />
                </div>
              </div>
            </motion.div>
            
            <h1 className="font-cyber text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              <span className="block gradient-text cyber-glow">Enterprise-Grade Security</span>
              <span className="block text-gray-100">for Startups in 9 Minutes</span>
            </h1>
            
            <div className="h-12 mb-8">
              <p className="text-xl lg:text-2xl">
                <span className="text-gray-100">Protecting your business from </span>
                <span className="text-accent-500 font-semibold cyber-glow">{typedText}</span>
                <span className={`ml-1 inline-block ${cursorVisible ? 'opacity-100' : 'opacity-0'} text-accent-500`}>|</span>
              </p>
            </div>
            
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
              <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
                <Link
                  to="/demo"
                  className="btn-primary btn-glow flex items-center justify-center px-4 py-3 border border-accent-500 text-base font-cyber rounded-md shadow-sm sm:px-8 bg-cyber-black text-accent-500 cyber-glow"
                >
                  Get Protected in 9 Minutes
                </Link>
                <a
                  href="#security-modules"
                  className="btn-outline flex items-center justify-center px-4 py-3 text-base font-cyber rounded-md shadow-sm sm:px-8 bg-cyber-darkGray text-accent-500 border-accent-500 hover:border-primary-500 cyber-glow"
                >
                  Explore Security Modules
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Value Proposition Grid */}
      <div className="py-16 sm:py-24 lg:py-32 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-500 tracking-wide uppercase cyber-glow">Security Pillars</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl lg:text-5xl">Comprehensive Protection for Modern Businesses</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our platform delivers enterprise-grade security through four key pillars designed to protect your business at every level.</motion.p>
          </motion.div>

          <div className="mt-16">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card cyber-border bg-cyber-black rounded-lg"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-500 rounded-md shadow-lg cyber-glow">
                        <ShieldCheckIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-accent-500 tracking-tight cyber-glow">Endpoint Security</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Protect your devices with next-gen antimalware, device control, and data leakage prevention.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card cyber-border bg-cyber-black rounded-lg"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-secondary-500 rounded-md shadow-lg cyber-glow">
                        <LockClosedIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-accent-500 tracking-tight cyber-glow">Network Security</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Implement Zero Trust Network Access, web filtering, and advanced threat detection.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card cyber-border bg-cyber-black rounded-lg"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-accent-500 rounded-md shadow-lg cyber-glow">
                        <ServerIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-accent-500 tracking-tight cyber-glow">Cloud Security</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Secure your applications with WAF, API protection, and cloud security posture management.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card cyber-border bg-cyber-black rounded-lg"
              >
                <div className="flow-root rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-700 rounded-md shadow-lg cyber-glow">
                        <DocumentTextIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-accent-500 tracking-tight cyber-glow">Compliance & VAPT</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Automate security questionnaires, vulnerability assessments, and compliance reporting.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Security Modules Showcase */}
      <div id="security-modules" className="py-16 bg-cyber-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-600 tracking-wide uppercase">Security Modules</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Comprehensive Protection Suite</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our modular security platform allows you to choose the protection you need today and scale as your business grows.</motion.p>
          </motion.div>

          <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Endpoint Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <ShieldCheckIcon className="h-8 w-8 text-primary-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-100">Endpoint Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-400">Protect your devices with advanced threat prevention, device control, and data loss prevention.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Next-Gen Antimalware</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Device Control & USB Protection</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Application Control</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/endpoint-security" className="text-primary-600 hover:text-primary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Network Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <LockClosedIcon className="h-8 w-8 text-secondary-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-100">Network Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-400">Secure your network with Zero Trust access controls, web filtering, and traffic analysis.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Zero Trust Network Access</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Web Filtering & Content Control</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Threat Detection Engine</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/network-security" className="text-secondary-600 hover:text-secondary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Cloud Security Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <ServerIcon className="h-8 w-8 text-accent-500" />
                  <h3 className="ml-3 text-xl font-bold text-gray-100">Cloud Security</h3>
                </div>
                <p className="mt-4 text-base text-gray-400">Protect your cloud applications and infrastructure with comprehensive security tools.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Web Application Firewall</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">API Security & Rate Limiting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Cloud Security Posture Management</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/cloud-security" className="text-accent-600 hover:text-accent-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>

            {/* Compliance Card */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="card overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <DocumentTextIcon className="h-8 w-8 text-primary-700" />
                  <h3 className="ml-3 text-xl font-bold text-gray-100">Compliance & VAPT</h3>
                </div>
                <p className="mt-4 text-base text-gray-400">Streamline compliance processes and identify vulnerabilities with automated tools.</p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Security Questionnaire Automation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Vulnerability Assessment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                    <span className="ml-2 text-sm text-gray-400">Compliance Reporting</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link to="/compliance" className="text-primary-600 hover:text-primary-800 font-medium">Learn more →</Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Trust & Social Proof */}
      <div className="bg-cyber-black py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-600 tracking-wide uppercase">Trusted Security</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Protecting Businesses Worldwide</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Join hundreds of startups and enterprises that trust Osto.one for their cybersecurity needs.</motion.p>
          </motion.div>

          {/* Stats Counter */}
          <div className="mt-10">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8">
              <div className="border-t-2 border-cyber-gray pt-6">
                <dt className="text-base font-medium text-gray-400">Threats Blocked</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-primary-600">{stats.threatsBlocked.toLocaleString()}</dd>
              </div>

              <div className="border-t-2 border-cyber-gray pt-6">
                <dt className="text-base font-medium text-gray-400">Customers Protected</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-secondary-600">{stats.customersProtected.toLocaleString()}+</dd>
              </div>
            </dl>
          </div>

          {/* Testimonials */}
          <div className="mt-16">
            <h3 className="text-lg font-medium text-gray-100 mb-6">What Our Customers Say</h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 text-primary-600">
                      <span className="text-xl font-bold">A</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Amazing Protection</h4>
                    <div className="mt-1 text-sm text-gray-400">
                      <p>"Osto.one has transformed our security posture. Implementation was quick and the protection is enterprise-grade."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-100">Sarah Johnson</p>
                      <p className="text-sm text-gray-400">CTO, TechStart Inc.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary-100 text-secondary-600">
                      <span className="text-xl font-bold">B</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Compliance Made Easy</h4>
                    <div className="mt-1 text-sm text-gray-400">
                      <p>"The compliance automation tools saved us countless hours during our SOC2 certification process."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-100">Michael Chen</p>
                      <p className="text-sm text-gray-400">CISO, FinTech Solutions</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-accent-100 text-accent-600">
                      <span className="text-xl font-bold">C</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold">Exceptional Support</h4>
                    <div className="mt-1 text-sm text-gray-400">
                      <p>"The team at Osto.one goes above and beyond. Their security expertise has been invaluable to our growing team."</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-100">Emily Rodriguez</p>
                      <p className="text-sm text-gray-400">CEO, HealthTech Innovations</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-16">
            <h3 className="text-lg font-medium text-gray-100 mb-6">Security Certifications</h3>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-gray rounded-lg cyber-border">
                <span className="text-gray-300 font-bold">ISO 27001</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-gray rounded-lg cyber-border">
                <span className="text-gray-300 font-bold">SOC 2 Type II</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-gray rounded-lg cyber-border">
                <span className="text-gray-300 font-bold">GDPR Compliant</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-gray rounded-lg cyber-border">
                <span className="text-gray-300 font-bold">HIPAA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="bg-cyber-darkGray cyber-glow">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to secure your business?</span>
            <span className="block text-accent-400">Get protected in just 9 minutes.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/demo"
                className="btn-outline inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md"
              >
                Get Started
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                to="/demo"
                className="btn-primary inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;