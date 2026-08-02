import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { searchPerenual, getPerenualDetail } from './src/server/plants/perenual';
import { searchTrefle, getTrefleDetail } from './src/server/plants/trefle';
import { searchGbif, findGbifKey, getGbifDistributions } from './src/server/plants/gbif';
import { mergeResults } from './src/server/plants/merge';
import { mergePlantDetail } from './src/server/plants/detailMerge';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const PERENUAL_API_KEY = process.env.PERENUAL_API_KEY || '';
const TREFLE_API_KEY = process.env.TREFLE_API_KEY || '';

const app = express();
app.use(express.json());

app.get('/api/search', async (req, res) => {
  const query = String(req.query.query || '').trim();
  if (!query) return res.status(400).json({ error: 'Query is required' });

  const [perenualOutcome, trefleOutcome, gbifOutcome] = await Promise.allSettled([
    searchPerenual(query, PERENUAL_API_KEY),
    searchTrefle(query, TREFLE_API_KEY),
    searchGbif(query),
  ]);

  const perenual = perenualOutcome.status === 'fulfilled' ? perenualOutcome.value : null;
  const trefle = trefleOutcome.status === 'fulfilled' ? trefleOutcome.value : null;
  const gbif = gbifOutcome.status === 'fulfilled' ? gbifOutcome.value : null;

  const results = mergeResults(perenual ?? [], trefle ?? [], gbif ?? []).slice(0, 30);

  res.json({
    results,
    sourceStatus: {
      perenual: perenual !== null,
      trefle: trefle !== null,
      gbif: gbif !== null,
    },
  });
});

app.post('/api/plant', async (req, res) => {
  const { scientificName, commonName, imageUrl, sources, perenualId, trefleId, gbifKey } = req.body || {};
  if (!scientificName) return res.status(400).json({ error: 'scientificName is required' });

  const [perenualDetail, trefleDetail, resolvedGbifKey] = await Promise.all([
    perenualId ? getPerenualDetail(perenualId, PERENUAL_API_KEY) : Promise.resolve(null),
    trefleId ? getTrefleDetail(trefleId, TREFLE_API_KEY) : Promise.resolve(null),
    gbifKey ? Promise.resolve(gbifKey) : findGbifKey(scientificName),
  ]);

  const gbifDistributions = resolvedGbifKey ? await getGbifDistributions(resolvedGbifKey) : null;

  const detail = mergePlantDetail({
    scientificName,
    commonName,
    imageUrl,
    sources: sources || [],
    perenual: perenualDetail,
    trefle: trefleDetail,
    gbifDistributions,
  });

  res.json(detail);
});

// Serve built frontend
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
