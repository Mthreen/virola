// ==========================================================
// VIROLA - chapters.js
// Metadata sembilan bab fisika kelas XII beserta daftar
// sub-materi. ID sub-materi HARUS sama dengan tabel
// public.materials di database (supabase/02_seed_content.sql).
// Isi lengkap materi dimuat terpisah dari folder ./content.
// ==========================================================

export const CHAPTERS = [
  {
    id: 1,
    slug: 'listrik-statis',
    title: 'Listrik Statis',
    semester: 1,
    icon: 'charges',
    labSlug: 'gaya-coulomb',
    summary: 'Muatan listrik, hukum Coulomb, medan dan potensial listrik, hukum Gauss, serta kapasitor.',
    materials: [
      { id: 'b1-m1', title: 'Muatan Listrik dan Hukum Coulomb' },
      { id: 'b1-m2', title: 'Medan Listrik dan Hukum Gauss' },
      { id: 'b1-m3', title: 'Energi Potensial dan Potensial Listrik' },
      { id: 'b1-m4', title: 'Kapasitor' }
    ]
  },
  {
    id: 2,
    slug: 'listrik-arus-searah',
    title: 'Listrik Arus Searah (DC)',
    semester: 1,
    icon: 'battery',
    labSlug: 'rangkaian-dc',
    summary: 'Arus dan hambatan, hukum Ohm, rangkaian seri-paralel, hukum Kirchhoff, energi dan daya listrik.',
    materials: [
      { id: 'b2-m1', title: 'Arus Listrik, Hambatan, dan Hukum Ohm' },
      { id: 'b2-m2', title: 'Rangkaian Seri dan Paralel' },
      { id: 'b2-m3', title: 'Hukum Kirchhoff' },
      { id: 'b2-m4', title: 'Energi, Daya, dan Alat Ukur Listrik' }
    ]
  },
  {
    id: 3,
    slug: 'kemagnetan',
    title: 'Kemagnetan',
    semester: 1,
    icon: 'magnet',
    labSlug: 'medan-magnet',
    summary: 'Medan magnet akibat arus, gaya Lorentz, induksi elektromagnetik, generator, dan transformator.',
    materials: [
      { id: 'b3-m1', title: 'Medan Magnet akibat Arus Listrik' },
      { id: 'b3-m2', title: 'Gaya Lorentz' },
      { id: 'b3-m3', title: 'Induksi Elektromagnetik' },
      { id: 'b3-m4', title: 'Generator dan Transformator' }
    ]
  },
  {
    id: 4,
    slug: 'arus-bolak-balik',
    title: 'Arus Bolak-Balik (AC)',
    semester: 1,
    icon: 'wave',
    labSlug: 'rangkaian-rlc',
    summary: 'Besaran sinusoidal, reaktansi, rangkaian RLC seri, resonansi, dan faktor daya.',
    materials: [
      { id: 'b4-m1', title: 'Besaran Arus dan Tegangan Bolak-Balik' },
      { id: 'b4-m2', title: 'Resistor, Induktor, dan Kapasitor pada Rangkaian AC' },
      { id: 'b4-m3', title: 'Rangkaian RLC Seri dan Resonansi' },
      { id: 'b4-m4', title: 'Daya pada Rangkaian AC' }
    ]
  },
  {
    id: 5,
    slug: 'gelombang-elektromagnetik',
    title: 'Gelombang Elektromagnetik',
    semester: 1,
    icon: 'radio',
    labSlug: 'spektrum-em',
    summary: 'Hakikat gelombang EM, spektrum elektromagnetik, energi dan intensitas, serta penerapannya.',
    materials: [
      { id: 'b5-m1', title: 'Hakikat Gelombang Elektromagnetik' },
      { id: 'b5-m2', title: 'Spektrum Elektromagnetik' },
      { id: 'b5-m3', title: 'Energi dan Intensitas Gelombang Elektromagnetik' },
      { id: 'b5-m4', title: 'Penerapan dan Dampak Gelombang Elektromagnetik' }
    ]
  },
  {
    id: 6,
    slug: 'pengantar-elektronika',
    title: 'Pengantar Elektronika',
    semester: 2,
    icon: 'cpu',
    labSlug: 'elektronika-dasar',
    summary: 'Semikonduktor, dioda, LED, transistor, dan gerbang logika digital.',
    materials: [
      { id: 'b6-m1', title: 'Bahan Semikonduktor' },
      { id: 'b6-m2', title: 'Dioda dan LED' },
      { id: 'b6-m3', title: 'Transistor' },
      { id: 'b6-m4', title: 'Gerbang Logika dan Elektronika Digital' }
    ]
  },
  {
    id: 7,
    slug: 'relativitas',
    title: 'Relativitas',
    semester: 2,
    icon: 'rocket',
    labSlug: 'relativitas-khusus',
    summary: 'Postulat Einstein, dilatasi waktu, kontraksi panjang, dan kesetaraan massa-energi.',
    materials: [
      { id: 'b7-m1', title: 'Relativitas Newton dan Postulat Einstein' },
      { id: 'b7-m2', title: 'Dilatasi Waktu' },
      { id: 'b7-m3', title: 'Kontraksi Panjang dan Penjumlahan Kecepatan' },
      { id: 'b7-m4', title: 'Massa, Momentum, dan Energi Relativistik' }
    ]
  },
  {
    id: 8,
    slug: 'gejala-kuantum',
    title: 'Gejala Kuantum',
    semester: 2,
    icon: 'sun',
    labSlug: 'efek-fotolistrik',
    summary: 'Radiasi benda hitam, efek fotolistrik, efek Compton, dan dualisme gelombang-partikel.',
    materials: [
      { id: 'b8-m1', title: 'Radiasi Benda Hitam' },
      { id: 'b8-m2', title: 'Efek Fotolistrik' },
      { id: 'b8-m3', title: 'Efek Compton dan Sinar-X' },
      { id: 'b8-m4', title: 'Dualisme Gelombang-Partikel' }
    ]
  },
  {
    id: 9,
    slug: 'fisika-inti',
    title: 'Fisika Inti dan Radioaktivitas',
    semester: 2,
    icon: 'atom',
    labSlug: 'peluruhan-radioaktif',
    summary: 'Struktur inti, energi ikat, peluruhan radioaktif, waktu paruh, serta reaksi fisi dan fusi.',
    materials: [
      { id: 'b9-m1', title: 'Struktur Inti Atom' },
      { id: 'b9-m2', title: 'Defek Massa dan Energi Ikat Inti' },
      { id: 'b9-m3', title: 'Radioaktivitas dan Waktu Paruh' },
      { id: 'b9-m4', title: 'Reaksi Inti: Fisi, Fusi, dan Pemanfaatannya' }
    ]
  }
];

export const TOTAL_MATERIALS = CHAPTERS.reduce((n, c) => n + c.materials.length, 0);

export function getChapterBySlug(slug) {
  return CHAPTERS.find((c) => c.slug === slug) || null;
}

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === Number(id)) || null;
}

export function getChapterByLab(labSlug) {
  return CHAPTERS.find((c) => c.labSlug === labSlug) || null;
}

export function getMaterialById(materialId) {
  for (const c of CHAPTERS) {
    const m = c.materials.find((x) => x.id === materialId);
    if (m) return { ...m, chapter: c };
  }
  return null;
}

/** Memuat isi lengkap bab secara dinamis (code-splitting per bab). */
const loaders = {
  1: () => import('./content/bab1-listrik-statis.js'),
  2: () => import('./content/bab2-listrik-arus-searah.js'),
  3: () => import('./content/bab3-kemagnetan.js'),
  4: () => import('./content/bab4-arus-bolak-balik.js'),
  5: () => import('./content/bab5-gelombang-elektromagnetik.js'),
  6: () => import('./content/bab6-pengantar-elektronika.js'),
  7: () => import('./content/bab7-relativitas.js'),
  8: () => import('./content/bab8-gejala-kuantum.js'),
  9: () => import('./content/bab9-fisika-inti.js')
};

export async function loadChapterContent(chapterId) {
  const mod = await loaders[chapterId]();
  return mod.default;
}
