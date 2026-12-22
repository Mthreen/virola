// ==========================================================
// VIROLA - adaptiveEngine.js
// Algoritma kuis adaptif BERBASIS ATURAN (rule-based).
// Ini BUKAN kecerdasan buatan/machine learning. Seluruh aturan
// dapat ditelusuri dan dijelaskan (lihat docs/03-ARSITEKTUR-DAN-ALGORITMA.md).
//
// Ringkasan aturan:
// 1. Level kesulitan: 1 = mudah, 2 = sedang, 3 = sulit.
// 2. Level awal ditentukan dari riwayat nilai pada bab yang sama.
// 3. Dua jawaban BENAR berturut-turut pada level yang sama -> naik 1 level.
//    Dua jawaban SALAH berturut-turut pada level yang sama -> turun 1 level.
//    Selain itu level tetap. (Keputusan selalu memakai >= 2 jawaban,
//    bukan satu jawaban saja.)
// 4. Soal dipilih acak dari level target yang belum pernah muncul
//    pada sesi ini; bila habis, diambil dari level terdekat.
// 5. Nilai = persentase jawaban benar. Indeks kemampuan memberi
//    bobot sesuai tingkat kesulitan soal yang dijawab benar.
// ==========================================================

export const QUIZ_LENGTH = 8;
export const STREAK_TO_CHANGE = 2;
export const LEVELS = {
  1: { key: 'mudah', label: 'Mudah' },
  2: { key: 'sedang', label: 'Sedang' },
  3: { key: 'sulit', label: 'Sulit' }
};

/**
 * Menentukan level awal berdasarkan rata-rata nilai maksimal
 * dua percobaan terakhir pada bab yang sama.
 * @param {number[]} recentScores nilai (0-100), terbaru lebih dulu
 */
export function initialLevel(recentScores = []) {
  const last = recentScores.slice(0, 2);
  if (last.length === 0) return { level: 2, reason: 'Belum ada riwayat kuis pada bab ini, sehingga dimulai dari level sedang.' };
  const avg = last.reduce((a, b) => a + b, 0) / last.length;
  if (avg >= 80) return { level: 3, reason: `Rata-rata nilai terakhir ${Math.round(avg)} (≥ 80), sehingga dimulai dari level sulit.` };
  if (avg < 50) return { level: 1, reason: `Rata-rata nilai terakhir ${Math.round(avg)} (< 50), sehingga dimulai dari level mudah untuk menguatkan dasar.` };
  return { level: 2, reason: `Rata-rata nilai terakhir ${Math.round(avg)} (50–79), sehingga dimulai dari level sedang.` };
}

/** Membuat state sesi kuis baru. */
export function createSession(startLevel) {
  return {
    level: startLevel,
    streakCorrect: 0,
    streakWrong: 0,
    history: [], // { questionId, level, correct }
    levelPath: [startLevel]
  };
}

/**
 * Memperbarui level setelah satu jawaban.
 * Mengembalikan { session, changed: 'naik' | 'turun' | null, message }.
 */
export function updateAfterAnswer(session, { questionId, level, correct }) {
  const s = { ...session, history: [...session.history, { questionId, level, correct }] };
  if (correct) {
    s.streakCorrect = session.streakCorrect + 1;
    s.streakWrong = 0;
  } else {
    s.streakWrong = session.streakWrong + 1;
    s.streakCorrect = 0;
  }
  let changed = null;
  let message = '';
  if (s.streakCorrect >= STREAK_TO_CHANGE && s.level < 3) {
    s.level += 1;
    changed = 'naik';
    message = `Dua jawaban benar berturut-turut: level naik menjadi ${LEVELS[s.level].label}.`;
  } else if (s.streakWrong >= STREAK_TO_CHANGE && s.level > 1) {
    s.level -= 1;
    changed = 'turun';
    message = `Dua jawaban salah berturut-turut: level turun menjadi ${LEVELS[s.level].label} agar konsep dasar dikuatkan.`;
  }
  if (changed) {
    s.streakCorrect = 0;
    s.streakWrong = 0;
  }
  s.levelPath = [...session.levelPath, s.level];
  return { session: s, changed, message };
}

/** Memilih soal berikutnya dari bank soal (tanpa kunci jawaban). */
export function pickQuestion(pool, level, usedIds) {
  const unused = pool.filter((q) => !usedIds.has(q.id));
  if (unused.length === 0) return null;
  // urutkan level berdasarkan jarak ke level target, utamakan level lebih rendah bila jarak sama
  const order = [1, 2, 3].sort((a, b) => Math.abs(a - level) - Math.abs(b - level) || a - b);
  for (const lv of order) {
    const candidates = unused.filter((q) => q.difficulty === lv);
    if (candidates.length) return candidates[Math.floor(Math.random() * candidates.length)];
  }
  return null;
}

/** Nilai = persentase benar (0-100). */
export function accuracy(history) {
  if (!history.length) return 0;
  return (history.filter((h) => h.correct).length / history.length) * 100;
}

/**
 * Indeks kemampuan (0-100) = jumlah bobot soal yang dijawab benar
 * dibagi (3 x jumlah soal). Bobot = level soal (1, 2, 3).
 * Siswa yang menjawab benar soal-soal sulit memperoleh indeks lebih tinggi.
 */
export function abilityIndex(history) {
  if (!history.length) return 0;
  const pts = history.reduce((s, h) => s + (h.correct ? h.level : 0), 0);
  return (pts / (3 * history.length)) * 100;
}
