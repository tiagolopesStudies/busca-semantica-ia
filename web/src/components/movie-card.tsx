interface MovieCardProps {
  title: string
  tags: string[]
  synopsis: string
}

export function MovieCard({ title, tags, synopsis }: MovieCardProps) {
  return (
    <div className="w-96 flex flex-col gap-3 items-center p-4 border border-gray-200 rounded-md">
      <h2 className="text-xl font-semibold">{title}</h2>

      <div className="flex gap-1.5">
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
