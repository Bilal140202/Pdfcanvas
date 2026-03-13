"use client";

import { Sparkles, Zap, Lock, Heart } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            The Ultimate Free Note-Taking App
          </div>
          
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            NoteCanvas
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            The most powerful, privacy-first note-taking app. 100% free, no data collection, works offline.
            <br />
            <span className="font-semibold text-gray-900 dark:text-white">
              Better than GoodNotes, Notability, and Notewise combined.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold mb-2">Ultra-Fast</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              &lt;10ms latency. Smoother than GoodNotes on iPad.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold mb-2">AI-Powered</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Chat with notes, OCR, auto-summaries. All 100% free.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold mb-2">Privacy-First</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Zero tracking. Your data never leaves your device.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="font-semibold mb-2">100% Free</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              No paywalls, no subscriptions. Free forever.
            </p>
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Why NoteCanvas Beats Everyone</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4">Feature</th>
                  <th className="text-center py-3 px-4">NoteCanvas</th>
                  <th className="text-center py-3 px-4">GoodNotes</th>
                  <th className="text-center py-3 px-4">Notability</th>
                  <th className="text-center py-3 px-4">Notewise</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">Price</td>
                  <td className="text-center text-green-600 dark:text-green-400 font-bold">FREE</td>
                  <td className="text-center">$9.99</td>
                  <td className="text-center">$14.99/yr</td>
                  <td className="text-center">$19.99/yr</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">AI Features</td>
                  <td className="text-center text-green-600 dark:text-green-400">✓</td>
                  <td className="text-center text-red-600 dark:text-red-400">✗</td>
                  <td className="text-center text-red-600 dark:text-red-400">✗</td>
                  <td className="text-center text-yellow-600 dark:text-yellow-400">$ Only</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">Cross-Platform</td>
                  <td className="text-center text-green-600 dark:text-green-400">✓</td>
                  <td className="text-center text-red-600 dark:text-red-400">iOS Only</td>
                  <td className="text-center text-red-600 dark:text-red-400">iOS Only</td>
                  <td className="text-center text-green-600 dark:text-green-400">✓</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">Privacy</td>
                  <td className="text-center text-green-600 dark:text-green-400">100%</td>
                  <td className="text-center text-yellow-600 dark:text-yellow-400">Good</td>
                  <td className="text-center text-yellow-600 dark:text-yellow-400">Good</td>
                  <td className="text-center text-green-600 dark:text-green-400">Good</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Pen Types</td>
                  <td className="text-center text-green-600 dark:text-green-400">10+</td>
                  <td className="text-center">5</td>
                  <td className="text-center">4</td>
                  <td className="text-center">3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-lg"
          >
            Start Creating Amazing Notes 🚀
          </button>
          
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            No account required. Works in your browser. Start in seconds.
          </p>
        </div>
      </div>
    </div>
  );
}