import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  MessageSquare,
  GraduationCap as Graduation,
  Menu,
  X,
  Info,
  Users,
  Code,
  Globe,
  Award,
  Moon,
  Sun
} from 'lucide-react';
import Chatbot from './components/Chatbot';
import Documentation from './components/Documentation';
import Courses from './components/Courses';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize from localStorage or system preference
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode !== null) {
      return savedMode === "true";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Update dark mode classes and localStorage when dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-900 dark:to-indigo-900 text-gray-900 dark:text-white transition-colors ${darkMode ? 'dark' : ''}`}>
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-amber-200">
                CodeLife
              </h1>
              <span className="ml-2 text-white hidden sm:inline">- Inspiring Coders</span>
            </div>

            <div className="hidden md:flex space-x-4 items-center">
              {[
                { id: 'about', icon: <Info size={20} />, label: 'About' },
                { id: 'chat', icon: <MessageSquare size={20} />, label: 'Chat' },
                { id: 'docs', icon: <BookOpen size={20} />, label: 'Docs' },
                { id: 'courses', icon: <Graduation size={20} />, label: 'Courses' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeTab === item.id
                    ? 'bg-white/20 backdrop-blur-sm shadow-md'
                    : 'hover:bg-white/10'
                    }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-white/20 transition-all"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-white/20 transition-all mr-2"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-white/20 transition-all"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-gradient-to-b from-indigo-700 to-purple-700 pb-4">
            <div className="px-2 pt-2 pb-3 space-y-2">
              {[
                { id: 'about', icon: <Info size={20} />, label: 'About' },
                { id: 'chat', icon: <MessageSquare size={20} />, label: 'Chat' },
                { id: 'docs', icon: <BookOpen size={20} />, label: 'Documentation' },
                { id: 'courses', icon: <Graduation size={20} />, label: 'Courses' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left ${activeTab === item.id
                    ? 'bg-white/20 backdrop-blur-sm'
                    : 'hover:bg-white/10'
                    }`}
                >
                  <div>{item.icon}</div>
                  <span className="text-lg">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'chat' && <Chatbot darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />}
        {activeTab === 'docs' && <Documentation darkMode={darkMode} />}
        {activeTab === 'courses' && <Courses darkMode={darkMode} />}
        {activeTab === 'about' && (
          <div className="space-y-16">
            <section className="text-center py-12 md:py-20">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
                  About CodeLife
                </h1>
                <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  Empowering the next generation of developers with cutting-edge tools,
                  comprehensive resources, and a vibrant community.
                </p>
                <div className="bg-white/80 dark:bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg max-w-2xl mx-auto border border-white/20">
                  <p className="text-indigo-800 dark:text-indigo-100 text-lg italic">
                    "We believe everyone should have access to quality coding education,
                    regardless of their background or experience level."
                  </p>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
                Why Developers Love CodeLife
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Users className="text-indigo-600 dark:text-indigo-300" size={28} />,
                    title: "Thriving Community",
                    description: "Connect with 50,000+ developers across the globe by actively developing your skills"
                  },
                  {
                    icon: <Code className="text-purple-600 dark:text-purple-300" size={28} />,
                    title: "Hands-on Learning",
                    description: "Interactive chatbot learning and knowledge through documentations and courses"
                  },
                  {
                    icon: <Award className="text-amber-500 dark:text-amber-300" size={28} />,
                    title: "Code-Curated",
                    description: "Content created and reviewed by industry professionals and tech leaders."
                  }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:border-indigo-100"
                  >
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-700 dark:to-gray-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Join the Movement Section */}
            <section className="py-16 text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
                  Join the Movement
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Be part of a global initiative that's changing how coding is learned and shared. Discover a future of endless possibilities.
                </p>
                <div className="relative overflow-hidden rounded-xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1470&q=80"
                    alt="Developers collaborating"
                    className="w-full h-64 md:h-96 object-cover transform hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70 to-purple-900/30 flex items-end justify-center pb-8">
                    <button 
                      onClick={() => setActiveTab('courses')}
                      className="bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-indigo-900 font-bold px-8 py-3 rounded-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                    >
                      Start Learning Now
                    </button>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab('docs')}
                    className="text-indigo-200 hover:text-white transition text-left"
                  >
                    Documentation
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('courses')}
                    className="text-indigo-200 hover:text-white transition text-left"
                  >
                    Courses
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us / Give Feedback</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:codelifesupport@gmail.com"
                    className="text-indigo-200 hover:text-white transition"
                  >
                    codelifesupport@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-indigo-500 mt-8 pt-8 text-center text-indigo-300">
            <p>© {new Date().getFullYear()} CodeLife. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;