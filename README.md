# Dashboard UCL 2018/19 — Musim Comeback & Plot Twist Terbesar

> Dashboard visualisasi data interaktif UEFA Champions League musim 2018/19 yang menampilkan analisis 32 tim fase grup, 6 comeback epik fase gugur, top scorers, dan dominasi klub Inggris berdasarkan data resmi UEFA & Wikipedia.

🌐 Demo: https://nama-kelompok.vercel.app *(ganti dengan URL Vercel setelah deploy)*

## Isi Dashboard
- **Klasemen Fase Grup Interaktif (Grup A – Grup H + Semua 32 Tim)** lengkap dengan logo klub, P/W/D/L/GF/GA/GD/PTS, dan status kelolosan.
- **Knockout Bracket Interaktif (16 Besar → Perempat Final → Semifinal → Final)** lengkap dengan skor Leg 1, Leg 2, Agregat, logo klub, dan filter sorot jalur (*Liverpool*, *Tottenham*, *6 Comeback*).
- Chart 1: **Grouped Bar Chart — Plot Twist Fase Gugur (Selisih Gol Leg 1 vs Leg 2)** — membandingkan margin gol tim pemenang pada Leg 1 vs Leg 2 di 14 duel fase gugur, dengan sorotan pada 6 comeback dramatis.
- Chart 2: **Scatter Plot — Ketajaman (GF) vs Kebobolan (GA) 32 Tim Fase Grup** — memetakan performa seluruh 32 peserta fase grup dan memperlihatkan bahwa dua finalis (Liverpool & Tottenham) tidak mendominasi fase grup.
- Chart 3: **Horizontal Bar Chart — Top 10 Pencetak Gol UCL 2018/19** — menampilkan daftar pencetak gol terbanyak sekaligus kontras pemain finalis vs non-finalis.
- Chart 4: **Doughnut Chart — Dominasi Negara per Babak** — melacak proporsi negara peserta dari Fase Grup (32 tim) hingga *All-English Final* (100% Inggris).
- Chart 5: **Horizontal Bar Chart — Nilai Pasar Skuad 16 Klub Fase Gugur (2018/19)** + **Tabel Detail Harga Pasar & Efisiensi (€/Gol) Top 10 Pemain** (posisi, usia, laga, gol, assist, dan rasio efisiensi).
- Fitur interaktif: **Tab klasemen Grup A–H**, **Tooltip custom saat hover**, **Filter/Dropdown dinamis** pada keempat chart, dan **Toggle dataset** via klik legend Chart.js.
- Animasi: **Animasi entrance Chart.js**, **Count-up number** pada 4 kartu KPI, dan **CSS fade-in (`@keyframes`)**.

## Sumber Data
- Nama dataset: Statistik Resmi UEFA Champions League 2018/19 (32 tim fase grup, 14 duel 2 leg fase gugur + final, dan Top 10 pencetak gol)
- URL sumber:
  - https://www.uefa.com/uefachampionsleague/history/seasons/2019/
  - https://en.wikipedia.org/wiki/2018%E2%80%9319_UEFA_Champions_League
  - https://fbref.com/en/comps/8/2018-2019/2018-2019-Champions-League-Stats
  - https://www.transfermarkt.com/uefa-champions-league/startseite/pokalwettbewerb/CL/saison_id/2018

## Cara Jalankan di Lokal
# Jalur A (static):
Buka `index.html` langsung di browser (atau pakai Live Server di VS Code)

# Jalur B (server lokal sederhana):
npx serve .
# Buka URL lokal yang ditampilkan di terminal

## Teknologi
- Chart.js 4.4.3 (visualisasi via CDN)
- HTML5 + CSS3 + JavaScript (Vanilla)
- Vercel (deployment static)

## Anggota
- [Nama Anggota 1] ([NIM])
- [Nama Anggota 2] ([NIM])
- [Nama Anggota 3] ([NIM])
- [Nama Anggota 4] ([NIM])
- [Nama Anggota 5] ([NIM]) *(hapus jika berjumlah 4 orang)*
