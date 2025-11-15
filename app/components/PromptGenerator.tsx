'use client'

import { useState } from 'react'

interface VeoPrompt {
  scene_description: string
  cinematography: {
    shot_type: string
    camera_movement: string
    lens: string
    lighting: string
    color_grading: string
  }
  characters: {
    name: string
    description: string
    consistency_id?: string
    action: string
    emotion: string
  }[]
  setting: {
    location: string
    time_of_day: string
    weather: string
    atmosphere: string
  }
  technical_specs: {
    duration: string
    aspect_ratio: string
    quality: string
  }
  style: {
    genre: string
    mood: string
    reference: string
  }
}

export default function PromptGenerator() {
  const [userInput, setUserInput] = useState('')
  const [generatedPrompt, setGeneratedPrompt] = useState<VeoPrompt | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [copiedToClipboard, setCopiedToClipboard] = useState(false)

  const generatePrompt = () => {
    setIsGenerating(true)

    // Simulate AI processing with intelligent parsing
    setTimeout(() => {
      const prompt = parseUnorganizedIdeas(userInput)
      setGeneratedPrompt(prompt)
      setIsGenerating(false)
    }, 1500)
  }

  const parseUnorganizedIdeas = (input: string): VeoPrompt => {
    const lower = input.toLowerCase()

    // Extract keywords for intelligent mapping
    const hasAction = /run|walk|fight|dance|jump|move|chase|sit|stand|look/i.test(input)
    const hasEmotion = /happy|sad|angry|fear|joy|surprise|disgust|love|hate|excited/i.test(input)
    const hasCharacter = /character|person|man|woman|boy|girl|hero|protagonist|villain/i.test(input)
    const hasLocation = /city|forest|beach|mountain|room|street|house|space|sky|ocean/i.test(input)
    const hasTime = /morning|afternoon|evening|night|sunset|sunrise|noon|dusk|dawn/i.test(input)
    const hasWeather = /rain|sun|cloud|storm|fog|snow|wind|clear/i.test(input)
    const hasCinematic = /cinematic|film|movie|shot|camera|lens|epic|dramatic/i.test(input)

    // Determine shot type based on keywords
    let shotType = 'Medium Shot'
    if (/close.?up|face|detail|eye/i.test(input)) shotType = 'Extreme Close-Up'
    else if (/wide|establish|landscape|full body/i.test(input)) shotType = 'Wide Shot'
    else if (/overhead|bird|top/i.test(input)) shotType = "Bird's Eye View"
    else if (/low|ground|up/i.test(input)) shotType = 'Low Angle'

    // Determine camera movement
    let cameraMovement = 'Smooth Dolly Track'
    if (/follow|track|behind/i.test(input)) cameraMovement = 'Tracking Shot'
    else if (/circle|around|orbit/i.test(input)) cameraMovement = 'Orbital Movement'
    else if (/crane|up|down|vertical/i.test(input)) cameraMovement = 'Crane Shot'
    else if (/static|still|fixed/i.test(input)) cameraMovement = 'Static'

    // Determine lighting
    let lighting = 'Cinematic Three-Point Lighting'
    if (/dark|shadow|noir|night/i.test(input)) lighting = 'Low-Key Dramatic'
    else if (/bright|sun|day|golden/i.test(input)) lighting = 'Natural Golden Hour'
    else if (/neon|cyberpunk|electric/i.test(input)) lighting = 'Neon Accent Lighting'

    // Determine genre and mood
    let genre = 'Drama'
    let mood = 'Mysterious'
    if (/action|fight|chase|explosion/i.test(input)) {
      genre = 'Action'
      mood = 'Intense'
    } else if (/horror|scary|fear|dark/i.test(input)) {
      genre = 'Horror'
      mood = 'Suspenseful'
    } else if (/comedy|funny|laugh/i.test(input)) {
      genre = 'Comedy'
      mood = 'Light-hearted'
    } else if (/romance|love|kiss/i.test(input)) {
      genre = 'Romance'
      mood = 'Intimate'
    } else if (/sci.?fi|space|future|robot/i.test(input)) {
      genre = 'Sci-Fi'
      mood = 'Futuristic'
    }

    // Extract location
    let location = 'Urban City Street'
    if (/forest|tree|wood/i.test(input)) location = 'Dense Forest'
    else if (/beach|ocean|sea|coast/i.test(input)) location = 'Coastal Beach'
    else if (/mountain|peak|cliff/i.test(input)) location = 'Mountain Range'
    else if (/space|star|planet/i.test(input)) location = 'Outer Space'
    else if (/room|interior|house|building/i.test(input)) location = 'Interior Room'

    // Extract time of day
    let timeOfDay = 'Golden Hour'
    if (/night|dark|evening/i.test(input)) timeOfDay = 'Night'
    else if (/morning|dawn|sunrise/i.test(input)) timeOfDay = 'Early Morning'
    else if (/noon|midday|afternoon/i.test(input)) timeOfDay = 'Midday'
    else if (/sunset|dusk/i.test(input)) timeOfDay = 'Sunset'

    // Extract weather
    let weather = 'Clear'
    if (/rain|wet|storm/i.test(input)) weather = 'Rainy'
    else if (/fog|mist|haze/i.test(input)) weather = 'Foggy'
    else if (/snow|cold|winter/i.test(input)) weather = 'Snowy'
    else if (/cloud|overcast/i.test(input)) weather = 'Overcast'

    // Build enhanced scene description
    const sceneDescription = `${input}. Professional cinematic quality with ${shotType.toLowerCase()}, ${cameraMovement.toLowerCase()}, and ${lighting.toLowerCase()}. High-budget production values with consistent character appearance throughout the scene.`

    return {
      scene_description: sceneDescription,
      cinematography: {
        shot_type: shotType,
        camera_movement: cameraMovement,
        lens: '35mm Anamorphic',
        lighting: lighting,
        color_grading: 'ARRI Alexa LF Color Science'
      },
      characters: [
        {
          name: 'Main Character',
          description: 'Consistently rendered protagonist with detailed facial features and costume',
          consistency_id: `char_${Date.now()}_main`,
          action: hasAction ? input.match(/\b(running|walking|fighting|dancing|jumping|moving|chasing|sitting|standing|looking)\b/i)?.[0] || 'performing action' : 'moving through scene',
          emotion: hasEmotion ? input.match(/\b(happy|sad|angry|fearful|joyful|surprised|disgusted|loving|excited)\b/i)?.[0] || 'focused' : 'determined'
        }
      ],
      setting: {
        location: location,
        time_of_day: timeOfDay,
        weather: weather,
        atmosphere: `${mood}, high production value, professional film quality`
      },
      technical_specs: {
        duration: '5-10 seconds',
        aspect_ratio: '2.39:1 (Cinematic Widescreen)',
        quality: '4K HDR, High-fidelity motion'
      },
      style: {
        genre: genre,
        mood: mood,
        reference: 'Hollywood blockbuster cinematography, Roger Deakins style lighting, Emmanuel Lubezki camera work'
      }
    }
  }

  const copyToClipboard = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(JSON.stringify(generatedPrompt, null, 2))
      setCopiedToClipboard(true)
      setTimeout(() => setCopiedToClipboard(false), 2000)
    }
  }

  const downloadJSON = () => {
    if (generatedPrompt) {
      const blob = new Blob([JSON.stringify(generatedPrompt, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `veo-prompt-${Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  const presetExamples = [
    'Epic hero walking through neon city at night, rain falling, cinematic close up, emotional',
    'Character running through foggy forest at dawn, scared expression, dramatic lighting',
    'Astronaut floating in space, looking at Earth, peaceful moment, wide shot',
    'Detective examining evidence in dark room, noir style, overhead shot'
  ]

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Input Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-4">Your Unorganized Ideas</h2>
        <p className="text-gray-400 mb-6">
          Just type whatever comes to mind - characters, actions, mood, location, anything!
        </p>

        <textarea
          className="w-full h-64 bg-slate-900 text-white rounded-xl p-4 border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none custom-scrollbar"
          placeholder="Example: hero walking through rain city night scared looking back epic shot..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />

        <div className="mt-6 space-y-4">
          <button
            onClick={generatePrompt}
            disabled={!userInput.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Cinematic Prompt...
              </span>
            ) : (
              '✨ Generate Professional Prompt'
            )}
          </button>

          <div className="space-y-2">
            <p className="text-sm text-gray-400">Quick Examples:</p>
            <div className="grid grid-cols-1 gap-2">
              {presetExamples.map((example, idx) => (
                <button
                  key={idx}
                  onClick={() => setUserInput(example)}
                  className="text-left text-sm bg-slate-700/50 hover:bg-slate-700 text-gray-300 px-4 py-2 rounded-lg transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Output Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Structured JSON Prompt</h2>
          {generatedPrompt && (
            <div className="flex gap-2">
              <button
                onClick={copyToClipboard}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                {copiedToClipboard ? '✓ Copied!' : '📋 Copy'}
              </button>
              <button
                onClick={downloadJSON}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                ⬇ Download
              </button>
            </div>
          )}
        </div>

        {!generatedPrompt ? (
          <div className="flex flex-col items-center justify-center h-96 text-gray-500">
            <svg className="w-24 h-24 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
            <p className="text-lg">Your structured prompt will appear here</p>
            <p className="text-sm mt-2">Enter your ideas and click generate</p>
          </div>
        ) : (
          <div className="bg-slate-900 rounded-xl p-6 h-[600px] overflow-y-auto custom-scrollbar">
            <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
              {JSON.stringify(generatedPrompt, null, 2)}
            </pre>
          </div>
        )}

        {generatedPrompt && (
          <div className="mt-4 p-4 bg-green-900/20 border border-green-700/50 rounded-lg">
            <p className="text-green-400 text-sm">
              ✓ Ready for Veo 3.1! This prompt includes character consistency IDs, professional cinematography specs, and high-budget production values.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
