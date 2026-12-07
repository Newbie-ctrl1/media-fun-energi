export type EnergyId =
  | "gerak"
  | "cahaya"
  | "panas"
  | "bunyi"
  | "listrik"
  | "kimia"
  | "elastis"
  | "gravitasi"
  | "nuklir";

export interface EnergyExample {
  emoji: string;
  label: string;
  detail: string;
}

export interface EnergyThemeColors {
  bgSoft: string;
  cardBg: string;
  accent: string;
  border: string;
  shadow: string;
  badgeBg: string;
  badgeText: string;
}

export interface EnergyItem {
  id: EnergyId;
  name: string;
  shortName: string;
  tagline: string;
  emoji: string;
  image: string;
  colors: EnergyThemeColors;
  bentoClass: string;
  explanation: string;
  examples: EnergyExample[];
  benefits: string[];
  funFact: string;
  speechText: string;
}

export const ENERGIES: EnergyItem[] = [
  {
    id: "gerak",
    name: "Energi Gerak",
    shortName: "Gerak",
    tagline: "Energi dari benda yang bergerak & berputar!",
    emoji: "🌬️",
    image: "/images/energi-gerak.png",
    colors: {
      bgSoft: "#E0F2FE",
      cardBg: "#F0F9FF",
      accent: "#38BDF8",
      border: "#0284C7",
      shadow: "#0369A1",
      badgeBg: "#BAE6FD",
      badgeText: "#075985",
    },
    bentoClass: "lg:col-span-2",
    explanation:
      "Energi gerak adalah energi yang dimiliki oleh benda yang sedang bergerak, berputar, atau berpindah tempat. Semakin cepat benda bergerak, semakin besar energi geraknya!",
    examples: [
      { emoji: "🎡", label: "Kincir Angin", detail: "Berputar kencang saat tertiup angin" },
      { emoji: "🚲", label: "Sepeda Melaju", detail: "Roda berputar membawa kita jalan-jalan" },
      { emoji: "🌀", label: "Kipas Angin", detail: "Baling-baling berputar menyejukkan ruangan" },
      { emoji: "⚽", label: "Bola Ditendang", detail: "Meluncur cepat ke arah gawang" },
    ],
    benefits: [
      "Menggerakkan turbin kincir angin untuk menghasilkan listrik bersih.",
      "Membantu kita berolahraga, berlari, dan bersepeda dengan gembira.",
      "Menggerakkan kapal layar di lautan dengan dorongan angin.",
    ],
    funFact:
      "Satu kincir angin raksasa bisa menghasilkan listrik yang cukup untuk menerangi ratusan rumah!",
    speechText:
      "Energi Gerak! Energi gerak adalah energi yang dimiliki oleh benda yang sedang bergerak atau berputar. Contohnya kincir angin yang berputar saat tertiup angin, baling-baling kipas angin, dan sepeda yang melaju. Manfaatnya sangat besar, salah satunya menggerakkan turbin pembangkit listrik!",
  },
  {
    id: "cahaya",
    name: "Energi Cahaya",
    shortName: "Cahaya",
    tagline: "Menerangi dunia dan menyuburkan tanaman!",
    emoji: "☀️",
    image: "/images/energi-cahaya.png",
    colors: {
      bgSoft: "#FEF3C7",
      cardBg: "#FFFBEB",
      accent: "#FFD166",
      border: "#D97706",
      shadow: "#B45309",
      badgeBg: "#FDE68A",
      badgeText: "#92400E",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi cahaya adalah energi yang membuat lingkungan sekitar menjadi terang sehingga mata kita bisa melihat benda-benda dengan jelas. Sumber cahaya terbesar di Bumi adalah Matahari!",
    examples: [
      { emoji: "🌞", label: "Sinar Matahari", detail: "Menerangi seluruh Bumi di siang hari" },
      { emoji: "🔆", label: "Panel Surya", detail: "Menangkap sinar matahari jadi listrik" },
      { emoji: "💡", label: "Lampu Belajar", detail: "Membantu kita membaca saat malam hari" },
      { emoji: "🔦", label: "Lampu Senter", detail: "Menerangi jalan saat mati lampu" },
    ],
    benefits: [
      "Membantu kita melihat warna, membaca buku, dan bermain dengan aman.",
      "Membantu tumbuhan hijau membuat makanannya sendiri (fotosintesis).",
      "Diubah oleh panel surya menjadi energi listrik ramah lingkungan.",
    ],
    funFact:
      "Cahaya Matahari menempuh jarak 150 juta kilometer dan sampai ke Bumi hanya dalam 8 menit!",
    speechText:
      "Energi Cahaya! Energi cahaya membuat dunia menjadi terang agar kita dapat melihat. Matahari adalah sumber energi cahaya terbesar di Bumi. Panel surya dapat menangkap cahaya matahari dan mengubahnya menjadi listrik. Tumbuhan juga butuh cahaya untuk membuat makanan!",
  },
  {
    id: "panas",
    name: "Energi Panas",
    shortName: "Panas",
    tagline: "Menghangatkan tubuh dan mematangkan makanan!",
    emoji: "🔥",
    image: "/images/energi-panas.png",
    colors: {
      bgSoft: "#FFE4E6",
      cardBg: "#FFF1F2",
      accent: "#FF6B6B",
      border: "#DC2626",
      shadow: "#B91C1C",
      badgeBg: "#FECDD3",
      badgeText: "#9F1239",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi panas atau energi kalor adalah energi yang dapat menaikkan suhu suatu benda sehingga terasa hangat atau panas. Panas bisa berpindah dari benda yang hangat ke benda yang dingin.",
    examples: [
      { emoji: "🏕️", label: "Api Unggun", detail: "Menghangatkan tubuh saat berkemah" },
      { emoji: "👕", label: "Menjemur Baju", detail: "Panas matahari mengeringkan cucian basah" },
      { emoji: "🍳", label: "Kompor Masak", detail: "Mematangkan sayur dan nasi di dapur" },
      { emoji: "🧺", label: "Setrika Hangat", detail: "Merapikan pakaian yang kusut" },
    ],
    benefits: [
      "Menghangatkan tubuh manusia dan hewan saat cuaca dingin.",
      "Memasak makanan agar matang, sehat, dan lezat dimakan.",
      "Mengeringkan pakaian, padi, dan ikan asin di bawah sinar matahari.",
    ],
    funFact:
      "Saat kamu menggosokkan kedua telapak tangan dengan cepat, gerakanmu langsung berubah menjadi energi panas!",
    speechText:
      "Energi Panas! Energi panas membuat benda menjadi hangat atau panas. Contohnya api unggun saat berkemah, kompor untuk memasak makanan, dan panas matahari yang mengeringkan baju. Energi panas membantu kita memasak dan menjaga tubuh tetap hangat!",
  },
  {
    id: "bunyi",
    name: "Energi Bunyi",
    shortName: "Bunyi",
    tagline: "Suara merdu dari benda yang bergetar!",
    emoji: "🔊",
    image: "/images/energi-bunyi.png",
    colors: {
      bgSoft: "#EDE9FE",
      cardBg: "#F5F3FF",
      accent: "#A78BFA",
      border: "#7C3AED",
      shadow: "#5B21B6",
      badgeBg: "#DDD6FE",
      badgeText: "#5B21B6",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi bunyi adalah energi yang dihasilkan oleh benda yang bergetar. Getaran itu merambat melalui udara sampai ke telinga kita sehingga kita bisa mendengar suara dan musik!",
    examples: [
      { emoji: "📺", label: "Televisi", detail: "Mengeluarkan suara dialog dan lagu ceria" },
      { emoji: "🎸", label: "Gitar & Angklung", detail: "Senar dan bambu bergetar jadi musik" },
      { emoji: "🔔", label: "Bel Sekolah", detail: "Berbunyi nyaring tanda waktu masuk kelas" },
      { emoji: "🗣️", label: "Suara Kita", detail: "Pita suara di leher bergetar saat bicara" },
    ],
    benefits: [
      "Membantu kita berkomunikasi dan mengobrol dengan teman serta keluarga.",
      "Menghibur hati melalui lagu, musik, dan cerita di televisi atau radio.",
      "Memberi tanda peringatan penting, seperti bel sekolah atau sirene ambulans.",
    ],
    funFact:
      "Di luar angkasa yang hampa udara, bunyi tidak bisa merambat sama sekali. Jadi luar angkasa sangat sunyi!",
    speechText:
      "Energi Bunyi! Energi bunyi muncul dari benda yang bergetar dan merambat ke telinga kita. Contohnya suara dari televisi, gitar yang dipetik, dan bel sekolah. Berkat energi bunyi, kita bisa mendengar musik dan berbicara dengan teman!",
  },
  {
    id: "listrik",
    name: "Energi Listrik",
    shortName: "Listrik",
    tagline: "Menyalakan lampu, laptop, dan alat canggih!",
    emoji: "⚡",
    image: "/images/energi-listrik.png",
    colors: {
      bgSoft: "#FEF9C3",
      cardBg: "#FEFCE8",
      accent: "#FBBF24",
      border: "#B45309",
      shadow: "#92400E",
      badgeBg: "#FDE047",
      badgeText: "#78350F",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi listrik adalah energi dari aliran muatan listrik yang mengalir melalui kabel. Energi listrik sangat hebat karena mudah diubah menjadi cahaya, panas, bunyi, dan gerak!",
    examples: [
      { emoji: "💻", label: "Komputer & Laptop", detail: "Membantu kita belajar dan berkreasi" },
      { emoji: "🧊", label: "Kulkas", detail: "Menjaga buah dan susu tetap segar" },
      { emoji: "🌀", label: "Blender & Kipas", detail: "Listrik berubah menjadi energi gerak" },
      { emoji: "🔋", label: "Pengisi Daya (Charger)", detail: "Mengisi baterai tablet dan ponsel" },
    ],
    benefits: [
      "Menyalakan komputer, lampu, kulkas, dan mesin cuci di rumah.",
      "Memudahkan kita belajar online dan menonton video pendidikan.",
      "Dapat diubah menjadi hampir semua jenis energi lain dengan satu sakelar!",
    ],
    funFact:
      "Petir di langit adalah energi listrik alami yang sangat besar! Seekor belut listrik juga bisa menghasilkan listrik sendiri.",
    speechText:
      "Energi Listrik! Energi listrik berasal dari aliran muatan listrik melalui kabel. Contohnya komputer, laptop, kulkas, dan lampu di rumah. Energi listrik sangat berguna karena bisa diubah menjadi cahaya, panas, bunyi, dan gerak!",
  },
  {
    id: "kimia",
    name: "Energi Kimia",
    shortName: "Kimia",
    tagline: "Tenaga tersembunyi di makanan, baterai, & bensin!",
    emoji: "⛽",
    image: "/images/energi-kimia.png",
    colors: {
      bgSoft: "#D1FAE5",
      cardBg: "#ECFDF5",
      accent: "#10B981",
      border: "#047857",
      shadow: "#065F46",
      badgeBg: "#A7F3D0",
      badgeText: "#064E3B",
    },
    bentoClass: "lg:col-span-2",
    explanation:
      "Energi kimia adalah energi yang tersimpan di dalam zat-zat tertentu seperti makanan, bahan bakar (bensin), dan baterai. Ketika digunakan, energi kimia berubah menjadi tenaga gerak atau listrik!",
    examples: [
      { emoji: "⛽", label: "Bensin di SPBU", detail: "Membuat mobil dan motor bisa melaju" },
      { emoji: "🍎", label: "Makanan Bergizi", detail: "Memberi tenaga bagi tubuh kita untuk bermain" },
      { emoji: "🔋", label: "Baterai Mainan", detail: "Menyalakan mobil remote dan jam dinding" },
      { emoji: "🕯️", label: "Lilin & Kayu Bakar", detail: "Menyimpan energi kimia yang jadi panas" },
    ],
    benefits: [
      "Memberikan tenaga agar tubuh kita kuat belajar, berlari, dan berpikir.",
      "Menggerakkan kendaraan seperti bus sekolah, mobil, dan sepeda motor.",
      "Menyimpan energi praktis di dalam baterai agar alat elektronik bisa dibawa ke mana-mana.",
    ],
    funFact:
      "Nasi, buah, dan susu yang kamu makan saat sarapan adalah bahan bakar energi kimia terbaik untuk tubuhmu!",
    speechText:
      "Energi Kimia! Energi kimia adalah energi yang tersimpan di dalam bahan bakar seperti bensin, baterai, dan makanan yang kita makan. Bensin menggerakkan kendaraan, sedangkan makanan memberi kita tenaga untuk belajar dan bermain!",
  },
  {
    id: "elastis",
    name: "Energi Elastis",
    shortName: "Elastis",
    tagline: "Energi pegas dan karet saat ditarik atau ditekan!",
    emoji: "🏹",
    image: "/images/energi-elastis.png",
    colors: {
      bgSoft: "#FFE4E6",
      cardBg: "#FFF5F7",
      accent: "#FB7185",
      border: "#BE123C",
      shadow: "#9F1239",
      badgeBg: "#FDA4AF",
      badgeText: "#881337",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi elastis (energi pegas) adalah energi yang tersimpan pada benda lentur ketika ditarik, diregangkan, atau ditekan. Begitu dilepaskan, benda itu melenting kembali!",
    examples: [
      { emoji: "🎯", label: "Ketapel", detail: "Karet ditarik lalu melontarkan bola busa" },
      { emoji: "🤸", label: "Trampolin", detail: "Per lentur membuat kita melompat tinggi" },
      { emoji: "🏹", label: "Busur Panah", detail: "Tali busur yang ditarik menyimpan tenaga" },
      { emoji: "🖊️", label: "Pegas Pulpen", detail: "Per kecil di dalam pulpen yang memantul" },
    ],
    benefits: [
      "Membuat permainan seperti ketapel mainan dan trampolin jadi seru.",
      "Digunakan pada suspensi (per) sepeda dan mobil agar jalan terasa empuk.",
      "Membantu atlet panahan melesatkan anak panah dengan tepat sasaran.",
    ],
    funFact:
      "Sepatu lari modern punya sol berbusa elastis yang memantulkan langkahmu seperti pegas mini!",
    speechText:
      "Energi Elastis! Energi elastis tersimpan pada benda lentur seperti karet dan pegas saat ditarik atau ditekan. Contohnya karet ketapel, trampolin, dan busur panah. Saat dilepaskan, energi ini mendorong benda melenting dengan cepat!",
  },
  {
    id: "gravitasi",
    name: "Energi Gravitasi",
    shortName: "Gravitasi",
    tagline: "Kekuatan air jatuh dan tarikan Bumi yang hebat!",
    emoji: "💧",
    image: "/images/energi-gravitasi.png",
    colors: {
      bgSoft: "#CFFAFE",
      cardBg: "#ECFEFF",
      accent: "#06B6D4",
      border: "#0E7490",
      shadow: "#155E75",
      badgeBg: "#A5F3FC",
      badgeText: "#164E63",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi gravitasi dimiliki benda yang berada di tempat tinggi karena gaya tarik Bumi. Saat air di bendungan atau air terjun mengalir jatuh ke bawah, tenaganya sangat kuat untuk memutar turbin!",
    examples: [
      { emoji: "🏞️", label: "Bendungan PLTA", detail: "Air tinggi jatuh memutar turbin listrik" },
      { emoji: "🌊", label: "Air Terjun", detail: "Mengalir deras dari tebing tinggi ke sungai" },
      { emoji: "🛝", label: "Perosotan Taman", detail: "Gravitasi membuat kita meluncur ke bawah" },
      { emoji: "🍏", label: "Buah Jatuh", detail: "Apel matang jatuh ke tanah ditarik Bumi" },
    ],
    benefits: [
      "Menghasilkan listrik bersih di Pembangkit Listrik Tenaga Air (PLTA).",
      "Menjaga kaki kita, air laut, dan udara tetap menempel aman di Bumi.",
      "Membuat permainan perosotan dan ayunan di taman jadi menyenangkan!",
    ],
    funFact:
      "Banyak listrik di Indonesia dihasilkan dari air bendungan besar seperti PLTA Jatiluhur dan Cirata!",
    speechText:
      "Energi Gravitasi! Energi gravitasi dimiliki benda di tempat tinggi karena tarikan Bumi. Contohnya air terjun dan air bendungan pada Pembangkit Listrik Tenaga Air atau PLTA. Air yang jatuh deras memutar turbin sehingga menghasilkan listrik!",
  },
  {
    id: "nuklir",
    name: "Energi Nuklir",
    shortName: "Nuklir",
    tagline: "Energi super besar dari partikel atom terkecil!",
    emoji: "⚛️",
    image: "/images/energi-nuklir.png",
    colors: {
      bgSoft: "#E0E7FF",
      cardBg: "#EEF2FF",
      accent: "#818CF8",
      border: "#4338CA",
      shadow: "#3730A3",
      badgeBg: "#C7D2FE",
      badgeText: "#312E81",
    },
    bentoClass: "lg:col-span-1",
    explanation:
      "Energi nuklir adalah energi sangat besar yang tersimpan di dalam inti atom (bagian paling kecil penyusun semua benda). Di Pembangkit Listrik Tenaga Nuklir (PLTN), energi ini menghasilkan panas untuk membuat listrik!",
    examples: [
      { emoji: "🏭", label: "PLTN Modern", detail: "Menghasilkan listrik dalam jumlah sangat besar" },
      { emoji: "☀️", label: "Inti Matahari", detail: "Reaksi nuklir alami membuat Matahari bersinar" },
      { emoji: "🏥", label: "Alat Kesehatan", detail: "Membantu dokter memeriksa bagian dalam tubuh" },
      { emoji: "🛰️", label: "Wahana Antariksa", detail: "Sumber tenaga baterai perjalanan luar angkasa" },
    ],
    benefits: [
      "Menghasilkan listrik sangat besar tanpa mengeluarkan asap hitam ke udara.",
      "Membantu dunia medis dalam teknologi pemindaian kesehatan.",
      "Menjadi sumber energi awet bagi pesawat penjelajah planet jauh.",
    ],
    funFact:
      "Satu butir kecil bahan bakar nuklir bisa menghasilkan energi setara dengan berton-ton batu bara!",
    speechText:
      "Energi Nuklir! Energi nuklir adalah energi luar biasa besar yang berasal dari inti atom yang sangat kecil. Di Pembangkit Listrik Tenaga Nuklir atau PLTN, energi ini dipakai untuk menghasilkan listrik tanpa asap kotor. Matahari pun bersinar karena reaksi nuklir alami!",
  },
];

export function getEnergyById(id: EnergyId): EnergyItem {
  return ENERGIES.find((e) => e.id === id) ?? ENERGIES[0];
}

export interface QuizQuestion {
  id: number;
  energyId: EnergyId;
  image: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    energyId: "gerak",
    image: "/images/energi-gerak.png",
    question: "Kincir angin di taman bisa berputar kencang saat tertiup angin. Energi apakah yang membuat kincir berputar?",
    options: ["Energi Gerak", "Energi Bunyi", "Energi Elastis", "Energi Nuklir"],
    correctIndex: 0,
    explanation: "Angin yang berhembus memiliki Energi Gerak yang mendorong baling-baling kincir hingga berputar!",
  },
  {
    id: 2,
    energyId: "cahaya",
    image: "/images/energi-cahaya.png",
    question: "Panel surya di atap rumah menangkap sinar matahari untuk diubah menjadi listrik. Sinar matahari adalah contoh...",
    options: ["Energi Bunyi", "Energi Cahaya", "Energi Elastis", "Energi Gravitasi"],
    correctIndex: 1,
    explanation: "Matahari memancarkan Energi Cahaya yang terang dan bisa ditangkap panel surya menjadi listrik!",
  },
  {
    id: 3,
    energyId: "panas",
    image: "/images/energi-panas.png",
    question: "Saat berkemah di malam yang dingin, api unggun membuat badan kita terasa hangat. Energi apa yang keluar dari api unggun?",
    options: ["Energi Kimia", "Energi Gravitasi", "Energi Panas", "Energi Elastis"],
    correctIndex: 2,
    explanation: "Api unggun memancarkan Energi Panas (kalor) yang menghangatkan udara di sekitar kita!",
  },
  {
    id: 4,
    energyId: "bunyi",
    image: "/images/energi-bunyi.png",
    question: "Saat televisi dinyalakan, kita dapat mendengar suara musik dan cerita kartun. Suara tersebut termasuk...",
    options: ["Energi Elastis", "Energi Nuklir", "Energi Kimia", "Energi Bunyi"],
    correctIndex: 3,
    explanation: "Speaker televisi bergetar dan menghasilkan Energi Bunyi yang merambat ke telinga kita!",
  },
  {
    id: 5,
    energyId: "listrik",
    image: "/images/energi-listrik.png",
    question: "Komputer dan laptop di sekolah bisa menyala untuk belajar karena mendapat aliran...",
    options: ["Energi Listrik", "Energi Elastis", "Energi Gravitasi", "Energi Panas"],
    correctIndex: 0,
    explanation: "Komputer dan laptop membutuhkan Energi Listrik dari stopkontak atau baterai agar bisa bekerja!",
  },
  {
    id: 6,
    energyId: "kimia",
    image: "/images/energi-kimia.png",
    question: "Mobil diisi bensin di SPBU agar mesinnya bisa melaju di jalan. Bensin menyimpan jenis energi apa?",
    options: ["Energi Bunyi", "Energi Kimia", "Energi Cahaya", "Energi Elastis"],
    correctIndex: 1,
    explanation: "Bensin, baterai, dan makanan menyimpan Energi Kimia yang bisa diubah menjadi tenaga gerak!",
  },
  {
    id: 7,
    energyId: "elastis",
    image: "/images/energi-elastis.png",
    question: "Ketika karet ketapel ditarik ke belakang lalu dilepaskan, bola busa meluncur jauh. Tenaga karet yang diregangkan disebut...",
    options: ["Energi Nuklir", "Energi Bunyi", "Energi Elastis", "Energi Panas"],
    correctIndex: 2,
    explanation: "Karet atau pegas yang ditarik menyimpan Energi Elastis (energi pegas) untuk melontarkan benda!",
  },
  {
    id: 8,
    energyId: "gravitasi",
    image: "/images/energi-gravitasi.png",
    question: "Air di bendungan PLTA jatuh deras dari tempat tinggi untuk memutar turbin. Jatuhnya air dipengaruhi oleh...",
    options: ["Energi Bunyi", "Energi Kimia", "Energi Cahaya", "Energi Gravitasi"],
    correctIndex: 3,
    explanation: "Tarikan Bumi membuat air jatuh dari tempat tinggi dengan Energi Gravitasi yang kuat!",
  },
  {
    id: 9,
    energyId: "nuklir",
    image: "/images/energi-nuklir.png",
    question: "Pembangkit Listrik Tenaga Nuklir (PLTN) menghasilkan listrik besar dari inti atom. Energi ini disebut...",
    options: ["Energi Nuklir", "Energi Elastis", "Energi Gerak", "Energi Panas"],
    correctIndex: 0,
    explanation: "Inti atom yang sangat kecil menyimpan Energi Nuklir yang super besar dan bebas asap!",
  },
  {
    id: 10,
    energyId: "kimia",
    image: "/images/energi-cahaya.png",
    question: "Bonus Petualang! Mengapa kita harus sarapan makanan bergizi sebelum berangkat sekolah?",
    options: [
      "Agar tubuh kita punya Energi Kimia untuk bergerak dan belajar",
      "Agar tubuh kita mengeluarkan bunyi nyaring",
      "Agar baju kita cepat kering",
      "Agar tubuh kita memantul seperti ketapel",
    ],
    correctIndex: 0,
    explanation: "Hebat! Makanan bergizi menyimpan Energi Kimia yang diubah tubuh menjadi tenaga untuk belajar dan bermain!",
  },
];

export interface VideoLesson {
  id: string;
  energyId: EnergyId;
  title: string;
  duration: string;
  description: string;
  localVideoSrc?: string;
  defaultYoutubeId?: string;
  storyboardScenes: {
    title: string;
    caption: string;
    emoji: string;
  }[];
}

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: "vid-utama",
    energyId: "cahaya",
    title: "Video Pembelajaran: Petualangan Energi",
    duration: "Video Utama",
    description:
      "Tonton video pembelajaran lengkap tentang petualangan energi di sekitar kita!",
    localVideoSrc: "/videos/video%20pembelajaran.mp4",
    storyboardScenes: [
      {
        title: "Video Pembelajaran Energi",
        caption: "Mengenal berbagai sumber energi di sekitar kita.",
        emoji: "🎬",
      },
    ],
  },
  {
    id: "vid-gerak",
    energyId: "gerak",
    title: "Rahasia Kincir Angin & Energi Gerak",
    duration: "02:30",
    description: "Ayo lihat bagaimana angin yang tak terlihat bisa memutar baling-baling raksasa!",
    storyboardScenes: [
      { title: "Angin Mulai Berhembus", caption: "Udara yang bergerak membawa energi gerak yang kuat.", emoji: "🌬️" },
      { title: "Baling-Baling Berputar", caption: "Dorongan angin memutar kincir angin dan turbin.", emoji: "🎡" },
      { title: "Listrik Tercipta!", caption: "Putaran turbin berubah menjadi energi listrik untuk rumah kita.", emoji: "💡" },
    ],
  },
  {
    id: "vid-cahaya",
    energyId: "cahaya",
    title: "Perjalanan Sinar Matahari ke Panel Surya",
    duration: "02:45",
    description: "Mengapa cahaya matahari sangat penting bagi manusia, tumbuhan, dan panel surya?",
    storyboardScenes: [
      { title: "Matahari Terbit Cerah", caption: "Sumber energi cahaya terbesar memancarkan sinar ke Bumi.", emoji: "☀️" },
      { title: "Panel Surya Menangkap Cahaya", caption: "Lempeng biru panel surya menyerap energi cahaya matahari.", emoji: "🔆" },
      { title: "Tumbuhan Pun Tumbuh", caption: "Daun hijau memakai cahaya matahari untuk memasak makanannya!", emoji: "🌱" },
    ],
  },
  {
    id: "vid-panas",
    energyId: "panas",
    title: "Hangatnya Api Unggun & Energi Panas",
    duration: "02:15",
    description: "Kenali cara kerja energi panas saat berkemah, menjemur baju, dan memasak di dapur.",
    storyboardScenes: [
      { title: "Api Unggun Menyala", caption: "Kayu yang terbakar melepaskan energi panas yang hangat.", emoji: "🔥" },
      { title: "Menghangatkan Malam Dingin", caption: "Panas merambat ke udara sekitar sehingga kita nyaman.", emoji: "🏕️" },
      { title: "Panas di Rumah Kita", caption: "Kompor dan matahari membantu memasak serta mengeringkan baju.", emoji: "🍳" },
    ],
  },
  {
    id: "vid-bunyi",
    energyId: "bunyi",
    title: "Mengapa Televisi Bisa Bersuara?",
    duration: "02:20",
    description: "Ikuti perjalanan getaran bunyi dari speaker televisi sampai ke telinga kita!",
    storyboardScenes: [
      { title: "Speaker Mulai Bergetar", caption: "Semua bunyi berasal dari benda yang bergetar cepat.", emoji: "📺" },
      { title: "Gelombang Bunyi Merambat", caption: "Getaran berjalan lewat udara seperti riak air di kolam.", emoji: "〰️" },
      { title: "Terdengar di Telinga!", caption: "Kita pun bisa menikmati lagu ceria dan suara film favorit.", emoji: "🎵" },
    ],
  },
  {
    id: "vid-listrik",
    energyId: "listrik",
    title: "Petualangan Listrik Menuju Laptop",
    duration: "03:00",
    description: "Lihat bagaimana aliran listrik masuk ke kabel dan menyalakan komputer belajar kita.",
    storyboardScenes: [
      { title: "Listrik Mengalir di Kabel", caption: "Muatan listrik berjalan sangat cepat melalui kabel tembaga.", emoji: "⚡" },
      { title: "Masuk ke Laptop & Alat Rumah", caption: "Seketika layar laptop menyala dan baterai terisi penuh.", emoji: "💻" },
      { title: "Ingat Selalu Hemat Listrik!", caption: "Matikan lampu dan alat listrik jika sudah selesai dipakai.", emoji: "🌟" },
    ],
  },
  {
    id: "vid-kimia",
    energyId: "kimia",
    title: "Tenaga Rahasia dalam Bensin & Makanan",
    duration: "02:40",
    description: "Apa persamaan bensin mobil, baterai mainan, dan nasi goreng sarapanmu?",
    storyboardScenes: [
      { title: "Energi Tersimpan Rapi", caption: "Bensin, baterai, dan makanan menyimpan energi kimia di dalamnya.", emoji: "⛽" },
      { title: "Siap Menggerakkan Mobil", caption: "Mesin mengubah bensin menjadi tenaga agar mobil melaju.", emoji: "🚗" },
      { title: "Sarapan Bikin Kuat!", caption: "Tubuh kita mengubah makanan menjadi energi untuk bermain.", emoji: "🍎" },
    ],
  },
  {
    id: "vid-elastis",
    energyId: "elastis",
    title: "Keajaiban Karet Ketapel & Trampolin",
    duration: "02:10",
    description: "Mengapa benda lentur bisa memantul dan melontarkan bola saat diregangkan?",
    storyboardScenes: [
      { title: "Tarik Karet Ketapel!", caption: "Saat karet diregangkan, energi elastis terkumpul di dalamnya.", emoji: "🎯" },
      { title: "Lepaskan Perlahan...", caption: "Karet langsung kembali ke bentuk semula dengan cepat.", emoji: "💨" },
      { title: "Bola Meluncur Jauh!", caption: "Energi elastis berubah menjadi energi gerak bola busa.", emoji: "🏀" },
    ],
  },
  {
    id: "vid-gravitasi",
    energyId: "gravitasi",
    title: "Air Terjun Bendungan Pembangkit Listrik",
    duration: "02:50",
    description: "Bagaimana tarikan gravitasi Bumi mengubah air bendungan menjadi listrik untuk kota?",
    storyboardScenes: [
      { title: "Air Ditampung di Bendungan", caption: "Air berada di tempat tinggi sehingga punya energi gravitasi.", emoji: "🏞️" },
      { title: "Mengalir Deras ke Bawah", caption: "Gravitasi menarik air jatuh ke bawah memutar kincir turbin.", emoji: "💧" },
      { title: "Listrik Mengalir ke Kota", caption: "PLTA menghasilkan listrik ramah lingkungan sepanjang hari!", emoji: "🏙️" },
    ],
  },
  {
    id: "vid-nuklir",
    energyId: "nuklir",
    title: "Mengenal Energi Atom di PLTN",
    duration: "03:05",
    description: "Belajar dengan mudah bagaimana partikel super kecil bernama atom bisa menerangi kota!",
    storyboardScenes: [
      { title: "Dunia Atom Super Kecil", caption: "Semua benda terbuat dari bagian amat kecil bernama atom.", emoji: "⚛️" },
      { title: "Energi Panas Bersih di PLTN", caption: "Inti atom melepaskan panas untuk memutar turbin uap.", emoji: "🏭" },
      { title: "Udara Tetap Bersih", caption: "PLTN menghasilkan listrik raksasa tanpa mengeluarkan asap hitam!", emoji: "☁️" },
    ],
  },
];

export interface MatchGamePair {
  id: string;
  objectName: string;
  objectEmoji: string;
  energyId: EnergyId;
  energyName: string;
  hint: string;
}

export const MATCH_GAME_PAIRS: MatchGamePair[] = [
  { id: "m-gerak", objectName: "Kincir Angin", objectEmoji: "🌬️", energyId: "gerak", energyName: "Energi Gerak", hint: "Berputar saat tertiup angin" },
  { id: "m-cahaya", objectName: "Panel Surya", objectEmoji: "☀️", energyId: "cahaya", energyName: "Energi Cahaya", hint: "Menyerap sinar matahari" },
  { id: "m-panas", objectName: "Api Unggun", objectEmoji: "🔥", energyId: "panas", energyName: "Energi Panas", hint: "Menghangatkan tenda kemah" },
  { id: "m-bunyi", objectName: "Televisi", objectEmoji: "📺", energyId: "bunyi", energyName: "Energi Bunyi", hint: "Mengeluarkan suara merdu" },
  { id: "m-listrik", objectName: "Laptop Belajar", objectEmoji: "💻", energyId: "listrik", energyName: "Energi Listrik", hint: "Butuh colokan listrik" },
  { id: "m-kimia", objectName: "Bensin SPBU", objectEmoji: "⛽", energyId: "kimia", energyName: "Energi Kimia", hint: "Bahan bakar kendaraan" },
  { id: "m-elastis", objectName: "Ketapel", objectEmoji: "🎯", energyId: "elastis", energyName: "Energi Elastis", hint: "Karetnya ditarik lalu memantul" },
  { id: "m-gravitasi", objectName: "Bendungan PLTA", objectEmoji: "💧", energyId: "gravitasi", energyName: "Energi Gravitasi", hint: "Air jatuh dari tempat tinggi" },
  { id: "m-nuklir", objectName: "Reaktor PLTN", objectEmoji: "⚛️", energyId: "nuklir", energyName: "Energi Nuklir", hint: "Energi dari inti atom" },
];
