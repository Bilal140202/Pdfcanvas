"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { WelcomeScreen } from "@/components/welcome/WelcomeScreen";

// Dynamically import Canvas components to avoid SSR issues
const Canvas = dynamic(() => import("@/components/canvas/Canvas").then(mod => ({ default: mod.Canvas })), { ssr: false });
const Toolbar = dynamic(() => import("@/components/toolbar/Toolbar").then(mod => ({ default: mod.Toolbar })), { ssr: false });
const Sidebar = dynamic(() => import("@/components/sidebar/Sidebar").then(mod => ({ default: mod.Sidebar })), { ssr: false });

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if user has visited before
    const hasVisited = localStorage.getItem("notecanvas_visited");
    if (hasVisited) {
      setShowWelcome(false);
    }
  }, []);

  const handleStartDrawing = () => {
    localStorage.setItem("notecanvas_visited", "true");
    setShowWelcome(false);
  };

  if (!mounted) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading NoteCanvas...</p>
        </div>
      </div>
    );
  }

  if (showWelcome) {
    return <WelcomeScreen onStart={handleStartDrawing} />;
  }

  return (
    <main className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <Toolbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Canvas */}
        <Canvas />
      </div>
    </main>
  );
}