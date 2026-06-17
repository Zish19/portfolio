"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mt-20 mb-30 md:mt-28 xl:mt-36 xl:mb-64 z-10">
      <motion.p 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-red uppercase font-bold tracking-wide mb-8 text-sm"
      >
        Who am I?
      </motion.p>
      
      <div className="relative w-full lg:w-4/5">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-semibold leading-[1.3] text-[clamp(20px,3vw,36px)] text-sec/90 space-y-6"
        >
          <p>
            <span className="text-sec opacity-100">I engineer comprehensive software systems across Artificial Intelligence, cloud infrastructure, backend microservices, and full stack development. </span>
          </p>
          <p className="opacity-70">
            My primary objective is solving highly complex, practical engineering problems by building solutions that scale seamlessly. I thrive on developing robust architectures across the entire technology stack. This includes designing scalable RESTful and GraphQL APIs, optimizing backend concurrency, orchestrating cloud deployments, and constructing dynamic user interfaces for production environments.
          </p>
          <p className="opacity-70">
            Over the past few years, I have engineered production systems using Python, TypeScript, C++, Node.js, Next.js, and AWS. More recently, my intense focus has shifted toward Generative AI and Large Language Model applications, where I build robust prompt orchestration pipelines and combine modern AI capabilities with strict, reliable software engineering principles.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 flex flex-wrap gap-12"
        >
          <div className="flex flex-col gap-2">
            <span className="text-sec/50 text-xs uppercase tracking-widest font-bold">Age</span>
            <span className="text-3xl font-display text-red">18</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sec/50 text-xs uppercase tracking-widest font-bold">Location</span>
            <span className="text-2xl font-medium text-sec">Faridabad, India</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sec/50 text-xs uppercase tracking-widest font-bold">Education</span>
            <span className="text-2xl font-medium text-sec">IIT Madras & KIET</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
