"use client"
import { useState } from "react"

export default function Home() {
  const [q, setQ] = useState("")
  const [results, setResults] = useState([])

  // fake deals database
  const deals = {
    Nike: [
      { title: "20% Off Shoes", code: "NIKE20", link: "https://nike.com" },
      { title: "Free Shipping", code: "FREESHIP", link: "https://nike.com" },
    ],
    Woolworths: [
      { title: "Buy 1 Get 1 Free Apples", code: "WOOLFRUIT", link: "https://woolworths.co.za" },
      { title: "15% Off Groceries", code: "SAVE15", link: "https://woolworths.co.za" },
    ],
  }

  function searchDeals(e) {
    e.preventDefault()
    const store = q.charAt(0).toUpperCase() + q.slice(1).toLowerCase()
    setResults(deals[store] || [])
  }

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🔍 Deal Finder</h1>

      <form onSubmit={searchDeals} className="flex gap-2 mb-4">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 border p-2 rounded"
          placeholder="Search store (e.g., Nike)"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded">
          Search
        </button>
      </form>

      {results.length > 0 ? (
        <div className="grid gap-4">
          {results.map((deal, i) => (
            <div key={i} className="border p-4 rounded shadow">
              <h2 className="font-semibold">{deal.title}</h2>
              <p className="bg-gray-100 p-1 rounded inline-block mt-2">{deal.code}</p>
              <div>
                <a
                  href={deal.link}
                  target="_blank"
                  className="text-blue-500 underline block mt-2"
                >
                  Get Deal →
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No deals found yet. Try searching "Nike" or "Woolworths".</p>
      )}
    </main>
  )
}
