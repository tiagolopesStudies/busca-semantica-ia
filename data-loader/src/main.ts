import fs from 'node:fs'
import { ChromaClient } from 'chromadb'
import csv from 'csv-parser'

interface MovieInfo {
  imdb_id: string
  title: string
  plot_synopsis: string
  tags: string
}

const chromaClient = new ChromaClient()

const dataPath = './data/mpst_full_data.csv'
if (!fs.existsSync(dataPath)) {
  throw new Error(`File ${dataPath} does not exists`)
}

const ids: string[] = []
const documents: string[] = []
const metadatas: Omit<MovieInfo, 'imdb_id'>[] = []

;(async () => {
  const collection = await chromaClient.getOrCreateCollection({
    name: 'movies'
  })

  fs.createReadStream(dataPath)
    .pipe(csv())
    .on('data', (row: MovieInfo) => {
      const document = {
        title: row.title,
        tags: row.tags,
        plot_synopsis: row.plot_synopsis
      }

      ids.push(row.imdb_id)
      documents.push(JSON.stringify(document))
      metadatas.push(document)
    })
    .on('end', async () => {
      let startIdx = 0
      let endIdx = 0

      while (startIdx < ids.length) {
        endIdx = startIdx + 10
        console.log(`Adding documents from ${startIdx} to ${endIdx}`)

        await collection.add({
          ids: ids.slice(startIdx, endIdx),
          documents: documents.slice(startIdx, endIdx),
          metadatas: metadatas.slice(startIdx, endIdx)
        })

        startIdx = endIdx
      }

      console.log('Done!')
    })
})()
