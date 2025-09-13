import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ServerIcon, CloudIcon, ShieldCheckIcon, LockClosedIcon } from '@heroicons/react/24/outline';

const CloudSecurityPage: React.FC = () => {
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

  return (
    <div className="bg-cyber-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-900 to-primary-700 text-white cyber-glow">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-primary-700 opacity-90"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <div className="flex flex-col md:flex-row items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mx-auto md:mx-0 h-24 w-24 mb-6 md:mr-8"
              >
                <ServerIcon className="h-full w-full text-accent-500" />
              </motion.div>
              
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
                  <span className="block">Cloud Security</span>
                  <span className="block text-accent-500">Protect Your Digital Assets</span>
                </h1>
                
                <p className="text-xl max-w-3xl">
                  Secure your cloud applications and infrastructure with comprehensive protection tools.
                </p>
              </div>
            </div>
            
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start">
              <div className="space-y-4 sm:space-y-0 sm:inline-grid sm:grid-cols-2 sm:gap-5">
                <Link
                  to="/demo"
                  className="btn-primary flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm sm:px-8"
                >
                  Get Protected Now
                </Link>
                <a
                  href="#features"
                  className="btn-outline flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm sm:px-8"
                >
                  Explore Features
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Key Features */}
      <div id="features" className="py-16 sm:py-24 lg:py-32 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-500 tracking-wide uppercase">Key Features</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Comprehensive Cloud Protection</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our cloud security solution provides multi-layered protection for your applications and infrastructure.</motion.p>
          </motion.div>

          <div className="mt-16">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card bg-cyber-black cyber-border"
              >
                <div className="flow-root rounded-lg px-6 pb-8 bg-cyber-darkGray">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-600 rounded-md shadow-lg cyber-glow">
                        <ShieldCheckIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-100 tracking-tight">Web Application Firewall</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Protect your web applications from common vulnerabilities and attacks with our advanced WAF.
                    </p>
                    <ul className="mt-4 space-y-2">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">OWASP Top 10 Protection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Bot Protection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">DDoS Mitigation</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card bg-cyber-black cyber-border"
              >
                <div className="flow-root rounded-lg px-6 pb-8 bg-cyber-darkGray">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-600 rounded-md shadow-lg cyber-glow">
                        <LockClosedIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-100 tracking-tight">API Security</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Secure your APIs with authentication, authorization, and rate limiting controls.
                    </p>
                    <ul className="mt-4 space-y-2">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">API Gateway Protection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Rate Limiting & Throttling</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Schema Validation</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card bg-cyber-black cyber-border"
              >
                <div className="flow-root rounded-lg px-6 pb-8 bg-cyber-darkGray">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-600 rounded-md shadow-lg cyber-glow">
                        <CloudIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-100 tracking-tight">Cloud Security Posture Management</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Continuously monitor and secure your cloud infrastructure against misconfigurations and compliance violations.
                    </p>
                    <ul className="mt-4 space-y-2">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Configuration Assessment</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Compliance Monitoring</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Remediation Guidance</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="pt-6 card bg-cyber-black cyber-border"
              >
                <div className="flow-root rounded-lg px-6 pb-8 bg-cyber-darkGray">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary-600 rounded-md shadow-lg cyber-glow">
                        <ServerIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-100 tracking-tight">Container Security</h3>
                    <p className="mt-5 text-base text-gray-400">
                      Protect your containerized applications with vulnerability scanning and runtime protection.
                    </p>
                    <ul className="mt-4 space-y-2">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Image Scanning</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Runtime Protection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 h-5 w-5 text-accent-500">✓</span>
                        <span className="ml-2 text-sm text-gray-400">Kubernetes Security</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cloud Providers */}
      <div className="py-16 bg-cyber-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-500 tracking-wide uppercase">Cloud Providers</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Works With Your Cloud</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our cloud security solution integrates seamlessly with all major cloud providers.</motion.p>
          </motion.div>

          <div className="mt-16">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">AWS</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">Azure</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">Google Cloud</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">IBM Cloud</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">Oracle Cloud</span>
              </div>
              <div className="col-span-1 flex justify-center py-8 px-8 bg-cyber-black rounded-lg shadow cyber-border">
                <span className="text-accent-500 font-bold">Digital Ocean</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-16 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-500 tracking-wide uppercase">How It Works</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Simple Integration, Powerful Protection</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our cloud security solution is designed for easy integration and minimal management overhead.</motion.p>
          </motion.div>

          <div className="mt-16">
            <div className="lg:grid lg:grid-cols-3 lg:gap-8">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center cyber-border p-4 rounded-lg bg-cyber-black"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white mx-auto cyber-glow">
                  <span className="text-lg font-bold">1</span>
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-gray-100">Connect Your Cloud</h3>
                <p className="mt-2 text-base text-gray-400">
                  Connect your cloud accounts with our secure, read-only integration that takes just minutes to set up.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-10 lg:mt-0 text-center cyber-border p-4 rounded-lg bg-cyber-black"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white mx-auto cyber-glow">
                  <span className="text-lg font-bold">2</span>
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-gray-100">Assess & Secure</h3>
                <p className="mt-2 text-base text-gray-400">
                  Our platform automatically assesses your cloud environment and provides recommendations for improvement.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-10 lg:mt-0 text-center cyber-border p-4 rounded-lg bg-cyber-black"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white mx-auto cyber-glow">
                  <span className="text-lg font-bold">3</span>
                </div>
                <h3 className="mt-5 text-lg leading-6 font-medium text-gray-100">Monitor & Respond</h3>
                <p className="mt-2 text-base text-gray-400">
                  Get real-time alerts and detailed reports on security events across your cloud infrastructure.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Security Dashboard */}
      <div className="py-16 bg-cyber-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-base font-semibold text-primary-500 tracking-wide uppercase cyber-glow">Cloud Dashboard</motion.h2>
            <motion.p variants={itemVariants} className="mt-2 text-3xl font-extrabold text-gray-100 sm:text-4xl">Comprehensive Visibility</motion.p>
            <motion.p variants={itemVariants} className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">Our intuitive dashboard provides complete visibility into your cloud security posture.</motion.p>
          </motion.div>

          <div className="mt-16">
            <div className="bg-cyber-black rounded-lg shadow p-8 flex justify-center items-center h-96 cyber-border">
              <div className="text-center">
                <p className="text-accent-500 mb-4 cyber-glow">Cloud Security Dashboard</p>
                <p className="text-sm text-gray-400">(Dashboard will appear in the live demo)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="bg-primary-800">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl cyber-glow">
            <span className="block">Ready to secure your cloud?</span>
            <span className="block text-accent-500">Get protected in just 9 minutes.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center px-5 py-3 border border-accent-500 text-base font-medium rounded-md text-white bg-cyber-black hover:bg-cyber-darkGray cyber-glow"
              >
                Get Started
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow cyber-border">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-3 border border-primary-500 text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 cyber-glow"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudSecurityPage;