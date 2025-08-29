export interface Topic {
  name: string;
  progress: number;
  icon: string;
  slug: string; // Add this line
}

export interface RoadmapSection {
  title: string;
  topics: Topic[];
}

export const educatorRoadmap: RoadmapSection[] = [
  {
    title: "Phase 1: The Basics",
    topics: [
      { name: "Arrays & Hashing", progress: 100, icon: "📦", slug: "arrays-and-hashing" },
      { name: "Two Pointers", progress: 80, icon: "👉", slug: "two-pointers" },
      { name: "Sliding Window", progress: 50, icon: "🖼️", slug: "sliding-window" },
      { name: "Stack", progress: 10, icon: "📚", slug: "stack" },
    ],
  },
  // ... add slugs for the rest of your topics
  {
    title: "Phase 2: Core Concepts",
    topics: [
      { name: "Binary Search", progress: 0, icon: "🔍", slug: "binary-search" },
      { name: "Linked List", progress: 0, icon: "🔗", slug: "linked-list" },
      { name: "Trees", progress: 0, icon: "🌳", slug: "trees" },
    ],
  },
  {
    title: "Phase 3: Advanced Topics",
    topics: [
        { name: "Graphs", progress: 0, icon: "📈", slug: "graphs" },
        { name: "Dynamic Programming", progress: 0, icon: "🧠", slug: "dynamic-programming" },
    ],
  },
];