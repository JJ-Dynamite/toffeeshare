'use client'
import { useState, useRef } from 'react'
export default function Home() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const handleFile = async (file: File) => {
    setLoading(true)
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }
  const onDrop = (e: React.DragEvent) => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">ToffeeShare</h1>
        <p className="text-gray-400 mb-8">Encrypted P2P file transfer</p>
        <div onDragOver={e => { e.preventDefault(); setDragActive(true) }} onDragLeave={() => setDragActive(false)} onDrop={onDrop} onClick={() => inputRef.current?.click()} className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition ${dragActive ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/20 hover:border-white/40'}`}>
          <input ref={inputRef} type="file" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          {loading ? <p className="text-gray-400">Encrypting & uploading...</p> : <p className="text-gray-400">Drag & drop a file or click to browse</p>}
        </div>
        {result && (
          <div className="mt-8 space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h2 className="font-semibold mb-4">Share Link</h2>
              <div className="flex gap-2">
                <input readOnly value={result.share_link} className="flex-1 p-3 rounded-lg bg-white/5 border border-white/20 font-mono text-sm" />
                <button onClick={() => navigator.clipboard.writeText(result.share_link)} className="px-4 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg">Copy</button>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h2 className="font-semibold mb-2">Encryption Key</h2>
              <p className="font-mono text-sm text-yellow-300 break-all">{result.encryption_key}</p>
              <p className="text-xs text-gray-400 mt-2">Share this key separately for decryption</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
