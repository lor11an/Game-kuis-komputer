'use strict';


const QUESTION_BANK = [

 {
    level: 1, id: 1, isBoss: false,
    category: "PROGRAMMING",
    question: "Apa kepanjangan dari 'OOP' dalam pengembangan perangkat lunak?",
    options: ["Object-Oriented Programming", "Online Output Protocol", "Object Output Processing", "Optimized Operation Program"],
    answer: 0
  },
  {
    level: 1, id: 2, isBoss: false,
    category: "PROGRAMMING",
    question: "Struktur data mana yang beroperasi dengan prinsip LIFO (Last In, First Out)?",
    options: ["Queue (Antrean)", "Stack (Tumpukan)", "Linked List", "Tree (Pohon)"],
    answer: 1
  },
  {
    level: 1, id: 3, isBoss: false,
    category: "PROGRAMMING",
    question: "Apa kompleksitas waktu (time complexity) dari algoritma binary search?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: 2
  },
  {
    level: 1, id: 4, isBoss: false,
    category: "PROGRAMMING",
    question: "Dalam Python, kata kunci mana yang digunakan untuk mendefinisikan sebuah fungsi?",
    options: ["function", "func", "def", "define"],
    answer: 2
  },
  {
    level: 1, id: 5, isBoss: false,
    category: "PROGRAMMING",
    question: "Apa kepanjangan dari 'API'?",
    options: ["Application Programming Interface", "Automated Process Integration", "Applied Protocol Index", "Async Process Instruction"],
    answer: 0
  },
  {
    level: 1, id: 6, isBoss: false,
    category: "PROGRAMMING",
    question: "Simbol mana yang digunakan untuk komentar satu baris (single-line) di JavaScript?",
    options: ["#", "//", "/* */", "--"],
    answer: 1
  },
  {
    level: 1, id: 7, isBoss: false,
    category: "PROGRAMMING",
    question: "Apa yang dimaksud dengan 'variabel' dalam pemrograman?",
    options: ["Sebuah nilai konstanta yang tetap", "Sebuah lokasi penyimpanan di memori yang memiliki nama", "Sebuah tipe struktur perulangan (loop)", "Sebuah operator matematika"],
    answer: 1
  },
  {
    level: 1, id: 8, isBoss: false,
    category: "PROGRAMMING",
    question: "Paradigma pemrograman mana yang memperlakukan fungsi sebagai 'first-class citizens'?",
    options: ["Prosedural", "Berorientasi Objek (OOP)", "Fungsional", "Deklaratif"],
    answer: 2
  },
  {
    level: 1, id: 9, isBoss: false,
    category: "PROGRAMMING",
    question: "Apa yang dimaksud dengan 'rekursi' dalam pemrograman?",
    options: ["Perulangan yang berjalan selamanya", "Sebuah fungsi yang memanggil dirinya sendiri", "Sebuah kelas yang mewarisi sifat dari kelas lain", "Membalikkan urutan sebuah array"],
    answer: 1
  },
  {
    level: 1, id: 10, isBoss: true,
    category: "PROGRAMMING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Apa hasil dari perkalian eksponen `2 ** 10` di Python? (** adalah operator pangkat)",
    options: ["20", "1024", "512", "2048"],
    answer: 1,
    bossName: "SYNTAX.EXE"
  },

  // ──────── LEVEL 2: Hardware & Computer Architecture ────
  {
    level: 2, id: 11, isBoss: false,
    category: "HARDWARE",
    question: "Apa kepanjangan dari 'CPU'?",
    options: ["Central Processing Unit", "Core Power Unit", "Computed Protocol Utility", "Central Power Upload"],
    answer: 0
  },
  {
    level: 2, id: 12, isBoss: false,
    category: "HARDWARE",
    question: "Jenis memori mana yang bersifat volatile (sementara) dan datanya hilang saat aliran listrik terputus?",
    options: ["SSD", "HDD", "ROM", "RAM"],
    answer: 3
  },
  {
    level: 2, id: 13, isBoss: false,
    category: "HARDWARE",
    question: "Apa fungsi utama dari GPU?",
    options: ["Menyimpan file dalam jangka panjang", "Menangani paket jaringan", "Memproses data grafis dan komputasi paralel", "Mengatur pasokan daya listrik"],
    answer: 2
  },
  {
    level: 2, id: 14, isBoss: false,
    category: "HARDWARE",
    question: "Apa kepanjangan dari 'BIOS'?",
    options: ["Binary Input/Output System", "Basic Input/Output System", "Base Integrated Operating Software", "Built-In Operating Sequence"],
    answer: 1
  },
  {
    level: 2, id: 15, isBoss: false,
    category: "HARDWARE",
    question: "Teknologi penyimpanan mana yang menawarkan kecepatan baca/tulis lebih cepat: HDD atau SSD?",
    options: ["HDD", "SSD", "Keduanya sama saja", "Tergantung pada sistem operasi"],
    answer: 1
  },
  {
    level: 2, id: 16, isBoss: false,
    category: "HARDWARE",
    question: "Apa tujuan utama dari adanya cache CPU?",
    options: ["Penyimpanan cadangan untuk file", "Mempercepat akses ke data yang sering digunakan", "Menghubungkan komputer ke internet", "Mendinginkan prosesor"],
    answer: 1
  },
  {
    level: 2, id: 17, isBoss: false,
    category: "HARDWARE",
    question: "Apa kepanjangan dari 'USB'?",
    options: ["Unified Serial Bus", "Universal System Bridge", "Universal Serial Bus", "Unified System Byte"],
    answer: 2
  },
  {
    level: 2, id: 18, isBoss: false,
    category: "HARDWARE",
    question: "Di dalam sebuah komputer, apa peran utama dari motherboard?",
    options: ["Menghasilkan aliran listrik untuk semua komponen", "Menyimpan sistem operasi", "Menghubungkan semua komponen perangkat keras menjadi satu", "Memproses semua grafis"],
    answer: 2
  },
  {
    level: 2, id: 19, isBoss: false,
    category: "HARDWARE",
    question: "Ada berapa bit dalam 1 byte?",
    options: ["4", "16", "8", "32"],
    answer: 2
  },
  {
    level: 2, id: 20, isBoss: true,
    category: "HARDWARE — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Sebuah CPU spesifikasinya tertulis '4 cores, 8 threads.' Teknologi apa yang memungkinkan satu core fisik menangani 2 thread secara bersamaan?",
    options: ["Overclocking", "Hyper-Threading (SMT)", "Turbo Boost", "Cache Prefetching"],
    answer: 1,
    bossName: "BIOS.ROM"
  },

  // ──────── LEVEL 3: Networking ──────────────────────────
  {
    level: 3, id: 21, isBoss: false,
    category: "NETWORKING",
    question: "Apa kepanjangan dari 'IP' pada istilah alamat IP (IP address)?",
    options: ["Internal Protocol", "Internet Protocol", "Interface Point", "Integrated Path"],
    answer: 1
  },
  {
    level: 3, id: 22, isBoss: false,
    category: "NETWORKING",
    question: "Protokol mana yang digunakan untuk mengirim email?",
    options: ["FTP", "HTTP", "SMTP", "SSH"],
    answer: 2
  },
  {
    level: 3, id: 23, isBoss: false,
    category: "NETWORKING",
    question: "Apa kepanjangan dari 'DNS'?",
    options: ["Dynamic Network System", "Domain Name System", "Direct Node Server", "Digital Network Service"],
    answer: 1
  },
  {
    level: 3, id: 24, isBoss: false,
    category: "NETWORKING",
    question: "Lapisan (layer) mana pada model OSI yang menangani komunikasi end-to-end (TCP/UDP)?",
    options: ["Network Layer", "Session Layer", "Transport Layer", "Application Layer"],
    answer: 2
  },
  {
    level: 3, id: 25, isBoss: false,
    category: "NETWORKING",
    question: "Berapa jumlah maksimal alamat IP yang tersedia pada protokol IPv4?",
    options: ["Sekitar 4,3 miliar", "Sekitar 4,3 juta", "Tidak terbatas", "Sekitar 65.000"],
    answer: 0
  },
  {
    level: 3, id: 26, isBoss: false,
    category: "NETWORKING",
    question: "Apa fungsi utama dari sebuah 'router' dalam jaringan?",
    options: ["Menyaring email spam", "Menghubungkan perangkat secara lokal menggunakan kabel", "Meneruskan paket data antar jaringan yang berbeda", "Mengenkripsi semua data yang dikirim"],
    answer: 2
  },
  {
    level: 3, id: 27, isBoss: false,
    category: "NETWORKING",
    question: "Port berapa yang digunakan oleh HTTPS secara default?",
    options: ["80", "21", "25", "443"],
    answer: 3
  },
  {
    level: 3, id: 28, isBoss: false,
    category: "NETWORKING",
    question: "Digunakan untuk apa 'subnet mask' dalam jaringan?",
    options: ["Mengenkripsi lalu lintas jaringan", "Membagi alamat IP menjadi bagian jaringan (network) dan bagian host", "Mempercepat proses pencarian DNS", "Mengelola aturan firewall"],
    answer: 1
  },
  {
    level: 3, id: 29, isBoss: false,
    category: "NETWORKING",
    question: "Apa kepanjangan dari 'VPN'?",
    options: ["Virtual Private Network", "Very Protected Node", "Virtual Public Network", "Verified Protocol Network"],
    answer: 0
  },
  {
    level: 3, id: 30, isBoss: true,
    category: "NETWORKING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Dalam TCP/IP, urutan pesan apa yang digunakan pada proses 'three-way handshake' untuk membuat koneksi?",
    options: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "REQ → RES → CON", "INIT → CONFIRM → DONE"],
    answer: 1,
    bossName: "PACKET.DAT"
  },

  // ──────── LEVEL 4: Cybersecurity ───────────────────────
  {
    level: 4, id: 31, isBoss: false,
    category: "CYBERSECURITY",
    question: "Jenis malware apa yang mengunci/mengenkripsi file korban lalu meminta tebusan uang untuk membukanya kembali?",
    options: ["Spyware", "Adware", "Ransomware", "Rootkit"],
    answer: 2
  },
  {
    level: 4, id: 32, isBoss: false,
    category: "CYBERSECURITY",
    question: "Target apa yang diincar dalam serangan 'SQL Injection'?",
    options: ["Kernel sistem operasi", "Query database melalui input dari pengguna", "Perangkat keras jaringan", "Kunci enkripsi"],
    answer: 1
  },
  {
    level: 4, id: 33, isBoss: false,
    category: "CYBERSECURITY",
    question: "Apa yang dimaksud dengan kejahatan 'phishing'?",
    options: ["Uji coba kecepatan jaringan", "Mencuri informasi sensitif (seperti password) melalui komunikasi tipuan", "Menebak password secara paksa (brute-forcing)", "Memindai port jaringan yang terbuka"],
    answer: 1
  },
  {
    level: 4, id: 34, isBoss: false,
    category: "CYBERSECURITY",
    question: "Kelebihan apa yang diberikan oleh 'HTTPS' jika dibandingkan dengan HTTP biasa?",
    options: ["Kecepatan memuat halaman web yang lebih cepat", "Akses situs web secara offline", "Komunikasi data yang mengenkripsi data dan terautentikasi", "Kompresi file otomatis"],
    answer: 2
  },
  {
    level: 4, id: 35, isBoss: false,
    category: "CYBERSECURITY",
    question: "Apa yang dimaksud dengan 'two-factor authentication' (2FA)?",
    options: ["Menggunakan dua password yang berbeda", "Memverifikasi identitas pengguna dengan dua metode terpisah", "Mengenkripsi data sebanyak dua kali", "Masuk akun menggunakan dua perangkat sekaligus"],
    answer: 1
  },
  {
    level: 4, id: 36, isBoss: false,
    category: "CYBERSECURITY",
    question: "Istilah 'zero-day vulnerability' merujuk pada kondisi:",
    options: ["Celah keamanan yang berhasil diperbaiki dalam waktu nol hari", "Celah keamanan yang belum diketahui oleh pembuat software dan belum ada perbaikannya", "Server yang memiliki waktu aktif (uptime) nol hari", "Lingkungan pengujian yang tidak berisi data sama sekali"],
    answer: 1
  },
  {
    level: 4, id: 37, isBoss: false,
    category: "CYBERSECURITY",
    question: "Untuk apa 'firewall' digunakan?",
    options: ["Mendinginkan ruang server", "Memantau dan menyaring lalu lintas jaringan berdasarkan aturan tertentu", "Mengenkripsi hard drive komputer", "Kompresi ukuran file untuk penyimpanan"],
    answer: 1
  },
  {
    level: 4, id: 38, isBoss: false,
    category: "CYBERSECURITY",
    question: "Algoritma hashing mana yang saat ini dianggap RUSAK dan tidak aman lagi untuk menyimpan password?",
    options: ["bcrypt", "Argon2", "SHA-256", "MD5"],
    answer: 3
  },
  {
    level: 4, id: 39, isBoss: false,
    category: "CYBERSECURITY",
    question: "Apa yang dimaksud dengan serangan 'DDoS'?",
    options: ["Menghapus file secara paksa dari server", "Membanjiri dan melumpuhkan layanan menggunakan trafik dari banyak sumber sekaligus", "Menyadap pesan pribadi", "Memasang pintu belakang (backdoor) rahasia"],
    answer: 1
  },
  {
    level: 4, id: 40, isBoss: true,
    category: "CYBERSECURITY — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Dalam kriptografi, apa yang digunakan oleh sistem enkripsi asimetris (asymmetric encryption) untuk mengunci dan membuka data?",
    options: ["Satu kunci yang sama untuk kedua proses", "Dua komputer yang terpisah secara fisik", "Kunci publik untuk mengenkripsi dan kunci privat untuk mendekripsi", "Sebuah frasa sandi (password) bersama"],
    answer: 2,
    bossName: "ZERO_DAY.EXE"
  },

  // ──────── LEVEL 5: Artificial Intelligence ─────────────
  {
    level: 5, id: 41, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Machine learning merupakan bagian (subset) dari ilmu apa?",
    options: ["Komputasi Kuantum (Quantum Computing)", "Kecerdasan Buatan (Artificial Intelligence)", "Data Engineering", "Blockchain"],
    answer: 1
  },
  {
    level: 5, id: 42, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Jenis jaringan saraf (neural network) mana yang paling sering digunakan untuk pengenalan gambar?",
    options: ["RNN (Recurrent Neural Network)", "CNN (Convolutional Neural Network)", "GAN (Generative Adversarial Network)", "Transformer"],
    answer: 1
  },
  {
    level: 5, id: 43, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Dalam supervised learning, apa yang paling Anda butuhkan untuk melatih sebuah model?",
    options: ["Hanya data uji (test data) tanpa label sama sekali", "Data pelatihan berlabel yang memiliki pasangan input-output", "Kumpulan data acak yang tidak berlabel", "Hanya sebuah model yang sudah terlatih sebelumnya"],
    answer: 1
  },
  {
    level: 5, id: 44, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Apa yang dimaksud dengan kondisi 'overfitting' pada model machine learning?",
    options: ["Model memiliki parameter yang terlalu sedikit", "Model bekerja sangat baik pada data latihan tetapi buruk pada data baru", "Model membutuhkan waktu latih yang terlalu lambat", "Model mengabaikan semua data latihan"],
    answer: 1
  },
  {
    level: 5, id: 45, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Apa kepanjangan dari 'NLP' dalam dunia AI?",
    options: ["Neural Learning Protocol", "Network Layer Processing", "Natural Language Processing", "Non-Linear Programming"],
    answer: 2
  },
  {
    level: 5, id: 46, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Apa yang dimaksud dengan 'Large Language Model' (LLM)?",
    options: ["Sebuah database yang menampung file teks berukuran besar", "Model deep learning yang dilatih dengan data teks masif untuk memahami dan menghasilkan bahasa", "Sebuah compiler untuk bahasa pemrograman baru", "Sebuah router jaringan berkecepatan tinggi"],
    answer: 1
  },
  {
    level: 5, id: 47, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Algoritma mana yang digunakan dalam reinforcement learning untuk menentukan aksi yang paling optimal?",
    options: ["K-Means Clustering", "Linear Regression", "Q-Learning", "Principal Component Analysis"],
    answer: 2
  },
  {
    level: 5, id: 48, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Apa kepanjangan dari 'GAN'?",
    options: ["General Algorithm Node", "Generative Adversarial Network", "Graph Attention Network", "Gradient Accumulation Node"],
    answer: 1
  },
  {
    level: 5, id: 49, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Arsitektur dasar yang digunakan di balik model-model besar seperti GPT dan BERT disebut:",
    options: ["Recurrent Network", "Convolutional Network", "Transformer", "Autoencoder"],
    answer: 2
  },
  {
    level: 5, id: 50, isBoss: true,
    category: "AI — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Di dalam jaringan saraf (neural network), apa peran utama dari 'activation function'?",
    options: ["Memuat dataset pelatihan ke dalam sistem", "Memasukkan sifat non-linearitas agar jaringan bisa mempelajari pola yang rumit", "Mengacak urutan data pelatihan", "Hanya menghitung hasil prediksi akhir saja"],
    answer: 1,
    bossName: "NEURAL.CORE"
  },

  // ──────── LEVEL 6: Operating Systems ───────────────────
  {
    level: 6, id: 51, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa yang dimaksud dengan 'kernel' pada sistem operasi?",
    options: ["Antarmuka tampilan pengguna (user interface)", "Bagian inti yang mengelola perangkat keras dan proses sistem", "Aplikasi pengelola file (file manager)", "Driver untuk perangkat jaringan"],
    answer: 1
  },
  {
    level: 6, id: 52, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Perintah mana di Linux yang digunakan untuk melihat daftar file di dalam suatu direktori?",
    options: ["dir", "ls", "list", "show"],
    answer: 1
  },
  {
    level: 6, id: 53, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa fungsi dari 'process scheduler' pada sistem operasi?",
    options: ["Melakukan defrag pada penyimpanan disk", "Menentukan proses mana yang mendapatkan jatah waktu CPU dan kapan waktunya", "Mengelola koneksi jaringan", "Memperbarui driver sistem"],
    answer: 1
  },
  {
    level: 6, id: 54, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa yang dimaksud dengan 'virtual memory'?",
    options: ["Memori yang hanya ada di dalam mesin virtual (virtual machine)", "Pemanfaatan ruang penyimpanan disk sebagai ekstensi atau tambahan untuk RAM", "Jenis RAM baru tanpa menggunakan chip fisik", "Penyimpanan memori berbasis cloud"],
    answer: 1
  },
  {
    level: 6, id: 55, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Pada hak akses file di Linux, izin apa yang diberikan oleh perintah 'chmod 777'?",
    options: ["Hanya izin baca (read-only) untuk semua orang", "Izin baca, tulis, dan eksekusi (read/write/execute) untuk pemilik, grup, dan pengguna lain", "Akses khusus untuk administrator saja", "Izin eksekusi program hanya untuk root"],
    answer: 1
  },
  {
    level: 6, id: 56, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa yang dimaksud dengan 'deadlock' dalam sistem operasi?",
    options: ["Kondisi saat sistem melakukan proses boot terlalu lambat", "Kondisi saat dua proses atau lebih saling menunggu satu sama lain tanpa batas waktu yang jelas", "Sektor boot sistem yang mengalami kerusakan data", "Kondisi saat ruang penyimpanan disk penuh"],
    answer: 1
  },
  {
    level: 6, id: 57, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Utilitas bawaan Windows mana yang dapat menampilkan proses yang sedang berjalan serta penggunaan sumber daya sistem?",
    options: ["File Explorer", "Task Manager", "Registry Editor", "Disk Manager"],
    answer: 1
  },
  {
    level: 6, id: 58, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa yang didefinisikan oleh standar 'POSIX'?",
    options: ["Standar untuk rendering grafis", "Standar antarmuka sistem operasi portabel untuk sistem berbasis Unix-like", "Sebuah distribusi Linux yang spesifik", "Sebuah protokol untuk perutean jaringan"],
    answer: 1
  },
  {
    level: 6, id: 59, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Apa perbedaan mendasar antara 'process' dan 'thread'?",
    options: ["Keduanya adalah hal yang sama", "Process adalah program independen yang berjalan; thread adalah unit eksekusi ringan di dalam suatu process", "Thread berjalan pada CPU yang terpisah secara fisik", "Process berjalan jauh lebih cepat daripada thread"],
    answer: 1
  },
  {
    level: 6, id: 60, isBoss: true,
    category: "OPERATING SYSTEMS — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Di Linux, perintah apa yang Anda gunakan untuk melihat manual atau dokumentasi dari perintah lainnya?",
    options: ["help", "info", "man", "doc"],
    answer: 2,
    bossName: "KERNEL.SYS"
  },

  // ──────── LEVEL 7: Databases ───────────────────────────
  {
    level: 7, id: 61, isBoss: false,
    category: "DATABASES",
    question: "Apa kepanjangan dari 'SQL'?",
    options: ["Structured Query Language", "Simple Query Logic", "System Queue Link", "Sequential Query Library"],
    answer: 0
  },
  {
    level: 7, id: 62, isBoss: false,
    category: "DATABASES",
    question: "Klausa SQL mana yang digunakan untuk menyaring baris data (filter)?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
    answer: 2
  },
  {
    level: 7, id: 63, isBoss: false,
    category: "DATABASES",
    question: "Apa yang dimaksud dengan 'primary key' dalam database relasional?",
    options: ["Tabel yang dianggap paling penting dalam database", "Pengidentifikasi unik (unik) untuk setiap baris data di dalam tabel", "Kolom urutan pertama yang ada di tabel", "Sebuah kolom data yang dienkripsi rahasia"],
    answer: 1
  },
  {
    level: 7, id: 64, isBoss: false,
    category: "DATABASES",
    question: "Jenis database apa yang menyimpan data dalam format seperti key-value, dokumen, atau grafik?",
    options: ["Database Relasional", "Database NoSQL", "Database SQL", "Database Flat-file"],
    answer: 1
  },
  {
    level: 7, id: 65, isBoss: false,
    category: "DATABASES",
    question: "Apa yang dimaksud dengan 'normalisasi' database?",
    options: ["Proses mencadangkan (backup) seluruh isi database", "Mengubah seluruh teks data menjadi huruf kecil semua", "Mengorganisasi data untuk mengurangi redundansi (duplikasi) dan meningkatkan integritas data", "Mengenkripsi file-file database agar aman"],
    answer: 2
  },
  {
    level: 7, id: 66, isBoss: false,
    category: "DATABASES",
    question: "Apa kegunaan utama dari 'INDEX' di dalam database?",
    options: ["Menghapus baris data yang terduplikasi secara otomatis", "Mempercepat pencarian data dengan membuat struktur pencarian khusus", "Mengenkripsi kolom-kolom yang ada di tabel", "Mengompresi ukuran tabel yang terlalu besar"],
    answer: 1
  },
  {
    level: 7, id: 67, isBoss: false,
    category: "DATABASES",
    question: "Mana di antara pilihan berikut yang merupakan database NoSQL populer?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle DB"],
    answer: 2
  },
  {
    level: 7, id: 68, isBoss: false,
    category: "DATABASES",
    question: "Apa kepanjangan dari konsep 'ACID' dalam transaksi database?",
    options: ["Access, Control, Integrity, Durability", "Atomicity, Consistency, Isolation, Durability", "Automated, Cascading, Indexed, Data", "Async, Concurrent, Integrated, Dynamic"],
    answer: 1
  },
  {
    level: 7, id: 69, isBoss: false,
    category: "DATABASES",
    question: "Apa fungsi utama dari perintah 'JOIN' di SQL?",
    options: ["Menggabungkan dua file database yang berbeda menjadi satu file", "Menggabungkan baris data dari dua tabel atau lebih berdasarkan kolom yang saling berelasi", "Menambahkan kolom baru ke dalam sebuah tabel", "Menghubungkan aplikasi ke server database jarak jauh"],
    answer: 1
  },
  {
    level: 7, id: 70, isBoss: true,
    category: "DATABASES — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Perintah SQL mana yang digunakan untuk mengambil nilai unik dari suatu kolom dan menghilangkan hasil yang duplikat?",
    options: ["UNIQUE", "DISTINCT", "FILTER", "GROUP ONLY"],
    answer: 1,
    bossName: "QUERY.EXE"
  },

  // ──────── LEVEL 8: Web Development ─────────────────────
  {
    level: 8, id: 71, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa kepanjangan dari 'HTML'?",
    options: ["HyperText Markup Language", "High Text Machine Language", "Hybrid Transfer Markup Logic", "HyperText Management Link"],
    answer: 0
  },
  {
    level: 8, id: 72, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Dalam properti CSS, apa yang diatur oleh perintah 'z-index'?",
    options: ["Ukuran font (font size) dari suatu elemen web", "Urutan tumpukan elemen yang posisinya saling tumpang tindih", "Tingkat perbesaran (zoom level) pada browser", "Posisi elemen berdasarkan sumbu X (horizontal)"],
    answer: 1
  },
  {
    level: 8, id: 73, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa tujuan utama dari penggunaan API 'fetch()' pada JavaScript?",
    options: ["Memuat file gaya CSS eksternal ke halaman web", "Membuat permintaan HTTP dan menangani respons secara asinkron (asynchronous)", "Melakukan render template kode HTML", "Mengambil file langsung dari penyimpanan lokal komputer"],
    answer: 1
  },
  {
    level: 8, id: 74, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa kepanjangan dari 'REST' pada istilah RESTful API?",
    options: ["Remote Execution State Transfer", "Representational State Transfer", "Reliable Endpoint Service Technology", "Recursive Entity State Transmission"],
    answer: 1
  },
  {
    level: 8, id: 75, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Metode HTTP mana yang paling tepat digunakan untuk memperbarui (UPDATE) data yang sudah ada?",
    options: ["GET", "POST", "DELETE", "PUT"],
    answer: 3
  },
  {
    level: 8, id: 76, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa yang dimaksud dengan 'Box Model' di CSS?",
    options: ["Sebuah teknik pembuatan grafis rendering 3D di web", "Model tata letak yang menentukan area konten, padding, border, dan margin suatu elemen", "Struktur manipulasi DOM pada JavaScript", "Sebuah sistem tata letak grid otomatis"],
    answer: 1
  },
  {
    level: 8, id: 77, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa kepanjangan dari 'SPA' dalam pengembangan web?",
    options: ["Server-Performed Application", "Single Page Application", "Static Page Architecture", "Scalable Public API"],
    answer: 1
  },
  {
    level: 8, id: 78, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Apa yang dimaksud dengan 'CORS' dalam dunia pengembangan web?",
    options: ["Sebuah pustaka (library) khusus untuk animasi CSS", "Cross-Origin Resource Sharing — mekanisme keamanan untuk mengatur permintaan data antar domain berbeda", "Sebuah algoritma khusus untuk kompresi data web", "Sebuah protokol perutean untuk aplikasi berbasis web"],
    answer: 1
  },
  {
    level: 8, id: 79, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Framework atau pustaka (library) JavaScript mana yang dibuat oleh Facebook?",
    options: ["Vue.js", "Angular", "Svelte", "React"],
    answer: 3
  },
  {
    level: 8, id: 80, isBoss: true,
    category: "WEB DEVELOPMENT — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Di JavaScript, apa perbedaan utama antara operator `==` dan `===`?",
    options: ["Keduanya berfungsi sama persis", "`==` hanya memeriksa kecocokan nilai (dengan konversi tipe data otomatis); `===` memeriksa nilai DAN tipe datanya sekaligus", "`===` memiliki performa eksekusi yang lebih cepat", "`==` hanya bisa digunakan untuk angka; `===` khusus untuk teks/string"],
    answer: 1,
    bossName: "DOM.GHOST"
  },

  // ──────── LEVEL 9: Cloud Computing ─────────────────────
  {
    level: 9, id: 81, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Apa kepanjangan dari 'SaaS'?",
    options: ["Software as a Service", "System as a Server", "Storage and a Service", "Secure Application Suite"],
    answer: 0
  },
  {
    level: 9, id: 82, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Mana di antara pilihan berikut yang merupakan penyedia layanan cloud (cloud provider) besar?",
    options: ["Oracle Linux", "Ubuntu Server", "AWS (Amazon Web Services)", "VMware Fusion"],
    answer: 2
  },
  {
    level: 9, id: 83, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Apa yang dimaksud dengan 'containerization' dalam cloud computing?",
    options: ["Mengirim server fisik menggunakan kontainer pengiriman logam", "Mengemas aplikasi beserta seluruh dependensinya ke dalam unit mandiri yang terisolasi dan portabel", "Mengenkripsi seluruh data cloud yang sedang tidak aktif", "Membagi satu database ke beberapa server fisik yang berbeda"],
    answer: 1
  },
  {
    level: 9, id: 84, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Untuk apa teknologi 'Kubernetes' digunakan?",
    options: ["Menulis kode program untuk backend API", "Mengatur, mengorkestrasi, dan mengelola aplikasi berbasis kontainer dalam skala besar", "Merancang skema visual untuk database", "Membangun tampilan antarmuka (frontend) pengguna"],
    answer: 1
  },
  {
    level: 9, id: 85, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Layanan apa yang disediakan oleh model 'IaaS' kepada penggunanya?",
    options: ["Hanya menyediakan lapisan aplikasi siap pakai saja", "Infrastruktur komputasi virtual yang dapat diakses melalui internet", "Perangkat lunak siap pakai dengan sistem langganan bulanan", "Platform siap pakai yang dikelola penuh untuk deployment aplikasi"],
    answer: 1
  },
  {
    level: 9, id: 86, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Apa yang dimaksud dengan konsep 'serverless computing'?",
    options: ["Menjalankan kode program tanpa membutuhkan koneksi internet sama sekali", "Model di mana penyedia cloud mengelola server penuh; developer hanya perlu mengunggah fungsi kode mereka saja", "Komputer server yang dirancang tanpa menggunakan hard drive fisik", "Sebuah bentuk model komputasi peer-to-peer"],
    answer: 1
  },
  {
    level: 9, id: 87, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Apa keuntungan utama dari fitur 'auto-scaling' di cloud?",
    options: ["Hanya bertujuan untuk memotong biaya tagihan penyedia cloud", "Menyesuaikan kapasitas sumber daya secara otomatis naik atau turun sesuai dengan tingkat permintaan trafik", "Menghilangkan kebutuhan untuk melakukan pembaruan (update) perangkat lunak", "Membuat semua layanan cloud menjadi gratis saat sepi trafik"],
    answer: 1
  },
  {
    level: 9, id: 88, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Apa kepanjangan dari 'CDN'?",
    options: ["Cloud Data Node", "Content Delivery Network", "Central Domain Name", "Compressed Data Network"],
    answer: 1
  },
  {
    level: 9, id: 89, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Perusahaan mana yang menciptakan Docker, platform kontainerisasi yang sangat populer?",
    options: ["Google", "Microsoft", "Docker Inc.", "Amazon"],
    answer: 2
  },
  {
    level: 9, id: 90, isBoss: true,
    category: "CLOUD COMPUTING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Dalam arsitektur cloud, apa perbedaan mendasar antara 'horizontal scaling' dan 'vertical scaling'?",
    options: ["Horizontal = meningkatkan kekuatan spesifikasi hardware; Vertical = menambah jumlah unit server", "Horizontal = menambah jumlah instance/unit server baru; Vertical = meningkatkan spesifikasi hardware server yang sudah ada", "Keduanya merupakan istilah untuk konsep yang sama", "Horizontal khusus untuk server database; Vertical khusus untuk web server"],
    answer: 1,
    bossName: "CLOUD.TITAN"
  },

  // ──────── LEVEL 10: FINAL LEVEL — Tech History & Advanced
  {
    level: 10, id: 91, isBoss: false,
    category: "TECH HISTORY",
    question: "Siapa yang diakui secara luas sebagai penemu World Wide Web (WWW)?",
    options: ["Bill Gates", "Linus Torvalds", "Tim Berners-Lee", "Vint Cerf"],
    answer: 2
  },
  {
    level: 10, id: 92, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "Secara mendasar, apa yang dimaksud dengan teknologi 'blockchain'?",
    options: ["Database terpusat yang dikelola secara penuh oleh satu perusahaan tunggal", "Buku besar transaksi digital yang terdistribusi, berantai, dan datanya tidak dapat diubah (immutable)", "Sebuah jenis algoritma baru untuk enkripsi file", "Sebuah bahasa pemrograman tingkat tinggi yang baru"],
    answer: 1
  },
  {
    level: 10, id: 93, isBoss: false,
    category: "TECH HISTORY",
    question: "Browser web komersial pertama yang sukses di pasaran bernama:",
    options: ["Internet Explorer", "Netscape Navigator", "Opera", "Mosaic"],
    answer: 1
  },
  {
    level: 10, id: 94, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "Apa keunggulan utama komputasi kuantum (quantum computing) dibandingkan dengan komputer klasik?",
    options: ["Membutuhkan konsumsi daya listrik yang jauh lebih rendah", "Menggunakan qubit yang dapat berada dalam kondisi superposisi, sehingga mampu memecahkan masalah tertentu jauh lebih cepat", "Sistemnya benar-benar kebal terhadap segala jenis peretasan", "Sistem operasinya tidak memerlukan proses pemrograman lagi"],
    answer: 1
  },
  {
    level: 10, id: 95, isBoss: false,
    category: "TECH HISTORY",
    question: "Sistem operasi Linux pertama kali diciptakan oleh:",
    options: ["Richard Stallman", "Dennis Ritchie", "Linus Torvalds", "Ken Thompson"],
    answer: 2
  },
  {
    level: 10, id: 96, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "Apa yang dimaksud dengan 'Edge Computing'?",
    options: ["Menulis kode program tepat di bagian akhir dari sebuah file kode", "Memproses data langsung di dekat sumber data tersebut berada, bukan di pusat server cloud", "Hanya memanfaatkan inti CPU bagian luar dalam sebuah sistem cluster", "Sebuah fitur eksklusif yang hanya tersedia di Microsoft Azure"],
    answer: 1
  },
  {
    level: 10, id: 97, isBoss: false,
    category: "TECH HISTORY",
    question: "Bahasa pemrograman C diciptakan oleh:",
    options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"],
    answer: 1
  },
  {
    level: 10, id: 98, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "Apa yang dimaksud dengan istilah 'DevOps'?",
    options: ["Sebuah framework pemrograman backend baru", "Budaya kerja yang menggabungkan tim pengembangan (development) dan operasi (operations) untuk mempercepat pengiriman software", "Sebuah sistem manajemen database jenis baru", "Sebuah platform khusus untuk pengembangan AI"],
    answer: 1
  },
  {
    level: 10, id: 99, isBoss: false,
    category: "TECH HISTORY",
    question: "Sejarah istilah 'bug' (serangga) pertama pada komputer awalnya terjadi karena:",
    options: ["Kesalahan logika kode program yang tidak sengaja diketik oleh programmer", "Ditemukannya seekor ngengat asli yang terjebak di dalam komputer Harvard Mark II", "Serangan virus digital pertama yang dibuat oleh peretas", "Kondisi kelebihan muatan memori (memory overflow) pada sistem"],
    answer: 1
  },
  {
    level: 10, id: 100, isBoss: true,
    category: "FINAL BOSS",
    question: "⚠️ FINAL BOSS FIGHT ⚠️ Dalam dunia komputasi, apa yang dimaksud dengan 'Hukum Moore' (Moore's Law)?",
    options: [
      "Kapasitas bandwidth internet akan berlipat ganda setiap 18 bulan",
      "Jumlah transistor di dalam sebuah chip akan berlipat ganda kira-kira setiap 2 tahun, memicu peningkatan performa secara eksponensial",
      "Kompleksitas sebuah perangkat lunak akan berlipat ganda setiap tahun",
      "Harga kapasitas penyimpanan hard drive akan berkurang setengahnya setiap dekade"
    ],
    answer: 1,
    bossName: "SYSTEM.FINAL"
  }
];

const BUFFS = [
  {
    id: 'shield',
    icon: '🛡️',
    name: 'PERISAI',
    desc: 'Kebal dari 1 jawaban salah',
    color: '#00F5FF'
  },
  {
    id: 'double_points',
    icon: '💎',
    name: 'POIN GANDA',
    desc: 'Dapatkan 200 poin tiap benar Jawaban',
    color: '#BF5FFF'
  },
  {
    id: 'extra_life',
    icon: '💖',
    name: 'NYAWA TAMBAHAN',
    desc: 'Mulai dengan nyawa +1 di level berikutnya',
    color: '#FF6B8A'
  },
  {
    id: 'fifty_fifty',
    icon: '✂️',
    name: '50:50',
    desc: 'Menghapus 2 pilihan jawaban pada satu pertanyaan',
    color: '#00FF94'
  }
];


let gameState = {
  currentLevel: 1,           
  currentQuestionIndex: 0,   
  score: 0,                  
  levelScore: 0,             
  lives: 3,                  
  currentBuff: null,         
  buffUsed: false,           
  shieldActive: false,       
  completedLevels: new Set(),
  pendingBuff: null,         
};


const screens = {};
const SCREEN_IDS = ['menu','howto','levels','game','gacha','gameover','victory'];

function initScreens() {
  SCREEN_IDS.forEach(id => {
    screens[id] = document.getElementById(`screen-${id}`);
  });
}


function showScreen(targetId) {
  SCREEN_IDS.forEach(id => {
    screens[id].classList.remove('active');
  });
  
  requestAnimationFrame(() => {
    screens[targetId].classList.add('active');
  });
}


function renderLevelGrid() {
  const grid = document.getElementById('levels-grid');
  grid.innerHTML = '';

  for (let lvl = 1; lvl <= 10; lvl++) {
    const card = document.createElement('div');
    card.className = 'level-card';

    const isCompleted = gameState.completedLevels.has(lvl);
    const isLocked = lvl > 1 && !gameState.completedLevels.has(lvl - 1);
    const isFinalLevel = lvl === 10;

    if (isCompleted) card.classList.add('completed');
    if (isLocked)    card.classList.add('locked');

    let badgeHTML = `<span class="level-badge boss">⚔ BOSS</span>`;
    if (isFinalLevel)  badgeHTML = `<span class="level-badge final">★ FINAL</span>`;
    if (isCompleted)   badgeHTML += `<span class="level-badge done">✓ DONE</span>`;
    if (isLocked)      badgeHTML = `<span style="font-size:1.2rem">🔒</span>`;

    card.innerHTML = `
      <div class="level-num">${lvl.toString().padStart(2,'0')}</div>
      <div class="level-label">LEVEL ${lvl}</div>
      ${badgeHTML}
    `;

    if (!isLocked) {
      card.addEventListener('click', () => startLevel(lvl));
    }

    grid.appendChild(card);
  }
}


function initGame() {
  gameState.score = 0;
  gameState.completedLevels = new Set();
  gameState.currentBuff = null;
  gameState.pendingBuff = null;
  renderLevelGrid();
  updateHeaderScore();
  showScreen('levels');
}


function startLevel(level) {
  gameState.currentLevel = level;
  gameState.currentQuestionIndex = 0;
  gameState.levelScore = 0;
  gameState.buffUsed = false;
  gameState.shieldActive = false;

  
  if (gameState.pendingBuff) {
    gameState.currentBuff = gameState.pendingBuff;
    gameState.pendingBuff = null;
  } else {
    gameState.currentBuff = null;
  }

  
  if (gameState.currentBuff && gameState.currentBuff.id === 'extra_life') {
    gameState.lives = 4;
  } else {
    gameState.lives = 3;
  }

  showScreen('game');
  loadQuestion();
}


function loadQuestion() {
  const levelQuestions = QUESTION_BANK.filter(q => q.level === gameState.currentLevel);
  const q = levelQuestions[gameState.currentQuestionIndex];

  const card = document.getElementById('question-card');
  const bossArena = document.getElementById('boss-arena');

  
  updateHUD();

  
  const pct = ((gameState.currentQuestionIndex + 1) / 10) * 100;
  document.getElementById('progress-bar').style.width = `${pct}%`;
  document.getElementById('hud-qnum').textContent = gameState.currentQuestionIndex + 1;

  
  if (q.isBoss) {
    triggerBossWarning(q.bossName || 'BOSS.EXE');
    bossArena.classList.remove('hidden');
    document.getElementById('boss-name').textContent = q.bossName || 'BOSS.EXE';
    document.getElementById('boss-hp-bar').style.width = '100%';
    document.getElementById('boss-hp-text').textContent = '100%';
    card.querySelector('.question-text')?.classList.add('boss-question');
  } else {
    bossArena.classList.add('hidden');
  }

  
  document.getElementById('question-category').textContent = q.category;
  document.getElementById('question-tag').textContent = `Q${gameState.currentQuestionIndex + 1}`;

  
  const qText = document.getElementById('question-text');
  qText.textContent = q.question;
  qText.className = 'question-text' + (q.isBoss ? ' boss-question' : '');

  
  renderBuffBanner();

  
  renderOptions(q);
}


function renderOptions(q) {
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  const labels = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn' + (q.isBoss ? ' boss' : '');
    btn.innerHTML = `<span class="option-label">${labels[idx]}</span>${optText}`;
    btn.addEventListener('click', () => checkAnswer(idx, q));
    grid.appendChild(btn);
  });

  
  if (
    gameState.currentBuff &&
    gameState.currentBuff.id === 'fifty_fifty' &&
    !gameState.buffUsed
  ) {
    applyFiftyFifty(q, grid);
    gameState.buffUsed = true;
  }
}


function checkAnswer(selectedIdx, q) {
  
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => b.disabled = true);

  const isCorrect = selectedIdx === q.answer;
  const card = document.getElementById('question-card');

  if (isCorrect) {
    
    buttons[selectedIdx].classList.add('correct');
    card.classList.add('glow-correct');
    setTimeout(() => card.classList.remove('glow-correct'), 500);

    
    const pts = (gameState.currentBuff && gameState.currentBuff.id === 'double_points') ? 200 : 100;
    gameState.score += pts;
    gameState.levelScore += pts;

    
    spawnFloatingPoints(`+${pts}`);
    animateScorePop();

    
    if (q.isBoss) {
      document.getElementById('boss-hp-bar').style.width = '0%';
      document.getElementById('boss-hp-text').textContent = '0%';
      setTimeout(() => advanceOrComplete(), 900);
    } else {
      setTimeout(() => advanceOrComplete(), 600);
    }

  } else {
    
    buttons[selectedIdx].classList.add('wrong');
    
    buttons[q.answer].classList.add('correct');

    
    if (gameState.currentBuff && gameState.currentBuff.id === 'shield' && !gameState.shieldActive) {
      gameState.shieldActive = true;
      showShieldBlock();
    } else {
      
      gameState.lives--;
      card.classList.add('shake');
      setTimeout(() => card.classList.remove('shake'), 500);
      updateHUD();

    
      if (q.isBoss) {
        document.getElementById('boss-sprite').style.animation = 'bossAttack 0.4s ease';
      }

      if (gameState.lives <= 0) {
        setTimeout(() => triggerGameOver(), 800);
        return;
      }
    }

    
    if (q.isBoss) {
      setTimeout(() => retryBossQuestion(q), 900);
    } else {
      setTimeout(() => advanceOrComplete(), 700);
    }
  }
}

function retryBossQuestion(q) {
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => {
    b.disabled = false;
    b.classList.remove('wrong', 'correct');
  });
}

function advanceOrComplete() {
  gameState.currentQuestionIndex++;

  if (gameState.currentQuestionIndex >= 10) {
    
    triggerLevelComplete();
  } else {
    loadQuestion();
  }
}

function triggerBossWarning(bossName) {
  const overlay = document.getElementById('boss-warning');
  const txt = overlay.querySelector('.boss-warning-text');
  txt.textContent = `⚠ ${bossName} ⚠`;
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('hidden'), 1800);
}


function triggerGameOver() {
  document.getElementById('go-level').textContent = gameState.currentLevel;
  document.getElementById('go-score').textContent = gameState.score;
  showScreen('gameover');
}


function triggerLevelComplete() {
  gameState.completedLevels.add(gameState.currentLevel);

  
  if (gameState.currentLevel === 10) {
    spawnConfetti();
    document.getElementById('victory-score').textContent = gameState.score;
    setTimeout(() => showScreen('victory'), 800);
    return;
  }

  
  document.getElementById('gacha-level-score').textContent = gameState.levelScore;

  
  const capsule = document.getElementById('gacha-capsule');
  const result  = document.getElementById('gacha-result');
  const hint    = capsule.parentElement.querySelector('.gacha-hint');

  capsule.style.display = 'flex';
  capsule.style.flexDirection = 'column';
  hint.classList.remove('hidden');
  result.classList.add('hidden');

  showScreen('gacha');
}


function openGachaCapsule() {
  const randomBuff = BUFFS[Math.floor(Math.random() * BUFFS.length)];

  
  gameState.pendingBuff = randomBuff;

  
  const capsule = document.getElementById('gacha-capsule');
  const hint    = capsule.parentElement.querySelector('.gacha-hint');
  capsule.style.animation = 'none';
  capsule.style.transform = 'scale(1.3)';
  capsule.style.opacity = '0';
  capsule.style.transition = 'all 0.3s ease';
  hint.classList.add('hidden');

  
  setTimeout(() => {
    capsule.style.display = 'none';

    document.getElementById('gacha-buff-icon').textContent = randomBuff.icon;
    document.getElementById('gacha-buff-name').textContent = randomBuff.name;
    document.getElementById('gacha-buff-name').style.color = randomBuff.color;
    document.getElementById('gacha-buff-desc').textContent = randomBuff.desc;

    document.getElementById('gacha-result').classList.remove('hidden');
  }, 350);
}


function applyBuff() {
  
}


function applyFiftyFifty(q, grid) {
  const buttons = Array.from(grid.querySelectorAll('.option-btn'));
  const wrongIndices = buttons
    .map((_, i) => i)
    .filter(i => i !== q.answer);

  
  const toEliminate = wrongIndices
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  toEliminate.forEach(i => {
    buttons[i].classList.add('eliminated');
    buttons[i].disabled = true;
  });
}

function updateHUD() {
  document.getElementById('hud-level').textContent = `LVL ${gameState.currentLevel}`;
  document.getElementById('hud-score').textContent = gameState.score;
  document.getElementById('header-score').textContent = gameState.score;

  
  const hearts = '❤️'.repeat(Math.max(0, gameState.lives));
  const empties = '🖤'.repeat(Math.max(0, 4 - gameState.lives));
  document.getElementById('hud-lives').textContent = hearts + empties;

  
  const buffSlot = document.getElementById('buff-slot');
  if (gameState.currentBuff) {
    buffSlot.textContent = gameState.currentBuff.icon;
    buffSlot.title = gameState.currentBuff.name;
  } else {
    buffSlot.textContent = '';
  }
}

function updateHeaderScore() {
  document.getElementById('header-score').textContent = gameState.score;
}


function renderBuffBanner() {
  const banner = document.getElementById('buff-banner');
  if (gameState.currentBuff) {
    banner.textContent = `${gameState.currentBuff.icon} BUFF ACTIVE: ${gameState.currentBuff.name} — ${gameState.currentBuff.desc}`;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}


function spawnFloatingPoints(text) {
  const card = document.getElementById('question-card');
  const el = document.createElement('div');
  el.className = 'float-points';
  el.textContent = text;
  card.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}


function animateScorePop() {
  const el = document.getElementById('hud-score');
  el.textContent = gameState.score;
  el.classList.remove('pop');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('pop');
}


function showShieldBlock() {
  const banner = document.getElementById('buff-banner');
  const original = banner.textContent;
  banner.textContent = '🛡️ PERISAI AKTIF — Pertanyaan salah Diblokir!';
  banner.style.color = '#00F5FF';
  banner.classList.remove('hidden');
  setTimeout(() => {
    banner.textContent = original;
    banner.style.color = '';
    renderBuffBanner();
  }, 1800);
}


function spawnConfetti() {
  const colors = ['#00F5FF','#BF5FFF','#00FF94','#FFD60A','#FF2D55'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti';
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: 0;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${1.5 + Math.random() * 2}s;
        animation-delay: ${Math.random() * 0.5}s;
        transform: rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 40);
  }
}


function saveBestScore() {
  const best = parseInt(localStorage.getItem('techbreach_best') || '0');
  if (gameState.score > best) {
    localStorage.setItem('techbreach_best', gameState.score);
  }
}

function renderBestScore() {
  const best = localStorage.getItem('techbreach_best');
  const el = document.getElementById('best-score-display');
  if (best && parseInt(best) > 0) {
    el.textContent = `🏆 BEST: ${best} PTS`;
  }
}


function bindEvents() {
  
  document.getElementById('btn-start-game').addEventListener('click', () => {
    initGame();
  });
  document.getElementById('btn-how-to').addEventListener('click', () => {
    showScreen('howto');
  });

  
  document.getElementById('btn-back-from-howto').addEventListener('click', () => {
    showScreen('menu');
  });

 
  document.getElementById('btn-back-to-menu').addEventListener('click', () => {
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });

  
  document.getElementById('gacha-capsule').addEventListener('click', openGachaCapsule);
  document.getElementById('btn-next-level').addEventListener('click', () => {
    renderLevelGrid();
    updateHeaderScore();
    showScreen('levels');
  });

  
  document.getElementById('btn-retry-level').addEventListener('click', () => {
    
    startLevel(gameState.currentLevel);
  });
  document.getElementById('btn-back-menu-go').addEventListener('click', () => {
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });

  
  document.getElementById('btn-play-again').addEventListener('click', () => {
    gameState.score = 0;
    gameState.completedLevels = new Set();
    gameState.currentBuff = null;
    gameState.pendingBuff = null;
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });
}


function boot() {
  initScreens();
  bindEvents();
  renderBestScore();
  showScreen('menu');
  console.log('%cTECHBREACH — Loaded ✓', 'color:#00F5FF; font-family:monospace; font-size:14px;');
  console.log(`%c${QUESTION_BANK.length} questions loaded across 10 levels.`, 'color:#00FF94; font-family:monospace;');
}

document.addEventListener('DOMContentLoaded', boot);
