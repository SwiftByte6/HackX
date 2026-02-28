import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          HackX App
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Welcome to your React + Tailwind CSS application!
        </p>
        
        <div className="flex flex-col items-center space-y-4">
          <div className="text-6xl font-bold text-purple-600">
            {count}
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => setCount(count - 1)}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
            >
              Decrease
            </button>
            <button
              onClick={() => setCount(count + 1)}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
            >
              Increase
            </button>
          </div>
          <button
            onClick={() => setCount(0)}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-semibold"
          >
            Reset
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">
            Built with React + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
