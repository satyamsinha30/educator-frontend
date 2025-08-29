import Link from 'next/link'; // 1. Import Link
import { Topic } from "@/lib/roadmap-data";
import { ProgressBar } from "./ProgressBar";

export const TopicCard = ({ topic }: { topic: Topic }) => {
  return (
    // 2. Wrap the div with the Link component
    <Link href={`/topic/${topic.slug}`}>
      <div className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 h-full">
        <div className="flex items-center space-x-4">
          <div className="text-4xl">{topic.icon}</div>
          <div className="flex-1">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              {topic.name}
            </h5>
            <div className="flex items-center space-x-2">
              <ProgressBar progress={topic.progress} />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {topic.progress}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};