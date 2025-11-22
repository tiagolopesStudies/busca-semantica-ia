interface MovieCardProps {
  id: string
  title: string
  tags: string[]
  synopsis: string
}

export function MovieCard({ id, title, tags, synopsis }: MovieCardProps) {
  return (
    <div className="w-96 flex flex-col gap-3 items-center p-4 border border-gray-200 rounded-md overflow-hidden">
      <h2 className="text-xl font-semibold text-center hover:underline">
        <a href={`https://www.imdb.com/title/${id}`} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </h2>

      <div className="flex justify-center flex-wrap gap-1.5">
        {tags.map((item) => (
          <span
            key={item}
            className="p-1 border border-gray-200 rounded-md text-xs"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="line-clamp-4">{synopsis}</div>
    </div>
  )
}
