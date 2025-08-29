"use client"; // This is a client component, as it uses state.

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { educatorRoadmap, RoadmapSection } from '@/lib/roadmap-data'; // Import our initial data

// Define the shape of our context data
interface RoadmapContextType {
  roadmapData: RoadmapSection[];
  updateTopicProgress: (topicSlug: string, newProgress: number) => void;
}

// Create the context with a default value
const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined);

// Create the Provider component
export const RoadmapProvider = ({ children }: { children: ReactNode }) => {
  const [roadmapData, setRoadmapData] = useState<RoadmapSection[]>(educatorRoadmap);

  const updateTopicProgress = (topicSlug: string, newProgress: number) => {
    const updatedData = roadmapData.map(section => ({
      ...section,
      topics: section.topics.map(topic =>
        topic.slug === topicSlug ? { ...topic, progress: newProgress } : topic
      ),
    }));
    setRoadmapData(updatedData);
  };

  return (
    <RoadmapContext.Provider value={{ roadmapData, updateTopicProgress }}>
      {children}
    </RoadmapContext.Provider>
  );
};

// Create a custom hook for easy access to the context
export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (context === undefined) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }
  return context;
};