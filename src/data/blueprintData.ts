import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Pendidikan Pancasila
 * Lingkup Materi: Norma dalam Kehidupan
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 32 butir soal Kurikulum Merdeka (20 PG, 3 PGK, 9 PGK Kategori)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian norma sebagai pedoman tingkah laku dalam kehidupan bermasyarakat.',
    indikatorSoal:
      'Disajikan definisi aturan atau kaidah petunjuk tingkah laku untuk menciptakan ketertiban masyarakat, peserta didik dapat mengidentifikasi istilah norma dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan tujuan dan manfaat keberlakuan norma dalam kehidupan bersama.',
    indikatorSoal:
      'Disajikan pertanyaan mengenai pentingnya norma dalam kehidupan berbangsa dan bermasyarakat, peserta didik dapat menentukan tujuan utama norma.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi penerapan norma agama dalam kegiatan sehari-hari di sekolah.',
    indikatorSoal:
      'Disajikan ilustrasi gambar siswa berdoa sebelum memulai pelajaran di kelas, peserta didik dapat menentukan jenis norma yang tercermin pada gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan sumber dan bentuk sanksi dari norma agama.',
    indikatorSoal:
      'Disajikan uraian mengenai sumber norma agama dari wahyu Tuhan Yang Maha Esa, peserta didik dapat mengidentifikasi bentuk sanksi bagi pelanggarnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali penerapan norma kesusilaan yang bersumber dari hati nurani.',
    indikatorSoal:
      'Disajikan studi kasus siswa yang terdorong hati kecilnya untuk jujur dan meminta maaf setelah melakukan kesalahan, peserta didik dapat menentukan jenis norma yang diterapkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh perilaku sesuai norma kesopanan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan ilustrasi gambar siswi SD menyapa ramah dan membungkuk hormat kepada tetangga yang lebih tua, peserta didik dapat mengidentifikasi norma yang diterapkan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi sanksi sosial akibat melanggar norma kesopanan.',
    indikatorSoal:
      'Disajikan situasi perilaku berbicara kasar dan tidak hormat kepada orang yang lebih tua, peserta didik dapat menentukan sanksi sosial yang muncul di masyarakat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan sifat dan ketegasan sanksi norma hukum dibanding norma lainnya.',
    indikatorSoal:
      'Disajikan karakteristik norma yang bersifat memaksa dan ditegakkan aparat resmi, peserta didik dapat menentukan jenis norma hukum dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat memberikan contoh penerapan norma kesopanan di lingkungan keluarga.',
    indikatorSoal:
      'Disajikan empat pilihan perilaku, peserta didik dapat memilih contoh penerapan norma kesopanan yang tepat di lingkungan rumah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan kepatuhan terhadap aturan dan tata tertib di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan narasi siswa kelas 5 yang menjalankan jadwal piket kebersihan kelas, peserta didik dapat mengidentifikasi bentuk kepatuhan terhadap tata tertib sekolah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi sanksi batin dari pelanggaran norma kesusilaan.',
    indikatorSoal:
      'Disajikan kasus siswa yang merasa gelisah dan menyesal setelah menyontek, peserta didik dapat mengaitkan perasaan tersebut dengan sanksi norma kesusilaan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali penerapan norma hukum dalam ketertiban berlalu lintas.',
    indikatorSoal:
      'Disajikan ilustrasi gambar pengendara motor berhelm yang berhenti di belakang garis marka saat lampu merah, peserta didik dapat menentukan jenis norma hukum yang dipatuhi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat memahami hubungan antara hak dan kewajiban siswa di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan kebutuhan akan ruang kelas yang bersih dan nyaman, peserta didik dapat menentukan kewajiban utama siswa sebelum menuntut hak tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan hak dan kewajiban anak di lingkungan keluarga.',
    indikatorSoal:
      'Disajikan beberapa aktivitas anak di rumah, peserta didik dapat mengidentifikasi pernyataan yang termasuk hak anak di lingkungan keluarga.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan alasan pentingnya keseimbangan antara hak dan kewajiban.',
    indikatorSoal:
      'Disajikan pertanyaan konseptual mengenai mendahulukan kewajiban sebelum menuntut hak, peserta didik dapat menjelaskan tujuan keadilan bersama.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan tata cara musyawarah dalam pengambilan keputusan di kelas.',
    indikatorSoal:
      'Disajikan situasi pemilihan ketua kelas, peserta didik dapat menentukan mekanisme pengambilan keputusan yang sesuai nilai musyawarah Pancasila.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat menunjukkan sikap menghargai dan melaksanakan hasil keputusan musyawarah.',
    indikatorSoal:
      'Disajikan kasus siswa yang usulannya tidak terpilih dalam musyawarah kelas, peserta didik dapat menentukan sikap berjiwa besar dan menerima keputusan bersama.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan semangat gotong royong dan kepatuhan norma di lingkungan masyarakat.',
    indikatorSoal:
      'Disajikan situasi kerja bakti warga membersihkan saluran air, peserta didik dapat memilih perilaku yang mencerminkan kepatuhan terhadap norma masyarakat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis karakteristik norma hukum tertulis yang berlaku secara nasional.',
    indikatorSoal:
      'Disajikan tiga karakteristik norma resmi negara yang tertulis dan mengikat seluruh warga, peserta didik dapat menganalisis dan menyimpulkan jenis norma hukum.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis sikap toleransi antarumat beragama dalam penerapan norma bermasyarakat.',
    indikatorSoal:
      'Disajikan kasus tetangga yang sedang melaksanakan perayaan hari raya keagamaan, peserta didik dapat menganalisis sikap toleransi yang tepat sesuai norma agama dan kesopanan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi perilaku jujur berdasarkan gambar sebagai wujud norma kesusilaan di sekolah.',
    indikatorSoal:
      'Disajikan ilustrasi gambar siswa menyerahkan dompet temuan kepada guru beserta tiga pernyataan pilihan ganda kompleks, peserta didik dapat memilih seluruh pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis sumber dan sanksi keempat macam norma dalam kehidupan.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang sumber dan sanksi norma agama, hukum, dan kesopanan, peserta didik dapat memilih semua pernyataan yang bernilai benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi berbagai kewajiban warga dalam menjaga ketertiban dan kerukunan lingkungan.',
    indikatorSoal:
      'Disajikan tiga pernyataan terkait menjaga kebersihan, keamanan kampung, dan ketenangan tetangga, peserta didik dapat memilih seluruh pernyataan kewajiban yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi perbedaan sumber, sifat, dan cakupan wilayah berlakunya norma.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai norma kesusilaan, kesopanan, dan hukum, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penerapan norma kesopanan dan nilai musyawarah saat berdiskusi di kelas.',
    indikatorSoal:
      'Disajikan gambar kegiatan diskusi kelompok siswa kelas 5 beserta tiga pernyataan etika musyawarah, peserta didik dapat menentukan Benar atau Salah untuk tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi penerapan norma kesopanan dan kerukunan di lingkungan keluarga.',
    indikatorSoal:
      'Disajikan tiga pernyataan perilaku anak di rumah terhadap orang tua dan saudara, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menilai perilaku disiplin dan ketaatan terhadap tata tertib sekolah.',
    indikatorSoal:
      'Disajikan tiga deskripsi perilaku siswa terkait ketepatan waktu, seragam, dan pemeliharaan fasilitas kelas, peserta didik dapat menentukan Benar atau Salah untuk tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan pelaksanaan hak dan kewajiban secara seimbang di sekolah.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang hak menerima bimbingan, kewajiban belajar, dan keseimbangan hak-kewajiban, peserta didik dapat menentukan Benar/Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi pentingnya budaya antre sebagai wujud norma kesopanan dan penghormatan hak orang lain.',
    indikatorSoal:
      'Disajikan gambar siswa mengantre tertib di kantin sekolah beserta tiga pernyataan tentang budaya antre, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis prinsip persamaan kedudukan warga negara di hadapan norma hukum.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kepatuhan hukum, kedudukan warga di hadapan hukum, dan sanksi pelanggaran pidana, peserta didik dapat menentukan Benar/Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  31: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis akibat atau dampak pelanggaran norma terhadap lingkungan dan keselamatan umum.',
    indikatorSoal:
      'Disajikan tiga pernyataan dampak membuang sampah ke sungai, menerobos lampu merah, dan mengabaikan kesopanan, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  32: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik dapat merefleksikan pembiasaan kesadaran taat norma dalam kehidupan sehari-hari sebagai Pelajar Pancasila.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai pembiasaan sikap jujur, santun, dan kesadaran internal menaati norma, peserta didik dapat menentukan Benar/Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam kehidupan sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('toleransi') || t.includes('antre') || t.includes('beragama')) {
    return 'Bhinneka Tunggal Ika';
  }
  if (t.includes('masyarakat') || t.includes('gotong') || t.includes('dampak')) {
    return 'Negara Kesatuan Republik Indonesia';
  }
  if (t.includes('musyawarah') || t.includes('keluarga') || t.includes('agama') || t.includes('kesusilaan') || t.includes('pelajar')) {
    return 'Pancasila';
  }
  return 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
