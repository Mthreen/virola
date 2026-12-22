// ==========================================================
// VIROLA - quizService.js
// Akses data kuis. Kunci jawaban & pembahasan TIDAK pernah
// dikirim ke browser sebelum siswa menjawab: penilaian dilakukan
// oleh fungsi database (RPC) yang aman.
// ==========================================================

import { db } from '../config/supabase.js';

// Kolom yang boleh dibaca siswa (kolom correct_index & explanation dikunci).
const PUBLIC_COLUMNS = 'id, chapter_id, material_id, difficulty, skill, question, options';

export async function fetchQuestionPool(chapterId) {
  const { data, error } = await db()
    .from('quiz_questions')
    .select(PUBLIC_COLUMNS)
    .eq('chapter_id', chapterId)
    .eq('is_active', true);
  if (error) throw error;
  return data;
}

export async function recentChapterScores(chapterId) {
  const { data, error } = await db()
    .from('quiz_attempts')
    .select('score, finished_at')
    .eq('chapter_id', chapterId)
    .eq('status', 'selesai')
    .order('finished_at', { ascending: false })
    .limit(2);
  if (error) throw error;
  return data.map((r) => Number(r.score));
}

export async function startAttempt({ chapterId, startLevel, targetScore }) {
  const { data, error } = await db().rpc('start_quiz_attempt', {
    p_chapter_id: chapterId,
    p_start_level: startLevel,
    p_target_score: targetScore ?? null
  });
  if (error) throw error;
  return data; // uuid percobaan
}

export async function submitAnswer({ attemptId, questionId, selectedIndex }) {
  const { data, error } = await db().rpc('submit_quiz_answer', {
    p_attempt_id: attemptId,
    p_question_id: questionId,
    p_selected: selectedIndex
  });
  if (error) throw error;
  return data; // { is_correct, correct_index, explanation }
}

export async function finishAttempt({ attemptId, finalLevel }) {
  const { data, error } = await db().rpc('finish_quiz_attempt', {
    p_attempt_id: attemptId,
    p_final_level: finalLevel
  });
  if (error) throw error;
  return data;
}

export async function listAttempts({ onlyFinished = true } = {}) {
  let q = db()
    .from('quiz_attempts')
    .select('*')
    .order('started_at', { ascending: false });
  if (onlyFinished) q = q.eq('status', 'selesai');
  const { data, error } = await q;
  if (error) throw error;
  return data;
}

export async function getAttempt(id) {
  const { data, error } = await db().from('quiz_attempts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function getAttemptReview(id) {
  const { data, error } = await db().rpc('get_attempt_review', { p_attempt_id: id });
  if (error) throw error;
  return data || [];
}

export async function listAllAnswers() {
  const { data, error } = await db()
    .from('quiz_answers')
    .select('attempt_id, chapter_id, material_id, skill, difficulty, is_correct, answered_at')
    .order('answered_at', { ascending: true });
  if (error) throw error;
  return data;
}

export const SKILLS = {
  konsep: { label: 'Pemahaman konsep', error: 'Miskonsepsi atau pemahaman konsep yang belum tepat' },
  rumus: { label: 'Pemilihan & penerapan rumus', error: 'Salah memilih atau menerapkan persamaan' },
  perhitungan: { label: 'Perhitungan & satuan', error: 'Kesalahan perhitungan, konversi satuan, atau notasi ilmiah' },
  analisis: { label: 'Analisis grafik & penalaran', error: 'Kesulitan membaca grafik atau menalar hubungan antarbesaran' }
};
