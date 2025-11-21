import { ChromaClient, type Collection } from 'chromadb'
import { useEffect, useState } from 'react'
import { MovieCard } from './components/movie-card'

interface MovieCollectionItem {
  title: string
  tags: string
  plot_synopsis: string
}

export function App() {
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState<MovieCollectionItem[]>([])
  const [chromaCollection, setChromaCollection] = useState<Collection | null>(
    null
  )
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    async function initializeChroma() {
      const chromaClient = new ChromaClient()
      const collection = await chromaClient.getOrCreateCollection({
        name: 'movies'
      })

      setChromaCollection(collection)
    }

    initializeChroma()
  }, [])

  async function queryDatabase() {
    if (!chromaCollection) {
      throw new Error('Collection not found')
    }

    setIsLoading(true)
    const result = await chromaCollection.query({
      queryTexts: [search]
    })

    if (result.documents.length > 0) {
      const items = result.documents[0]
      setMovies(items.map((item) => JSON.parse(item ?? '')))
    }
    setIsLoading(false)
  }

  return (
    <div className="w-full min-h-screen py-10 flex flex-col items-center">
      <h1 className="text-4xl font-semibold">Movie Recommender</h1>

      <div className="mt-10 w-72 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Search movie"
          className="border border-gray-200 p-1 rounded-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          className="py-2 flex justify-center rounded-lg bg-zinc-900 cursor-pointer hover:bg-zinc-950 transition-all"
          onClick={queryDatabase}
          disabled={isLoading}
        >
          Search
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {movies.slice(0, 4).map((movie) => (
          <MovieCard
            key={movie.title}
            title={movie.title}
            synopsis={movie.plot_synopsis}
            tags={movie.tags.split(', ')}
          />
        ))}
      </div>
    </div>
  )
}
