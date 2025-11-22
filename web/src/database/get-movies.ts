import type { Collection } from 'chromadb'

export interface MovieCollectionItem {
  id: string
  title: string
  tags: string
  plot_synopsis: string
}

interface GetMoviesParams {
  collection: Collection
  query: string
}

export async function getMovies({ collection, query }: GetMoviesParams) {
  const result = await collection.query({
    queryTexts: [query]
  })

  const items = result.documents[0]
  const ids = result.ids[0]

  const movies = items.map((item, index) => ({
    id: ids[index],
    ...JSON.parse(item ?? '')
  })) as MovieCollectionItem[]

  return movies
}
