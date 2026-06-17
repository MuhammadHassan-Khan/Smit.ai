import { QdrantClient } from '@qdrant/js-client-rest';
import { getEmbedding } from './openai';

const QDRANT_URL = process.env.QDRANT_URL || 'http://localhost:6333';
const QDRANT_API_KEY = process.env.QDRANT_API_KEY;

export const qdrantClient = new QdrantClient({
  url: QDRANT_URL,
  apiKey: QDRANT_API_KEY,
});

const COLLECTIONS = ['notes', 'assignments', 'rubrics', 'feedback', 'mistakes'] as const;

export async function ensureCollections(): Promise<void> {
  const existing = await qdrantClient.getCollections();
  const existingNames = new Set(existing.collections.map((c) => c.name));

  for (const name of COLLECTIONS) {
    if (!existingNames.has(name)) {
      await qdrantClient.createCollection(name, {
        vectors: { size: 1536, distance: 'Cosine' },
      });
    }
  }
}

export async function searchCollection(
  collectionName: string,
  query: string,
  limit = 5
): Promise<string[]> {
  try {
    const vector = await getEmbedding(query);

    const result = await qdrantClient.search(collectionName, {
      vector,
      limit,
      with_payload: true,
    });

    return result.map((r) => (r.payload?.content as string) || '');
  } catch {
    return [];
  }
}

export async function searchAllCollections(
  query: string
): Promise<{
  notes: string[];
  assignments: string[];
  rubrics: string[];
  feedbackExamples: string[];
  commonMistakes: string[];
}> {
  const results = await Promise.allSettled(
    COLLECTIONS.map((name) => searchCollection(name, query))
  );

  const [notes, assignments, rubrics, feedback, mistakes] = results.map((r) =>
    r.status === 'fulfilled' ? r.value : []
  );

  return { notes, assignments, rubrics, feedbackExamples: feedback, commonMistakes: mistakes };
}

export async function upsertPoint(
  collectionName: string,
  id: string,
  content: string,
  metadata?: Record<string, unknown>
): Promise<void> {
  const vector = await getEmbedding(content);
  await qdrantClient.upsert(collectionName, {
    points: [
      {
        id,
        vector,
        payload: { content, ...metadata },
      },
    ],
  });
}
