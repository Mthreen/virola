// ==========================================================
// VIROLA - progressService.js
// Menyimpan status sub-materi yang sudah selesai dipelajari
// (tabel learning_progress).
// ==========================================================

import { db } from '../config/supabase.js';
import { getUser } from './authService.js';

export async function listMaterialProgress() {
  const { data, error } = await db()
    .from('learning_progress')
    .select('material_id, completed_at')
    .order('completed_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function markMaterialDone(materialId) {
  const { error } = await db()
    .from('learning_progress')
    .upsert({ user_id: getUser().id, material_id: materialId }, { onConflict: 'user_id,material_id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function unmarkMaterial(materialId) {
  const { error } = await db().from('learning_progress').delete().eq('material_id', materialId).eq('user_id', getUser().id);
  if (error) throw error;
}
