"use client";

import { useRoadmap } from '@/context/RoadmapContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast'; // 1. Import toast

export default function TopicPage() {
  const params = useParams();
  const { roadmapData, updateTopicProgress } = useRoadmap();
  
  const slug = params.slug;
  const allTopics = roadmapData.flatMap(section => section.topics);
  const topic = allTopics.find(t => t.slug === slug);

  if (!topic) {
    // ... (rest of the not-found code is the same)
    return (
        <div className="text-center py-10">
          <h1 className="text-3xl font-bold">Topic Not Found</h1>
          <Link href="/roadmap" className="text-blue-600 hover:underline mt-4 inline-block">
            ← Back to Roadmap
          </Link>
        </div>
      );
  }

  const handleMarkAsComplete = () => {
    updateTopicProgress(topic.slug, 100);
    // 2. Replace alert with a success toast
    toast.success(`${topic.name} marked as complete!`);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <Link href="/roadmap" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Roadmap
      </Link>
      <div className="text-center">
        <h1 className="text-5xl font-extrabold">{topic.name} {topic.icon}</h1>
        <p className="mt-4 text-xl text-gray-600">
          Current Progress: {topic.progress}%
        </p>
        <button
          onClick={handleMarkAsComplete}
          className="mt-8 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 disabled:bg-gray-400"
          disabled={topic.progress === 100}
        >
          {topic.progress === 100 ? "Completed!" : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
}