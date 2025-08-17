import React, { useRef, useState } from 'react';

interface DocumentationProps {
  darkMode: boolean;
}

const languages = [
  { name: 'JavaScript', description: 'A dynamic programming language that powers the web.', image: 'https://images.unsplash.com/photo-1632882765546-1ee75f53becb?auto=format&fit=crop&q=80&w=400', color: 'from-yellow-400 to-yellow-600', docs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'Python', description: 'A versatile language known for its simplicity and readability.', image: 'https://images.unsplash.com/photo-1649180556628-9ba704115795?auto=format&fit=crop&q=80&w=400', color: 'from-blue-400 to-blue-600', docs: 'https://www.w3schools.com/python/' },
  { name: 'Java', description: 'A popular language for enterprise applications.', image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=400', color: 'from-red-400 to-red-600', docs: 'https://www.geeksforgeeks.org/java/' },
  { name: 'C++', description: 'A powerful language for system programming and game development.', image: 'https://images.unsplash.com/photo-1635775017374-891a66a76858?auto=format&fit=crop&q=80&w=400', color: 'from-purple-400 to-purple-600', docs: 'https://www.w3schools.com/cpp/' },
  { name: 'C', description: 'A foundational programming language for system programming.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-gray-400 to-gray-600', docs: 'https://www.geeksforgeeks.org/c-programming-language/' },
  { name: 'Swift', description: 'Apple\'s modern programming language for iOS development.', image: 'https://images.unsplash.com/photo-1649180556628-9ba704115795?auto=format&fit=crop&q=80&w=400', color: 'from-orange-400 to-orange-600', docs: 'https://developer.apple.com/swift/' },
  { name: 'Kotlin', description: 'A modern language for Android development.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-green-500 to-green-700', docs: 'https://kotlinlang.org/' },
  { name: 'Go', description: 'A statically typed language developed by Google.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://go.dev/' },
  { name: 'Rust', description: 'A memory-safe programming language for system development.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-orange-500 to-orange-700', docs: 'https://www.rust-lang.org/' },
  { name: 'R', description: 'A language for statistical computing and data analysis.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://www.geeksforgeeks.org/r-programming-language-introduction/' },
  { name: 'MySQL', description: 'The most popular open-source relational database.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-orange-400 to-orange-600', docs: 'https://www.w3schools.com/MySQL/default.asp' },
  { name: 'MongoDB', description: 'A popular NoSQL database for modern applications.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-green-500 to-green-700', docs: 'https://www.w3schools.com/mongodb/' },
  { name: 'PHP', description: 'A server-side scripting language for web development.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-purple-500 to-purple-700', docs: 'https://www.php.net/' },
  { name: 'TypeScript', description: 'A superset of JavaScript with static typing.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-blue-600 to-blue-800', docs: 'https://www.typescriptlang.org/' },
  { name: 'Perl', description: 'A high-level, general-purpose, interpreted language.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-pink-500 to-pink-700', docs: 'https://www.perl.org/' },
  { name: 'Scala', description: 'A functional and object-oriented language for JVM.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-red-500 to-red-700', docs: 'https://www.scala-lang.org/' },
  // New additions
  { name: 'Ruby', description: 'A dynamic, open source language with a focus on simplicity.', image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=400', color: 'from-red-500 to-red-700', docs: 'https://www.ruby-lang.org/' },
  { name: 'Dart', description: 'Client-optimized language for fast apps on any platform.', image: 'https://images.unsplash.com/photo-1544931170-3caa00d3d5be?auto=format&fit=crop&q=80&w=400', color: 'from-blue-400 to-blue-600', docs: 'https://dart.dev/' },
  { name: 'Elixir', description: 'A functional language for scalable and maintainable apps.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-purple-500 to-purple-700', docs: 'https://elixir-lang.org/' },
  { name: 'Haskell', description: 'A purely functional programming language.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-indigo-500 to-indigo-700', docs: 'https://www.haskell.org/' },
  { name: 'Julia', description: 'High-level, high-performance language for technical computing.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-purple-400 to-purple-600', docs: 'https://julialang.org/' },
  { name: 'Lua', description: 'Lightweight scripting language for embedded use in apps.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://www.lua.org/' },
  { name: 'Clojure', description: 'A modern Lisp dialect for the JVM.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-green-600 to-green-800', docs: 'https://clojure.org/' },
  { name: 'Erlang', description: 'A language for building massively scalable systems.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-red-400 to-red-600', docs: 'https://www.erlang.org/' },
  { name: 'F#', description: 'A functional-first language that runs on .NET.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://fsharp.org/' },
  { name: 'Groovy', description: 'A powerful, optionally typed language for the JVM.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-green-400 to-green-600', docs: 'https://groovy-lang.org/' },
  { name: 'PostgreSQL', description: 'The world\'s most advanced open source relational database.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-blue-400 to-blue-600', docs: 'https://www.postgresql.org/docs/' },
  { name: 'SQLite', description: 'A C-language library that implements a small, fast SQL database.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-gray-500 to-gray-700', docs: 'https://www.sqlite.org/docs.html' },
  { name: 'Redis', description: 'An open source, in-memory data structure store.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-red-500 to-red-700', docs: 'https://redis.io/documentation' },
  { name: 'Docker', description: 'A platform for developing, shipping, and running applications.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://docs.docker.com/' },
  { name: 'Kubernetes', description: 'An open-source system for automating containerized applications.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-blue-500 to-blue-700', docs: 'https://kubernetes.io/docs/' },
  { name: 'TensorFlow', description: 'An end-to-end open source platform for machine learning.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-orange-500 to-orange-700', docs: 'https://www.tensorflow.org/learn' },
  { name: 'PyTorch', description: 'An open source machine learning framework.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-red-500 to-red-700', docs: 'https://pytorch.org/docs/stable/index.html' },
  { name: 'Git', description: 'A distributed version control system for tracking changes in source code.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-orange-500 to-orange-700', docs: 'https://git-scm.com/doc' },
  { name: 'Linux', description: 'A family of open-source Unix-like operating systems.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', color: 'from-yellow-500 to-yellow-700', docs: 'https://www.kernel.org/doc/html/latest/' },
  { name: 'Bash', description: 'A Unix shell and command language.', image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=400', color: 'from-gray-500 to-gray-700', docs: 'https://www.gnu.org/software/bash/manual/' },
  { name: 'Assembly', description: 'Low-level programming language for a computer.', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400', color: 'from-gray-600 to-gray-800', docs: 'https://www.tutorialspoint.com/assembly_programming/index.htm' },
];

function Documentation({ darkMode }: DocumentationProps) {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const docRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`space-y-8 ${darkMode ? 'dark' : ''}`}>
      {/* Grid of language cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {languages.map((lang) => (
          <div
            key={lang.name}
            onClick={() => {
              setSelectedLanguage(lang);
              setTimeout(() => {
                docRef.current?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className={`cursor-pointer rounded-xl overflow-hidden shadow-lg transition-all duration-300 transform hover:scale-105 ${
              selectedLanguage.name === lang.name ? 'ring-2 ring-indigo-600 scale-105' : ''
            }`}
          >
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${lang.color} opacity-60`}></div>
              <img src={lang.image} alt={lang.name} className="w-full h-48 object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-2xl font-bold">{lang.name}</h3>
                <p className="mt-2 text-sm line-clamp-2">{lang.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Documentation section */}
      <div ref={docRef} className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">{selectedLanguage.name}</h2>
          <a
            href={selectedLanguage.docs}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full bg-gradient-to-r ${selectedLanguage.color} text-white`}
          >
            View Documentation
          </a>
        </div>
        <p className="text-gray-600">{selectedLanguage.description}</p>
      </div>
    </div>
  );
}

export default Documentation;