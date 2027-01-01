
import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();

// Pengaturan CORS untuk Irfan Creative
const allowedOrigins = [
  'https://irfaniasiali.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
];

app.use((req, res, next) => {
  const origin = req.headers.origin;

  res.vary('Origin');

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, OPTIONS'
  );

  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );

  res.setHeader('Access-Control-Max-Age', '86400');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json({ limit: '1mb' }));

const port = Number(
  process.env.PORT || process.env.API_PORT || 3001
);

// Pemeriksaan server
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(process.env.OPENAI_API_KEY),
    service: 'Irfan Creative API'
  });
});

// AI Story Writer
app.post('/api/story', async (req, res) => {
  const {
    idea,
    genre = 'Drama',
    format = 'Film pendek',
    tone = 'Sinematik realistis dan emosional'
  } = req.body || {};

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: 'OPENAI_API_KEY belum diatur di server.'
    });
  }

  if (typeof idea !== 'string' || idea.trim().length < 10) {
    return res.status(400).json({
      error: 'Tuliskan ide cerita minimal 10 karakter.'
    });
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',

      instructions: `Kamu adalah kepala pengembangan cerita,
penulis skenario, dan sutradara film Indonesia untuk Irfan Creative.
Jawab dalam Bahasa Indonesia yang natural, kreatif, terstruktur,
dan siap dikembangkan menjadi produksi video AI.
Jangan mengubah inti ide pengguna.
Jaga konsistensi karakter, lokasi, kostum, dan kesinambungan cerita.`,

      input: `Kembangkan ide berikut menjadi STORY BIBLE awal.

IDE: ${idea.trim()}
GENRE: ${genre}
FORMAT: ${format}
NUANSA: ${tone}

Gunakan struktur berikut:

1. Lima pilihan judul dan rekomendasi judul utama.
2. Logline satu kalimat.
3. Tema dan pesan cerita.
4. Sinopsis lengkap awal, tengah, dan akhir.
5. Daftar karakter utama dan pendukung beserta profil visual.
6. Struktur cerita dari pembukaan hingga resolusi.
7. Urutan adegan dalam tabel.
8. Contoh dialog penting.
9. Arahan sinematografi dan pencahayaan.
10. Arahan musik dan efek suara.
11. Panduan konsistensi visual karakter.
12. Checklist persiapan storyboard dan prompt video Google Flow.

Buat detail yang cukup kaya untuk tahap produksi berikutnya.`
    });

    res.json({
      story: response.output_text || ''
    });

  } catch (error) {
    console.error(
      'Story generation failed:',
      error?.message || error
    );

    res.status(500).json({
      error: 'AI gagal mengembangkan cerita. Periksa API Key, model, dan saldo API.'
    });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(
    `Irfan Creative API aktif di port ${port}`
  );
});
