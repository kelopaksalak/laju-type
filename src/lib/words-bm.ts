export const WORD_BANK_BM = [
  'dan', 'di', 'ke', 'dengan', 'akan', 'untuk', 'pada', 'ialah', 'oleh', 'sebagai',
  'ada', 'telah', 'tidak', 'ini', 'itu', 'saya', 'kamu', 'dia', 'kami', 'kita',
  'mereka', 'siapa', 'mana', 'apa', 'bila', 'bagaimana', 'kerana', 'jika', 'supaya', 'bahawa',
  'boleh', 'mesti', 'hendak', 'pergi', 'datang', 'lihat', 'dengar', 'makan', 'minum', 'tidur',
  'baca', 'tulis', 'cakap', 'jalan', 'lari', 'duduk', 'berdiri', 'angkat', 'letak', 'buka',
  'tutup', 'masuk', 'keluar', 'beli', 'jual', 'beri', 'ambil', 'cari', 'tahu', 'fikir',
  'rasa', 'harap', 'mahu', 'suka', 'benci', 'sayang', 'marah', 'takut', 'berani', 'malu',
  'baik', 'buruk', 'besar', 'kecil', 'panjang', 'pendek', 'baru', 'lama', 'muda', 'tua',
  'cantik', 'hodoh', 'kaya', 'miskin', 'tinggi', 'rendah', 'cepat', 'lambat', 'rajin', 'malas',
  'pandai', 'bodoh', 'kuat', 'lemah', 'tepat', 'salah', 'hidup', 'mati', 'sihat', 'sakit',
  'panas', 'sejuk', 'hujan', 'angin', 'api', 'air', 'tanah', 'awan', 'bulan', 'bintang',
  'matahari', 'langit', 'dunia', 'negara', 'bandar', 'kampung', 'rumah', 'sekolah', 'pejabat', 'pasar',
  'jalan', 'jambatan', 'taman', 'hutan', 'pantai', 'gunung', 'sungai', 'laut', 'padang', 'kota',
  'orang', 'lelaki', 'perempuan', 'bapa', 'ibu', 'ayah', 'emak', 'adik', 'kakak', 'abang',
  'anak', 'kawan', 'guru', 'murid', 'raja', 'polis', 'doktor', 'petani', 'nelayan', 'tukang',
  'kepala', 'tangan', 'kaki', 'mata', 'telinga', 'hidung', 'mulut', 'rambut', 'gigi', 'lidah',
  'pinggan', 'cawan', 'sudu', 'garpu', 'pisau', 'periuk', 'gelas', 'bakul', 'tikar', 'bantal',
  'meja', 'kerusi', 'katil', 'lampu', 'jam', 'cermin', 'sikat', 'berus', 'gunting', 'kunci',
  'buku', 'pen', 'kertas', 'surat', 'gambar', 'peta', 'senjata', 'pedang', 'tamadun', 'sejarah',
  'khabar', 'berita', 'cerita', 'lagu', 'tari', 'seni', 'budaya', 'bahasa', 'suku', 'bangsa',
]

export function generateWordsBM(count: number): string[] {
  const words: string[] = []
  for (let i = 0; i < count; i++) {
    words.push(WORD_BANK_BM[Math.floor(Math.random() * WORD_BANK_BM.length)])
  }
  return words
}
