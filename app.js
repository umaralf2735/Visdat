/* ==========================================================================
   UCL 2018/19 Archive — Real Dataset, Club Logos & Chart.js Logic
   Sumber Data:
   - UEFA Official History (uefa.com/uefachampionsleague/history/seasons/2019/)
   - Wikipedia 2018–19 UEFA Champions League
   - FBref 2018–19 Champions League Stats
   ========================================================================== */

function isChartAvailable() {
  return typeof window !== "undefined" && typeof window.Chart !== "undefined";
}

if (isChartAvailable()) {
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.plugins.tooltip.cornerRadius = 12;
}

/* --------------------------------------------------------------------------
   CLUB METADATA: Logo Resmi ESPN CDN + Fallback SVG Crest Warna Asli Klub
   -------------------------------------------------------------------------- */
const clubMeta = {
  "Borussia Dortmund": { id: 124, abbr: "BVB", bg: "#FDE100", fg: "#111111" },
  "Atlético Madrid": { id: 1068, abbr: "ATM", bg: "#CB3524", fg: "#FFFFFF" },
  "Club Brugge": { id: 570, abbr: "BRU", bg: "#005AA9", fg: "#FFFFFF" },
  "AS Monaco": { id: 174, abbr: "ASM", bg: "#E31E24", fg: "#FFFFFF" },

  "Barcelona": { id: 83, abbr: "BAR", bg: "#004D98", fg: "#FDB913" },
  "Tottenham Hotspur": { id: 367, abbr: "TOT", bg: "#132257", fg: "#FFFFFF" },
  "Tottenham": { id: 367, abbr: "TOT", bg: "#132257", fg: "#FFFFFF" },
  "Inter Milan": { id: 110, abbr: "INT", bg: "#010E80", fg: "#FFFFFF" },
  "PSV Eindhoven": { id: 148, abbr: "PSV", bg: "#ED1C24", fg: "#FFFFFF" },

  "Paris Saint-Germain": { id: 160, abbr: "PSG", bg: "#004170", fg: "#DA291C" },
  "PSG": { id: 160, abbr: "PSG", bg: "#004170", fg: "#DA291C" },
  "Liverpool": { id: 364, abbr: "LIV", bg: "#C8102E", fg: "#FFFFFF" },
  "Napoli": { id: 114, abbr: "NAP", bg: "#12A0D7", fg: "#FFFFFF" },
  "Red Star Belgrade": { id: 2290, abbr: "RSB", bg: "#D71920", fg: "#FFFFFF" },

  "FC Porto": { id: 437, abbr: "POR", bg: "#003893", fg: "#FFFFFF" },
  "Porto": { id: 437, abbr: "POR", bg: "#003893", fg: "#FFFFFF" },
  "Schalke 04": { id: 133, abbr: "S04", bg: "#004D9D", fg: "#FFFFFF" },
  "Galatasaray": { id: 432, abbr: "GAL", bg: "#A90432", fg: "#FDB912" },
  "Lokomotiv Moscow": { id: 442, abbr: "LOK", bg: "#008057", fg: "#E31E24" },

  "Bayern Munich": { id: 132, abbr: "BAY", bg: "#DC052D", fg: "#FFFFFF" },
  "Ajax": { id: 139, abbr: "AJX", bg: "#D2122E", fg: "#FFFFFF" },
  "Benfica": { id: 1929, abbr: "BEN", bg: "#E83030", fg: "#FFFFFF" },
  "AEK Athens": { id: 887, abbr: "AEK", bg: "#F4C400", fg: "#111111" },

  "Manchester City": { id: 382, abbr: "MCI", bg: "#6CABDD", fg: "#1C2C5B" },
  "Man City": { id: 382, abbr: "MCI", bg: "#6CABDD", fg: "#1C2C5B" },
  "Lyon": { id: 167, abbr: "OL", bg: "#14387F", fg: "#E31E24" },
  "Shakhtar Donetsk": { id: 493, abbr: "SHK", bg: "#FF6600", fg: "#111111" },
  "Hoffenheim": { id: 7911, abbr: "TSG", bg: "#1961B5", fg: "#FFFFFF" },

  "Real Madrid": { id: 86, abbr: "RMA", bg: "#FEBE10", fg: "#0B1F3A" },
  "AS Roma": { id: 104, abbr: "ROM", bg: "#8E1F2F", fg: "#F0BC42" },
  "Viktoria Plzeň": { id: 4710, abbr: "PLZ", bg: "#00468B", fg: "#D71920" },
  "CSKA Moscow": { id: 241, abbr: "CSK", bg: "#00338D", fg: "#E31E24" },

  "Juventus": { id: 111, abbr: "JUV", bg: "#111111", fg: "#FFFFFF" },
  "Manchester United": { id: 360, abbr: "MUN", bg: "#DA291C", fg: "#FBE122" },
  "Man United": { id: 360, abbr: "MUN", bg: "#DA291C", fg: "#FBE122" },
  "Valencia": { id: 95, abbr: "VAL", bg: "#F58220", fg: "#111111" },
  "Young Boys": { id: 2722, abbr: "YB", bg: "#FFD200", fg: "#111111" },
  "B. Dortmund": { id: 124, abbr: "BVB", bg: "#FDE100", fg: "#111111" }
};

function createSvgShieldDataUri(abbr, bg, fg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path d="M18 2L32 7V17C32 25.5 26 31.5 18 34C10 31.5 4 25.5 4 17V7L18 2Z" fill="${bg}" stroke="#CBD5E1" stroke-width="1.5"/><text x="18" y="21" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="700" fill="${fg}">${abbr}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getClubLogoHTML(clubName, sizeClass = "club-logo-sm") {
  const info = clubMeta[clubName] || { id: 0, abbr: clubName.slice(0, 3).toUpperCase(), bg: "#0B1F3A", fg: "#FFFFFF" };
  const fallbackUri = createSvgShieldDataUri(info.abbr, info.bg, info.fg);
  const src = info.id
    ? `https://a.espncdn.com/i/teamlogos/soccer/500/${info.id}.png`
    : fallbackUri;

  return `<span class="${sizeClass}"><img src="${src}" alt="${clubName}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackUri}';" /></span>`;
}

/* --------------------------------------------------------------------------
   1. DATASET NYATA: 32 Tim Fase Grup UCL 2018/19 (Lengkap + Valuasi Skuad €M Transfermarkt 18/19)
   -------------------------------------------------------------------------- */
const groupStageTeams = [
  // Grup A
  { pos: 1, team: "Borussia Dortmund", group: "A", country: "Jerman", valueM: 395, avgAge: 24.4, coach: "Lucien Favre", pld: 6, w: 4, d: 1, l: 1, gf: 10, ga: 2, pts: 13, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 2, team: "Atlético Madrid", group: "A", country: "Spanyol", valueM: 726, avgAge: 26.8, coach: "Diego Simeone", pld: 6, w: 4, d: 1, l: 1, gf: 9, ga: 6, pts: 13, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 3, team: "Club Brugge", group: "A", country: "Belgia", valueM: 105, avgAge: 24.9, coach: "Ivan Leko", pld: 6, w: 1, d: 3, l: 2, gf: 6, ga: 5, pts: 6, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "AS Monaco", group: "A", country: "Prancis", valueM: 315, avgAge: 24.1, coach: "Thierry Henry", pld: 6, w: 0, d: 1, l: 5, gf: 2, ga: 14, pts: 1, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup B
  { pos: 1, team: "Barcelona", group: "B", country: "Spanyol", valueM: 1180, avgAge: 26.7, coach: "Ernesto Valverde", pld: 6, w: 4, d: 2, l: 0, gf: 14, ga: 5, pts: 14, status: "R16", fate: "Semifinalis" },
  { pos: 2, team: "Tottenham Hotspur", group: "B", country: "Inggris", valueM: 790, avgAge: 26.1, coach: "Mauricio Pochettino", pld: 6, w: 2, d: 2, l: 2, gf: 9, ga: 10, pts: 8, status: "finalist", fate: "Runner-up Final" },
  { pos: 3, team: "Inter Milan", group: "B", country: "Italia", valueM: 555, avgAge: 27.6, coach: "Luciano Spalletti", pld: 6, w: 2, d: 2, l: 2, gf: 6, ga: 7, pts: 8, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "PSV Eindhoven", group: "B", country: "Belanda", valueM: 165, avgAge: 23.6, coach: "Mark van Bommel", pld: 6, w: 0, d: 2, l: 4, gf: 6, ga: 13, pts: 2, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup C
  { pos: 1, team: "Paris Saint-Germain", group: "C", country: "Prancis", valueM: 840, avgAge: 25.8, coach: "Thomas Tuchel", pld: 6, w: 3, d: 2, l: 1, gf: 17, ga: 9, pts: 11, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 2, team: "Liverpool", group: "C", country: "Inggris", valueM: 880, avgAge: 26.2, coach: "Jürgen Klopp", pld: 6, w: 3, d: 0, l: 3, gf: 9, ga: 7, pts: 9, status: "finalist", fate: "JUARA UCL 2018/19" },
  { pos: 3, team: "Napoli", group: "C", country: "Italia", valueM: 530, avgAge: 26.9, coach: "Carlo Ancelotti", pld: 6, w: 2, d: 3, l: 1, gf: 7, ga: 5, pts: 9, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "Red Star Belgrade", group: "C", country: "Serbia", valueM: 52, avgAge: 26.5, coach: "Vladan Milojević", pld: 6, w: 1, d: 1, l: 4, gf: 5, ga: 17, pts: 4, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup D
  { pos: 1, team: "FC Porto", group: "D", country: "Portugal", valueM: 255, avgAge: 25.7, coach: "Sérgio Conceição", pld: 6, w: 5, d: 1, l: 0, gf: 15, ga: 6, pts: 16, status: "R16", fate: "Perempat Finalis" },
  { pos: 2, team: "Schalke 04", group: "D", country: "Jerman", valueM: 250, avgAge: 25.4, coach: "Domenico Tedesco", pld: 6, w: 3, d: 2, l: 1, gf: 6, ga: 4, pts: 11, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 3, team: "Galatasaray", group: "D", country: "Turki", valueM: 92, avgAge: 27.4, coach: "Fatih Terim", pld: 6, w: 1, d: 1, l: 4, gf: 5, ga: 8, pts: 4, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "Lokomotiv Moscow", group: "D", country: "Rusia", valueM: 98, avgAge: 28.2, coach: "Yuri Semin", pld: 6, w: 1, d: 0, l: 5, gf: 4, ga: 12, pts: 3, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup E
  { pos: 1, team: "Bayern Munich", group: "E", country: "Jerman", valueM: 760, avgAge: 27.1, coach: "Niko Kovač", pld: 6, w: 4, d: 2, l: 0, gf: 15, ga: 5, pts: 14, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 2, team: "Ajax", group: "E", country: "Belanda", valueM: 340, avgAge: 23.8, coach: "Erik ten Hag", pld: 6, w: 3, d: 3, l: 0, gf: 11, ga: 5, pts: 12, status: "R16", fate: "Semifinalis (Underdog)" },
  { pos: 3, team: "Benfica", group: "E", country: "Portugal", valueM: 265, avgAge: 25.1, coach: "Bruno Lage", pld: 6, w: 2, d: 1, l: 3, gf: 6, ga: 11, pts: 7, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "AEK Athens", group: "E", country: "Yunani", valueM: 46, avgAge: 26.8, coach: "Marinos Ouzounidis", pld: 6, w: 0, d: 0, l: 6, gf: 2, ga: 13, pts: 0, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup F
  { pos: 1, team: "Manchester City", group: "F", country: "Inggris", valueM: 1140, avgAge: 25.9, coach: "Pep Guardiola", pld: 6, w: 4, d: 1, l: 1, gf: 16, ga: 6, pts: 13, status: "R16", fate: "Perempat Finalis" },
  { pos: 2, team: "Lyon", group: "F", country: "Prancis", valueM: 320, avgAge: 24.3, coach: "Bruno Génésio", pld: 6, w: 1, d: 5, l: 0, gf: 12, ga: 11, pts: 8, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 3, team: "Shakhtar Donetsk", group: "F", country: "Ukraina", valueM: 125, avgAge: 25.3, coach: "Paulo Fonseca", pld: 6, w: 1, d: 3, l: 2, gf: 8, ga: 16, pts: 6, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "Hoffenheim", group: "F", country: "Jerman", valueM: 225, avgAge: 25.6, coach: "Julian Nagelsmann", pld: 6, w: 0, d: 3, l: 3, gf: 11, ga: 14, pts: 3, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup G
  { pos: 1, team: "Real Madrid", group: "G", country: "Spanyol", valueM: 960, avgAge: 26.4, coach: "Santiago Solari", pld: 6, w: 4, d: 0, l: 2, gf: 12, ga: 5, pts: 12, status: "R16", fate: "Gugur 16 Besar (vs Ajax)" },
  { pos: 2, team: "AS Roma", group: "G", country: "Italia", valueM: 365, avgAge: 26.1, coach: "Eusebio Di Francesco", pld: 6, w: 3, d: 0, l: 3, gf: 11, ga: 8, pts: 9, status: "R16", fate: "Gugur 16 Besar" },
  { pos: 3, team: "Viktoria Plzeň", group: "G", country: "Ceko", valueM: 34, avgAge: 28.4, coach: "Pavel Vrba", pld: 6, w: 2, d: 1, l: 3, gf: 7, ga: 16, pts: 7, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "CSKA Moscow", group: "G", country: "Rusia", valueM: 118, avgAge: 23.9, coach: "Viktor Goncharenko", pld: 6, w: 2, d: 1, l: 3, gf: 8, ga: 9, pts: 7, status: "ELIM", fate: "Tersingkir di Grup" },

  // Grup H
  { pos: 1, team: "Juventus", group: "H", country: "Italia", valueM: 770, avgAge: 28.1, coach: "Massimiliano Allegri", pld: 6, w: 4, d: 0, l: 2, gf: 9, ga: 4, pts: 12, status: "R16", fate: "Perempat Finalis (vs Ajax)" },
  { pos: 2, team: "Manchester United", group: "H", country: "Inggris", valueM: 770, avgAge: 26.5, coach: "Ole Gunnar Solskjær", pld: 6, w: 3, d: 1, l: 2, gf: 7, ga: 4, pts: 10, status: "R16", fate: "Perempat Finalis" },
  { pos: 3, team: "Valencia", group: "H", country: "Spanyol", valueM: 390, avgAge: 26.2, coach: "Marcelino", pld: 6, w: 2, d: 2, l: 2, gf: 6, ga: 6, pts: 8, status: "UEL", fate: "Turun ke Europa League" },
  { pos: 4, team: "Young Boys", group: "H", country: "Swiss", valueM: 64, avgAge: 25.7, coach: "Gerardo Seoane", pld: 6, w: 1, d: 1, l: 4, gf: 4, ga: 12, pts: 4, status: "ELIM", fate: "Tersingkir di Grup" }
];

function formatEuroM(valM) {
  if (valM >= 1000) return `€${(valM / 1000).toFixed(2)}M`;
  return `€${valM}Jt`;
}

const groupNotes = {
  A: "Dortmund unggul head-to-head atas Atlético Madrid di puncak grup.",
  B: "Plot Twist: Tottenham hanya mengumpulkan 8 poin (GD -1) dan lolos unggul gol tandang head-to-head atas Inter Milan, lalu melaju hingga Final!",
  C: "Plot Twist: Liverpool kalah di seluruh 3 laga tandang grup (termasuk 0–2 vs Red Star), lolos tipis unggul jumlah gol atas Napoli, lalu keluar sebagai JUARA!",
  D: "FC Porto menjadi pengumpul poin tertinggi fase grup (16 poin, tak terkalahkan).",
  E: "Ajax melaju tak terkalahkan di fase grup sebelum menumbangkan Real Madrid & Juventus di babak gugur.",
  F: "Lyon lolos ke 16 besar dengan 5 hasil imbang dan hanya 1 kemenangan.",
  G: "Real Madrid menjuarai grup meski sempat dua kali kalah dari CSKA Moscow.",
  H: "Juventus dan Man United lolos ke 16 besar; keduanya kemudian memicu comeback epik di babak 16 besar.",
  ALL: "Menampilkan seluruh 32 klub peserta fase grup UCL 2018/19 diurutkan berdasarkan poin dan selisih gol."
};

/* --------------------------------------------------------------------------
   2. DATASET NYATA: 14 Duel Fase Gugur 2 Leg
   -------------------------------------------------------------------------- */
const knockoutTies = [
  {
    stage: "SF", stageLabel: "SEMIFINAL", winner: "Liverpool", loser: "Barcelona",
    leg1Score: "0–3", leg2Score: "4–0", agg: "4–3", leg1Diff: -3, leg2Diff: 4, comeback: true,
    note: "Corner taken quickly! Comeback 4–0 di Anfield tanpa Salah & Firmino."
  },
  {
    stage: "SF", stageLabel: "SEMIFINAL", winner: "Tottenham", loser: "Ajax",
    leg1Score: "0–1", leg2Score: "3–2", agg: "3–3 (a)", leg1Diff: -1, leg2Diff: 1, comeback: true,
    note: "Tertinggal agregat 0–3 di babak pertama Leg 2; hat-trick Lucas Moura (90+6')."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Ajax", loser: "Real Madrid",
    leg1Score: "1–2", leg2Score: "4–1", agg: "5–3", leg1Diff: -1, leg2Diff: 3, comeback: true,
    note: "Skuad muda Ajax membantai juara bertahan 3x beruntun di Santiago Bernabéu."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Juventus", loser: "Atlético Madrid",
    leg1Score: "0–2", leg2Score: "3–0", agg: "3–2", leg1Diff: -2, leg2Diff: 3, comeback: true,
    note: "Hat-trick Cristiano Ronaldo di Turin membalikkan defisit 2 gol."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Man United", loser: "PSG",
    leg1Score: "0–2", leg2Score: "3–1", agg: "3–3 (a)", leg1Diff: -2, leg2Diff: 2, comeback: true,
    note: "Penalti VAR Rashford 90+4' di Paris — tim pertama lolos usai kalah 0–2 di kandang."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Porto", loser: "AS Roma",
    leg1Score: "1–2", leg2Score: "3–1 (aet)", agg: "4–3", leg1Diff: -1, leg2Diff: 2, comeback: true,
    note: "Penalti Alex Telles di menit 117 perpanjangan waktu memastikan comeback Porto."
  },
  {
    stage: "QF", stageLabel: "PEREMPAT FINAL", winner: "Ajax", loser: "Juventus",
    leg1Score: "1–1", leg2Score: "2–1", agg: "3–2", leg1Diff: 0, leg2Diff: 1, comeback: false,
    note: "Ajax menyingkirkan raksasa kedua berturut-turut lewat sundulan De Ligt."
  },
  {
    stage: "QF", stageLabel: "PEREMPAT FINAL", winner: "Tottenham", loser: "Man City",
    leg1Score: "1–0", leg2Score: "3–4", agg: "4–4 (a)", leg1Diff: 1, leg2Diff: -1, comeback: false,
    note: "Drama VAR menit 90+3' menganulir gol Sterling; Spurs lolos lewat gol tandang."
  },
  {
    stage: "QF", stageLabel: "PEREMPAT FINAL", winner: "Liverpool", loser: "Porto",
    leg1Score: "2–0", leg2Score: "4–1", agg: "6–1", leg1Diff: 2, leg2Diff: 3, comeback: false,
    note: "Kemenangan meyakinkan Liverpool di dua leg."
  },
  {
    stage: "QF", stageLabel: "PEREMPAT FINAL", winner: "Barcelona", loser: "Man United",
    leg1Score: "1–0", leg2Score: "3–0", agg: "4–0", leg1Diff: 1, leg2Diff: 3, comeback: false,
    note: "Dua gol Messi di Camp Nou membawa Barcelona ke semifinal."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Man City", loser: "Schalke 04",
    leg1Score: "3–2", leg2Score: "7–0", agg: "10–2", leg1Diff: 1, leg2Diff: 7, comeback: false,
    note: "Kemenangan agregat terbesar di babak gugur UCL 2018/19."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Tottenham", loser: "B. Dortmund",
    leg1Score: "3–0", leg2Score: "1–0", agg: "4–0", leg1Diff: 3, leg2Diff: 1, comeback: false,
    note: "Spurs mendominasi pemuncak Grup A tanpa kebobolan."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Barcelona", loser: "Lyon",
    leg1Score: "0–0", leg2Score: "5–1", agg: "5–1", leg1Diff: 0, leg2Diff: 4, comeback: false,
    note: "Barcelona meledak di Leg 2 dengan 5 gol di Camp Nou."
  },
  {
    stage: "R16", stageLabel: "16 BESAR", winner: "Liverpool", loser: "Bayern Munich",
    leg1Score: "0–0", leg2Score: "3–1", agg: "3–1", leg1Diff: 0, leg2Diff: 2, comeback: false,
    note: "Dua gol Sadio Mané di Allianz Arena menyingkirkan Bayern."
  }
];

/* --------------------------------------------------------------------------
   3. DATASET NYATA: Top 10 Pencetak Gol + Harga Pasar 2018/19 (Transfermarkt)
   -------------------------------------------------------------------------- */
const topScorers = [
  { player: "Lionel Messi", club: "Barcelona", pos: "RW / CF", age: 31, valueM: 160, apps: 10, goals: 12, assists: 3, finalist: false },
  { player: "Robert Lewandowski", club: "Bayern Munich", pos: "ST", age: 30, valueM: 70, apps: 8, goals: 8, assists: 0, finalist: false },
  { player: "Sergio Agüero", club: "Man City", pos: "ST", age: 30, valueM: 75, apps: 7, goals: 6, assists: 1, finalist: false },
  { player: "Cristiano Ronaldo", club: "Juventus", pos: "LW / ST", age: 34, valueM: 100, apps: 9, goals: 6, assists: 2, finalist: false },
  { player: "Moussa Marega", club: "FC Porto", pos: "ST", age: 27, valueM: 22, apps: 9, goals: 6, assists: 2, finalist: false },
  { player: "Dušan Tadić", club: "Ajax", pos: "AM / CF", age: 30, valueM: 25, apps: 12, goals: 6, assists: 5, finalist: false },
  { player: "Mohamed Salah", club: "Liverpool", pos: "RW", age: 26, valueM: 150, apps: 12, goals: 5, assists: 2, finalist: true },
  { player: "Sadio Mané", club: "Liverpool", pos: "LW", age: 26, valueM: 120, apps: 13, goals: 5, assists: 1, finalist: true },
  { player: "Lucas Moura", club: "Tottenham", pos: "RW / ST", age: 26, valueM: 30, apps: 12, goals: 5, assists: 0, finalist: true },
  { player: "Harry Kane", club: "Tottenham", pos: "ST", age: 25, valueM: 150, apps: 9, goals: 5, assists: 1, finalist: true }
];

const countryByStage = {
  group: {
    labels: ["Inggris", "Spanyol", "Jerman", "Italia", "Prancis", "Portugal", "Belanda", "Rusia", "Lainnya"],
    data: [4, 4, 4, 4, 3, 2, 2, 2, 7]
  },
  r16: {
    labels: ["Inggris", "Spanyol", "Jerman", "Italia", "Prancis", "Portugal", "Belanda"],
    data: [4, 3, 3, 2, 2, 1, 1]
  },
  qf: {
    labels: ["Inggris", "Spanyol", "Italia", "Portugal", "Belanda"],
    data: [4, 1, 1, 1, 1]
  },
  sf: {
    labels: ["Inggris", "Spanyol", "Belanda"],
    data: [2, 1, 1]
  },
  final: {
    labels: ["Inggris (All-English Final)"],
    data: [2]
  }
};

const countryColorMap = {
  "Inggris": "#D71920",
  "Inggris (All-English Final)": "#D71920",
  "Spanyol": "#F59E0B",
  "Jerman": "#38BDF8",
  "Italia": "#10B981",
  "Prancis": "#818CF8",
  "Portugal": "#EC4899",
  "Belanda": "#FB923C",
  "Rusia": "#A78BFA",
  "Lainnya": "#64748B"
};

/* --------------------------------------------------------------------------
   RENDER KLASEMEN FASE GRUP (GRUP A–H + SEMUA 32 TIM)
   -------------------------------------------------------------------------- */
let activeGroup = "C"; // Default ke Grup C (Liverpool plot twist)

function renderGroupTabs() {
  const container = document.getElementById("groupTabs");
  const groups = ["A", "B", "C", "D", "E", "F", "G", "H"];

  const tabsHtml = groups
    .map(
      (g) =>
        `<button type="button" class="group-tab ${activeGroup === g ? "active" : ""}" data-group="${g}">GRUP ${g}</button>`
    )
    .join("");

  const allBtn = `<button type="button" class="group-tab group-tab-all ${activeGroup === "ALL" ? "active" : ""}" data-group="ALL">SEMUA 32 TIM (KLASEMEN GABUNGAN)</button>`;
  container.innerHTML = tabsHtml + allBtn;

  container.querySelectorAll(".group-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGroup = btn.dataset.group;
      renderGroupTabs();
      renderStandingsTable(activeGroup);
    });
  });
}

function renderStandingsTable(groupKey) {
  let rows =
    groupKey === "ALL"
      ? [...groupStageTeams].sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf)
      : groupStageTeams.filter((t) => t.group === groupKey);

  const tbody = document.getElementById("standingsTableBody");
  tbody.innerHTML = rows
    .map((t, idx) => {
      const gd = t.gf - t.ga;
      const gdStr = gd > 0 ? `+${gd}` : `${gd}`;
      const displayPos = groupKey === "ALL" ? idx + 1 : t.pos;

      let posClass = "";
      let statusLabel = "TERSINGKIR";
      let tagClass = "tag-out";

      if (t.status === "finalist") {
        posClass = "pos-finalist";
        statusLabel = t.team === "Liverpool" ? "JUARA UCL" : "FINALIS";
        tagClass = "tag-finalist";
      } else if (t.status === "R16") {
        posClass = "pos-q";
        statusLabel = "16 BESAR";
        tagClass = "tag-q";
      } else if (t.status === "UEL") {
        posClass = "pos-uel";
        statusLabel = "EUROPA LEAGUE";
        tagClass = "tag-uel";
      }

      return `
        <tr class="${t.status === "finalist" ? "row-finalist" : ""}">
          <td><span class="pos-badge ${posClass}">${displayPos}</span></td>
          <td>
            <div class="club-cell">
              ${getClubLogoHTML(t.team, "club-logo-sm")}
              <div class="club-meta">
                <span>${t.team}</span>
                <small>${t.country}${groupKey === "ALL" ? ` · Grup ${t.group}` : ""} · ${t.coach}</small>
              </div>
            </div>
          </td>
          <td><span class="val-chip">${formatEuroM(t.valueM)}</span></td>
          <td>${t.pld}</td>
          <td>${t.w}</td>
          <td>${t.d}</td>
          <td>${t.l}</td>
          <td>${t.gf}</td>
          <td>${t.ga}</td>
          <td>${gdStr}</td>
          <td class="pts-cell">${t.pts}</td>
          <td><span class="status-tag ${tagClass}">${statusLabel}</span></td>
        </tr>
      `;
    })
    .join("");

  tbody.classList.remove("swap-animate");
  void tbody.offsetWidth;
  tbody.classList.add("swap-animate");

  // Ringkasan grup di sidebar kiri
  const totalGoals = rows.reduce((sum, r) => sum + r.gf, 0);
  const topTeam = rows[0];
  const summaryEl = document.getElementById("groupSummaryCard");
  summaryEl.innerHTML = `
    <h4>${groupKey === "ALL" ? "RINGKASAN 32 TIM FASE GRUP" : `HIGHLIGHT GRUP ${groupKey}`}</h4>
    <p>${groupNotes[groupKey]}</p>
    <div class="summary-metrics">
      <div class="summary-metric">
        <strong>${topTeam.pts}</strong>
        <span>Poin Tertinggi</span>
      </div>
      <div class="summary-metric">
        <strong>${totalGoals}</strong>
        <span>Total Gol</span>
      </div>
      <div class="summary-metric">
        <strong>${rows.length}</strong>
        <span>Jumlah Klub</span>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   RENDER KNOCKOUT BRACKET (16 BESAR -> QF -> SF -> FINAL)
   -------------------------------------------------------------------------- */
const bracketData = {
  r16: [
    { t1: "Tottenham", t2: "B. Dortmund", l1: "3–0", l2: "1–0", a1: "4", a2: "0", winner: "Tottenham", comeback: false, tag: "R16" },
    { t1: "Man City", t2: "Schalke 04", l1: "3–2", l2: "7–0", a1: "10", a2: "2", winner: "Man City", comeback: false, tag: "R16" },
    { t1: "Ajax", t2: "Real Madrid", l1: "1–2", l2: "4–1", a1: "5", a2: "3", winner: "Ajax", comeback: true, tag: "R16" },
    { t1: "Juventus", t2: "Atlético Madrid", l1: "0–2", l2: "3–0", a1: "3", a2: "2", winner: "Juventus", comeback: true, tag: "R16" },
    { t1: "Liverpool", t2: "Bayern Munich", l1: "0–0", l2: "3–1", a1: "3", a2: "1", winner: "Liverpool", comeback: false, tag: "R16" },
    { t1: "FC Porto", t2: "AS Roma", l1: "1–2", l2: "3–1*", a1: "4", a2: "3", winner: "FC Porto", comeback: true, tag: "R16 · a.e.t." },
    { t1: "Barcelona", t2: "Lyon", l1: "0–0", l2: "5–1", a1: "5", a2: "1", winner: "Barcelona", comeback: false, tag: "R16" },
    { t1: "Man United", t2: "PSG", l1: "0–2", l2: "3–1", a1: "3(a)", a2: "3", winner: "Man United", comeback: true, tag: "R16 · Gol Tandang" }
  ],
  qf: [
    { t1: "Tottenham", t2: "Man City", l1: "1–0", l2: "3–4", a1: "4(a)", a2: "4", winner: "Tottenham", comeback: false, tag: "QF · Gol Tandang" },
    { t1: "Ajax", t2: "Juventus", l1: "1–1", l2: "2–1", a1: "3", a2: "2", winner: "Ajax", comeback: false, tag: "QF" },
    { t1: "Liverpool", t2: "FC Porto", l1: "2–0", l2: "4–1", a1: "6", a2: "1", winner: "Liverpool", comeback: false, tag: "QF" },
    { t1: "Barcelona", t2: "Man United", l1: "1–0", l2: "3–0", a1: "4", a2: "0", winner: "Barcelona", comeback: false, tag: "QF" }
  ],
  sf: [
    { t1: "Tottenham", t2: "Ajax", l1: "0–1", l2: "3–2", a1: "3(a)", a2: "3", winner: "Tottenham", comeback: true, tag: "SF · Gol Tandang" },
    { t1: "Liverpool", t2: "Barcelona", l1: "0–3", l2: "4–0", a1: "4", a2: "3", winner: "Liverpool", comeback: true, tag: "SF · Anfield" }
  ],
  final: [
    { t1: "Tottenham", t2: "Liverpool", l1: "Madrid", l2: "1 Jun 2019", a1: "0", a2: "2", winner: "Liverpool", comeback: false, isFinal: true, tag: "FINAL · METROPOLITANO" }
  ]
};

let activeBracketHighlight = "all";

function renderKnockoutBracket(highlight = "all") {
  const board = document.getElementById("knockoutBracketBoard");
  const columns = [
    { key: "r16", title: "ROUND OF 16 (8 DUEL)" },
    { key: "qf", title: "QUARTER-FINALS (4 DUEL)" },
    { key: "sf", title: "SEMI-FINALS (2 DUEL)" },
    { key: "final", title: "FINAL · MADRID", isFinalCol: true }
  ];

  board.innerHTML = columns
    .map((col) => {
      const cardsHtml = bracketData[col.key]
        .map((m) => {
          let stateClass = "";
          if (highlight === "comeback") {
            stateClass = m.comeback ? "is-highlighted" : "is-dimmed";
          } else if (highlight !== "all") {
            const involved = m.t1 === highlight || m.t2 === highlight;
            stateClass = involved ? "is-highlighted" : "is-dimmed";
          }

          const badgeHtml = m.isFinal
            ? `<span class="tie-badge-champ">JUARA: LIVERPOOL</span>`
            : m.comeback
              ? `<span class="tie-badge-cb">COMEBACK</span>`
              : "";

          const legInfo = m.isFinal ? `${m.l1} · ${m.l2}` : `L1 ${m.l1} · L2 ${m.l2}`;

          return `
            <div class="tie-card ${m.comeback ? "is-comeback" : ""} ${m.isFinal ? "is-final" : ""} ${stateClass}">
              <div class="tie-meta">
                <span>${m.tag}</span>
                ${badgeHtml}
              </div>
              <div class="tie-team ${m.winner === m.t1 ? "winner" : ""}">
                <div class="tie-team-left">
                  ${getClubLogoHTML(m.t1, "club-logo-xs")}
                  <span class="t-name">${m.t1}</span>
                </div>
                <div class="tie-scores">
                  <span class="agg-pill">${m.a1}</span>
                </div>
              </div>
              <div class="tie-team ${m.winner === m.t2 ? "winner" : ""}">
                <div class="tie-team-left">
                  ${getClubLogoHTML(m.t2, "club-logo-xs")}
                  <span class="t-name">${m.t2}</span>
                </div>
                <div class="tie-scores">
                  <span class="agg-pill">${m.a2}</span>
                </div>
              </div>
              <div class="tie-meta" style="margin-top:0.35rem; margin-bottom:0;">
                <span class="leg-mini">${legInfo}</span>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="bracket-col">
          <div class="bracket-col-title ${col.isFinalCol ? "title-final" : ""}">${col.title}</div>
          <div class="bracket-matches">${cardsHtml}</div>
        </div>
      `;
    })
    .join("");
}

function setupBracketFilters() {
  const wrap = document.getElementById("bracketFilters");
  wrap.querySelectorAll(".bracket-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBracketHighlight = btn.dataset.highlight;
      wrap.querySelectorAll(".bracket-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderKnockoutBracket(activeBracketHighlight);
    });
  });
}

/* --------------------------------------------------------------------------
   RENDER HERO FINAL LOGOS, COMEBACK MATCH LIST, & TOP 3 BADGES
   -------------------------------------------------------------------------- */
function renderStaticClubWidgets() {
  document.getElementById("finalLogoSpurs").innerHTML = getClubLogoHTML("Tottenham Hotspur", "club-logo-lg");
  document.getElementById("finalLogoLiverpool").innerHTML = getClubLogoHTML("Liverpool", "club-logo-lg");

  const matchList = document.getElementById("comebackMatchList");
  const comebacks = knockoutTies.filter((t) => t.comeback);
  matchList.innerHTML = comebacks
    .map(
      (t) => `
      <div class="match-row">
        <div class="match-stage">
          <strong>${t.stageLabel}</strong>
          <span>AGG ${t.agg}</span>
        </div>
        <div class="match-teams">
          ${getClubLogoHTML(t.winner)}
          <span>${t.winner}</span>
          <span class="match-vs">vs</span>
          ${getClubLogoHTML(t.loser)}
          <span>${t.loser}</span>
        </div>
        <div class="match-scores">
          <span class="score-pill score-leg1">L1: ${t.leg1Score}</span>
          <span class="score-arrow">→</span>
          <span class="score-pill score-leg2">L2: ${t.leg2Score}</span>
        </div>
        <div class="match-note">${t.note}</div>
      </div>
    `
    )
    .join("");

  const top3 = topScorers.slice(0, 3);
  document.getElementById("topScorerBadges").innerHTML = top3
    .map(
      (p) => `
      <div class="scorer-mini">
        ${getClubLogoHTML(p.club)}
        <div class="scorer-mini-info">
          <strong>${p.player}</strong>
          <span>${p.goals} Gol · ${p.club}</span>
        </div>
      </div>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   INISIALISASI 4 CHART.JS INTERAKTIF
   -------------------------------------------------------------------------- */
let comebackChartInstance = null;
let scatterChartInstance = null;
let scorerChartInstance = null;
let countryChartInstance = null;
let clubValueChartInstance = null;

function showChartFallback(canvasId, chartName) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const wrap = canvas.parentElement;
  if (!wrap || wrap.querySelector(".chart-fallback")) return;
  canvas.style.display = "none";
  const fallback = document.createElement("div");
  fallback.className = "chart-fallback";
  fallback.setAttribute("role", "status");
  fallback.innerHTML = `
    <strong>Grafik "${chartName}" tidak dapat dimuat</strong>
    <span>Pustaka Chart.js gagal dimuat dari CDN. Periksa koneksi internet lalu muat ulang halaman.</span>
  `;
  wrap.appendChild(fallback);
}

// --- Chart 5: Horizontal Bar Nilai Pasar Skuad 16 Klub Fase Gugur (€ Juta) ---
function renderClubValueChart(filter = "all") {
  if (!isChartAvailable()) {
    showChartFallback("clubValueChart", "Nilai Pasar Skuad 16 Klub");
    return;
  }
  const knockoutClubs = groupStageTeams
    .filter((t) => t.status === "R16" || t.status === "finalist")
    .sort((a, b) => b.valueM - a.valueM);

  let list = knockoutClubs;
  if (filter === "top8") {
    list = knockoutClubs.slice(0, 8);
  } else if (filter === "sf") {
    const sfTeams = ["Barcelona", "Liverpool", "Tottenham Hotspur", "Ajax"];
    list = knockoutClubs.filter((t) => sfTeams.includes(t.team));
  }

  const ctx = document.getElementById("clubValueChart").getContext("2d");
  if (clubValueChartInstance) clubValueChartInstance.destroy();

  clubValueChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: list.map((t) => `${t.team} (${t.country})`),
      datasets: [
        {
          label: "Estimasi Nilai Skuad 2018/19 (€ Juta)",
          data: list.map((t) => t.valueM),
          backgroundColor: list.map((t) => {
            if (t.status === "finalist") return "#D71920";
            if (t.team === "Ajax") return "#F59E0B";
            return "#0B1F3A";
          }),
          borderRadius: 10,
          borderSkipped: false
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0B1F3A",
          padding: 12,
          callbacks: {
            label: (c) => {
              const t = list[c.dataIndex];
              return [
                `Nilai Skuad 2018/19: €${t.valueM} Juta (${formatEuroM(t.valueM)})`,
                `Rata-rata Usia Skuad: ${t.avgAge} tahun`,
                `Pelatih: ${t.coach}`,
                `Capaian Akhir: ${t.fate}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 1300,
          title: { display: true, text: "Nilai Pasar Skuad (€ Juta — Transfermarkt 2018/19)", color: "#475569", font: { weight: "600" } },
          ticks: {
            color: "#475569",
            callback: (v) => `€${v}Jt`
          },
          grid: { color: "#E2E8F0" }
        },
        y: {
          ticks: { color: "#0F172A", font: { size: 11.5, weight: "600" } },
          grid: { display: false }
        }
      }
    }
  });
}

// --- Tabel Detail Harga Pasar & Efisiensi Top 10 Pemain ---
function renderPlayerValuationTable(sortBy = "goals") {
  const list = [...topScorers].sort((a, b) => {
    if (sortBy === "value") return b.valueM - a.valueM || b.goals - a.goals;
    if (sortBy === "efficiency") return a.valueM / a.goals - b.valueM / b.goals;
    if (sortBy === "assists") return b.assists - a.assists || b.goals - a.goals;
    return b.goals - a.goals || b.assists - a.assists;
  });

  const tbody = document.getElementById("playerValuationBody");
  tbody.innerHTML = list
    .map((p, i) => {
      const costPerGoal = (p.valueM / p.goals).toFixed(1);
      const isEfficient = p.valueM / p.goals <= 10;
      const statusHtml = p.finalist
        ? `<span class="status-tag tag-finalist">FINALIS</span>`
        : `<span class="status-tag tag-q">NON-FINALIS</span>`;

      return `
        <tr class="${p.finalist ? "row-finalist" : ""}">
          <td><span class="pos-badge ${i < 3 ? "pos-q" : ""}">${i + 1}</span></td>
          <td>
            <div class="club-cell">
              ${getClubLogoHTML(p.club, "club-logo-sm")}
              <div class="club-meta">
                <span>${p.player}</span>
                <small>${p.club}</small>
              </div>
            </div>
          </td>
          <td>${p.pos}</td>
          <td>${p.age} thn</td>
          <td><span class="val-chip">€${p.valueM}Jt</span></td>
          <td>${p.apps}</td>
          <td class="pts-cell">${p.goals}</td>
          <td>${p.assists}</td>
          <td><span class="eff-pill ${isEfficient ? "eff-best" : ""}">€${costPerGoal}Jt / gol</span></td>
          <td>${statusHtml}</td>
        </tr>
      `;
    })
    .join("");
}

// --- Chart 1: Comeback Leg 1 vs Leg 2 (Light Card) ---
function renderComebackChart(filter = "comeback") {
  if (!isChartAvailable()) {
    showChartFallback("comebackChart", "Knockout Comebacks");
    return;
  }
  let filtered = knockoutTies;
  if (filter === "comeback") {
    filtered = knockoutTies.filter((t) => t.comeback);
  } else if (filter !== "all") {
    filtered = knockoutTies.filter((t) => t.stage === filter);
  }

  const labels = filtered.map((t) => `${t.winner} vs ${t.loser} (${t.stage})`);
  const leg1Data = filtered.map((t) => t.leg1Diff);
  const leg2Data = filtered.map((t) => t.leg2Diff);

  const ctx = document.getElementById("comebackChart").getContext("2d");
  if (comebackChartInstance) comebackChartInstance.destroy();

  comebackChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Selisih Gol Leg 1 (Pemenang)",
          data: leg1Data,
          backgroundColor: leg1Data.map((v) => (v < 0 ? "#D71920" : "#94A3B8")),
          borderRadius: 10
        },
        {
          label: "Selisih Gol Leg 2 (Pemenang)",
          data: leg2Data,
          backgroundColor: "#0B1F3A",
          borderRadius: 10
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850, easing: "easeOutQuart" },
      plugins: {
        legend: {
          position: "top",
          labels: { color: "#0F172A", usePointStyle: true, padding: 16, font: { weight: "600" } }
        },
        tooltip: {
          backgroundColor: "#0B1F3A",
          titleColor: "#FFFFFF",
          bodyColor: "#E2E8F0",
          padding: 12,
          callbacks: {
            afterBody: (items) => {
              const tie = filtered[items[0].dataIndex];
              return [
                `Babak: ${tie.stageLabel}`,
                `Leg 1: ${tie.leg1Score} | Leg 2: ${tie.leg2Score}`,
                `Agregat: ${tie.agg} (${tie.winner} lolos)`
              ];
            }
          }
        }
      },
      scales: {
        y: {
          title: { display: true, text: "Selisih Gol (+ Menang / - Tertinggal)", color: "#475569", font: { weight: "600" } },
          ticks: { color: "#475569", stepSize: 1 },
          grid: {
            color: (c) => (c.tick.value === 0 ? "#0B1F3A" : "#E2E8F0"),
            lineWidth: (c) => (c.tick.value === 0 ? 1.5 : 1)
          }
        },
        x: {
          ticks: { color: "#334155", maxRotation: 25, font: { size: 11, weight: "500" } },
          grid: { display: false }
        }
      }
    }
  });
}

// --- Chart 2: Scatter Plot GF vs GA 32 Tim (Light Card) ---
function renderScatterChart(statusFilter = "all") {
  if (!isChartAvailable()) {
    showChartFallback("scatterChart", "Attack vs Defense");
    return;
  }
  const toPoints = (list) => list.map((t) => ({ x: t.gf, y: t.ga, meta: t }));

  const groups = {
    finalist: groupStageTeams.filter((t) => t.status === "finalist"),
    R16: groupStageTeams.filter((t) => t.status === "R16"),
    UEL: groupStageTeams.filter((t) => t.status === "UEL"),
    ELIM: groupStageTeams.filter((t) => t.status === "ELIM")
  };

  const allDatasets = [
    {
      key: "finalist",
      label: "Finalis (Liverpool & Tottenham)",
      data: toPoints(groups.finalist),
      backgroundColor: "#D71920",
      borderColor: "#7F1D1D",
      borderWidth: 2,
      pointRadius: 9,
      pointHoverRadius: 12
    },
    {
      key: "R16",
      label: "Lolos 16 Besar Lainnya (14 Tim)",
      data: toPoints(groups.R16),
      backgroundColor: "#0B1F3A",
      borderColor: "#1D4ED8",
      borderWidth: 1.5,
      pointRadius: 6.5,
      pointHoverRadius: 9
    },
    {
      key: "UEL",
      label: "Turun ke Europa League (8 Tim)",
      data: toPoints(groups.UEL),
      backgroundColor: "#D97706",
      borderColor: "#92400E",
      borderWidth: 1.5,
      pointRadius: 6,
      pointHoverRadius: 8.5
    },
    {
      key: "ELIM",
      label: "Tersingkir di Grup (8 Tim)",
      data: toPoints(groups.ELIM),
      backgroundColor: "#94A3B8",
      borderColor: "#475569",
      borderWidth: 1.5,
      pointRadius: 5.5,
      pointHoverRadius: 8
    }
  ];

  const activeDatasets =
    statusFilter === "all"
      ? allDatasets
      : statusFilter === "R16"
        ? allDatasets.filter((d) => d.key === "R16" || d.key === "finalist")
        : allDatasets.filter((d) => d.key === statusFilter);

  const ctx = document.getElementById("scatterChart").getContext("2d");
  if (scatterChartInstance) scatterChartInstance.destroy();

  scatterChartInstance = new Chart(ctx, {
    type: "scatter",
    data: { datasets: activeDatasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850 },
      plugins: {
        legend: {
          position: "top",
          labels: { color: "#0F172A", usePointStyle: true, padding: 14, font: { weight: "600" } }
        },
        tooltip: {
          backgroundColor: "#0B1F3A",
          padding: 12,
          callbacks: {
            label: (c) => {
              const m = c.raw.meta;
              const gd = m.gf - m.ga;
              return [
                `${m.team} (${m.country}) — Grup ${m.group}`,
                `Valuasi Skuad: ${formatEuroM(m.valueM)} | Pelatih: ${m.coach}`,
                `Poin: ${m.pts} | GF: ${m.gf} | GA: ${m.ga} (GD: ${gd >= 0 ? "+" + gd : gd})`,
                `Hasil Akhir: ${m.fate}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: "Gol Dicetak di Fase Grup (GF)", color: "#475569", font: { weight: "600" } },
          min: 0, max: 19, ticks: { color: "#475569", stepSize: 2 }, grid: { color: "#E2E8F0" }
        },
        y: {
          title: { display: true, text: "Gol Kebobolan di Fase Grup (GA)", color: "#475569", font: { weight: "600" } },
          min: 0, max: 19, ticks: { color: "#475569", stepSize: 2 }, grid: { color: "#E2E8F0" }
        }
      }
    }
  });
}

// --- Chart 3: Top Scorers (Deep Navy Band) ---
function renderScorerChart(filter = "all") {
  if (!isChartAvailable()) {
    showChartFallback("scorerChart", "Top 10 Pencetak Gol");
    return;
  }
  let list = topScorers;
  if (filter === "finalist") list = topScorers.filter((p) => p.finalist);
  else if (filter === "non-finalist") list = topScorers.filter((p) => !p.finalist);

  const ctx = document.getElementById("scorerChart").getContext("2d");
  if (scorerChartInstance) scorerChartInstance.destroy();

  scorerChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: list.map((p) => `${p.player} (${p.club})`),
      datasets: [
        {
          label: "Gol",
          data: list.map((p) => p.goals),
          backgroundColor: list.map((p) => (p.finalist ? "#F59E0B" : "#D71920")),
          borderRadius: 10,
          borderSkipped: false
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#071529",
          padding: 10,
          callbacks: {
            label: (c) => {
              const p = list[c.dataIndex];
              return ` ${p.goals} gol — ${p.finalist ? "Pemain Finalis" : "Gagal ke Final"}`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true, max: 14,
          ticks: { color: "#CBD5E1", stepSize: 2 },
          grid: { color: "rgba(255,255,255,0.1)" }
        },
        y: {
          ticks: { color: "#F1F5F9", font: { size: 11 } },
          grid: { display: false }
        }
      }
    }
  });
}

// --- Chart 4: Country Dominance (Deep Navy Band) ---
function renderCountryChart(stage = "qf") {
  if (!isChartAvailable()) {
    showChartFallback("countryChart", "Dominasi Negara per Babak");
    return;
  }
  const selected = countryByStage[stage];
  const total = selected.data.reduce((a, b) => a + b, 0);

  const ctx = document.getElementById("countryChart").getContext("2d");
  if (countryChartInstance) countryChartInstance.destroy();

  countryChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: selected.labels,
      datasets: [
        {
          data: selected.data,
          backgroundColor: selected.labels.map((label) => countryColorMap[label] || "#64748B"),
          borderColor: "#132D52",
          borderWidth: 2.5,
          hoverOffset: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "60%",
      animation: { duration: 850 },
      plugins: {
        legend: {
          position: "right",
          labels: { color: "#E2E8F0", usePointStyle: true, padding: 12, font: { size: 11.5 } }
        },
        tooltip: {
          backgroundColor: "#071529",
          padding: 10,
          callbacks: {
            label: (c) => ` ${c.label}: ${c.raw} tim (${((c.raw / total) * 100).toFixed(1)}%)`
          }
        }
      }
    }
  });
}

/* --------------------------------------------------------------------------
   ANIMASI COUNT-UP KPI
   -------------------------------------------------------------------------- */
function animateKPIs() {
  document.querySelectorAll(".kpi-value[data-target]").forEach((el) => {
    const target = Number(el.dataset.target);
    const duration = 1000;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  });
}

/* --------------------------------------------------------------------------
   SMOOTH SCROLL UX: Progress Bar, Active Nav, Scroll Reveal & Back-to-Top
   -------------------------------------------------------------------------- */
function initScrollUX() {
  const nav = document.querySelector(".site-nav");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));

  // 1. Scroll Reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 2. Active Nav Link Highlighting
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) progressBar.style.width = `${pct}%`;
    if (nav) nav.classList.toggle("is-scrolled", scrollTop > 16);
    if (backToTop) backToTop.classList.toggle("show", scrollTop > 420);

    let currentId = sections[0]?.id || "";
    const triggerY = scrollTop + 140;
    sections.forEach((sec) => {
      if (sec.offsetTop <= triggerY) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // 3. Back-to-Top Smooth Scroll
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------------
   STARTUP & EVENT LISTENERS
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initScrollUX();
  animateKPIs();
  renderStaticClubWidgets();
  renderGroupTabs();
  renderStandingsTable(activeGroup);
  renderKnockoutBracket("all");
  setupBracketFilters();

  renderComebackChart("comeback");
  renderClubValueChart("all");
  renderPlayerValuationTable("goals");
  renderScatterChart("all");
  renderScorerChart("all");
  renderCountryChart("qf");

  document.getElementById("knockoutFilter").addEventListener("change", (e) => {
    renderComebackChart(e.target.value);
  });
  document.getElementById("clubValueFilter").addEventListener("change", (e) => {
    renderClubValueChart(e.target.value);
  });
  document.getElementById("playerSort").addEventListener("change", (e) => {
    renderPlayerValuationTable(e.target.value);
  });
  document.getElementById("groupStatusFilter").addEventListener("change", (e) => {
    renderScatterChart(e.target.value);
  });
  document.getElementById("scorerFilter").addEventListener("change", (e) => {
    renderScorerChart(e.target.value);
  });
  document.getElementById("stageFilter").addEventListener("change", (e) => {
    renderCountryChart(e.target.value);
  });
});
