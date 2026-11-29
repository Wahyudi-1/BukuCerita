/**
 * ================================================================
 * TEMPLATE BUKU CERITA MODULAR (DWIPROGRAM / BILINGUAL READY)
 * ================================================================
 * Petunjuk:
 * 1. Duplikasi berkas ini dan beri nama sesuai judul cerita (contoh: rani-siklus-air.js).
 * 2. Sesuaikan 'id', 'title', dan jalur berkas media gambar serta audio.
 * 3. Daftarkan skrip baru ini di file 'index.html' sebelum 'app.js'.
 * 4. Tambahkan jalur berkas cerita ini ke 'CORE_ASSETS' di 'sw.js' untuk mode offline.
 */

window.STORIES_DATABASE = window.STORIES_DATABASE || [];

window.STORIES_DATABASE.push({
  // ID unik cerita (gunakan huruf kecil tanpa spasi, pisahkan dengan strip)
  id: "rani-penjaga-air-siklus-hujan",
  
  // Judul cerita yang tampil di rak beranda dan header
  title: "Rani Penjaga Air: Rahasia Hujan Turun",
  
  // Kategori atau Fase Kurikulum
  category: "Fase A / SD Kelas 1 / Bilingual",
  
  // Bahasa bawaan saat pertama dibuka: 'id' (Indonesia) atau 'en' (Inggris)
  defaultLang: "id",
  
  // Sampul buku untuk rak beranda
  cover: "./images/rani-siklus-air/cover.jpg",
  
  // Sinopsis singkat cerita
  description: "Ikuti petualangan seru Rani si gadis penjaga air mengenal perjalanan titik-titik air, cara hujan terbentuk, serta dampak baiknya bagi bumi!",

  // TEMA WARNA HIGHLIGHT (Biru Air Segar)
  highlightTheme: {
    bg: "linear-gradient(135deg, #bae6fd, #7dd3fc)", // Biru langit air
    text: "#0c4a6e",                                  // Teks biru laut tua
    border: "#0284c7",                                // Garis bawah biru cerah
    shadow: "rgba(2, 132, 199, 0.65)"                 // Kilau biru air
  },

  // DAFTAR HALAMAN CERITA (16 HALAMAN LENGKAP)
  pages: [
    {
      page: 1,
      text: "Hello friends! My name is Rani, the little water guardian. Come join me on a fun adventure with water drops in nature!",
      text_id: "Halo teman-teman! Namaku Rani, si gadis penjaga air. Yuk, kita ikuti petualangan seru titik-titik air di alam!",
      image: "./images/rani-siklus-air/01.jpg",
      audio: "./audio/rani-siklus-air/01.mp3",
      audio_id: "./audio/rani-siklus-air/01_id.mp3",
      vocab: {
        "friends": "teman-teman",
        "water": "air",
        "guardian": "penjaga",
        "adventure": "petualangan",
        "nature": "alam"
      }
    },
    {
      page: 2,
      text: "It all begins when the warm sun shines brightly over the ocean, rivers, and lakes.",
      text_id: "Semua bermula saat matahari bersinar hangat menyinari laut, sungai, dan danau.",
      image: "./images/rani-siklus-air/02.jpg",
      audio: "./audio/rani-siklus-air/02.mp3",
      audio_id: "./audio/rani-siklus-air/02_id.mp3",
      vocab: {
        "warm": "hangat",
        "sun": "matahari",
        "shines": "bersinar",
        "ocean": "laut",
        "rivers": "sungai-sungai",
        "lakes": "danau-danau"
      }
    },
    {
      page: 3,
      text: "The sun's heat turns water into light water vapor. The vapor floats up into the sky. This is called evaporation!",
      text_id: "Panas matahari membuat air berubah menjadi uap air yang ringan. Uap air itu terbang naik ke langit. Ini disebut penguapan!",
      image: "./images/rani-siklus-air/03.jpg",
      audio: "./audio/rani-siklus-air/03.mp3",
      audio_id: "./audio/rani-siklus-air/03_id.mp3",
      vocab: {
        "heat": "panas",
        "vapor": "uap",
        "floats": "melayang / terbang",
        "sky": "langit",
        "evaporation": "penguapan"
      }
    },
    {
      page: 4,
      text: "The higher it flies into the sky, the colder the air becomes. The water vapor starts to feel chilly!",
      text_id: "Semakin tinggi terbang ke langit, udara terasa semakin dingin. Uap air pun mulai menggigil kedinginan!",
      image: "./images/rani-siklus-air/04.jpg",
      audio: "./audio/rani-siklus-air/04.mp3",
      audio_id: "./audio/rani-siklus-air/04_id.mp3",
      vocab: {
        "higher": "lebih tinggi",
        "flies": "terbang",
        "colder": "lebih dingin",
        "air": "udara",
        "chilly": "kedinginan"
      }
    },
    {
      page: 5,
      text: "Because of the cold, water vapor turns into tiny water droplets. They gather together to form soft white clouds. This is called condensation!",
      text_id: "Karena dingin, uap air berubah menjadi titik-titik air kecil. Mereka berkumpul dan membentuk awan putih yang lembut. Ini disebut pengembunan!",
      image: "./images/rani-siklus-air/05.jpg",
      audio: "./audio/rani-siklus-air/05.mp3",
      audio_id: "./audio/rani-siklus-air/05_id.mp3",
      vocab: {
        "cold": "dingin",
        "tiny": "kecil",
        "droplets": "titik-titik air",
        "clouds": "awan",
        "condensation": "pengembunan"
      }
    },
    {
      page: 6,
      text: "After a while, more and more water droplets fill the cloud. The cloud turns gray and feels very heavy!",
      text_id: "Lama-kelamaan, titik air di dalam awan semakin banyak. Awan berubah menjadi kelabu dan terasa sangat berat!",
      image: "./images/rani-siklus-air/06.jpg",
      audio: "./audio/rani-siklus-air/06.mp3",
      audio_id: "./audio/rani-siklus-air/06_id.mp3",
      vocab: {
        "fill": "mengisi",
        "cloud": "awan",
        "gray": "kelabu / abu-abu",
        "heavy": "berat"
      }
    },
    {
      page: 7,
      text: "The cloud can no longer hold all that water. Drip, drop, drip! The water droplets fall down to Earth as rain!",
      text_id: "Awan tidak kuat lagi menahan semua air itu. Tik, tik, tik! Titik-titik air pun jatuh ke bumi menjadi hujan!",
      image: "./images/rani-siklus-air/07.jpg",
      audio: "./audio/rani-siklus-air/07.mp3",
      audio_id: "./audio/rani-siklus-air/07_id.mp3",
      vocab: {
        "hold": "menahan",
        "fall": "jatuh",
        "rain": "hujan"
      }
    },
    {
      page: 8,
      text: "Rainwater wets the Earth. Some soaks deep into the soil, and some flows back into the rivers and ocean.",
      text_id: "Air hujan membasahi bumi. Sebagian meresap ke dalam tanah, dan sebagian mengalir kembali ke sungai dan laut.",
      image: "./images/rani-siklus-air/08.jpg",
      audio: "./audio/rani-siklus-air/08.mp3",
      audio_id: "./audio/rani-siklus-air/08_id.mp3",
      vocab: {
        "rainwater": "air hujan",
        "soaks": "meresap",
        "soil": "tanah",
        "flows": "mengalir"
      }
    },
    {
      page: 9,
      text: "What are the good impacts of rain for us? First, plants and trees become fresh, green, and grow healthy!",
      text_id: "Apa dampak baik hujan bagi kita? Pertama, tanaman dan pohon menjadi segar, hijau, dan tumbuh subur!",
      image: "./images/rani-siklus-air/09.jpg",
      audio: "./audio/rani-siklus-air/09.mp3",
      audio_id: "./audio/rani-siklus-air/09_id.mp3",
      vocab: {
        "impacts": "dampak",
        "plants": "tanaman",
        "trees": "pohon-pohon",
        "fresh": "segar",
        "healthy": "sehat / subur"
      }
    },
    {
      page: 10,
      text: "Second, rain fills up rivers and wells so people and animals have plenty of clean water to drink!",
      text_id: "Kedua, hujan mengisi sungai dan sumur sehingga manusia dan hewan punya banyak air bersih untuk minum!",
      image: "./images/rani-siklus-air/10.jpg",
      audio: "./audio/rani-siklus-air/10.mp3",
      audio_id: "./audio/rani-siklus-air/10_id.mp3",
      vocab: {
        "wells": "sumur-sumur",
        "people": "manusia",
        "animals": "hewan-hewan",
        "clean": "bersih",
        "drink": "minum"
      }
    },
    {
      page: 11,
      text: "Third, rain washes away dust in the air and makes hot weather feel cool and fresh again!",
      text_id: "Ketiga, hujan membersihkan debu di udara dan membuat cuaca yang panas menjadi sejuk kembali!",
      image: "./images/rani-siklus-air/11.jpg",
      audio: "./audio/rani-siklus-air/11.mp3",
      audio_id: "./audio/rani-siklus-air/11_id.mp3",
      vocab: {
        "washes": "membersihkan",
        "dust": "debu",
        "weather": "cuaca",
        "cool": "sejuk"
      }
    },
    {
      page: 12,
      text: "However, if rain falls too heavily and drains are full of trash, water can overflow and cause a flood!",
      text_id: "Namun, kalau hujan turun terlalu deras dan saluran air penuh sampah, air bisa meluap dan menjadi banjir!",
      image: "./images/rani-siklus-air/12.jpg",
      audio: "./audio/rani-siklus-air/12.mp3",
      audio_id: "./audio/rani-siklus-air/12_id.mp3",
      vocab: {
        "heavily": "dengan deras",
        "drains": "saluran air",
        "trash": "sampah",
        "overflow": "meluap",
        "flood": "banjir"
      }
    },
    {
      page: 13,
      text: "On the other hand, if rain does not fall for a long time, the soil becomes dry and plants get thirsty.",
      text_id: "Sebaliknya, kalau hujan lama tidak turun, tanah menjadi kering dan tanaman pun kehausan.",
      image: "./images/rani-siklus-air/13.jpg",
      audio: "./audio/rani-siklus-air/13.mp3",
      audio_id: "./audio/rani-siklus-air/13_id.mp3",
      vocab: {
        "long": "lama",
        "dry": "kering",
        "thirsty": "kehausan"
      }
    },
    {
      page: 14,
      text: "That is why we must care for nature! Throw trash in the bin, save water, and plant more trees.",
      text_id: "Karena itu, kita harus menjaga alam! Buang sampah pada tempatnya, hemat air, dan rajin menanam pohon.",
      image: "./images/rani-siklus-air/14.jpg",
      audio: "./audio/rani-siklus-air/14.mp3",
      audio_id: "./audio/rani-siklus-air/14_id.mp3",
      vocab: {
        "care": "menjaga / peduli",
        "throw": "buang",
        "bin": "tempat sampah",
        "save": "hemat",
        "plant": "menanam"
      }
    },
    {
      page: 15,
      text: "Water evaporates, forms clouds, falls as rain, and flows back to the sea. This journey goes round and round, and it is called the water cycle!",
      text_id: "Air menguap, menjadi awan, turun sebagai hujan, lalu mengalir kembali ke laut. Perjalanan ini terus berputar dan disebut siklus air!",
      image: "./images/rani-siklus-air/15.jpg",
      audio: "./audio/rani-siklus-air/15.mp3",
      audio_id: "./audio/rani-siklus-air/15_id.mp3",
      vocab: {
        "evaporates": "menguap",
        "forms": "membentuk",
        "sea": "laut",
        "journey": "perjalanan",
        "cycle": "siklus"
      }
    },
    {
      page: 16,
      text: "Awesome! Now you know the secret of rain. Come be a water guardian with Rani! See you next time!",
      text_id: "Hebat! Sekarang kamu sudah tahu rahasia hujan. Yuk, jadi penjaga air bersama Rani! Sampai jumpa lagi!",
      image: "./images/rani-siklus-air/16.jpg",
      audio: "./audio/rani-siklus-air/16.mp3",
      audio_id: "./audio/rani-siklus-air/16_id.mp3",
      vocab: {
        "awesome": "hebat",
        "know": "tahu",
        "secret": "rahasia",
        "come": "mari / ayo"
      }
    }
  ],

  // KUIS PEMAHAMAN BACAAN SEBANYAK 15 SOAL
  quiz: [
    {
      q: "Siapa nama gadis penjaga air dalam cerita ini? (Who is the little water guardian in the story?)",
      options: [
        "Rani",
        "Sari",
        "Lani"
      ],
      answer: 0
    },
    {
      q: "Apa yang membuat air laut dan sungai menjadi hangat? (What makes the ocean and river water warm?)",
      options: [
        "Sinar bulan (Moonlight)",
        "Sinar matahari (The warm sun)",
        "Lampu jalan (Street lamps)"
      ],
      answer: 1
    },
    {
      q: "Air yang terkena panas matahari berubah menjadi apa? (What does water turn into when heated by the sun?)",
      options: [
        "Batu es (Ice cubes)",
        "Uap air (Water vapor)",
        "Pasir (Sand)"
      ],
      answer: 1
    },
    {
      q: "Disebut apakah proses air berubah menjadi uap dan naik ke langit? (What is the process of water turning into vapor and rising into the sky called?)",
      options: [
        "Penguapan (Evaporation)",
        "Pembekuan (Freezing)",
        "Pencairan (Melting)"
      ],
      answer: 0
    },
    {
      q: "Bagaimana suhu udara saat uap air terbang tinggi ke langit? (How does the air feel when water vapor flies high into the sky?)",
      options: [
        "Sangat panas (Very hot)",
        "Dingin (Cold)",
        "Pedas (Spicy)"
      ],
      answer: 1
    },
    {
      q: "Apa yang terbentuk saat titik-titik air kecil berkumpul di langit? (What is formed when tiny water droplets gather together in the sky?)",
      options: [
        "Pelangi (Rainbow)",
        "Awan (Clouds)",
        "Bintang (Stars)"
      ],
      answer: 1
    },
    {
      q: "Disebut apakah proses uap air menjadi titik-titik air dan membentuk awan? (What is the process of water vapor turning into droplets and forming clouds called?)",
      options: [
        "Pengembunan (Condensation)",
        "Penyiraman (Watering)",
        "Pengeringan (Drying)"
      ],
      answer: 0
    },
    {
      q: "Apa warna awan saat sudah penuh berisi banyak titik air dan terasa berat? (What color does the cloud turn when it is full of water droplets and feels heavy?)",
      options: [
        "Merah muda (Pink)",
        "Kelabu (Gray)",
        "Hijau muda (Light green)"
      ],
      answer: 1
    },
    {
      q: "Apa yang terjadi saat awan sudah tidak kuat menahan berat titik-titik air? (What happens when the cloud can no longer hold all the water droplets?)",
      options: [
        "Turun hujan (It rains)",
        "Turun daun kering (Dry leaves fall)",
        "Awan menghilang (The cloud disappears)"
      ],
      answer: 0
    },
    {
      q: "Ke mana perginya air hujan setelah jatuh ke bumi? (Where does rainwater go after falling to the Earth?)",
      options: [
        "Meresap ke tanah dan mengalir ke sungai serta laut (Soaks into soil and flows to rivers and ocean)",
        "Langsung hilang semuanya (All disappears immediately)",
        "Berubah menjadi batu (Turns into stones)"
      ],
      answer: 0
    },
    {
      q: "Apa dampak baik hujan bagi tanaman dan pohon? (What is the good impact of rain for plants and trees?)",
      options: [
        "Tanaman menjadi layu (Plants wilt)",
        "Tanaman menjadi segar, hijau, dan subur (Plants become fresh, green, and healthy)",
        "Daunnya berubah ungu (Leaves turn purple)"
      ],
      answer: 1
    },
    {
      q: "Bagaimana hujan membantu manusia dan hewan? (How does rain help people and animals?)",
      options: [
        "Mengisi sungai dan sumur dengan air bersih untuk minum (Fills rivers and wells with clean water to drink)",
        "Membuat air menjadi asin (Makes water salty)",
        "Menghilangkan semua air (Removes all water)"
      ],
      answer: 0
    },
    {
      q: "Apa yang bisa terjadi jika hujan deras dan saluran air penuh sampah? (What can happen if rain falls heavily and drains are full of trash?)",
      options: [
        "Air menjadi manis (Water becomes sweet)",
        "Air meluap dan terjadi banjir (Water overflows and causes a flood)",
        "Tanah menjadi kering (Soil becomes dry)"
      ],
      answer: 1
    },
    {
      q: "Apa yang terjadi jika hujan lama tidak turun? (What happens if rain does not fall for a long time?)",
      options: [
        "Tanah menjadi kering dan tanaman kehausan (Soil becomes dry and plants get thirsty)",
        "Sungai meluap (Rivers overflow)",
        "Udara menjadi sangat dingin (Air becomes freezing cold)"
      ],
      answer: 0
    },
    {
      q: "Bagaimana cara kita membantu Rani menjaga siklus air tetap sehat? (How can we help Rani keep the water cycle healthy?)",
      options: [
        "Membuang sampah ke sungai (Throwing trash into the river)",
        "Buang sampah di tempatnya, hemat air, dan menanam pohon (Throw trash in the bin, save water, and plant trees)",
        "Membiarkan keran air terbuka terus (Leaving water taps open)"
      ],
      answer: 1
    }
  ]
});
