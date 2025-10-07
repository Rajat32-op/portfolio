// src/App.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);
  const projects = [
    {
      id: 1,
      title: "Intellecta",
      desc: "Intelecta is a social media platform for developers to share projects, code snippets, and ideas. It fosters collaboration and discovery through interactive posts, discussions, and real-time community engagement.",
      repo: "https://github.com/Rajat32-op/devBuddyFrontend.git",
      link: "https://the-intellecta.netlify.app/",
      tags: ["React", "Node", "Express", "MongoDB", "WebSockets", "REST APIs"]
    }
  ]
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen font-sans relative overflow-x-hidden">
      {/* decorative blobs */}
      <div className="absolute -left-32 -top-32 w-80 h-80 rounded-full bg-gradient-to-tr from-indigo-200 to-pink-200 opacity-60 blur-3xl blob" />
      <div className="absolute -right-48 bottom-20 w-96 h-96 rounded-full bg-gradient-to-br from-purple-200 to-indigo-100 opacity-50 blur-3xl blob" />
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
        <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold text-indigo-600 tracking-tight">Rajat Hegde</h1>

          <div className="hidden md:flex items-center space-x-6 text-sm">
            <a href="#about" className="text-gray-700 hover:text-indigo-600 transition">
              About
            </a>
            <a href="#projects" className="text-gray-700 hover:text-indigo-600 transition">
              Projects
            </a>
            <a
              href="/#"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Resume
            </a>
          </div>

          {/* mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </nav>

        {/* mobile menu panel */}
        {open && (
          <div className="md:hidden bg-white/95 border-t">
            <div className="max-w-6xl mx-auto p-4 flex flex-col space-y-2">
              <a onClick={() => setOpen(false)} href="#about" className="py-2 px-3 rounded hover:bg-gray-100">
                About
              </a>
              <a onClick={() => setOpen(false)} href="#projects" className="py-2 px-3 rounded hover:bg-gray-100">
                Projects
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-6">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-gray-800 mb-4"
        >
          Hi, I'm Rajat Hegde
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-700 max-w-2xl"
        >
          Full-stack Developer • Machine Learning • App Developer
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-8 flex gap-4 items-center justify-center"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="https://github.com/Rajat32-op"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 bg-white/90 text-indigo-600 rounded-lg shadow hover:scale-105 transform transition"
          >
            GitHub
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" style={{ scrollMarginTop: 96 }} className="max-w-6xl mx-auto px-6 py-20">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-6"
        >
          About Me
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-700 leading-relaxed max-w-3xl"
        >
          I’m a passionate developer with experience in building full-stack
          applications, machine learning projects, and robotics experiments.
          I enjoy solving complex problems, exploring new technologies, and
          building things that make life easier.
        </motion.p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white/80 p-6 rounded-xl shadow-md glass">
            <h4 className="font-semibold text-lg mb-2">Tech</h4>
            <p className="text-sm text-gray-600">MERN, Python, TensorFlow, PyTorch, Docker</p>
          </div>
          <div className="bg-white/80 p-6 rounded-xl shadow-md glass">
            <h4 className="font-semibold text-lg mb-2">Interested In</h4>
            <p className="text-sm text-gray-600">AI, Software Development, Embedded Systems, Startups</p>
          </div>
          <div className="bg-white/80 p-6 rounded-xl shadow-md glass">
            <h4 className="font-semibold text-lg mb-2">Working Style</h4>
            <p className="text-sm text-gray-600">Curious, pragmatic, and team-oriented. I love building usable products.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ scrollMarginTop: 96 }} className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-10 text-center"
          >
            Projects
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: project.id * 0.15, duration: 0.6 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition"
              >
                <div className="h-44 bg-gradient-to-br from-indigo-500/40 to-pink-300/30 flex items-center justify-center text-white text-2xl font-bold">
                  Project {project.id}
                </div>
                <div className="p-6">
                  <div className="w-full flex justify-center">
                    <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{project.desc}</p>
                  <div className="flex items-center ">
                    <div className="space-x-2 space-y-1 flex flex-wrap">
                    {project.tags.map((tag, i) => (
                      <div key={i} className="space-x-2 ">
                        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">{tag}</span>
                      </div>
                    ))}
                    </div>
                    <div className="flex gap-2">
                      <a className="text-indigo-600 hover:underline text-sm" href={project.link} target="_blank" rel="noreferrer noopener">Live</a>
                      <a className="text-gray-600 hover:underline text-sm" href={project.repo} target="_blank" rel="noreferrer noopener">Repo</a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 text-center mt-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Rajat Hegde</div>
          <div className="flex gap-4">
            <a href="https://github.com/Rajat32-op" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://www.linkedin.com/in/rajat-hegde-b94864311/" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
