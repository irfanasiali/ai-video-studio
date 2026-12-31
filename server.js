import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();
const app = express();
app.use(express.json({ limit: '1mb' }));
const port = Number(process.env.API_PORT || 3001);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, configured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post('/api/story', async (req, res) => {
  const { idea, genre = 'Drama', format = 'Film pendek', tone = 'Sinematik realistis dan emosional' } = req.body || {};
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: 'OPENAI_API_KEY belum diatur. Tambahkan API key ke file .env di folder proyek.' });
  }
  if (typeof idea !== 'string' || idea.trim().length < 10) {
    return res.status(400).json({ error: 'Tuliskan ide cerita minimal 10 karakter.' });
  }
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: `Kamu adalah kepala pengembangan cerita, penulis skenario, dan sutradara film Indonesia untuk Irfan Creative. Jawab dalam Bahasa Indonesia yang natural, kreatif, terstruktur, dan siap dikembangkan menjadi produksi video AI. Jangan mengubah inti ide pengguna. Jangan mengarang fakta dunia nyata. Buat rancangan yang koheren dan hindari karakter/adegan yang tidak diperlukan. Untuk setiap tokoh, jaga konsistensi nama, usia dewasa/umur sesuai cerita, ciri fisik, rambut, pakaian, kepribadian, motivasi, dan hubungan. Akhiri dengan catatan kesinambungan visual dan pertanyaan/hal yang perlu diputuskan bila ada.`,
      input: `Kembangkan ide berikut menjadi STORY BIBLE awal yang komprehensif.\n\nIDE: ${idea.trim()}\nGENRE: ${genre}\nFORMAT: ${format}\nNUANSA: ${tone}\n\nGunakan struktur berikut:\n1. 5 pilihan judul dan rekomendasi judul utama beserta alasan singkat.\n2. Logline satu kalimat.\n3. Tema, pesan, target emosi penonton, dan gaya visual.\n4. Sinopsis lengkap awal-tengah-akhir (jangan berhenti pada cliffhanger kecuali format serial memang memerlukannya).\n5. Daftar karakter utama dan pendukung: fungsi dramatik, profil, kepribadian, tujuan, konflik batin, hubungan, ciri visual tetap, kostum utama, serta prompt gambar referensi karakter berbahasa Inggris yang siap dipakai di generator gambar.\n6. Struktur cerita: pembukaan, pemicu konflik, perkembangan konflik, titik balik, klimaks, resolusi, dan ending.\n7. Rancangan urutan sequence/adegan dalam tabel: nomor, lokasi/waktu, karakter, aksi utama, tujuan dramatis, emosi, dan perkiraan durasi. Sesuaikan jumlah adegan dengan format.\n8. Dialog kunci atau contoh dialog untuk momen penting.\n9. Arahan sinematografi: framing, gerakan kamera, pencahayaan, palet warna, dan ritme editing.\n10. Arahan audio: musik, ambience, efek suara, dan kebutuhan voice over.\n11. Panduan kontinuitas: wajah, rambut, kostum, properti, lokasi, waktu, arah gerak, dan posisi antaradegan.\n12. Checklist bahan yang harus disiapkan sebelum membuat storyboard final dan prompt video Google Flow.\n\nJangan menulis prompt video final untuk semua adegan dulu; tahap ini adalah pengembangan cerita dan story bible. Buat detail cukup kaya untuk tahap produksi berikutnya.`
    });
    res.json({ story: response.output_text || '' });
  } catch (error) {
    console.error('Story generation failed:', error?.message || error);
    res.status(500).json({ error: 'AI gagal mengembangkan cerita. Periksa API key, model, koneksi, dan saldo API. Detail: ' + (error?.message || 'Unknown error') });
  }
});

app.listen(port, () => console.log(`Irfan Creative AI backend aktif di http://localhost:${port}`));
