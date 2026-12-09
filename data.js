/**
 * ============================================================================
 * DATA PORTOFOLIO FABIO GUSMAN
 * ============================================================================
 * Panduan Edit Cepat (tanpa menyentuh kode HTML/CSS):
 * 1. Untuk ganti foto profil:
 *    Taruh foto di folder `assets/` lalu isi `photo: 'assets/nama-foto.jpg'`.
 * 2. Untuk tambah foto hasil proyek:
 *    Taruh foto di folder `assets/projects/` lalu masukkan ke `photos: [...]`.
 * 3. Untuk tambah link GitHub profil atau tiap proyek:
 *    Isi bagian `github` di `profile` dan `githubUrl` di masing-masing proyek.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Fabio Gusman',
    initials: 'FG',
    headline: 'Web Developer, UI/UX Designer & AI/Mobile Builder',
    badge: 'Information Systems • Universitas Cakrawala',
    location: 'Bekasi, Indonesia',
    university: 'Universitas Cakrawala',
    major: 'Information Systems',
    gpa: '3.63',
    gpaMax: '4.00',
    phone: '089509689143',
    whatsapp: '6289509689143',
    email: 'gusman765.765@gmail.com',
    linkedin: 'https://www.linkedin.com/in/fabiofirdaus',
    linkedinLabel: 'linkedin.com/in/fabiofirdaus',
    // Isi link profil GitHub kamu di bawah ini, contoh: 'https://github.com/FabioGusman'
    github: '',
    githubLabel: 'github.com/FabioGusman',
    cvFile: 'assets/Fabio-Gusman-CV.pdf',
    // Taruh foto profil di folder assets/ lalu isi di sini, contoh: 'assets/foto-fabio.jpg'
    photo: '',
    heroSummary:
      'Mahasiswa aktif Program Studi Information Systems di Universitas Cakrawala yang berfokus pada pengembangan aplikasi web modern, desain antarmuka UI/UX, manajemen database, serta implementasi AI berbasis RAG.',
    aboutLead:
      'Mahasiswa aktif Program Studi Information Systems di Universitas Cakrawala dengan minat dan kemampuan di bidang Web Development, UI/UX Design, dan Database Management.',
    aboutBody:
      'Memiliki pengalaman dalam mengembangkan aplikasi berbasis web menggunakan HTML, CSS, React, Node.js, dan Express, serta mengelola database menggunakan MySQL dan Prisma ORM. Selain itu, terbiasa merancang antarmuka aplikasi menggunakan Figma, membangun aplikasi mobile dengan Flutter, serta mengembangkan sistem AI berbasis RAG dan Semantic Search. Memiliki kemauan belajar yang tinggi, teliti, adaptif terhadap teknologi baru, serta mampu bekerja secara mandiri maupun dalam tim.',
  },

  skills: [
    {
      icon: 'code',
      title: 'Web & Backend Development',
      description: 'Pengembangan antarmuka web responsif hingga arsitektur REST API dan logika server.',
      items: ['HTML & CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'PHP', 'Python & Flask'],
    },
    {
      icon: 'layers',
      title: 'Mobile & UI/UX Design',
      description: 'Perancangan user flow, wireframe, prototipe interaktif, serta aplikasi mobile.',
      items: ['Flutter', 'Dart', 'Figma', 'Wireframing', 'Prototyping', 'User Flow'],
    },
    {
      icon: 'database',
      title: 'Database & Engineering Tools',
      description: 'Perancangan ERD, pengelolaan skema relasional, version control, dan pengujian API.',
      items: ['MySQL', 'PostgreSQL', 'SQLite', 'Prisma ORM', 'Git & GitHub', 'Postman'],
    },
    {
      icon: 'sparkles',
      title: 'AI & Data Processing',
      description: 'Pembangunan sistem Retrieval-Augmented Generation, pencarian semantik, dan guardrails LLM.',
      items: ['RAG', 'Semantic Search', 'Sentence Transformers', 'Vector Similarity Search', 'Anthropic Claude API', 'Pandas & NumPy'],
    },
  ],

  projects: [
    {
      id: 'vibevoyage-ai',
      title: 'VibeVoyage AI – Sistem Rekomendasi Wisata & Kuliner Berbasis AI',
      category: 'AI & Data',
      period: 'May 2026 – Jun 2026',
      role: 'Proyek Mandiri',
      summary:
        'Aplikasi rekomendasi wisata dan kuliner berbasis Artificial Intelligence dengan pendekatan Retrieval-Augmented Generation (RAG), Semantic Search, dan mekanisme keamanan Guardrails.',
      highlights: [
        'Mengimplementasikan Semantic Search menggunakan Sentence Transformers dan Vector Similarity Search untuk mengambil informasi wisata dan kuliner yang relevan.',
        'Mengintegrasikan Anthropic Claude API sebagai Large Language Model (LLM) untuk menghasilkan rekomendasi dan itinerary dalam format JSON terstruktur.',
        'Menerapkan mekanisme keamanan (Guardrails) termasuk perlindungan data pribadi dan validasi jawaban untuk mengurangi risiko halusinasi AI.',
        'Membangun aplikasi web menggunakan Python dan Flask dengan fitur registrasi, login, serta antarmuka rekomendasi interaktif.',
      ],
      tags: ['Python', 'Flask', 'RAG', 'Sentence Transformers', 'Vector Search', 'Claude API', 'Pandas', 'NumPy', 'SQLite'],
      // Isi link repository GitHub proyek ini jika sudah diupload ke GitHub:
      // Contoh: githubUrl: 'https://github.com/FabioGusman/vibevoyage-ai',
      githubUrl: '',
      demoUrl: '',
      // Contoh menambahkan foto hasil proyek (taruh file gambar di folder assets/projects/):
      // photos: [
      //   { src: 'assets/projects/vibevoyage-1.png', caption: 'Halaman Utama Rekomendasi' },
      //   { src: 'assets/projects/vibevoyage-2.png', caption: 'Hasil Itinerary JSON' }
      // ],
      photos: [],
    },
    {
      id: 'gymprogress',
      title: 'GymProgress – Workout Progress Tracking Application',
      category: 'Mobile App',
      period: 'May 2026 – Jun 2026',
      role: 'Proyek Mandiri • Mobile App Development',
      summary:
        'Aplikasi mobile berbasis Flutter untuk mencatat, memantau, dan mengevaluasi progres latihan gym pengguna dengan navigasi yang terstruktur dan mudah digunakan.',
      highlights: [
        'Mengembangkan aplikasi mobile untuk mencatat dan memantau progres latihan gym pengguna.',
        'Membangun antarmuka aplikasi yang bersih dan responsif menggunakan Flutter.',
        'Mengimplementasikan fitur pencatatan aktivitas serta perkembangan latihan pengguna.',
        'Merancang tampilan aplikasi agar intuitif dengan struktur navigasi yang jelas.',
      ],
      tags: ['Flutter', 'Dart', 'Mobile UI/UX'],
      githubUrl: '',
      demoUrl: '',
      photos: [],
    },
    {
      id: 'acc-p2p-lending',
      title: 'ACC – Website Platform P2P Lending',
      category: 'Web Development',
      period: 'May 2025 – Jul 2025',
      role: 'Proyek Kelompok • Web Development & Database',
      summary:
        'Website platform Peer-to-Peer (P2P) Lending yang menghubungkan peminjam dan pemberi dana dengan struktur database relasional MySQL berbasis ERD.',
      highlights: [
        'Mengembangkan website platform Peer-to-Peer (P2P) Lending yang menghubungkan peminjam dengan pemberi dana.',
        'Membangun dan mengembangkan website menggunakan PHP, HTML, dan CSS.',
        'Mengelola database menggunakan MySQL melalui XAMPP.',
        'Membantu merancang dan mengimplementasikan struktur database berdasarkan Entity Relationship Diagram (ERD).',
      ],
      tags: ['PHP', 'HTML', 'CSS', 'MySQL', 'XAMPP', 'ERD'],
      githubUrl: '',
      demoUrl: '',
      photos: [],
    },
    {
      id: 'belanjacepat-uiux',
      title: 'BelanjaCepat – E-Commerce Application UI/UX Design',
      category: 'UI/UX Design',
      period: 'Nov 2024 – Jan 2025',
      role: 'Group Project • UI/UX Designer',
      summary:
        'Perancangan antarmuka aplikasi e-commerce yang sederhana dan ramah pengguna mulai dari pencarian produk hingga proses checkout menggunakan Figma.',
      highlights: [
        'Merancang antarmuka aplikasi e-commerce yang simpel dan user-friendly.',
        'Membuat wireframe dan high-fidelity prototype menggunakan Figma.',
        'Menyusun user flow lengkap dari pencarian produk hingga proses checkout.',
        'Berkolaborasi dengan anggota tim selama keseluruhan proses desain aplikasi.',
      ],
      tags: ['Figma', 'Wireframing', 'Prototyping', 'User Flow'],
      githubUrl: '',
      demoUrl: '',
      photos: [],
    },
  ],

  education: [
    {
      period: 'Sep 2024 – Sekarang',
      institution: 'Universitas Cakrawala',
      title: 'Program Studi Information Systems',
      note: 'IPK: 3.63 / 4.00',
    },
    {
      period: 'Jun 2021 – Jul 2024',
      institution: 'MAN 14',
      title: 'Pendidikan Menengah Atas',
      note: '',
    },
  ],

  organizations: [
    {
      period: 'Jun 2023 – Sekarang',
      name: 'Karang Taruna',
      role: 'Anggota',
      note: 'Berpartisipasi aktif dalam kegiatan sosial, koordinasi tim, dan program kepemudaan di lingkungan masyarakat.',
    },
  ],
};
