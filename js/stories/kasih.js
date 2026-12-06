/**
 * ================================================================
 * TEMPLATE BUKU CERITA MODULAR (DWIPROGRAM / BILINGUAL READY)
 * ================================================================
 * Petunjuk:
 * 1. Duplikasi berkas ini dan beri nama sesuai judul cerita (contoh: kasih-perisai-hati.js).
 * 2. Sesuaikan 'id', 'title', dan jalur berkas media gambar serta audio.
 * 3. Daftarkan skrip baru ini di file 'index.html' sebelum 'app.js'.
 * 4. Tambahkan jalur berkas cerita ini ke 'CORE_ASSETS' di 'sw.js' untuk mode offline.
 */

window.STORIES_DATABASE = window.STORIES_DATABASE || [];

window.STORIES_DATABASE.push({
  // ID unik cerita (gunakan huruf kecil tanpa spasi, pisahkan dengan strip)
  id: "kasih-dan-hati-yang-hangat",
  
  // Judul cerita yang tampil di rak beranda dan header
  title: "Kasih dan Hati yang Hangat (Kasih and the Warm Heart)",
  
  // Kategori atau Fase Kurikulum
  category: "Fase A / SD Kelas 2",
  
  // Bahasa bawaan saat pertama dibuka: 'id' (Indonesia) atau 'en' (Inggris)
  defaultLang: "id",
  
  // Sampul buku untuk rak beranda
  cover: "./images/kasih-hati-hangat/cover.jpg",
  
  // Sinopsis singkat cerita
  description: "Ikuti perjalanan Kasih, siswi kelas 2 SD yang penuh kelembutan, dalam mengenali empat jenis perundungan sehari-hari yang sering tidak disadari serta tiga langkah berani untuk mengatasinya.",

  // TEMA WARNA HIGHLIGHT (Lembut dan hangat sesuai karakter Kasih)
  highlightTheme: {
    bg: "linear-gradient(135deg, #fce7f3, #bae6fd)", // Gradasi pink lembut & biru langit hangat
    text: "#1e3a8a",                                  // Teks biru tua kontras tinggi
    border: "#38bdf8",                                // Garis bawah biru cerah
    shadow: "rgba(56, 189, 248, 0.55)"                // Kilau lembut biru langit
  },

  // DAFTAR HALAMAN CERITA (16 HALAMAN LENGKAP)
  pages: [
    {
      page: 1,
      text: "It is a bright morning at Pelita Elementary School! My name is Kasih, a second-grade student who loves making friends and caring for everyone.",
      text_id: "Pagi yang cerah di Sekolah Dasar Pelita! Namaku Kasih, murid kelas dua yang senang berteman dan menyayangi siapa saja.",
      image: "./images/kasih-hati-hangat/01.jpg",
      audio: "./audio/kasih-hati-hangat/01.mp3",
      audio_id: "./audio/kasih-hati-hangat/01_id.mp3",
      vocab: {
        "bright": "cerah",
        "morning": "pagi",
        "student": "murid",
        "friends": "teman-teman",
        "caring": "menyayangi"
      }
    },
    {
      page: 2,
      text: "At school, we play and learn together. However, did you know? Sometimes everyday jokes can unknowingly hurt a friend's feelings.",
      text_id: "Di sekolah, kita bermain dan belajar bersama. Namun, tahukah kamu? Kadang ada candaan sehari-hari yang tanpa disadari bisa menyakiti hati teman.",
      image: "./images/kasih-hati-hangat/02.jpg",
      audio: "./audio/kasih-hati-hangat/02.mp3",
      audio_id: "./audio/kasih-hati-hangat/02_id.mp3",
      vocab: {
        "together": "bersama",
        "everyday": "sehari-hari",
        "jokes": "candaan",
        "unknowingly": "tanpa disadari",
        "feelings": "perasaan"
      }
    },
    {
      page: 3,
      text: "Look at Bima. He laughs and calls Rani 'Little Turtle' because Rani walks slowly. Bima thinks it is funny, even though teasing with nicknames is verbal bullying.",
      text_id: "Lihatlah Bima. Ia tertawa dan memanggil Rani dengan julukan 'Si Kura-Kura' karena Rani berjalan pelan. Bima mengira itu lucu, padahal mengejek adalah perundungan verbal.",
      image: "./images/kasih-hati-hangat/03.jpg",
      audio: "./audio/kasih-hati-hangat/03.mp3",
      audio_id: "./audio/kasih-hati-hangat/03_id.mp3",
      vocab: {
        "laughs": "tertawa",
        "slowly": "dengan pelan",
        "teasing": "mengejek",
        "nicknames": "nama julukan",
        "verbal bullying": "perundungan verbal (kata-kata)"
      }
    },
    {
      page: 4,
      text: "Kasih immediately helps carry Rani's books. Gently, Kasih tells Bima, 'Let's call our friends by their real names so their hearts feel happy.' Bima quickly apologizes.",
      text_id: "Kasih segera membantu membawakan buku Rani. Dengan lembut, Kasih berkata pada Bima, 'Yuk, panggil nama teman dengan baik agar hatinya senang.' Bima pun meminta maaf.",
      image: "./images/kasih-hati-hangat/04.jpg",
      audio: "./audio/kasih-hati-hangat/04.mp3",
      audio_id: "./audio/kasih-hati-hangat/04_id.mp3",
      vocab: {
        "immediately": "segera",
        "carry": "membawakan",
        "gently": "dengan lembut",
        "hearts": "hati",
        "apologizes": "meminta maaf"
      }
    },
    {
      page: 5,
      text: "During recess on the field, Gilang pushes Putra's shoulder until he falls while laughing. Gilang thinks it is just rough play, even though pushing and hurting bodies is physical bullying.",
      text_id: "Saat istirahat di lapangan, Gilang mendorong bahu Putra hingga terjatuh sambil tertawa. Gilang mengira itu hanya bercanda, padahal mendorong dan menyakiti tubuh adalah perundungan fisik.",
      image: "./images/kasih-hati-hangat/05.jpg",
      audio: "./audio/kasih-hati-hangat/05.mp3",
      audio_id: "./audio/kasih-hati-hangat/05_id.mp3",
      vocab: {
        "recess": "jam istirahat",
        "pushes": "mendorong",
        "shoulder": "bahu",
        "hurting": "menyakiti",
        "physical bullying": "perundungan fisik"
      }
    },
    {
      page: 6,
      text: "Kasih reaches out her hand to help Putra stand up. 'Our hands are made for helping, not pushing,' Kasih says kindly. Gilang nods in understanding and helps dust off Putra's uniform.",
      text_id: "Kasih mengulurkan tangan menolong Putra berdiri. 'Tangan kita diciptakan untuk menolong, bukan mendorong,' ucap Kasih ramah. Gilang mengangguk paham dan membantu membersihkan baju Putra.",
      image: "./images/kasih-hati-hangat/06.jpg",
      audio: "./audio/kasih-hati-hangat/06.mp3",
      audio_id: "./audio/kasih-hati-hangat/06_id.mp3",
      vocab: {
        "reaches out": "mengulurkan",
        "helping": "menolong",
        "kindly": "dengan ramah",
        "understanding": "paham",
        "uniform": "seragam"
      }
    },
    {
      page: 7,
      text: "Under the shady tree, Siti and Maya whisper and stop Edo from joining their jump-rope game. Deliberately leaving a friend out like that is called social bullying.",
      text_id: "Di bawah pohon rindang, Siti dan Maya berbisik lalu melarang Edo ikut bermain lompat tali. Sengaja mengucilkan atau menjauhi teman seperti itu disebut perundungan sosial.",
      image: "./images/kasih-hati-hangat/07.jpg",
      audio: "./audio/kasih-hati-hangat/07.mp3",
      audio_id: "./audio/kasih-hati-hangat/07_id.mp3",
      vocab: {
        "shady tree": "pohon rindang",
        "whisper": "berbisik",
        "jump-rope": "lompat tali",
        "leaving out": "mengucilkan",
        "social bullying": "perundungan sosial"
      }
    },
    {
      page: 8,
      text: "Kasih walks over to Edo with a bright smile. 'Come on, Edo, hold this end of the rope! Playing together is way more fun!' Siti and Maya smile and invite Edo to jump with them.",
      text_id: "Kasih menghampiri Edo sambil tersenyum ceria. 'Ayo, Edo, pegang ujung talinya! Bermain ramai-ramai pasti jauh lebih seru!' Siti dan Maya pun tersenyum dan mengajak Edo melompat bersama.",
      image: "./images/kasih-hati-hangat/08.jpg",
      audio: "./audio/kasih-hati-hangat/08.mp3",
      audio_id: "./audio/kasih-hati-hangat/08_id.mp3",
      vocab: {
        "bright smile": "senyum cerah",
        "rope": "tali",
        "fun": "seru / menyenangkan",
        "invite": "mengajak",
        "jump": "melompat"
      }
    },
    {
      page: 9,
      text: "In the reading corner, Dito laughs at a silly photo of Lani on a learning tablet and wants to send it to the class chat. Mocking a friend through screens or messages is cyber bullying.",
      text_id: "Di sudut baca, Dito tertawa melihat foto ekspresi lucu Lani di tablet belajar dan ingin mengirimnya ke grup kelas. Mengejek teman lewat layar atau pesan adalah perundungan digital.",
      image: "./images/kasih-hati-hangat/09.jpg",
      audio: "./audio/kasih-hati-hangat/09.mp3",
      audio_id: "./audio/kasih-hati-hangat/09_id.mp3",
      vocab: {
        "reading corner": "sudut baca",
        "photo": "foto",
        "mocking": "mengejek",
        "screens": "layar",
        "cyber bullying": "perundungan digital"
      }
    },
    {
      page: 10,
      text: "Kasih asks gently, 'Dito, how would you feel if your silly photo was shared without asking?' Dito realizes his mistake right away and deletes the photo with a relieved smile.",
      text_id: "Kasih bertanya dengan lembut, 'Dito, bagaimana perasaanmu jika foto lucumu disebarkan tanpa izin?' Dito langsung sadar dan segera menghapus foto itu dengan senyum lega.",
      image: "./images/kasih-hati-hangat/10.jpg",
      audio: "./audio/kasih-hati-hangat/10.mp3",
      audio_id: "./audio/kasih-hati-hangat/10_id.mp3",
      vocab: {
        "shared": "disebarkan",
        "without asking": "tanpa izin",
        "mistake": "kesalahan",
        "deletes": "menghapus",
        "relieved": "lega"
      }
    },
    {
      page: 11,
      text: "Kasih shares a thought with her classmates. 'Teasing, pushing, leaving someone out, or sharing embarrassing photos may feel small to us, but it feels like a heavy raincloud in someone else's heart.'",
      text_id: "Kasih pun bercerita kepada teman-teman sekelas. 'Mengejek, mendorong, menjauhi, atau menyebar foto teman mungkin terasa sepele bagi kita, tetapi rasanya seperti awan mendung di hati orang lain.'",
      image: "./images/kasih-hati-hangat/11.jpg",
      audio: "./audio/kasih-hati-hangat/11.mp3",
      audio_id: "./audio/kasih-hati-hangat/11_id.mp3",
      vocab: {
        "classmates": "teman sekelas",
        "embarrassing": "memalukan",
        "small": "kecil / sepele",
        "heavy": "berat",
        "raincloud": "awan mendung"
      }
    },
    {
      page: 12,
      text: "How do we overcome bullying? Step one: take a deep breath, stand tall, and say politely yet firmly, 'Stop, I do not like being treated like that.'",
      text_id: "Bagaimana cara kita mengatasi perundungan? Langkah pertama: tarik napas dalam, berdiri tegak, dan katakan dengan sopan namun tegas, 'Berhenti, aku tidak suka diperlakukan seperti itu.'",
      image: "./images/kasih-hati-hangat/12.jpg",
      audio: "./audio/kasih-hati-hangat/12.mp3",
      audio_id: "./audio/kasih-hati-hangat/12_id.mp3",
      vocab: {
        "overcome": "mengatasi",
        "deep breath": "napas dalam",
        "stand tall": "berdiri tegak",
        "politely": "dengan sopan",
        "firmly": "dengan tegas"
      }
    },
    {
      page: 13,
      text: "Step two: be a caring upstander! If you see a friend being teased or left out, do not join the laughter. Stand beside them and keep them company so they feel safe.",
      text_id: "Langkah kedua: jadilah teman pembela! Jika melihat teman diejek atau dikucilkan, jangan ikut tertawa. Berdirilah di sampingnya dan temani ia agar merasa aman.",
      image: "./images/kasih-hati-hangat/13.jpg",
      audio: "./audio/kasih-hati-hangat/13.mp3",
      audio_id: "./audio/kasih-hati-hangat/13_id.mp3",
      vocab: {
        "upstander": "teman pembela kebaikan",
        "laughter": "tawa ejekan",
        "beside": "di samping",
        "company": "menemani",
        "safe": "aman"
      }
    },
    {
      page: 14,
      text: "Step three: tell a teacher or parent! Reporting bullying is not tattling; it is a brave action to keep every friend safe.",
      text_id: "Langkah ketiga: ceritakan kepada guru atau orang tua! Melapor saat ada perundungan bukanlah sikap mengadu, melainkan tindakan berani untuk menjaga keselamatan semua teman.",
      image: "./images/kasih-hati-hangat/14.jpg",
      audio: "./audio/kasih-hati-hangat/14.mp3",
      audio_id: "./audio/kasih-hati-hangat/14_id.mp3",
      vocab: {
        "teacher": "guru",
        "parent": "orang tua",
        "reporting": "melaporkan",
        "brave": "berani",
        "action": "tindakan"
      }
    },
    {
      page: 15,
      text: "Now all the second-grade students understand. They stack their hands together and make a promise: 'We choose gentle words, helping hands, and hearts full of kindness!'",
      text_id: "Kini seluruh murid kelas dua mengerti. Mereka menyatukan tangan dan berjanji bersama: 'Kami memilih kata yang lembut, tangan yang menolong, dan hati yang penuh kasih!'",
      image: "./images/kasih-hati-hangat/15.jpg",
      audio: "./audio/kasih-hati-hangat/15.mp3",
      audio_id: "./audio/kasih-hati-hangat/15_id.mp3",
      vocab: {
        "understand": "mengerti",
        "promise": "janji",
        "choose": "memilih",
        "gentle words": "kata-kata yang lembut",
        "kindness": "kebaikan / kasih sayang"
      }
    },
    {
      page: 16,
      text: "The afternoon sunlight feels so warm. By caring for and respecting one another, school becomes a safe and joyful second home for all of us!",
      text_id: "Sinar matahari sore terasa begitu hangat. Dengan saling menjaga dan menghargai, sekolah menjadi rumah kedua yang aman dan menyenangkan bagi kita semua!",
      image: "./images/kasih-hati-hangat/16.jpg",
      audio: "./audio/kasih-hati-hangat/16.mp3",
      audio_id: "./audio/kasih-hati-hangat/16_id.mp3",
      vocab: {
        "sunlight": "sinar matahari",
        "warm": "hangat",
        "respecting": "menghargai",
        "joyful": "menyenangkan / penuh sukacita",
        "second home": "rumah kedua"
      }
    }
  ],

  // KUIS PEMAHAMAN BACAAN SEBANYAK 15 SOAL
  quiz: [
    {
      q: "Siapa tokoh utama yang penuh kelembutan dan kasih sayang dalam cerita ini? (Who is the gentle and caring main character in this story?)",
      options: [
        "Kasih (Kasih)",
        "Bima (Bima)",
        "Dito (Dito)"
      ],
      answer: 0
    },
    {
      q: "Apa aksesori khas yang selalu dipakai Kasih di saku seragamnya? (What signature accessory does Kasih wear on her uniform pocket?)",
      options: [
        "Jam tangan kuning (A yellow wristwatch)",
        "Pin hati berwarna biru muda (A light-blue heart-shaped pin)",
        "Topi merah (A red cap)"
      ],
      answer: 1
    },
    {
      q: "Mengapa Bima memanggil Rani dengan julukan 'Si Kura-Kura'? (Why did Bima call Rani 'Little Turtle'?)",
      options: [
        "Karena Rani membawa kura-kura (Because Rani brought a turtle)",
        "Karena Rani memakai baju hijau (Because Rani wore a green shirt)",
        "Karena Rani berjalan pelan saat membawa buku berat (Because Rani walked slowly while carrying heavy books)"
      ],
      answer: 2
    },
    {
      q: "Mengejek teman dengan nama julukan yang menyakitkan termasuk jenis perundungan apa? (Teasing a friend with hurtful nicknames is what type of bullying?)",
      options: [
        "Perundungan verbal (Verbal bullying)",
        "Perundungan fisik (Physical bullying)",
        "Perundungan digital (Cyber bullying)"
      ],
      answer: 0
    },
    {
      q: "Apa yang dilakukan Kasih untuk menolong Rani dan mengingatkan Bima? (What did Kasih do to help Rani and remind Bima?)",
      options: [
        "Ikut tertawa bersama Bima (Laughed along with Bima)",
        "Membantu membawakan buku Rani dan mengajak Bima memanggil nama dengan baik (Helped carry Rani's books and invited Bima to use real names kindly)",
        "Memarahi Bima dengan keras (Scolded Bima loudly)"
      ],
      answer: 1
    },
    {
      q: "Tindakan Gilang mendorong bahu Putra hingga terjatuh termasuk jenis perundungan apa? (Gilang's action of pushing Putra's shoulder until he fell is what type of bullying?)",
      options: [
        "Perundungan sosial (Social bullying)",
        "Perundungan digital (Cyber bullying)",
        "Perundungan fisik (Physical bullying)"
      ],
      answer: 2
    },
    {
      q: "Menurut Kasih, tangan kita diciptakan untuk apa? (According to Kasih, what are our hands made for?)",
      options: [
        "Untuk menolong, bukan mendorong (For helping, not pushing)",
        "Untuk merebut mainan teman (For taking a friend's toys)",
        "Untuk menunjuk kesalahan orang lain (For pointing at others' mistakes)"
      ],
      answer: 0
    },
    {
      q: "Apa yang dilakukan Siti dan Maya kepada Edo di bawah pohon rindang? (What did Siti and Maya do to Edo under the shady tree?)",
      options: [
        "Membagi kue dengan Edo (Shared snacks with Edo)",
        "Berbisik dan melarang Edo ikut bermain lompat tali (Whispered and stopped Edo from joining the jump-rope game)",
        "Mengajak Edo membaca buku (Invited Edo to read a book)"
      ],
      answer: 1
    },
    {
      q: "Sengaja menjauhi atau mengucilkan teman dari permainan disebut perundungan apa? (Deliberately leaving a friend out of a game is called what kind of bullying?)",
      options: [
        "Perundungan fisik (Physical bullying)",
        "Perundungan verbal (Verbal bullying)",
        "Perundungan sosial (Social bullying)"
      ],
      answer: 2
    },
    {
      q: "Perundungan apa yang hampir dilakukan Dito di sudut baca? (What kind of bullying did Dito almost do in the reading corner?)",
      options: [
        "Perundungan digital dengan ingin menyebarkan foto lucu Lani tanpa izin (Cyber bullying by wanting to share Lani's silly photo without asking)",
        "Perundungan fisik (Physical bullying)",
        "Perundungan sosial (Social bullying)"
      ],
      answer: 0
    },
    {
      q: "Bagaimana Kasih menyadarkan Dito agar tidak menyebarkan foto Lani? (How did Kasih help Dito realize he should not share Lani's photo?)",
      options: [
        "Merebut tablet dari tangan Dito (Snatched the tablet from Dito's hands)",
        "Bertanya dengan lembut bagaimana perasaan Dito jika fotonya disebarkan tanpa izin (Gently asked how Dito would feel if his photo was shared without asking)",
        "Melaporkan Dito ke kepala sekolah (Reported Dito to the principal)"
      ],
      answer: 1
    },
    {
      q: "Apa langkah pertama untuk mengatasi perundungan saat kita mengalaminya? (What is step one to overcome bullying when we experience it?)",
      options: [
        "Membalas mengejek teman (Tease the friend back)",
        "Menangis dan bersembunyi sendirian (Cry and hide alone)",
        "Tarik napas dalam, berdiri tegak, dan katakan dengan sopan namun tegas, 'Berhenti, aku tidak suka itu' (Take a deep breath, stand tall, and say politely yet firmly, 'Stop, I do not like that')"
      ],
      answer: 2
    },
    {
      q: "Apa arti menjadi 'teman pembela' (upstander) pada langkah kedua? (What does it mean to be an 'upstander' in step two?)",
      options: [
        "Berdiri di samping teman yang diejek atau dikucilkan dan menemaninya agar merasa aman (Standing beside a friend who is teased or left out and keeping them company so they feel safe)",
        "Ikut tertawa menonton dari jauh (Joining the laughter and watching from afar)",
        "Merekam kejadian dengan ponsel (Recording the incident with a phone)"
      ],
      answer: 0
    },
    {
      q: "Mengapa kita perlu melapor kepada guru atau orang tua saat melihat perundungan? (Why should we report to a teacher or parent when we see bullying?)",
      options: [
        "Supaya mendapat hadiah (To get a prize)",
        "Karena melapor adalah tindakan berani untuk menjaga keselamatan semua teman (Because reporting is a brave action to keep every friend safe)",
        "Karena kita suka mengadu (Because we like tattling)"
      ],
      answer: 1
    },
    {
      q: "Apa janji yang diucapkan seluruh murid kelas dua di akhir cerita? (What promise did all the second-grade students make at the end of the story?)",
      options: [
        "Bermain sendiri-sendiri di kelas (To play alone in the classroom)",
        "Tidak perlu berbicara dengan teman baru (No need to talk to new friends)",
        "Memilih kata yang lembut, tangan yang menolong, dan hati yang penuh kasih (Choosing gentle words, helping hands, and hearts full of kindness)"
      ],
      answer: 2
    }
  ]
});
