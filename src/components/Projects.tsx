"use client";

import { ArrowUpRight, Code2, GraduationCap, Briefcase } from "lucide-react";
import { projects, skills, education } from "@/config/data";

export default function Projects() {
  return (
    <section className="relative z-20 w-full min-h-screen bg-[#121212] pt-32 pb-24 px-8 md:px-24 text-white">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* Experience / Education Section */}
        <div>
           <div className="mb-12 flex items-center gap-4">
              <GraduationCap className="w-10 h-10 text-white/50" />
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Experience & Education</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu, i) => (
                <div key={i} className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                   <div className="text-sm font-medium text-white/50 mb-2">{edu.period}</div>
                   <h3 className="text-2xl font-semibold mb-1">{edu.degree}</h3>
                   <div className="text-lg text-white/80 mb-4">{edu.institution}</div>
                   {edu.cgpa && <div className="text-sm text-white/60">CGPA: {edu.cgpa}</div>}
                   {edu.percentage && <div className="text-sm text-white/60">Percentage: {edu.percentage}</div>}
                   <div className="mt-4 pt-4 border-t border-white/10 text-sm text-white/40">{edu.location}</div>
                </div>
              ))}
           </div>
        </div>

        {/* Skills Section */}
        <div>
           <div className="mb-12 flex items-center gap-4">
              <Code2 className="w-10 h-10 text-white/50" />
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Technical Skills</h2>
           </div>
           <div className="flex flex-wrap gap-4">
              {[...skills.languages, ...skills.frameworks, ...skills.tools, ...skills.os].map((skill, i) => (
                 <span key={i} className="px-6 py-3 rounded-full border border-white/10 bg-white/[0.03] text-lg font-medium tracking-wide">
                    {skill}
                 </span>
              ))}
           </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="mb-12 flex items-center gap-4">
              <Briefcase className="w-10 h-10 text-white/50" />
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Selected Work</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div 
                key={i} 
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 aspect-[4/3] border border-white/10 bg-white/[0.02] backdrop-blur-md transition-all duration-500 hover:border-white/30 hover:bg-white/[0.05]"
              >
                {/* Subtle hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-10 pointer-events-none" />
                
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold tracking-wider text-white/50 uppercase">{project.date}</span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-4 leading-tight">{project.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
                </div>

                <div className="relative z-20 mt-auto transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0 flex items-center justify-between pt-6 border-t border-white/10">
                   <div className="text-xs font-medium tracking-wider text-white/40">{project.category}</div>
                   <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
