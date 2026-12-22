// ==========================================================
// VIROLA - reflectionService.js
// Refleksi (fase self-reflection) dan target belajar
// (fase forethought) dalam Self-Regulated Learning.
// Semua data bersifat privat per pengguna (dijaga oleh RLS).
// ==========================================================

import { db } from '../config/supabase.js';
import { getUser } from './authService.js';

// ---------- Refleksi ----------
export async function listReflections() {
  const { data, error } = await db()
    .from('reflections')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createReflection(payload) {
  const row = {
    user_id: getUser().id,
    type: payload.type,
    chapter_id: payload.chapterId || null,
    quiz_attempt_id: payload.quizAttemptId || null,
    practical_attempt_id: payload.practicalAttemptId || null,
    understanding: payload.understanding,
    learned: payload.learned || '',
    difficulties: payload.difficulties || '',
    strategy: payload.strategy || ''
  };
  const { data, error } = await db().from('reflections').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function deleteReflection(id) {
  const { error } = await db().from('reflections').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Target belajar ----------
export async function listGoals() {
  const { data, error } = await db()
    .from('learning_goals')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createGoal({ title, description, chapterId, targetDate, targetScore }) {
  const { data, error } = await db()
    .from('learning_goals')
    .insert({
      user_id: getUser().id,
      title,
      description: description || '',
      chapter_id: chapterId || null,
      target_date: targetDate || null,
      target_score: targetScore ?? null
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function setGoalStatus(id, status) {
  const { error } = await db()
    .from('learning_goals')
    .update({ status, achieved_at: status === 'tercapai' ? new Date().toISOString() : null })
    .eq('id', id);
  if (error) throw error;
}

export async function deleteGoal(id) {
  const { error } = await db().from('learning_goals').delete().eq('id', id);
  if (error) throw error;
}
