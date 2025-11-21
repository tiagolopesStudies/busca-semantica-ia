import { MovieCard } from './components/movie-card'

const movieCardMock = [
  {
    id: 1,
    title: 'Um filme bem legal',
    tags: ['action', 'fiction', 'fantasy'],
    synopsis:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit quidem nisi consectetur quibusdam, nemo unde perspiciatis praesentium aspernatur quas, vel, modi placeat. Rem est assumenda perspiciatis, dolorem fugit illum dicta.'
  },
  {
    id: 2,
    title: 'Jurassic Park',
    tags: ['horror', 'fiction', 'fantasy', 'action', 'cool'],
    synopsis:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit quidem nisi consectetur quibusdam, nemo unde perspiciatis praesentium aspernatur quas, vel, modi placeat. Rem est assumenda perspiciatis, dolorem fugit illum dicta.'
  },
  {
    id: 3,
    title: 'Blade Runner 2049',
    tags: ['2049', 'fiction', 'fantasy', 'action'],
    synopsis:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit quidem nisi consectetur quibusdam, nemo unde perspiciatis praesentium aspernatur quas, vel, modi placeat. Rem est assumenda perspiciatis, dolorem fugit illum dicta.'
  }
]

export function App() {
  return (
    <div className="w-full min-h-screen py-10 flex flex-col items-center">
      <h1 className="text-4xl font-semibold">Movie Recommender</h1>

      <div className="mt-10 w-72 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Movie info"
          className="border border-gray-200 p-1 rounded-md"
        />
        <button
          type="button"
          className="py-2 flex justify-center rounded-lg bg-zinc-900 cursor-pointer hover:bg-zinc-950 transition-all"
        >
          Submit
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {movieCardMock.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </div>
  )
}
