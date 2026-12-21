# DISASTHINK — Makmal 3D Gerakan Jisim

**Makmal 3D berasaskan permainan untuk Pendidikan Pembangunan Lestari (ESD)**
Geografi Tingkatan 4 • Bab 8 Proses dan Kesan Gerakan Jisim

Penyertaan *Teachers For Tomorrow: ESD Innovation Showcase 2026*, Pusat Pengajian Ilmu Pendidikan (PPIP), Universiti Sains Malaysia.

- **Aplikasi:** https://nadieduusm.github.io/disasthink/
- **Cuba terus (Mod Tetamu):** https://nadieduusm.github.io/disasthink/?tetamu=1
- **Laman inovasi:** https://nadieduusm.github.io/disasthink-inovasi/

> *English summary:* DISASTHINK is a game-based 3D virtual lab for Malaysian Form 4 Geography (Chapter 8: mass movement). Students explore a 3D hillside, change physical and human factors, answer 70 leveled questions mapped to mastery levels TP1–TP6, and plan mitigation to protect a village. Teachers get automatic mastery reports and misconception analysis. Built as a PWA on GitHub Pages with a Google Sheets + Apps Script backend.

---

## Ciri utama

| Ciri | Penerangan |
|---|---|
| Makmal 3D | Bukit 3D dengan 7 penanda pembelajaran dan simulasi 5 faktor (hujan, ketepuan, tumbuhan, aktiviti manusia, kecerunan) |
| Soalan bertahap | 70 soalan (10 setiap penanda) dipetakan kepada TP1–TP6, dipilih rawak, pilihan dikocok, disemak di pelayan |
| Mod misi | Senario rawak, bajet RM10,000, 8 jenis langkah mitigasi, ujian hujan lebat dan cadangan bertulis TP6 |
| Nota bergambar | Subtopik 8.1–8.5 serta kajian kes Malaysia (Highland Towers 1993, Batang Kali 2022) |
| Rekod guru | Laporan TP automatik, analisis item dan miskonsepsi, kawalan penanda, Mod Ujian, cetakan PDF/CSV |
| Pentadbir | Urus guru, kelas dan murid (import Excel/CSV), arkib tahun, helaian Ringkasan untuk Looker Studio |
| Mod Tetamu | Demo untuk juri dan pelawat tanpa kod kelas; jawapan tidak direkodkan. Boleh ditutup oleh admin dan ditangguhkan automatik semasa Mod Ujian |
| Kebolehcapaian | Teks besar, warna mesra buta warna, tanda ✓/✗ pada jawapan, Mod Ringkas (utamakan TP1–TP3) |
| Dwibahasa | Bahasa Melayu dan Bahasa Inggeris |

## Struktur repositori

```
index.html          Aplikasi (satu fail: antara muka, logik dan CSS)
manifest.json       Manifest aplikasi web progresif (PWA)
sw.js               Service Worker (cache aset)
lib/                Three.js, OrbitControls, SheetJS (disimpan setempat)
icons/              Ikon aplikasi dan logo DISASTHINK
README.md           Fail ini
LICENSE             Lesen projek
KREDIT.md           Lesen dan kredit pihak ketiga
```

Kod pelayan (Google Apps Script) disimpan berasingan sebagai `Code_GS` dan tidak dimuat naik ke repositori awam kerana ia mengandungi kunci jawapan.

## Pemasangan untuk sekolah baharu

1. Cipta Google Sheet baharu. Buka **Sambungan → Apps Script**, tampal kandungan `Code_GS` dan simpan.
2. **Deploy → New deployment → Web app**. Tetapkan *Execute as: Me* dan *Who has access: Anyone*. Salin URL.
3. Dalam `index.html`, gantikan nilai `DEFAULT_API_URL` dengan URL tersebut.
4. Muat naik `index.html`, `manifest.json`, `sw.js`, folder `lib/` dan `icons/` ke repositori GitHub, kemudian aktifkan **GitHub Pages**.
5. Buka alamat GitHub Pages dan tetapkan kata laluan Admin.

Panduan penuh terdapat dalam Manual Pengguna (boleh dimuat turun di laman inovasi).

## Lesen

Hak Cipta © 2026 Kumpulan NADI. Kandungan dan kod DISASTHINK dilesenkan di bawah **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)**. Lihat fail [LICENSE](LICENSE).

Perpustakaan pihak ketiga kekal di bawah lesen asal masing-masing. Lihat [KREDIT.md](KREDIT.md).

## Kumpulan NADI (Nilai Alam Didikan Insan)

Ijazah Sarjana Muda Sastera Dengan Pendidikan (Bahasa Melayu) dengan Kepujian, Universiti Sains Malaysia

| Nama | No. Matrik |
|---|---|
| Muhammad Airey bin Mohd Rayme | 26100883 |
| Muhammad Syafiq bin Ahmad Roziman | 26100662 |
| Wan Harith Irfan bin W. Ahmad Ridzuan | 26101058 |
| Nur Laila Salikin binti Azrul Shahid | 26101194 |
