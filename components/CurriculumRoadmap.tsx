// components/CurriculumRoadmap.tsx
"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { roadmapData } from '@/data/roadmap';

export default function CurriculumRoadmap() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Fullstack Mastery Path
      </h1>

      <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0 md:mx-auto">
        {roadmapData.map((section, sIdx) => (
          <div key={section.category} className="mb-12 relative">
            {/* Section Header */}
            <div className="absolute -left-3 w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow" />
            <h2 className="ml-8 text-xl font-bold text-gray-800 mb-6">{section.category}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-8">
              {section.modules.map((mod) => (
                <div key={mod.title} className="relative">
                  <button
                    onClick={() => setActiveModule(activeModule === mod.title ? null : mod.title)}
                    className="w-full text-left p-4 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-shadow duration-200 flex justify-between items-center"
                  >
                    <span className="font-semibold text-gray-700">{mod.title}</span>
                    <span className={`transform transition-transform ${activeModule === mod.title ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>

                  <AnimatePresence>
                    {activeModule === mod.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-2 p-4 bg-gray-50 rounded-lg space-y-2">
                          {mod.subtopics.map((subtopic) => (
                            <li key={subtopic} className="flex items-center text-sm text-gray-600">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2" />
                              {subtopic}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}