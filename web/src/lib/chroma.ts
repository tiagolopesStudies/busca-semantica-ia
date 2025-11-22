import { ChromaClient } from 'chromadb'

export async function getChromaCollection(name: string) {
  const chromaClient = new ChromaClient()
  const collection = await chromaClient.getOrCreateCollection({
    name
  })

  return collection
}
