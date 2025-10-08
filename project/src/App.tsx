import React, { useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


import {
  Code,
  Smartphone,
  Server,
  Award,
  Users,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
  Globe,
  Coffee,
  Bug,
  Megaphone,
  Phone,
  Trophy,
  GraduationCap,
  Briefcase,
  Rocket,
  DollarSign,
  X,
  Mail,
  User,
  MessageSquare,
  BookOpen,
  Target,
  Zap,
  Shield,
  TrendingUp
} from 'lucide-react';
import LeadForm from './components/LeadForm';


function App() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [selectedCourseForForm, setSelectedCourseForForm] = useState('');

  const courses = [
    {
      id: 'web',
      title: 'Full Stack Web Developer',
      icon: Globe,
      duration: '6 Months',
      projects: '10+',
      difficulty: 'Beginner to Advanced',
      color: 'from-blue-600 to-purple-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-purple-50',
      description: 'Master modern web development with React, PHP Laravel, Node.js, and AI tools integration.',
      technologies: ['HTML/CSS', 'JavaScript', 'React', 'PHP Laravel', 'Node.js', 'MySQL', 'AI Tools'],
      certifications: ['JavaScript MKCL KLIC', 'PHP MKCL KLIC', 'Web Development Professional'],
      phases: [
        {
          title: 'Frontend Foundation',
          weeks: 'Month 1',
          goal: 'Build solid frontend basics',
          topics: ['HTML5 & CSS3', 'JavaScript ES6+', 'Responsive Design', 'Git & GitHub'],
          project: 'Personal Portfolio Website',
        },
        {
          title: 'Advanced Frontend & React',
          weeks: 'Month 2',
          goal: 'Build dynamic frontend with modern libraries',
          topics: ['Advanced JavaScript', 'React.js', 'State Management', 'Build Tools'],
          project: 'React-based Task Manager',
        },
        {
          title: 'Backend with PHP & Node.js',
          weeks: 'Month 3-4',
          goal: 'Learn both Node.js and PHP backends',
          topics: ['PHP Laravel/CodeIgniter', 'Node.js & Express', 'MySQL/MongoDB', 'REST APIs'],
          project: 'Blog CMS with Laravel',
        },
        {
          title: 'Full Stack Integration',
          weeks: 'Month 5',
          goal: 'Connect frontend to backend and deploy',
          topics: ['API Integration', 'Authentication', 'Payment Gateway', 'File Uploads'],
          project: 'E-Commerce Store',
        },
        {
          title: 'AI Tools & Final Projects',
          weeks: 'Month 6',
          goal: 'Use AI to enhance coding and build portfolio',
          topics: ['GitHub Copilot', 'ChatGPT for coding', 'Testing & Security', 'Deployment'],
          project: 'AI-assisted Code Generator',
        },
      ],
    },
    {
      id: 'software',
      title: 'Full Stack Software Developer',
      icon: Coffee,
      duration: '6 Months',
      projects: '8+',
      difficulty: 'Intermediate to Advanced',
      color: 'from-orange-600 to-red-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50',
      description: 'Build enterprise-grade applications with Java, Spring Boot, and modern frontend frameworks.',
      technologies: ['Java', 'Spring Boot', 'React/Angular', 'MySQL', 'Microservices', 'Docker', 'AWS'],
      certifications: ['Java MKCL KLIC', 'Python MKCL KLIC', 'Enterprise Java Developer'],
      phases: [
        {
          title: 'Web & Programming Fundamentals',
          weeks: 'Month 1',
          goal: 'Build solid programming foundation',
          topics: ['HTML/CSS', 'JavaScript ES6+', 'Git & GitHub', 'Programming Logic'],
          project: 'Interactive To-Do List',
        },
        {
          title: 'Core Java Mastery',
          weeks: 'Month 2',
          goal: 'Master Java programming concepts',
          topics: ['Java Basics & OOP', 'Advanced Java', 'Collections Framework', 'JDBC'],
          project: 'Student Record Management CLI',
        },
        {
          title: 'Backend with Spring Boot',
          weeks: 'Month 3-4',
          goal: 'Build enterprise backend applications',
          topics: ['Spring Boot Core', 'Spring Ecosystem', 'Database Integration', 'REST APIs'],
          project: 'Employee Management System',
        },
        {
          title: 'Frontend with React/Angular',
          weeks: 'Month 5',
          goal: 'Create modern frontend applications',
          topics: ['React.js/Angular', 'State Management', 'API Integration', 'Form Handling'],
          project: 'Frontend for Employee System',
        },
        {
          title: 'Advanced Topics & Deployment',
          weeks: 'Month 6',
          goal: 'Learn microservices and cloud deployment',
          topics: ['Testing & DevOps', 'Microservices', 'Security & JWT', 'Cloud Deployment'],
          project: 'E-Commerce Microservice System',
        },
      ],
    },
    {
      id: 'mobile',
      title: 'Full Stack Mobile App Developer',
      icon: Smartphone,
      duration: '6 Months',
      projects: '6+',
      difficulty: 'Beginner to Advanced',
      color: 'from-green-600 to-teal-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-teal-50',
      description: 'Create cross-platform mobile applications with React Native and backend integration.',
      technologies: ['React Native', 'JavaScript', 'Node.js', 'Firebase', 'MongoDB', 'App Store', 'Play Store'],
      certifications: ['JavaScript MKCL KLIC', 'Python MKCL KLIC', 'Mobile App Developer'],
      phases: [
        {
          title: 'Mobile Development Foundation',
          weeks: 'Month 1',
          goal: 'Learn mobile app basics and React Native',
          topics: ['React Native Setup', 'Components & Navigation', 'State Management', 'Styling'],
          project: 'Personal Profile App',
        },
        {
          title: 'Advanced React Native',
          weeks: 'Month 2',
          goal: 'Master advanced mobile development concepts',
          topics: ['Advanced Components', 'Animations', 'Device Features', 'Performance'],
          project: 'Weather & News App',
        },
        {
          title: 'Backend Integration',
          weeks: 'Month 3-4',
          goal: 'Connect mobile apps with backend services',
          topics: ['API Integration', 'Authentication', 'Database Connection', 'Push Notifications'],
          project: 'Social Media App',
        },
        {
          title: 'Native Features & Testing',
          weeks: 'Month 5',
          goal: 'Implement native features and testing',
          topics: ['Camera & Gallery', 'Location Services', 'Testing', 'Debugging'],
          project: 'E-Commerce Mobile App',
        },
        {
          title: 'Deployment & Optimization',
          weeks: 'Month 6',
          goal: 'Deploy apps and optimize performance',
          topics: ['App Store Deployment', 'Performance Optimization', 'Analytics', 'Monetization'],
          project: 'Complete App Portfolio',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Software Testing Engineer',
      icon: Bug,
      duration: '6 Months',
      projects: '8+',
      difficulty: 'Beginner to Intermediate',
      color: 'from-purple-600 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-teal-50',
      description: 'Learn manual and automated testing techniques using Selenium, Jest, and CI/CD tools.',
      technologies: ['Manual Testing', 'Selenium', 'Jest', 'Postman', 'CI/CD', 'Agile Testing'],
      certifications: ['ISTQB Foundation', 'Selenium Automation', 'Software Testing Professional'],
      phases: [
        {
          title: 'Testing Fundamentals',
          weeks: 'Month 1',
          goal: 'Understand basics of software testing',
          topics: ['Testing Types & Levels', 'Bug Life Cycle', 'Test Planning', 'Manual Testing Techniques'],
          project: 'Test Plan for Sample Application',
        },
        {
          title: 'Automation Basics',
          weeks: 'Month 2',
          goal: 'Learn Selenium WebDriver basics',
          topics: ['Selenium Setup', 'Locators', 'Test Scripts', 'Page Object Model'],
          project: 'Automated UI Test for E-Commerce Site',
        },
        {
          title: 'API & Unit Testing',
          weeks: 'Month 3',
          goal: 'Test APIs and unit tests with Jest',
          topics: ['REST API Testing with Postman', 'Unit Testing Concepts', 'Jest Basics'],
          project: 'API Tests for Sample Backend',
        },
        {
          title: 'Continuous Testing & CI/CD',
          weeks: 'Month 4-5',
          goal: 'Integrate tests with pipelines',
          topics: ['Jenkins Setup', 'Automated Builds', 'Test Reporting', 'Agile & DevOps'],
          project: 'CI/CD Pipeline with Automated Tests',
        },
        {
          title: 'Advanced Testing & Final Project',
          weeks: 'Month 6',
          goal: 'Advanced techniques and portfolio project',
          topics: ['Performance Testing', 'Security Testing', 'Test Automation Frameworks'],
          project: 'End-to-End Test Automation Suite',
        },
      ],
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing Specialist',
      icon: Megaphone,
      duration: '6 Months',
      projects: '12+',
      difficulty: 'Beginner to Advanced',
      color: 'from-pink-600 to-red-600',
      bgColor: 'bg-gradient-to-br from-pink-50 to-red-50',
      description: 'Master SEO, PPC, content marketing, social media strategies, and analytics.',
      technologies: ['SEO', 'Google Ads', 'Content Marketing', 'Social Media', 'Google Analytics', 'Email Marketing'],
      certifications: ['Google Ads Certified', 'HubSpot Content Marketing', 'Digital Marketing Professional'],
      phases: [
        {
          title: 'Marketing Fundamentals',
          weeks: 'Month 1',
          goal: 'Understand basics of digital marketing',
          topics: ['Marketing Concepts', 'Buyer Personas', 'Marketing Funnel', 'Competitor Analysis'],
          project: 'Marketing Strategy for Local Business',
        },
        {
          title: 'SEO & Content Marketing',
          weeks: 'Month 2',
          goal: 'Learn SEO best practices and content creation',
          topics: ['Keyword Research', 'On-page SEO', 'Blog Writing', 'Content Calendar'],
          project: 'SEO Audit and Content Plan',
        },
        {
          title: 'Paid Ads & PPC',
          weeks: 'Month 3',
          goal: 'Create and optimize Google Ads campaigns',
          topics: ['Google Ads Setup', 'Bidding Strategies', 'Ad Copywriting', 'Conversion Tracking'],
          project: 'Google Ads Campaign for Product Launch',
        },
        {
          title: 'Social Media & Email Marketing',
          weeks: 'Month 4-5',
          goal: 'Manage social channels and email campaigns',
          topics: ['Social Media Strategies', 'Facebook/Instagram Ads', 'Email Campaigns', 'Automation Tools'],
          project: 'Social Media Marketing Plan',
        },
        {
          title: 'Analytics & Final Project',
          weeks: 'Month 6',
          goal: 'Analyze data and finalize campaign',
          topics: ['Google Analytics', 'A/B Testing', 'Reporting', 'Marketing ROI'],
          project: 'Complete Digital Marketing Campaign',
        },
      ],
    },
  ];


  const selectedCourseData = courses.find(course => course.id === selectedCourse);

  const handleEnrollClick = (courseTitle: string) => {
    setSelectedCourseForForm(courseTitle);
    setShowLeadForm(true);
  };

  const benefits = [
    {
      icon: Award,
      title: '3+ MKCL KLIC Certifications',
      description: 'Get certified in multiple programming languages with industry-recognized credentials'
    },
    {
      icon: Trophy,
      title: 'Master Certification',
      description: 'Earn specialized master certification in your chosen development track'
    },
    {
      icon: GraduationCap,
      title: 'Interview Preparation',
      description: 'Comprehensive interview prep with mock sessions and technical question practice'
    },
    {
      icon: Briefcase,
      title: 'Business Guidance',
      description: 'Learn entrepreneurship skills and how to start your own tech consulting business'
    },
    {
      icon: DollarSign,
      title: 'Freelancing Guidance',
      description: 'Master client acquisition, project pricing, and building a successful freelance career'
    }
  ];


  if (selectedCourse && selectedCourseData) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="text-gray-600 hover:text-gray-900 flex items-center space-x-2"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                  <span>Back to Courses</span>
                </button>
              </div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                 <img src="./assets/auxiremlogo.png" alt="Auxirem Academy Logo" className="h-8 w-auto" />
              </div>
              <a
                href="https://www.auxirem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Visit Website
              </a>
            </div>
          </div>
        </header>

        {/* Course Detail Header */}
        <section className={`${selectedCourseData.bgColor} py-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <selectedCourseData.icon className="w-16 h-16 text-gray-700" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {selectedCourseData.title} Course
              </h1>
              <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                {selectedCourseData.description}
              </p>
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-semibold">{selectedCourseData.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-semibold">{selectedCourseData.projects} Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-semibold">{selectedCourseData.difficulty}</span>
                </div>
              </div>
              <button
                className={`bg-gradient-to-r ${selectedCourseData.color} text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-lg`}
                onClick={() => handleEnrollClick(selectedCourseData.title)}
              >
                Enroll Now - Start Your Journey
              </button>
            </div>
          </div>
        </section>

        {/* Course Curriculum */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Complete Course Curriculum
            </h2>
            <div className="space-y-8">
              {selectedCourseData.phases.map((phase, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-6">
                    <div className={`bg-gradient-to-r ${selectedCourseData.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 md:mb-0">
                          {phase.title}
                        </h3>
                        <span className="text-sm font-semibold text-gray-600 bg-white px-3 py-1 rounded-full">
                          {phase.weeks}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-4 font-medium">
                        <strong>Goal:</strong> {phase.goal}
                      </p>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Topics Covered:</h4>
                          <ul className="space-y-2">
                            {phase.topics.map((topic, topicIndex) => (
                              <li key={topicIndex} className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700">{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Project:</h4>
                          <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                            <p className="text-gray-700 font-medium">{phase.project}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Three Column Layout: Technologies, Benefits, Outcomes */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Technologies & Tools */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <Code className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Technologies & Tools</h3>
                </div>
                <div className="space-y-3">
                  {selectedCourseData.technologies.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Benefits */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <Star className="w-8 h-8 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-gray-900">Course Benefits</h3>
                </div>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <benefit.icon className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                        <p className="text-sm text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Success Outcomes */}
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <Trophy className="w-8 h-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Success Outcomes</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Portfolio with {selectedCourseData.projects} projects</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Industry-ready skills</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Job placement assistance</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Freelancing opportunities</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Startup guidance</span>
                  </div>
                </div>

                {/* Official Certifications */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-500" />
                    Official Certifications
                  </h4>
                  <div className="space-y-2">
                    {selectedCourseData.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>

                  {/* MKCL KLIC Highlight */}
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-semibold text-yellow-800">MKCL KLIC Partnership</span>
                    </div>
                    <p className="text-xs text-yellow-700 mt-1">
                      Official certification partner for industry-recognized credentials
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`py-16 bg-gradient-to-r ${selectedCourseData.color}`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your {selectedCourseData.title} Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of successful developers who started their career with Auxirem
            </p>
            <button
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
              onClick={() => handleEnrollClick(selectedCourseData.title)}
            >
              Enroll Now - Limited Time Offer
            </button>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/80">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>6 Months Duration</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>MKCL KLIC Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Job Guarantee</span>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Form Modal */}
        {showLeadForm && (
          <LeadForm
            isOpen={showLeadForm}
            onClose={() => setShowLeadForm(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
               <img src="./assets/auxiremlogo.png" alt="Auxirem Academy Logo" className="h-10 w-auto" />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#courses" className="text-gray-700 hover:text-blue-600 font-medium">Courses</a>
              <a
                href="https://www.auxirem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Visit Website
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Master Full Stack Development
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                With Industry Experts
              </span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Choose from our comprehensive 6-month courses designed to transform you into a job-ready developer.
              Get MKCL KLIC certified and build a portfolio that stands out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore All Courses
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-700 font-medium">Students Trained</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-700 font-medium">Job Placement</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">3+</div>
              <div className="text-gray-700 font-medium">MKCL Certifications</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">6</div>
              <div className="text-gray-700 font-medium">Months Duration</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Choose Your Development Path
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              All courses are 6 months long and include MKCL KLIC certifications, hands-on projects, 
              and comprehensive career support.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 m-auto">
            {courses.map((course) => (
              <div key={course.id} className={`${course.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200`}>
                <div className="text-center mb-6">
                  <course.icon className="w-16 h-16 mx-auto mb-4 text-gray-700" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-700">{course.description}</p>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold text-gray-900">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Projects:</span>
                    <span className="font-semibold text-gray-900">{course.projects}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Level:</span>
                    <span className="font-semibold text-gray-900">{course.difficulty}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-yellow-500" />
                    Certifications Include:
                  </h4>
                  <div className="space-y-2">
                    {course.certifications.slice(0, 2).map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{cert}</span>
                      </div>
                    ))}
                    <div className="text-sm text-gray-600 font-medium">
                      +{course.certifications.length - 2} more certifications
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedCourse(course.id)}
                    className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-300 border border-gray-200"
                  >
                    View Curriculum
                  </button>
                  <button
                    className={`w-full bg-gradient-to-r ${course.color} text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                    onClick={() => handleEnrollClick(course.title)}
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section id="courses" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Choose Your Development Path
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              All courses are 6 months long and include MKCL KLIC certifications, hands-on projects,
              and comprehensive career support.
            </p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            spaceBetween={20}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {courses.map((course) => (
              <SwiperSlide key={course.id}>
                <div
                  className={`${course.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200`}
                >
                  <div className="text-center mb-6">
                    <course.icon className="w-16 h-16 mx-auto mb-4 text-gray-700" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-700">{course.description}</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold text-gray-900">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Projects:</span>
                      <span className="font-semibold text-gray-900">{course.projects}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span className="font-semibold text-gray-900">{course.difficulty}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Award className="w-4 h-4 mr-2 text-yellow-500" />
                      Certifications Include:
                    </h4>
                    <div className="space-y-2">
                      {course.certifications.slice(0, 2).map((cert, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">{cert}</span>
                        </div>
                      ))}
                      <div className="text-sm text-gray-600 font-medium">
                        +{course.certifications.length - 2} more certifications
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => setSelectedCourse(course.id)}
                      className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-300 border border-gray-200"
                    >
                      View Curriculum
                    </button>
                    <button
                      className={`w-full bg-gradient-to-r ${course.color} text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                      onClick={() => handleEnrollClick(course.title)}
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section> */}


      {/* Why Choose Auxirem */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Auxirem?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We provide comprehensive training that goes beyond coding to prepare you for a successful tech career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-yellow-50 border border-yellow-200">
              <Award className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">MKCL KLIC Certified</h3>
              <p className="text-gray-700">Get industry-recognized certifications in 3+ programming languages</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-blue-50 border border-blue-200">
              <Users className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Mentorship</h3>
              <p className="text-gray-700">Learn from industry professionals with 10+ years of experience</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-green-50 border border-green-200">
              <Target className="w-12 h-12 mx-auto mb-4 text-green-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Job Guarantee</h3>
              <p className="text-gray-700">95% job placement rate with our comprehensive career support</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-purple-50 border border-purple-200">
              <Rocket className="w-12 h-12 mx-auto mb-4 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Hands-on Projects</h3>
              <p className="text-gray-700">Build real-world applications for your professional portfolio</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-200">
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Business & Freelancing</h3>
              <p className="text-gray-700">Learn entrepreneurship and freelancing skills for independent success</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-red-50 border border-red-200">
              <Zap className="w-12 h-12 mx-auto mb-4 text-red-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Latest Technologies</h3>
              <p className="text-gray-700">Stay current with modern frameworks, tools, and industry best practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join our next batch and become a certified full stack developer in just 6 months
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore All Courses
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
              Schedule a Call
            </button>
          </div>

          {/* Guarantee Section */}
          <div className="flex flex-wrap justify-center gap-6 text-white/90">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>MKCL KLIC Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5" />
              <span>Job Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Expert Mentorship</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>6 Months Duration</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">Auxirem Technology</div>
              <p className="text-gray-400 mb-4">
                Transforming careers through comprehensive full stack development training.
              </p>
              <div className="flex space-x-4">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">support@auxirem.com</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Courses</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Full Stack Web Developer</li>
                <li>Full Stack Software Developer</li>
                <li>Mobile App Developer</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Team</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Student Portal</li>
                <li>Community</li>
                <li>Resources</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Auxirem. All rights reserved. | MKCL KLIC Certified Training Partner</p>
          </div>
        </div>
      </footer>

      {/* Lead Form Modal */}
      {showLeadForm && (
        <LeadForm
          isOpen={showLeadForm}
          onClose={() => setShowLeadForm(false)}
        />
      )}
    </div>
  );
}
export default App;