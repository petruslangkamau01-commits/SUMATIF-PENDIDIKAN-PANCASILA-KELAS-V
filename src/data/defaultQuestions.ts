import { Question } from '../types';
import imgNormaAgama from '../assets/images/norma_agama_berdoa_1796190037882.jpg';
import imgNormaKesopanan from '../assets/images/norma_kesopanan_salim_1796190037162.jpg';
import imgNormaHukum from '../assets/images/norma_hukum_lalulintas_1796190038462.jpg';
import imgNormaKesusilaan from '../assets/images/norma_kesusilaan_jujur_1796190038002.jpg';
import imgMusyawarahKelas from '../assets/images/musyawarah_kelas_sd_1796190039453.jpg';
import imgAntreTertib from '../assets/images/antre_tertib_sekolah_1796190040340.jpg';

/**
 * Bank Soal Resmi Tes Sumatif Pendidikan Pancasila Kelas 5
 * Lingkup Materi: Norma dalam Kehidupan
 * Komposisi: 20 Pilihan Ganda (PG), 3 Pilihan Ganda Kompleks (PGK - 3 opsi), 9 PGK Kategori (Benar/Salah - 3 pernyataan)
 * Total: 32 Butir Soal (6 di antaranya dilengkapi ilustrasi gambar kontekstual)
 */
export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // BAGIAN A: PILIHAN GANDA (20 SOAL: No. 1 - 20)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian & Fungsi Norma',
    difficulty: 'Mudah',
    text: 'Aturan atau kaidah yang berisi petunjuk tingkah laku yang harus atau tidak boleh dilakukan dalam kehidupan bermasyarakat agar tercipta ketertiban dan kedamaian disebut...',
    options: [
      { id: 'A', text: 'Kebebasan individu' },
      { id: 'B', text: 'Norma' },
      { id: 'C', text: 'Cita-cita' },
      { id: 'D', text: 'Kebiasaan bebas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Norma adalah aturan atau kaidah yang berlaku di masyarakat sebagai pedoman perilaku agar kehidupan berjalan tertib, aman, dan harmonis.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Tujuan Norma dalam Masyarakat',
    difficulty: 'Mudah',
    text: 'Mengapa norma sangat diperlukan dalam kehidupan bermasyarakat, berbangsa, dan bernegara?',
    options: [
      { id: 'A', text: 'Agar setiap orang dapat bertindak sesuka hati tanpa batas' },
      { id: 'B', text: 'Untuk membatasi kebahagiaan warga di lingkungan rumah' },
      { id: 'C', text: 'Untuk menciptakan ketertiban, keadilan, dan kerukunan antarwarga' },
      { id: 'D', text: 'Supaya warga takut keluar rumah saat malam hari' },
    ],
    correctAnswer: 'C',
    explanation:
      'Norma berfungsi mengatur tata pergaulan antaranggota masyarakat sehingga tercipta ketertiban, keadilan, keamanan, dan kerukunan bersama.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Norma Agama (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgNormaAgama,
    imageAlt: 'Ilustrasi siswa SD berdoa dengan khusyuk sebelum memulai pelajaran di kelas',
    text: 'Perhatikan gambar di atas! Kegiatan berdoa bersama sebelum memulai pelajaran di kelas seperti tampak pada gambar merupakan contoh penerapan dari...',
    options: [
      { id: 'A', text: 'Norma agama' },
      { id: 'B', text: 'Norma hukum' },
      { id: 'C', text: 'Norma kesopanan' },
      { id: 'D', text: 'Norma adat istiadat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berdoa sebelum dan sesudah belajar adalah ajaran yang bersumber dari Tuhan Yang Maha Esa melalui agama dan kepercayaan masing-masing, sehingga termasuk norma agama.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Sumber dan Sanksi Norma Agama',
    difficulty: 'Sedang',
    text: 'Norma agama bersumber dari wahyu Tuhan Yang Maha Esa yang tercantum dalam kitab suci. Sanksi bagi orang yang melanggar norma agama bersifat...',
    options: [
      { id: 'A', text: 'Membayar denda uang ke kantor polisi' },
      { id: 'B', text: 'Dihukum penjara oleh hakim di pengadilan' },
      { id: 'C', text: 'Mendapatkan dosa atau sanksi dari Tuhan di akhirat kelak' },
      { id: 'D', text: 'Dikeluarkan dari anggota regu piket kelas' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sanksi norma agama tidak diberikan secara langsung oleh aparat negara, melainkan berupa dosa serta balasan dari Tuhan Yang Maha Esa kelak.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Norma Kesusilaan',
    difficulty: 'Mudah',
    text: 'Dayu tanpa sengaja menjatuhkan kotak pensil milik temannya hingga pecah. Meskipun tidak ada guru yang melihat, hati kecil Dayu mendorongnya untuk segera meminta maaf dan mengakui perbuatannya. Sikap Dayu tersebut mencerminkan ketaatan terhadap...',
    options: [
      { id: 'A', text: 'Norma hukum' },
      { id: 'B', text: 'Norma kesusilaan' },
      { id: 'C', text: 'Norma kesopanan' },
      { id: 'D', text: 'Norma lalu lintas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Norma kesusilaan bersumber dari hati nurani manusia untuk membedakan perilaku baik dan buruk, seperti sikap jujur dan berani meminta maaf.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Norma Kesopanan (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgNormaKesopanan,
    imageAlt: 'Ilustrasi siswi SD membungkuk sopan dan menyapa tetangga yang lebih tua di depan gerbang rumah',
    text: 'Perhatikan gambar di atas! Seorang siswi menyapa dengan ramah dan membungkukkan badan saat berpapasan dengan tetangga yang lebih tua. Perilaku pada gambar tersebut sesuai dengan penerapan...',
    options: [
      { id: 'A', text: 'Norma hukum' },
      { id: 'B', text: 'Norma kesopanan' },
      { id: 'C', text: 'Norma kesusilaan' },
      { id: 'D', text: 'Norma ekonomi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menghormati orang yang lebih tua, mengucapkan salam, dan bersikap ramah merupakan wujud nyata norma kesopanan yang hidup dalam pergaulan masyarakat.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Sanksi Norma Kesopanan',
    difficulty: 'Sedang',
    text: 'Apabila seseorang berbicara dengan nada kasar dan tidak menghormati orang tua atau guru di lingkungan masyarakat, maka sanksi sosial yang umumnya diterima sesuai norma kesopanan adalah...',
    options: [
      { id: 'A', text: 'Mendapat surat tilang dari petugas' },
      { id: 'B', text: 'Dicela, ditegur, atau dijauhi dalam pergaulan masyarakat' },
      { id: 'C', text: 'Dikenakan denda pajak oleh pemerintah daerah' },
      { id: 'D', text: 'Dimasukkan ke lembaga pemasyarakatan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pelanggaran norma kesopanan menimbulkan sanksi sosial dari masyarakat sekitar, misalnya teguran, rasa malu, celaan, atau dikucilkan dari pergaulan.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Sifat dan Sanksi Norma Hukum',
    difficulty: 'Sedang',
    text: 'Di antara keempat jenis norma yang berlaku di Indonesia, norma yang memiliki sifat paling tegas, memaksa, serta sanksinya dapat dijatuhkan secara langsung oleh aparat penegak hukum adalah...',
    options: [
      { id: 'A', text: 'Norma kesopanan' },
      { id: 'B', text: 'Norma kesusilaan' },
      { id: 'C', text: 'Norma hukum' },
      { id: 'D', text: 'Norma kebiasaan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Norma hukum dibuat oleh lembaga negara yang berwenang, bersifat mengikat serta memaksa, dan pelanggarnya mendapat sanksi tegas seperti denda atau pidana penjara.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Norma di Lingkungan Keluarga',
    difficulty: 'Mudah',
    text: 'Salah satu contoh penerapan norma kesopanan di lingkungan keluarga yang tepat adalah...',
    options: [
      { id: 'A', text: 'Mematikan lampu kamar tidur setelah jam belajar' },
      { id: 'B', text: 'Berpamitan dan mencium tangan orang tua sebelum berangkat ke sekolah' },
      { id: 'C', text: 'Membayar pajak kendaraan bermotor tepat waktu' },
      { id: 'D', text: 'Menjaga kebersihan selokan di depan rumah warga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berpamitan dan mencium tangan orang tua sebelum bepergian menunjukkan rasa hormat dan kesantunan anak kepada orang tua di lingkungan keluarga.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Norma di Lingkungan Sekolah',
    difficulty: 'Mudah',
    text: 'Siswa kelas 5 SDN 1 Airkuning melaksanakan piket kebersihan kelas sesuai jadwal yang telah disepakati bersama. Sikap tersebut menunjukkan kepatuhan terhadap...',
    options: [
      { id: 'A', text: 'Tata tertib dan norma di lingkungan sekolah' },
      { id: 'B', text: 'Peraturan lalu lintas di jalan raya' },
      { id: 'C', text: 'Aturan adat di daerah terpencil' },
      { id: 'D', text: 'Hukum perdagangan internasional' },
    ],
    correctAnswer: 'A',
    explanation:
      'Melaksanakan tugas piket kebersihan sesuai jadwal adalah bentuk tanggung jawab dan kepatuhan terhadap aturan serta tata tertib di sekolah.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Sanksi Norma Kesusilaan',
    difficulty: 'Sedang',
    text: 'Made merasa sangat gelisah, bersalah, dan tidak tenang setelah menyontek pekerjaan teman saat ulangan berlangsung. Perasaan gelisah dan penyesalan yang muncul dari dalam diri Made merupakan sanksi dari...',
    options: [
      { id: 'A', text: 'Norma hukum' },
      { id: 'B', text: 'Norma kesusilaan' },
      { id: 'C', text: 'Norma kesopanan' },
      { id: 'D', text: 'Norma negara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sanksi norma kesusilaan berasal dari dalam diri sendiri (hati nurani), berupa rasa bersalah, menyesal, gelisah, dan malu terhadap diri sendiri.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Norma Hukum Lalu Lintas (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgNormaHukum,
    imageAlt: 'Ilustrasi orang tua dan siswa SD naik motor memakai helm dan berhenti di belakang garis marka saat lampu merah',
    text: 'Perhatikan gambar di atas! Pengendara sepeda motor bersama siswa SD tampak mengenakan helm pelindung dan berhenti rapi di belakang garis marka saat lampu lalu lintas menyala merah. Perilaku tersebut mencerminkan kepatuhan terhadap...',
    options: [
      { id: 'A', text: 'Norma hukum (Undang-Undang Lalu Lintas)' },
      { id: 'B', text: 'Norma agama tentang ibadah' },
      { id: 'C', text: 'Norma kesusilaan dalam keluarga' },
      { id: 'D', text: 'Norma adat istiadat desa' },
    ],
    correctAnswer: 'A',
    explanation:
      'Mematuhi rambu lalu lintas, berhenti saat lampu merah, dan mengenakan helm standar merupakan kewajiban hukum yang diatur oleh peraturan perundang-undangan lalu lintas.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Hak dan Kewajiban di Sekolah',
    difficulty: 'Sedang',
    text: 'Sebelum menuntut hak untuk belajar di ruang kelas yang nyaman dan bersih, kewajiban utama yang harus dilaksanakan oleh setiap peserta didik adalah...',
    options: [
      { id: 'A', text: 'Membawa mainan ke dalam kelas agar tidak bosan' },
      { id: 'B', text: 'Ikut menjaga kebersihan kelas serta tidak membuang sampah sembarangan' },
      { id: 'C', text: 'Meminta teman lain mengerjakan seluruh tugas kelompok' },
      { id: 'D', text: 'Pulang lebih awal sebelum jam pelajaran selesai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hak dan kewajiban harus dilaksanakan secara seimbang. Menjaga kebersihan adalah kewajiban siswa agar hak menikmati kelas yang bersih dapat terwujud.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Hak Warga Negara dalam Kehidupan',
    difficulty: 'Mudah',
    text: 'Berikut ini yang termasuk hak seorang anak di lingkungan keluarga adalah...',
    options: [
      { id: 'A', text: 'Membantu orang tua merapikan tempat tidur setiap pagi' },
      { id: 'B', text: 'Menghormati nasihat ayah dan ibu dengan sopan' },
      { id: 'C', text: 'Mendapatkan kasih sayang, perlindungan, dan pemenuhan kebutuhan belajar' },
      { id: 'D', text: 'Menjaga ketenangan saat anggota keluarga lain beristirahat' },
    ],
    correctAnswer: 'C',
    explanation:
      'Mendapatkan kasih sayang, perlindungan, dan pendidikan adalah hak anak di rumah, sedangkan membantu orang tua dan menghormati nasihat adalah kewajiban.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Keseimbangan Hak dan Kewajiban',
    difficulty: 'Sedang',
    text: 'Mengapa pelaksanaan kewajiban sebaiknya didahulukan sebelum menuntut hak?',
    options: [
      { id: 'A', text: 'Agar hak orang lain tidak terganggu dan tercipta keadilan bersama' },
      { id: 'B', text: 'Karena anak-anak tidak memiliki hak di rumah maupun di sekolah' },
      { id: 'C', text: 'Supaya kewajiban bisa ditunda sampai waktu yang lama' },
      { id: 'D', text: 'Agar tidak perlu menaati peraturan yang berlaku' },
    ],
    correctAnswer: 'A',
    explanation:
      'Jika setiap orang melaksanakan kewajibannya dengan bertanggung jawab terlebih dahulu, maka hak setiap orang akan terpenuhi secara adil tanpa saling merugikan.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Musyawarah Pengambilan Keputusan',
    difficulty: 'Sedang',
    text: 'Kelas 5 akan memilih ketua kelas yang baru untuk semester ini. Cara pengambilan keputusan yang paling sesuai dengan nilai Pancasila dan norma demokrasi adalah...',
    options: [
      { id: 'A', text: 'Menunjuk langsung teman dekat tanpa menanyakan pendapat siswa lain' },
      { id: 'B', text: 'Mengadakan musyawarah mufakat atau pemungutan suara secara jujur dan tertib' },
      { id: 'C', text: 'Memilih siswa yang paling keras suaranya saja' },
      { id: 'D', text: 'Membiarkan kelas tidak memiliki ketua kelas selama satu tahun' },
    ],
    correctAnswer: 'B',
    explanation:
      'Musyawarah untuk mufakat merupakan cara utama menyelesaikan persoalan bersama. Jika mufakat belum tercapai, dapat dilakukan pemungutan suara (voting) secara jujur.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Sikap Menghargai Hasil Musyawarah',
    difficulty: 'Sedang',
    text: 'Usulan kegiatan bakti sosial yang disampaikan oleh Komang tidak terpilih dalam musyawarah kelas karena sebagian besar siswa menyepakati kegiatan penanaman pohon. Sikap terpuji yang harus ditunjukkan Komang sesuai norma musyawarah adalah...',
    options: [
      { id: 'A', text: 'Menolak ikut serta dalam kegiatan penanaman pohon' },
      { id: 'B', text: 'Marah kepada teman-teman yang tidak memilih usulannya' },
      { id: 'C', text: 'Menerima hasil keputusan dengan lapang dada dan tetap ikut melaksanakannya' },
      { id: 'D', text: 'Meminta musyawarah diulang terus sampai usulannya menang' },
    ],
    correctAnswer: 'C',
    explanation:
      'Keputusan bersama hasil musyawarah wajib diterima dengan lapang dada dan dilaksanakan dengan penuh tanggung jawab oleh seluruh peserta musyawarah.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Norma di Lingkungan Masyarakat',
    difficulty: 'Mudah',
    text: 'Saat warga desa sedang melaksanakan kerja bakti membersihkan saluran air pada hari Minggu pagi, sikap yang mencerminkan kepatuhan terhadap norma bermasyarakat adalah...',
    options: [
      { id: 'A', text: 'Menutup pintu rumah dan berpura-pura tidak tahu' },
      { id: 'B', text: 'Ikut berpartisipasi membantu sesuai kemampuan secara gotong royong' },
      { id: 'C', text: 'Membuang sampah daun ke saluran air yang baru dibersihkan' },
      { id: 'D', text: 'Menonton warga bekerja sambil mengejek dari teras rumah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berpartisipasi dalam kerja bakti dan gotong royong adalah wujud nyata kepatuhan pada norma sosial di lingkungan masyarakat.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Perbedaan Norma Tertulis dan Tidak Tertulis',
    difficulty: 'Sukar',
    text: 'Perhatikan ciri-ciri berikut:\n(1) Bersumber dari aturan resmi lembaga negara.\n(2) Dituliskan secara resmi dalam undang-undang atau peraturan daerah.\n(3) Mengikat seluruh warga negara secara tegas.\nCiri-ciri di atas merupakan karakteristik dari...',
    options: [
      { id: 'A', text: 'Norma kesopanan' },
      { id: 'B', text: 'Norma kesusilaan' },
      { id: 'C', text: 'Norma hukum' },
      { id: 'D', text: 'Norma pergaulan bebas' },
    ],
    correctAnswer: 'C',
    explanation:
      'Norma hukum bersifat tertulis dalam peraturan perundang-undangan resmi yang dibuat lembaga negara berwenang dan mengikat seluruh warga negara.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Penerapan Norma Toleransi Beragama',
    difficulty: 'Sukar',
    text: 'Di lingkungan tempat tinggal Putu terdapat tetangga yang sedang merayakan hari raya keagamaan dengan beribadah di rumah. Sikap Putu yang mencerminkan penerapan norma agama sekaligus norma kesopanan adalah...',
    options: [
      { id: 'A', text: 'Menghormati pelaksanaan ibadah tetangga dengan menjaga ketenangan lingkungan' },
      { id: 'B', text: 'Menyalakan musik dengan suara sangat keras di dekat rumah tetangga' },
      { id: 'C', text: 'Mengganggu tamu yang sedang berkunjung ke rumah tetangga tersebut' },
      { id: 'D', text: 'Melarang tetangga merayakan hari raya keagamaannya' },
    ],
    correctAnswer: 'A',
    explanation:
      'Menjaga ketenangan dan menghormati tetangga yang sedang beribadah adalah wujud toleransi antarumat beragama sesuai norma agama dan kesopanan.',
  },

  // =========================================================================
  // BAGIAN B: PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: No. 21 - 23)
  // Ketentuan: Kemungkinan > 1 jawaban benar, setiap soal memiliki 3 pilihan jawaban
  // =========================================================================
  {
    id: 21,
    type: 'pgk',
    topic: 'Norma Kesusilaan & Kejujuran (Bergambar)',
    difficulty: 'Sedang',
    imageUrl: imgNormaKesusilaan,
    imageAlt: 'Ilustrasi siswa SD menemukan dompet di halaman sekolah dan menyerahkannya secara jujur kepada ibu guru',
    text: 'Perhatikan gambar di atas! Seorang siswa menemukan dompet terjatuh di halaman sekolah lalu segera menyerahkannya kepada guru. Pilihlah SEMUA pernyataan yang BENAR mengenai perilaku pada gambar tersebut! (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Perilaku tersebut mencerminkan ketaatan terhadap norma kesusilaan karena didorong hati nurani yang jujur' },
      { id: 'B', text: 'Tindakan menyerahkan barang temuan membantu menjaga kepercayaan dan ketertiban di lingkungan sekolah' },
      { id: 'C', text: 'Siswa tersebut wajib meminta imbalan uang yang besar sebelum menyerahkan dompet kepada pemiliknya' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Mengembalikan barang temuan merupakan wujud kejujuran yang bersumber dari hati nurani (norma kesusilaan - A) serta menjaga ketertiban sekolah (B). Kejujuran dilakukan dengan tulus tanpa menuntut imbalan (C salah).',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Karakteristik Macam-Macam Norma',
    difficulty: 'Sukar',
    text: 'Dalam kehidupan sehari-hari, kita mengenal empat macam norma utama, yaitu norma agama, norma kesusilaan, norma kesopanan, dan norma hukum. Manakah dari pernyataan-pernyataan berikut yang bernilai BENAR? (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Norma agama bersumber dari wahyu Tuhan Yang Maha Esa yang tercantum dalam kitab suci' },
      { id: 'B', text: 'Norma hukum dibuat oleh lembaga negara yang berwenang dan memiliki sanksi tegas seperti denda atau penjara' },
      { id: 'C', text: 'Norma kesopanan memiliki sanksi langsung berupa hukuman kurungan dari pengadilan negeri' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Norma agama bersumber dari Tuhan (A benar) dan norma hukum dibuat lembaga negara dengan sanksi tegas (B benar). Norma kesopanan sanksinya berupa celaan atau teguran sosial, bukan penjara (C salah).',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Keseimbangan Hak dan Kewajiban di Masyarakat',
    difficulty: 'Sedang',
    text: 'Setiap warga negara memiliki hak dan kewajiban dalam menjaga ketertiban lingkungan tempat tinggal. Manakah dari pernyataan berikut yang termasuk contoh KEWAJIBAN warga dalam menjaga norma lingkungan? (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Menjaga kebersihan jalan dan saluran air agar tidak menyebabkan banjir' },
      { id: 'B', text: 'Mematuhi tata tertib keamanan kampung seperti aturan tamu wajib lapor' },
      { id: 'C', text: 'Menghormati tetangga yang sedang beristirahat dengan tidak membuat kegaduhan di malam hari' },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      'Ketiga pernyataan (A, B, dan C) merupakan kewajiban setiap warga untuk menjaga kebersihan, keamanan, dan ketenangan bersama di lingkungan masyarakat.',
  },

  // =========================================================================
  // BAGIAN C: PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: No. 24 - 32)
  // Ketentuan: Pilihan Benar/Salah, setiap soal memiliki 3 deskripsi pernyataan
  // =========================================================================
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Perbedaan Sumber & Sanksi Norma',
    difficulty: 'Sedang',
    text: 'Perhatikan pemahaman tentang empat jenis norma yang berlaku dalam kehidupan bermasyarakat di Indonesia. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Norma kesusilaan bersumber dari hati nurani manusia sehingga sanksinya berupa rasa bersalah dan penyesalan dalam diri.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Norma kesopanan berlaku secara seragam di seluruh dunia tanpa dipengaruhi oleh adat istiadat daerah setempat.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Norma hukum bersifat memaksa agar seluruh warga negara mematuhi aturan demi ketertiban umum.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Norma kesusilaan berasal dari hati nurani dengan sanksi batin (BENAR).\n2. Norma kesopanan bersifat relatif dan dapat berbeda antar daerah atau budaya (SALAH).\n3. Norma hukum bersifat tegas dan memaksa seluruh warga negara (BENAR).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Norma dalam Musyawarah Kelas (Bergambar)',
    difficulty: 'Sedang',
    imageUrl: imgMusyawarahKelas,
    imageAlt: 'Ilustrasi siswa SD kelas 5 berdiskusi kelompok dan mengacungkan tangan secara bergantian dengan tertib di kelas',
    text: 'Perhatikan gambar diskusi kelompok siswa kelas 5 di atas! Tampak para siswa duduk rapi, berdiskusi, dan mengacungkan tangan secara bergantian sebelum menyampaikan pendapat. Tentukan kebenaran dari masing-masing pernyataan berikut berdasarkan gambar (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mengacungkan tangan sebelum berbicara merupakan contoh penerapan norma kesopanan saat bermusyawarah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Dalam musyawarah kelompok, peserta didik boleh memotong pembicaraan teman agar pendapatnya lebih cepat didengar.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Mendengarkan pendapat teman dengan penuh perhatian mencerminkan sikap saling menghargai sesuai nilai Pancasila.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Mengacungkan tangan sebelum bicara menjaga ketertiban dan kesopanan dalam forum diskusi (BENAR).\n2. Memotong pembicaraan orang lain melanggar etika dan norma kesopanan bermusyawarah (SALAH).\n3. Menghargai pendapat teman sejalan dengan sila ke-4 Pancasila (BENAR).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Penerapan Norma di Lingkungan Keluarga',
    difficulty: 'Mudah',
    text: 'Keluarga merupakan tempat pertama anak belajar mengenal norma dan sopan santun. Tentukan kebenaran dari masing-masing pernyataan berikut tentang penerapan norma di rumah (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mengucapkan permisi saat berjalan melewati orang tua yang sedang duduk merupakan wujud norma kesopanan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menghormati perbedaan jadwal belajar dan waktu istirahat anggota keluarga membantu menjaga kerukunan di rumah.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Anak diperbolehkan membentak adik atau kakak apabila merasa kelelahan sepulang sekolah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mengucapkan permisi saat melintas di depan orang tua adalah sikap santun di rumah (BENAR).\n2. Saling tenggang rasa menjaga keharmonisan keluarga (BENAR).\n3. Membentak anggota keluarga melanggar norma kesopanan dan kesusilaan (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Kepatuhan terhadap Tata Tertib Sekolah',
    difficulty: 'Mudah',
    text: 'Sekolah menetapkan tata tertib agar kegiatan belajar mengajar berlangsung aman, tertib, dan menyenangkan bagi seluruh warga sekolah. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Datang ke sekolah tepat waktu sebelum bel masuk berbunyi merupakan bentuk kedisiplinan siswa.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengenakan seragam sekolah lengkap dan rapi sesuai ketentuan hari termasuk kepatuhan terhadap tata tertib sekolah.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Mencoret-coret meja kelas diperbolehkan selama dilakukan pada jam istirahat.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Hadir tepat waktu mencerminkan disiplin dan tanggung jawab (BENAR).\n2. Memakai seragam sesuai jadwal menaati aturan sekolah (BENAR).\n3. Merusak atau mencoret-coret fasilitas sekolah melanggar tata tertib kapan pun waktunya (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Hak dan Kewajiban sebagai Anak & Siswa',
    difficulty: 'Sedang',
    text: 'Pemahaman mengenai perbedaan antara hak dan kewajiban sangat penting dalam kehidupan sehari-hari. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mendapatkan bimbingan pelajaran dari guru di kelas merupakan hak setiap peserta didik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengerjakan tugas dan memperhatikan penjelasan guru saat belajar merupakan kewajiban peserta didik.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Peserta didik boleh hanya menuntut hak mendapat nilai baik tanpa mau belajar dan mengerjakan tugas.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mendapat bimbingan dan pengajaran adalah hak siswa (BENAR).\n2. Belajar tekun dan mengerjakan tugas adalah kewajiban siswa (BENAR).\n3. Hak dan kewajiban harus berjalan seimbang; tidak boleh menuntut hak tanpa menunaikan kewajiban (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Budaya Antre & Ketertiban di Kantin (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgAntreTertib,
    imageAlt: 'Ilustrasi siswa SD berdiri mengantre dengan tertib dalam satu barisan rapi di depan kantin sekolah',
    text: 'Perhatikan gambar siswa-siswi SD yang sedang berdiri mengantre di kantin sekolah pada gambar di atas! Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Berdiri antre secara berurutan tanpa saling mendorong mencerminkan ketaatan pada norma kesopanan dan ketertiban.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Siswa yang datang belakangan berhak menyerobot barisan paling depan jika sedang terburu-buru.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Budaya antre mengajarkan sikap sabar, disiplin, dan menghormati hak teman yang datang lebih dahulu.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Mengantre dengan tertib menjaga kenyamanan bersama di tempat umum (BENAR).\n2. Menyerobot antrean melanggar norma kesopanan dan merugikan hak orang lain (SALAH).\n3. Budaya antre melatih kesabaran, keadilan, dan sikap saling menghormati (BENAR).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Norma Hukum dalam Kehidupan Bernegara',
    difficulty: 'Sukar',
    text: 'Norma hukum memiliki peran penting dalam menjaga keamanan nasional dan ketertiban umum di masyarakat. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Membayar pajak tepat waktu dan menaati rambu lalu lintas adalah contoh kepatuhan terhadap norma hukum.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Hukum hanya berlaku bagi masyarakat biasa, sedangkan pejabat negara bebas dari aturan hukum.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Pelaku pencurian atau perusakan fasilitas umum dapat dikenai sanksi hukum oleh aparat yang berwenang.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Taat lalu lintas dan membayar pajak merupakan kewajiban hukum warga negara (BENAR).\n2. Semua warga negara tanpa terkecuali memiliki kedudukan yang sama di hadapan hukum (SALAH).\n3. Tindak pidana seperti pencurian atau vandalisme diproses berdasarkan norma hukum yang berlaku (BENAR).',
  },
  {
    id: 31,
    type: 'pgk_kategori',
    topic: 'Dampak Pelanggaran Norma bagi Masyarakat',
    difficulty: 'Sedang',
    text: 'Ketika norma yang berlaku diabaikan oleh warga masyarakat, berbagai dampak negatif dapat muncul dalam kehidupan bersama. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Membuang sampah sembarangan ke sungai melanggar norma aturan kebersihan dan dapat memicu bencana banjir.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pelanggaran norma hukum di jalan raya, seperti menerobos lampu merah, dapat membahayakan keselamatan diri sendiri dan orang lain.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Apabila setiap warga mengabaikan norma kesopanan, hubungan bertetangga akan semakin akrab dan harmonis.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Membuang sampah ke sungai menyumbat aliran air dan menyebabkan banjir (BENAR).\n2. Menerobos lampu merah berisiko tinggi menimbulkan kecelakaan lalu lintas (BENAR).\n3. Mengabaikan kesopanan justru memicu perselisihan dan merusak kerukunan bertetangga (SALAH).',
  },
  {
    id: 32,
    type: 'pgk_kategori',
    topic: 'Peran Pelajar dalam Menegakkan Norma',
    difficulty: 'Sukar',
    text: 'Sebagai pelajar Pancasila di SDN 1 Airkuning, siswa kelas 5 berperan aktif membiasakan perilaku taat norma dalam kehidupan sehari-hari. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mengakui kesalahan dengan jujur dan meminta maaf saat berbuat salah adalah pembiasaan norma kesusilaan sejak dini.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berbicara santun kepada guru, orang tua, dan teman sebaya memperkuat kerukunan di sekolah dan rumah.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Ketaatan terhadap norma hanya perlu dilakukan ketika sedang diawasi oleh guru atau orang tua saja.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Jujur mengakui kesalahan menunjukkan kematangan hati nurani dan norma kesusilaan (BENAR).\n2. Tutur kata santun menciptakan suasana aman dan rukun (BENAR).\n3. Ketaatan norma harus tumbuh dari kesadaran diri kapan pun dan di mana pun, bukan hanya saat diawasi (SALAH).',
  },
];
