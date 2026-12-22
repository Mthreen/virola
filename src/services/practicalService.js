// ==========================================================
// VIROLA - practicalService.js
// Menyimpan hasil praktikum virtual (tabel practical_attempts).
// ==========================================================

import { db } from '../config/supabase.js';
import { getUser } from './authService.js';

export async function savePractical({ chapterId, labSlug, parameters, observations, answers, conclusion }) {
  const { data, error } = await db()
    .from('practical_attempts')
    .insert({
      user_id: getUser().id,
      chapter_id: chapterId,
      lab_slug: labSlug,
      parameters,
      observations,
      answers,
      conclusion
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function listPracticals({ labSlug } = {}) {
  let q = db()
    .from('practical_attempts')
    .select('id, chapter_id, lab_slug, parameters, observations, answers, conclusion, created_at')
    .order('created_at', { ascending: false });
  if (labSlug) q = q.eq('lab_slug', labSlug);
  const { data, error } = await q;
  if (error) throw error;
  return data;
}

export async function deletePractical(id) {
  const { error } = await db().from('practical_attempts').delete().eq('id', id);
  if (error) throw error;
}
