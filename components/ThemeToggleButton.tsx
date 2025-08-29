"use client"

import * as React from "react"
// 1. Import useState and useEffect
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"

export function ThemeToggleButton() {
  // 2. Add a state to track if the component is mounted
  const [isMounted, setIsMounted] = useState(false)
  const { setTheme, theme } = useTheme()

  // 3. Set mounted to true only after the component mounts on the client
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // 4. Don't render anything until the component is mounted
  if (!isMounted) {
    return null
  }

  return (
    <button
      className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        // Moon Icon
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
      ) : (
        // Sun Icon
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
      )}
    </button>
  )
}