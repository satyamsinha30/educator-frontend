"use client"; // Required to use hooks like useContext

import { TopicCard } from "@/components/TopicCard";
import { useRoadmap } from "@/context/RoadmapContext"; // 1. Import the hook

export default function RoadmapPage() {
  const { roadmapData } = useRoadmap(); // 2. Get data from context

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-16 bg-gray-50 dark:bg-gray-900">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-5xl">
            The Educator Roadmap
          </h1>
        </header>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-700" aria-hidden="true"></div>
          <div className="relative flex flex-col items-center gap-12">
            {/* 3. Use roadmapData from the hook */}
            {roadmapData.map((section, index) => (
              <section key={index} className="w-full flex flex-col items-center">
                <div className="relative mb-8 w-full flex justify-center">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full"></div>
                  <h2 className="z-10 inline-block bg-gray-50 dark:bg-gray-900 px-4 py-2 text-2xl font-bold text-gray-800 dark:text-gray-200">
                    {section.title}
                  </h2>
                </div>
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {section.topics.map((topic, topicIndex) => (
                    <div key={topicIndex} className="relative p-2">
                      <TopicCard topic={topic} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}