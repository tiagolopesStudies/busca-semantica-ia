export function App() {
  return (
    <div className="w-full h-screen py-10 flex flex-col items-center">
      <h1 className="text-4xl font-semibold">Movie Recommender</h1>

      <div className="mt-10 flex flex-col gap-1">
        <input type="text" placeholder="Movie info" />
        <button type="button">Submit</button>
      </div>
    </div>
  )
}
