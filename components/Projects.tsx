"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";
import { ExternalLink, Trash2, BookOpen, BarChart3, FolderGit2, Phone, Mail, Users, Brain } from "lucide-react";
import { GithubIcon } from "./icons";

const projectIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  trash: Trash2,
  book: BookOpen,
  chart: BarChart3,
  phone: Phone,
  mail: Mail,
  users: Users,
  brain: Brain,
};

export function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-16 md:py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="w-12 h-px bg-white/8" />
          <span className="mono text-xs tracking-[0.3em] text-white/40 uppercase">03 / Projects</span>
          <div className="w-12 h-px bg-white/8" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col items-center text-center gap-4 mb-10"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight select-none">
            Selected{" "}
            <span style={{ color: "transparent", WebkitTextStroke: "2.5px rgba(255,255,255,0.7)" }}>
              Work.
            </span>
          </h2>
          <a
            href="https://github.com/Nivas444"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 mono text-xs tracking-widest text-white/45
              hover:text-white/80 uppercase transition-colors"
          >
            <GithubIcon size={14} />
            All Projects
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Project grid – 4×2 on desktop, 2×4 on tablet, 1×8 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-black p-6 group hover:bg-white/3 transition-all duration-300 relative flex flex-col items-center text-center min-h-[280px]"
            >
              {/* Index number */}
              <div className="absolute top-4 right-5 mono text-[10px] tracking-[0.3em] text-white/15 select-none">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="text-white/80 mb-4 flex justify-center">
                {(() => {
                  const Icon = projectIconMap[project.icon] || FolderGit2;
                  return <Icon size={20} className="stroke-[1.5]" />;
                })()}
              </div>

              {/* Title */}
              <h3 className="text-base font-extrabold text-white mb-3 leading-snug tracking-tight">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-[13px] leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                {project.techStack.map((t) => (
                  <span key={t}
                    className="mono px-2 py-0.5 text-[8px] tracking-wider border border-white/12
                      text-white/35 uppercase rounded-full">
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center justify-center gap-3">
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1 mono text-[9px] tracking-wider border border-white/20 text-white/50
                      px-3 py-1 rounded-full hover:border-white/60 hover:text-white hover:bg-white/5 transition-all duration-250 uppercase">
                    <ExternalLink size={10} /> Demo
                  </a>
                ) : project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1 mono text-[9px] tracking-wider border border-white/20 text-white/50
                      px-3 py-1 rounded-full hover:border-white/60 hover:text-white hover:bg-white/5 transition-all duration-250 uppercase">
                    <GithubIcon size={10} /> Code
                  </a>
                ) : (
                  <span className="mono text-[9px] tracking-wider text-white/20 border border-white/5 px-3 py-1 rounded-full uppercase select-none">Private</span>
                )}
              </div>

              {/* Bottom border reveal on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-white/0 group-hover:bg-white/15 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
