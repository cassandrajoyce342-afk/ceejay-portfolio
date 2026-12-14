"use client";

import { useState, useMemo } from "react";
import { projectsData } from "@/data/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Game Development", "Web Design"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="space-y-10 py-4">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold">Projects</h1>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold border-2 border-[#F5D659] transition ${
                selectedCategory === category
                  ? "bg-[#F5D659] text-[#483A23]"
                  : "bg-transparent hover:bg-[#F5D659]/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col justify-between rounded-2xl border-[6px] border-[#F5D659] bg-[#EDEEAD]/75 dark:bg-transparent p-7 shadow-sm"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-center flex items-center justify-center gap-2">
                <span>{project.icon}</span>
                <span>{project.title}</span>
              </h2>

              <p className="text-sm leading-relaxed">{project.description}</p>

              <p className="text-sm font-medium">Tools: {project.tools}</p>

              <p className="text-sm leading-relaxed">{project.details}</p>
            </div>

            <div className="pt-6">
              <a
                href={project.visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 rounded-lg bg-[#F5D659] hover:brightness-95 text-[#483A23] text-sm font-semibold transition"
              >
                visit site
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}