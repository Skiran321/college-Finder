'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

interface College {
  id: string
  name: string
  location: string
  city: string
  state: string
  fees: number
  rating: number
  type: string
  established: number
  description: string
  website: string
  courses: { id: string; name: string; duration: string; fees: number; seats: number }[]
  placements: { id: string; year: number; avgPackage: number; highestPackage: number; placementRate: number; topRecruiters: string[] }[]
  reviews: { id: string; rating: number; comment: string; author: string; createdAt: string }[]
}

export default function CollegeDetail() {
  const params = useParams()
  const router = useRouter()
  const [college, setCollege] = useState<College | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetch(`/api/colleges/${params.id}`)
      .then(r => r.json())
      .then(data => { setCollege(data.college); setLoading(false) })
  }, [params.id])

  function formatMoney(n: number) {
    return n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString()}`
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-400 text-lg">Loading college details...</p>
    </div>
  )

  if (!college) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-red-500">College not found</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-700 text-sm">← Back</button>
          <h1 className="text-xl font-bold text-blue-700">CollegeFinder</h1>
        </div>
      </header>

      {/* College Hero */}
      <div className="bg-blue-700 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <span className={`text-xs px-3 py-1 rounded-full font-medium mb-3 inline-block ${
            college.type === 'government' ? 'bg-green-500' :
            college.type === 'deemed' ? 'bg-purple-500' : 'bg-orange-500'
          }`}>
            {college.type.charAt(0).toUpperCase() + college.type.slice(1)}
          </span>
          <h2 className="text-3xl font-bold mb-2">{college.name}</h2>
          <p className="text-blue-200 mb-4">📍 {college.location} · Est. {college.established}</p>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-blue-300 text-xs">Rating</p>
              <p className="text-2xl font-bold">★ {college.rating}</p>
            </div>
            <div>
              <p className="text-blue-300 text-xs">Annual Fees</p>
              <p className="text-2xl font-bold">{formatMoney(college.fees)}</p>
            </div>
            {college.placements[0] && (
              <>
                <div>
                  <p className="text-blue-300 text-xs">Avg Package</p>
                  <p className="text-2xl font-bold">{formatMoney(college.placements[0].avgPackage)}</p>
                </div>
                <div>
                  <p className="text-blue-300 text-xs">Placement Rate</p>
                  <p className="text-2xl font-bold">{college.placements[0].placementRate}%</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b">
          {['overview', 'courses', 'placements', 'reviews'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium capitalize border-b-2 transition ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-3">About {college.name}</h3>
            <p className="text-gray-600 mb-6">{college.description}</p>
            {college.website && (
              <a href={college.website} target="_blank" rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm">
                🌐 Visit Official Website
              </a>
            )}
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Course</th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Duration</th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Fees/yr</th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-600">Seats</th>
                </tr>
              </thead>
              <tbody>
                {college.courses.map((c, i) => (
                  <tr key={c.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 font-medium text-gray-800">{c.name}</td>
                    <td className="px-6 py-4 text-gray-600">{c.duration}</td>
                    <td className="px-6 py-4 text-gray-800">{formatMoney(c.fees)}</td>
                    <td className="px-6 py-4 text-gray-600">{c.seats || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Placements Tab */}
        {activeTab === 'placements' && (
          <div className="space-y-4">
            {college.placements.map(p => (
              <div key={p.id} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4">Placement {p.year}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-xs text-blue-600">Avg Package</p>
                    <p className="text-xl font-bold text-blue-800">{formatMoney(p.avgPackage)}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-xs text-green-600">Highest Package</p>
                    <p className="text-xl font-bold text-green-800">{formatMoney(p.highestPackage)}</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-xs text-purple-600">Placement Rate</p>
                    <p className="text-xl font-bold text-purple-800">{p.placementRate}%</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-2">Top Recruiters</p>
                  <div className="flex flex-wrap gap-2">
                    {p.topRecruiters.map(r => (
                      <span key={r} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{r}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {college.reviews.length === 0 ? (
              <div className="bg-white rounded-xl p-6 shadow-sm text-center text-gray-400">No reviews yet</div>
            ) : college.reviews.map(r => (
              <div key={r.id} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800">{r.author}</span>
                  <span className="text-yellow-500 font-bold">★ {r.rating}</span>
                </div>
                <p className="text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}