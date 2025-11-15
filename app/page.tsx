'use client'

import { useState } from 'react'
import PromptGenerator from './components/PromptGenerator'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Veo 3.1 Prompt Generator
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your messy ideas into professional, structured JSON prompts for high-budget cinematography
          </p>
        </header>

        <PromptGenerator />
      </div>
    </main>
  )
}
