import React, { useState } from 'react';

interface CoursesProps {
  darkMode: boolean;
}

import AngelaYuImage from '../components/images/angela_yu_full_stack.png';
import Maximilan_Javascript from '../components/images/javascript_maximilan.png';
// import Maximilan_React from '../components/images/reac_maximilan.png';
import cse_harvard from '../components/images/cs50_Cse_harvard.png';
import python_for_everyone from '../components/images/severance_python.png';
import stanford_ml from '../components/images/ml_stanford.png';
import flutter_angela_yu from '../components/images/flutter_Angelayu.png';
import hopkins_datascience from '../components/images/hopkins_datascience.png';
import sigma_Webdev from '../components/images/sigma_web_harry.png';
import striver_dsa from '../components/images/striver_Dsa.png';
import tech_with_tim_python from '../components/images/tech_with_tim_python.png';
import web_dev_telugu from '../components/images/web_dev_telugu.png';
import google_data_analytics from '../components/images/google_data_analytics.png';
import sigma_7o from '../components/images/sigma7O_apnacollege.png';
import deep_learning from '../components/images/coursera_deep_learning.png';
import unity_2d from '../components/images/c_hash_unity_udemyy.png';

const Courses = ({ darkMode }: CoursesProps) => {
  const courses = [
    {
      title: 'The Complete Web Development Bootcamp',
      instructor: 'Angela Yu',
      platform: 'Udemy',
      price: 'Paid',
      rating: 4.7,
      students: 900000,
      duration: '54h',
      category: 'Web Development',
      popular: true,
      image: AngelaYuImage,
      link: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
    },
    {
      title: 'JavaScript - The Complete Guide',
      instructor: 'Maximilian Schwarzmüller',
      platform: 'Udemy',
      price: 'Paid',
      rating: 4.8,
      students: 600000,
      duration: '52h',
      category: 'Web Development',
      popular: true,
      image: Maximilan_Javascript,
      link: 'https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/',
    },
    {
      title: 'CS50: Introduction to Computer Science',
      instructor: 'David J. Malan',
      platform: 'Harvard / edX',
      price: 'Free',
      rating: 4.9,
      students: 3000000,
      duration: '12w',
      category: 'Computer Science',
      popular: true,
      image: cse_harvard,
      link: 'https://cs50.harvard.edu/',
    },
    {
      title: 'Python for Everybody',
      instructor: 'Charles Severance',
      platform: 'Coursera',
      price: 'Free',
      rating: 4.8,
      students: 2100000,
      duration: '30h',
      category: 'Programming',
      popular: true,
      image: python_for_everyone,
      link: 'https://www.coursera.org/specializations/python',
    },
    {
      title: 'Machine Learning',
      instructor: 'Andrew Ng',
      platform: 'Coursera',
      price: 'Free',
      rating: 4.9,
      students: 4700000,
      duration: '60h',
      category: 'AI/ML',
      popular: true,
      image: stanford_ml,
      link: 'https://www.coursera.org/learn/machine-learning',
    },
    {
      title: 'The Complete Flutter Development Bootcamp',
      instructor: 'Angela Yu',
      platform: 'Udemy',
      price: 'Paid',
      rating: 4.6,
      students: 200000,
      duration: '28h',
      category: 'Mobile Development',
      popular: false,
      image: flutter_angela_yu,
      link: 'https://www.udemy.com/course/flutter-bootcamp-with-dart/',
    },
    {
      title: 'Data Science Specialization',
      instructor: 'Roger D. Peng',
      platform: 'Coursera (Johns Hopkins)',
      price: 'Free',
      rating: 4.5,
      students: 450000,
      duration: '100h',
      category: 'Data Science',
      popular: true,
      image: hopkins_datascience,
      link: 'https://www.coursera.org/specializations/jhu-data-science',
    },
    {
      title: 'Full Stack Web Development (Telugu)',
      instructor: 'Sigma School',
      platform: 'YouTube',
      price: 'Free',
      rating: 4.9,
      students: 100000,
      duration: '50h',
      category: 'Web Development',
      popular: true,
      image: sigma_Webdev,
      link: 'https://www.youtube.com/watch?v=J-cCyEK3b9s',
    },
    {
      title: 'DSA Course',
      instructor: 'Striver',
      platform: 'YouTube',
      price: 'Free',
      rating: 5.0,
      students: 200000,
      duration: '40h',
      category: 'DSA',
      popular: true,
      image: striver_dsa,
      link: 'https://www.youtube.com/playlist?list=PLgUwDviBIf0rGEWe64KWas0Nryn7SCRWw',
    },
    {
      title: 'Python Game Development',
      instructor: 'Tech With Tim',
      platform: 'YouTube',
      price: 'Free',
      rating: 4.7,
      students: 150000,
      duration: '20h',
      category: 'Game Dev',
      popular: false,
      image: tech_with_tim_python,
      link: 'https://www.youtube.com/watch?v=Qf3-aDXG8q4',
    },
    {
      title: 'Web Development Bootcamp (Telugu)',
      instructor: 'Telugu Devs',
      platform: 'YouTube',
      price: 'Free',
      rating: 4.8,
      students: 130000,
      duration: '45h',
      category: 'Web Development',
      popular: true,
      image: web_dev_telugu,
      link: 'https://www.youtube.com/watch?v=kJEsTjH5mVg',
    },
    {
      title: 'Google Data Analytics Certificate',
      instructor: 'Google',
      platform: 'Coursera',
      price: 'Paid',
      rating: 4.7,
      students: 800000,
      duration: '80h',
      category: 'Data Science',
      popular: true,
      image: google_data_analytics,
      link: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    },
    {
      title: 'Full Stack Developer Course',
      instructor: 'Aman Dhattarwal',
      platform: 'YouTube',
      price: 'Free',
      rating: 4.9,
      students: 500000,
      duration: '60h',
      category: 'Web Development',
      popular: true,
      image: sigma_7o,
      link: 'https://www.youtube.com/@ApnaCollegeOfficial',
    },
    {
      title: 'Deep Learning Specialization',
      instructor: 'Andrew Ng',
      platform: 'Coursera',
      price: 'Paid',
      rating: 4.9,
      students: 300000,
      duration: '80h',
      category: 'AI/ML',
      popular: true,
      image: deep_learning,
      link: 'https://www.coursera.org/specializations/deep-learning',
    },
    {
      title: '2D Game Development in Unity',
      instructor: 'Unity / Udemy',
      platform: 'Udemy',
      price: 'Paid',
      rating: 4.6,
      students: 100000,
      duration: '25h',
      category: 'Game Dev',
      popular: false,
      image: unity_2d,
      link: 'https://www.udemy.com/course/unitycourse/',
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('All');
  const [popularFilter, setPopularFilter] = useState(false);

  const categories = [...new Set(['All', ...courses.map(course => course.category)])];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.platform.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = priceFilter === 'All' || course.price.toLowerCase() === priceFilter.toLowerCase();
    const matchesPopular = !popularFilter || course.popular === true;
    return matchesCategory && matchesSearch && matchesPrice && matchesPopular;
  });

  const handleCourseClick = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-[#0f172a]' : 'bg-white'} text-white`}>
      <div className="container mx-auto px-6 py-10">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">Explore Top Online Courses</h2>

        <div className="bg-[#1e293b] rounded-lg shadow-md p-6 mb-10">
          <input
            type="text"
            placeholder="Search courses, instructors, or platforms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 mb-6 rounded-md bg-[#334155] text-white border border-gray-600 placeholder-gray-400"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-gray-300 font-semibold mb-2">Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-sm rounded-full transition ${
                      selectedCategory === category
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-gray-300 font-semibold mb-2">Price</h3>
              <div className="flex gap-2">
                {['All', 'Free', 'Paid'].map(price => (
                  <button
                    key={price}
                    onClick={() => setPriceFilter(price)}
                    className={`px-4 py-2 text-sm rounded-full transition ${
                      priceFilter === price
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {price}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-gray-300 font-semibold mb-2">Show Only</h3>
              <button
                onClick={() => setPopularFilter(!popularFilter)}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  popularFilter
                    ? 'bg-indigo-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Most Popular
              </button>
            </div>
          </div>
        </div>

        <p className="text-gray-400 mb-6 text-center">Showing {filteredCourses.length} courses</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course, index) => (
            <div
              key={index}
              onClick={() => handleCourseClick(course.link)}
              className="bg-[#1e293b] rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer transform hover:scale-[1.03] transition-transform"
            >
              <div className="relative">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                {course.popular && (
                  <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">
                    POPULAR
                  </span>
                )}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-3">
                  <div className="text-white text-sm">
                    ★ {course.rating} • {course.students.toLocaleString()} students
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className={`px-2 py-1 rounded ${
                    course.price === 'Free' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'
                  }`}>
                    {course.price}
                  </span>
                  <span className="text-gray-400">{course.duration}</span>
                </div>
                <h3 className="text-white font-semibold mb-1 line-clamp-2">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{course.platform} - {course.instructor}</p>
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md text-white transition-colors">
                  View Course
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
