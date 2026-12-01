export const colors = {
  pink: "#BE3579",
  pinkSoft: "#FFF1F6",
  peach: "#F59E0B",
  peachSoft: "#FFFBEB",
  lavender: "#4F46E5",
  lavenderSoft: "#EEF2FF",
  mint: "#3B82F6",
  mintSoft: "#EFF6FF",
  sky: "#3B82F6",
  skySoft: "#EFF6FF",
  sun: "#EAB308",
  white: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceWarm: "#F8FAFC",
  ink: "#0F172A",
  body: "#475569",
  muted: "#64748B",
  line: "#E2E8F0",
  outlineVariant: "#F1F5F9",
  error: "#E11D48",
  errorContainer: "#FFE4E6",
  onErrorContainer: "#881337",
  highSeverity: "#B3261E",
  highSeveritySoft: "#FFF4F4",
  highSeverityLine: "#FFC8C8",
  medicalSoft: "#FFF4F4",
  medicalLine: "#FFDADA"
};

export const navItems = [
  { id: "home", label: "Beranda", subtitle: "Ringkasan harian", icon: "home", color: colors.pink },
  { id: "mood", label: "Mood", subtitle: "Catat perasaanmu", icon: "sentiment_satisfied", color: colors.pink },
  { id: "education", label: "Edukasi", subtitle: "Materi kesehatan", icon: "menu_book", color: colors.lavender },
  { id: "screening", label: "Cek Diri", subtitle: "Pertanyaan singkat", icon: "assignment", color: colors.mint },
  { id: "analytics", label: "Tren", subtitle: "Lihat perkembangan", icon: "monitoring", color: colors.peach },
  { id: "recommendation", label: "Saran", subtitle: "Langkah yang bisa dicoba", icon: "favorite", color: colors.sun },
  { id: "community", label: "Komunitas", subtitle: "Dukungan teman sekolah", icon: "groups", color: colors.lavender },
  { id: "profile", label: "Profil", subtitle: "Atur akun", icon: "person", color: colors.mint }
];

export const emptyActivityStats = [
  { label: "Catatan mood", value: "0", helper: "belum ada data", accentColor: colors.pink },
  { label: "Rata-rata Mood", value: "-", helper: "belum ada data", accentColor: colors.mint },
  { label: "Konten Dibaca", value: "0", helper: "belum ada data", accentColor: colors.lavender },
  { label: "Dukungan", value: "0", helper: "belum ada data", accentColor: colors.peach }
];

export function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

export const fallbackData = {
  profile: {
    id: 0,
    name: "Aurel Putri",
    email: "aurel.putri@sekolah.sch.id",
    school: "SMA Mentari Bangsa",
    level: "Kelas XI",
    initial: "A",
    streakDays: 12,
    joinedLabel: "Bergabung sejak Juni 2026",
    canTakeScreening: true
  },
  moodOptions: [
    { id: 1, emoji: "😢", label: "Buruk", description: "Butuh dukungan", color: "#EC4899", score: 1 },
    { id: 2, emoji: "😟", label: "Kurang", description: "Agak berat", color: "#F59E0B", score: 2 },
    { id: 3, emoji: "😐", label: "Biasa", description: "Stabil", color: "#EAB308", score: 3 },
    { id: 4, emoji: "🙂", label: "Baik", description: "Cukup ringan", color: "#3B82F6", score: 4 },
    { id: 5, emoji: "😊", label: "Hebat", description: "Sangat baik", color: "#4F46E5", score: 5 }
  ],
  moodEntries: [],
  riskAlerts: [
    {
      id: 1,
      level: "attention",
      title: "Perhatikan pola stres",
      message: "Stres sempat naik pada pertengahan minggu.",
      recommendation: "Ambil jeda 10 menit, tulis hal yang membuatmu tertekan, lalu pilih satu cara sederhana untuk menenangkan diri."
    }
  ],
  educationCategories: [
    { id: "all", title: "Semua", description: "Semua materi" },
    { id: "stress", title: "Mengelola Stres", description: "" },
    { id: "relation", title: "Relasi", description: "" },
    { id: "habit", title: "Kebiasaan Sehat", description: "" }
  ],
  educationContents: [
    {
      id: 1,
      title: "Teknik napas 4-7-8 saat cemas",
      categoryId: "stress",
      categoryTitle: "Manajemen Stres",
      type: "ARTICLE",
      readTime: "4 menit",
      summary: "Latihan napas sederhana untuk menurunkan ketegangan sebelum belajar atau presentasi.",
      body: "Tarik napas 4 hitungan, tahan 7 hitungan, lalu embuskan 8 hitungan. Ulangi beberapa putaran dengan ritme yang nyaman.",
      mediaUrl: "",
      accentColor: colors.pink
    },
    {
      id: 2,
      title: "Mengenali tanda burnout pelajar",
      categoryId: "habit",
      categoryTitle: "Kebiasaan Sehat",
      type: "INFOGRAPHIC",
      readTime: "6 menit",
      summary: "Pahami sinyal tubuh dan pikiran ketika beban akademik mulai terlalu berat.",
      body: "Burnout dapat muncul sebagai lelah berkepanjangan, sulit fokus, dan kehilangan minat terhadap aktivitas harian.",
      mediaUrl: "",
      accentColor: colors.lavender
    },
    {
      id: 3,
      title: "Cara meminta bantuan dengan aman",
      categoryId: "relation",
      categoryTitle: "Relasi",
      type: "VIDEO",
      readTime: "8 menit",
      summary: "Panduan berbicara dengan guru BK, wali kelas, atau teman tepercaya.",
      body: "Mulai dari kalimat sederhana: saya sedang kesulitan dan butuh ditemani bicara.",
      mediaUrl: "",
      accentColor: colors.mint
    }
  ],
  latestScreening: {
    id: 1,
    dateLabel: "23 Jun 2026",
    summary: "Pantau kondisi secara berkala.",
    analysis: {
      severity: "moderate",
      severityLabel: "Sedang",
      title: "Gejala Sedang",
      mainPoints: ["Gejala yang muncul sudah cukup mengganggu aktivitas harian."],
      educationMessage: "Gejala perlu ditangani dengan dukungan yang tepat."
    },
    recommendation: {
      id: 44,
      title: "Skrip konseling stres",
      category: "counseling_script",
      severity: "moderate",
      severityLabel: "Sedang",
      description: "Validasi perasaan siswa dan ajak bernapas perlahan sebelum memilih langkah berikutnya.",
      durationMinutes: 3,
      duration: "3 menit",
      priority: "medium",
      accentColor: colors.sun,
      isActive: true,
      isHighSeverity: false,
      hasSafetyMessage: false
    },
    scores: [
      { label: "Depresi", rawScore: 12, severity: "Ringan", color: colors.mint },
      { label: "Kecemasan", rawScore: 18, severity: "Sedang", color: colors.peach },
      { label: "Stres", rawScore: 20, severity: "Sedang", color: colors.pink }
    ]
  },
  personalizedRecommendation: {
    id: 44,
    title: "Skrip konseling stres",
    category: "counseling_script",
    severity: "moderate",
    severityLabel: "Sedang",
    description: "Validasi perasaan siswa dan ajak bernapas perlahan sebelum memilih langkah berikutnya.",
    durationMinutes: 3,
    duration: "3 menit",
    priority: "medium",
    accentColor: colors.sun,
    isActive: true,
    isHighSeverity: false,
    hasSafetyMessage: false
  },
  screeningResults: [],
  screeningQuestions: [
    { id: 1, number: 1, scale: "STRESS", text: "Saya sulit menenangkan diri setelah sesuatu membuat saya kesal." },
    { id: 2, number: 2, scale: "ANXIETY", text: "Saya merasa mulut saya kering tanpa alasan yang jelas." },
    { id: 3, number: 3, scale: "DEPRESSION", text: "Saya merasa tidak punya hal yang bisa diharapkan." }
  ],
  recommendations: [
    {
      id: 1,
      title: "Jurnal 3 hal yang bisa dikendalikan",
      category: "Cara menenangkan diri",
      severity: "moderate",
      severityLabel: "Sedang",
      description: "Tulis satu kekhawatiran, satu tindakan kecil, dan satu orang yang bisa dihubungi.",
      durationMinutes: 10,
      duration: "10 menit",
      priority: "Prioritas",
      accentColor: colors.pink,
      isActive: true,
      isHighSeverity: false,
      hasSafetyMessage: false
    },
    {
      id: 2,
      title: "Grounding 5-4-3-2-1",
      category: "Regulasi emosi",
      severity: "mild",
      severityLabel: "Ringan",
      description: "Gunakan indera untuk kembali ke kondisi saat ini ketika pikiran terasa penuh.",
      durationMinutes: 5,
      duration: "5 menit",
      priority: "Ringan",
      accentColor: colors.lavender,
      isActive: true,
      isHighSeverity: false,
      hasSafetyMessage: false
    },
    {
      id: 3,
      title: "Jalan kaki tanpa gawai",
      category: "Aktivitas fisik",
      severity: "normal",
      severityLabel: "Normal",
      description: "Berjalan pelan sambil memperhatikan ritme napas dan lingkungan sekitar.",
      durationMinutes: 15,
      duration: "15 menit",
      priority: "Opsional",
      accentColor: colors.mint,
      isActive: true,
      isHighSeverity: false,
      hasSafetyMessage: false
    },
    {
      id: 4,
      title: "Skrip minta bantuan aman",
      category: "Dukungan tepercaya",
      severity: "severe",
      severityLabel: "Berat",
      description: "Pesan keselamatan: hubungi orang dewasa tepercaya bila situasi terasa tidak aman.",
      durationMinutes: 5,
      duration: "5 menit",
      priority: "high",
      accentColor: colors.pink,
      isActive: true,
      isHighSeverity: true,
      hasSafetyMessage: true
    }
  ],
  communityPosts: [
    {
      id: 1,
      author: "Bu Rina",
      role: "Guru BK",
      timeLabel: "Hari ini",
      tag: "Pengumuman",
      content: "Reminder: ruang konseling terbuka setiap istirahat kedua. Datang sendiri atau bersama teman tepercaya.",
      likes: 18,
      likedByMe: true,
      isPinned: true,
      isMine: false
    },
    {
      id: 2,
      author: "Aurel",
      role: "Siswa",
      timeLabel: "2 jam lalu",
      tag: "Cerita",
      content: "Aku mencoba latihan napas sebelum presentasi. Tidak langsung hilang cemasnya, tapi jadi lebih bisa mulai.",
      likes: 6,
      likedByMe: false,
      isPinned: false,
      isMine: true
    }
  ],
  activityStats: [
    { label: "Catatan mood", value: "12", helper: "bulan ini", accentColor: colors.pink },
    { label: "Rata-rata Mood", value: "3.8", helper: "stabil naik", accentColor: colors.mint },
    { label: "Konten Dibaca", value: "9", helper: "artikel/video", accentColor: colors.lavender },
    { label: "Dukungan", value: "24", helper: "interaksi komunitas", accentColor: colors.peach }
  ],
  schools: []
};

const todaySeed = [
  ["Sen", "17 Jun", 2, "Hari cukup stabil.", 6, 4],
  ["Sel", "18 Jun", 3, "Lebih fokus setelah olahraga.", 7, 3],
  ["Rab", "19 Jun", 1, "Tugas menumpuk.", 4, 7],
  ["Kam", "20 Jun", 3, "Bisa bicara dengan teman.", 7, 4],
  ["Jum", "21 Jun", 4, "Presentasi berjalan lancar.", 8, 2],
  ["Sab", "22 Jun", 2, "Istirahat di rumah.", 6, 3],
  ["Min", "23 Jun", 3, "Siap mulai minggu baru.", 7, 3]
];

fallbackData.moodEntries = todaySeed.map(([dayName, dateLabel, moodIndex, note, energy, stress], index) => ({
  id: index + 1,
  entryDate: `2026-06-${17 + index}`,
  dayName,
  dateLabel,
  mood: fallbackData.moodOptions[moodIndex],
  note,
  energy,
  stress
}));

fallbackData.screeningResults = [fallbackData.latestScreening];

export function createEmptyUserData(profile = {}) {
  const data = cloneData(fallbackData);
  const emptyProfile = {
    id: 0,
    name: "",
    email: "",
    school: "Sekolah belum ditentukan",
    level: "",
    initial: "M",
    streakDays: 0,
    joinedLabel: "",
    canTakeScreening: true
  };
  const mergedProfile = { ...emptyProfile, ...profile };

  data.profile = {
    ...mergedProfile,
    initial: mergedProfile.initial || mergedProfile.name.slice(0, 1).toUpperCase() || "M",
    streakDays: Number(mergedProfile.streakDays || 0),
    canTakeScreening: mergedProfile.canTakeScreening == null ? true : mergedProfile.canTakeScreening
  };
  data.moodEntries = [];
  data.riskAlerts = [];
  data.latestScreening = null;
  data.screeningResults = [];
  data.recommendations = [];
  data.communityPosts = [];
  data.activityStats = cloneData(emptyActivityStats);

  return data;
}
