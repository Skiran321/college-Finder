'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface College { id: string; name: string; location: string }
interface CompareResult {
  id: string; name: string; location: string; type: string
  established: number; fees: number; rating: number
  totalCourses: number; totalReviews: number; avgReviewRating: number
  latestPlacement: { avgPackage: number; highestPackage: number; placementRate: number } | null
}

export default function ComparePage() {
  const [allColleges, setAllColleges] = useState<College[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [results, setResults] = useState<CompareResult[]>([])
  const [loading, setLoading] = useState(false)
  const [compared, setCompared] = useState(false)

  useEffect(() => {
    fetch('/api/colleges?limit=50')
      .then(r => r.json())
      .then(data => setAllColleges(data.colleges || []))
  }, [])

  function toggleSelect(id: string) {
    if (selected.includes(id)) {
      setSelected(selected.filter(s => s !== id))
      setCompared(false)
    } else if (selected.length < 3) {
      setSelected([...selected, id])
      setCompared(false)
    }
  }

  async function compare() {
    if (selected.length < 2) return
    setLoading(true)
    const params = selected.map(id => `id=${id}`).join('&')
    const res = await fetch(`/api/colleges/compare?${params}`)
    const data = await res.json()
    setResults(data.comparison || [])
    setCompared(true)
    setLoading(false)
  }

  function fmt(n: number) {
    return n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString()}`
  }

  const rows = [
    { label: 'Location', key: (c: CompareResult) => c.location },
    { label: 'Type', key: (c: CompareResult) => c.type.charAt(0).toUpperCase() + c.type.slice(1) },
    { label: 'Established', key: (c: CompareResult) => c.established },
    { label: 'Annual Fees', key: (c: CompareResult) => fmt(c.fees) },
    { label: 'Rating', key: (c: CompareResult) => `★ ${c.rating}` },
    { label: 'Total Courses', key: (c: CompareResult) => c.totalCourses },
    { label: 'Avg Package', key: (c: CompareResult) => c.latestPlacement ? fmt(c.latestPlacement.avgPackage) : 'N/A' },
    { label: 'Highest Package', key: (c: CompareResult) => c.latestPlacement ? fmt(c.latestPlacement.highestPackage) : 'N/A' },
    { label: 'Placement Rate', key: (c: CompareResult) => c.latestPlacement ? `${c.latestPlacement.placementRate}%` : 'N/A' },
    { label: 'Reviews', key: (c: CompareResult) => c.totalReviews },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Back</Link>
          <h1 className="text-xl font-bold text-blue-700">Compare Colleges</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="font-bold text-lg mb-1">Select Colleges to Compare</h2>
          <p className="text-gray-500 text-sm mb-4">Choose 2 or 3 colleges. Click to select/deselect.</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {allColleges.map(c => (
              <button
                key={c.id}
                onClick={() => toggleSelect(c.id)}
                className={`px-4 py-2 rounded-lg text-sm border transition ${
                  selected.includes(c.id)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                } ${!selected.includes(c.id) && selected.length >= 3 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                {selected.includes(c.id) ? '✓ ' : ''}{c.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-500">{selected.length}/3 selected</p>
            <button
              onClick={compare}
              disabled={selected.length < 2 || loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? 'Comparing...' : 'Compare Now'}
            </button>
            {selected.length > 0 && (
              <button
                onClick={() => { setSelected([]); setResults([]); setCompared(false) }}
                className="text-red-500 text-sm hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        {compared && results.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="text-left px-6 py-4 font-semibold w-40">Parameter</th>
                  {results.map(c => (
                    <th key={c.id} className="px-6 py-4 font-semibold text-center">{c.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 font-medium text-gray-600">{row.label}</td>
                    {results.map(c => (
                      <td key={c.id} className="px-6 py-4 text-center text-gray-800">{row.key(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}