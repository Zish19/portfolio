"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "C", "Hindi", "Japanese", "English"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TailwindCSS", "Zustand", "GraphQL", "SSR/SSG"]
  },
  {
    title: "Backend & Systems",
    skills: ["Node.js", "FastAPI", "Flask", "REST APIs", "Sockets", "Multithreading", "Microservices"]
  },
  {
    title: "AI / ML",
    skills: ["PyTorch", "TensorFlow", "LangChain", "LLMs", "Prompt Engineering"]
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "AWS", "Azure", "GCP", "Git", "Agile/Scrum", "CI/CD", "GitHub Actions"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "SQL"]
  }
];

export default function Skills() {
  return (
    <section className="relative w-full mx-auto px-6 mb-30 xl:mb-64 overflow-hidden py-20 bg-sec text-pri">
      <div className="max-w-7xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-red uppercase font-bold tracking-wide mb-12 text-sm"
        >
          Tech Stack & Capabilities
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col"
            >
              <h3 className="text-xl font-bold mb-6 pb-4 border-b-2 border-pri/10">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-pri/5 rounded-full text-sm font-semibold hover:bg-red hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
