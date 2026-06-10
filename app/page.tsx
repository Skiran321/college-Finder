'use client'
import { useState, useEffect } from 'react'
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
  placements: { avgPackage: number; placementRate: number }[]
}

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([])
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [sortBy, setSortBy] = useState('rating')
  const [order, setOrder] = useState('desc')
  const [minRating, setMinRating] = useState('')
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')

  if (savedUser) {
    setUser(JSON.parse(savedUser))
  }
}, [])

useEffect(() => {
  fetchColleges()
}, [search, type, sortBy, order, minRating, page])

  async function fetchColleges() {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (type) params.set('type', type)
    if (sortBy) params.set('sortBy', sortBy)
    if (order) params.set('order', order)
    if (minRating) params.set('minRating', minRating)
    params.set('page', page.toString())
    params.set('limit', '9')

    const res = await fetch(`/api/colleges?${params.toString()}`)
    const data = await res.json()
    setColleges(data.colleges || [])
    setTotal(data.pagination?.total || 0)
    setTotalPages(data.pagination?.totalPages || 1)
    setLoading(false)
  }

  function formatFees(fees: number) {
    return fees >= 100000
      ? `₹${(fees / 100000).toFixed(1)}L/yr`
      : `₹${fees.toLocaleString()}/yr`
  }

  function formatPackage(pkg: number) {
    return pkg >= 100000
      ? `₹${(pkg / 100000).toFixed(1)}L`
      : `₹${pkg.toLocaleString()}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">CollegeFinder</h1>
            <p className="text-xs text-gray-500">Discover your perfect college</p>
          </div>
          <div className="flex gap-3">
            <Link href="/compare" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
              Compare Colleges
            </Link>
            {user ? (
              <>
                <span className="text-sm font-medium text-gray-700">
                  Hi, {user.name}
                </span>

                <button
                  onClick={() => {
                    localStorage.removeItem('token')
                    localStorage.removeItem('user')
                    setUser(null)
                  }}
                  className="border border-red-600 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Search */}
      <div className="py-4 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-black mb-2">Find Your Dream College</h2>
          <p className="text-2xl text-black mb-6">Search from top colleges across India</p>
          <input
            type="text"
            placeholder="Search by college name, city or state..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full px-5 py-4 rounded-xl text-gray-800 text-lg shadow-lg outline-none"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-4 items-center">
          <div>
            <label className="text-xs text-gray-500 block mb-1">College Type</label>
            <select
              value={type}
              onChange={e => { setType(e.target.value); setPage(1) }}
              className="border rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option value="">All Types</option>
              <option value="government">Government</option>
              <option value="private">Private</option>
              <option value="deemed">Deemed</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Min Rating</label>
            <select
              value={minRating}
              onChange={e => { setMinRating(e.target.value); setPage(1) }}
              className="border rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option value="">Any Rating</option>
              <option value="4.5">4.5+</option>
              <option value="4">4.0+</option>
              <option value="3.5">3.5+</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={e => { setSortBy(e.target.value); setPage(1) }}
              className="border rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option value="rating">Rating</option>
              <option value="fees">Fees</option>
              <option value="name">Name</option>
              <option value="established">Established</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Order</label>
            <select
              value={order}
              onChange={e => { setOrder(e.target.value); setPage(1) }}
              className="border rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option value="desc">High to Low</option>
              <option value="asc">Low to High</option>
            </select>
          </div>
          <div className="ml-auto text-sm text-gray-500 self-end pb-2">
            {total} colleges found
          </div>
        </div>

        {/* College Cards */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 text-lg">Loading colleges...</div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-lg">No colleges found</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {colleges.map(college => (
              <div key={college.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      college.type === 'government' ? 'bg-green-100 text-green-700' :
                      college.type === 'deemed' ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {college.type.charAt(0).toUpperCase() + college.type.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <span className="text-yellow-500">★</span>
                    <span className="font-bold text-sm">{college.rating}</span>
                  </div>
                </div>

                <h3 className="font-bold text-gray-800 text-lg mb-1 leading-tight">{college.name}</h3>
                <p className="text-gray-500 text-sm mb-4">📍 {college.location}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Annual Fees</p>
                    <p className="font-bold text-gray-800">{formatFees(college.fees)}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Avg Package</p>
                    <p className="font-bold text-gray-800">
                      {college.placements[0] ? formatPackage(college.placements[0].avgPackage) : 'N/A'}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Placement</p>
                    <p className="font-bold text-gray-800">
                      {college.placements[0] ? `${college.placements[0].placementRate}%` : 'N/A'}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Est.</p>
                    <p className="font-bold text-gray-800">{college.established || 'N/A'}</p>
                  </div>
                </div>

                <Link
                  href={`/colleges/${college.id}`}
                  className="mt-auto bg-blue-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 hover:bg-gray-50"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-sm text-gray-600">Page {page} of {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}