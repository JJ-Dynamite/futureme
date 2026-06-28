'use client'
import { useState } from 'react'
export default function Home() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sendDate, setSendDate] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const schedule = async () => {
    setLoading(true)
    const res = await fetch('/api/schedule', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, message, send_date: sendDate }) })
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">FutureMe</h1>
        <p className="text-gray-300 mb-8">Write a letter to your future self</p>
        {result ? (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">📬</div>
            <h2 className="text-2xl font-bold mb-2">Letter Scheduled!</h2>
            <p className="text-gray-400 mb-4">Your email will be sent to <strong>{result.email}</strong></p>
            <p className="text-gray-400">on <strong>{result.send_date}</strong></p>
            <div className="mt-6 bg-purple-900/30 rounded-xl p-4 text-left">
              <p className="text-gray-300 italic">"{result.message}"</p>
            </div>
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 space-y-5">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email"
              className="w-full bg-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <input type="date" value={sendDate} onChange={e => setSendDate(e.target.value)}
              className="w-full bg-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <textarea value={message} onChange={e => setMessage(e.target.value)} rows={6} placeholder="Write your message to the future..."
              className="w-full bg-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <button onClick={schedule} disabled={!email || !message || !sendDate || loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50">
              {loading ? 'Scheduling...' : 'Send to Future'}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
