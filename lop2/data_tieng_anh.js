/**
 * ============================================================================
 * KHO DỮ LIỆU TIẾNG ANH LỚP 2 (ESL – OXFORD BLUE DOT 2)
 * Dành cho bé: Dieu nhi Sim (Lớp 2A8)
 * ----------------------------------------------------------------------------
 * HƯỚNG DẪN CẬP NHẬT NHANH CHO PHỤ HUYNH:
 * 1. Video bài giảng (Module 3 & 4 — hỗ trợ cả file .mp4 tải lên thư mục lop2/video/ lẫn link YouTube):
 *    - Dùng file .mp4: "./video/endterm1_review.mp4"
 *    - Hoặc dán link YouTube: "https://www.youtube.com/watch?v=VIDEO_ID"
 *      hay "https://youtu.be/VIDEO_ID"
 * 2. File nghe Listening .mp3 (cần tải vào thư mục lop2/audio/ trên GitHub):
 *    - Spring in Japan – Bài 1 (Learn new words): "./audio/bluedot2_listening_17.mp3"
 *    - Spring in Japan – Bài 2 (Story listening): "./audio/bluedot2_listening_16.mp3"
 *    - End-Term 1 Listening (Q1, Q2, Q3): "./audio/oic_e2_practice_audio.mp3"
 *    - Nếu chưa tải file .mp3 thật lên GitHub, nút "🔊 Nghe đọc (AI)" sẽ tự động đọc dự phòng!
 * 3. Thêm bài học mới theo ngày:
 *    - Thêm một object mới vào cuối mảng dailyLessons theo đúng mẫu có sẵn.
 * ============================================================================
 */

window.ESL_GRADE2_DATA = {
  config: {
    studentName: 'Dieu nhi Sim',
    className: '2A8',
    courseTitle: 'ESL – Oxford Blue Dot 2',
    storageKey: 'esl_grade2_review_v1',
    media: {
      springEx1Audio: {
        title: 'File nghe Bài 1: Learn new words (.mp3)',
        audioUrl: './audio/bluedot2_listening_17.mp3',
        githubPath: 'lop2/audio/bluedot2_listening_17.mp3'
      },
      springEx2Audio: {
        title: 'File nghe Bài 2: Câu chuyện "Spring in Japan" (.mp3)',
        audioUrl: './audio/bluedot2_listening_16.mp3',
        githubPath: 'lop2/audio/bluedot2_listening_16.mp3'
      },
      endterm1ReviewVideo: {
        title: 'Video ôn tập tổng hợp Học kỳ 1 (End-Term 1 Review)',
        videoUrl: './video/endterm1_review.mp4',
        note: 'Hỗ trợ file .mp4 trong lop2/video/ hoặc dán link YouTube Unlisted.'
      },
      endterm1ListeningAudio: {
        title: 'File nghe chính thức Section 1 – Listening (Q1, Q2, Q3)',
        audioUrl: './audio/oic_e2_practice_audio.mp3',
        githubPath: 'lop2/audio/oic_e2_practice_audio.mp3'
      }
    }
  },

  // ==========================================================================
  // BỘ TRANH INLINE SVG SẮC NÉT CHO CÁC CÂU HỎI LISTENING / READING / WRITING / SPEAKING
  // ==========================================================================
  svgs: {
    // --- Q1a: Glue / Paintbrush / Scissors ---
    glue: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#eff6ff"/>
      <polygon points="54,18 66,18 62,8 58,8" fill="#f97316"/>
      <rect x="50" y="18" width="20" height="10" rx="3" fill="#fb923c"/>
      <rect x="40" y="28" width="40" height="54" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="3"/>
      <rect x="44" y="42" width="32" height="24" rx="5" fill="#fef08a"/>
      <text x="60" y="58" text-anchor="middle" font-size="11" font-weight="900" fill="#1d4ed8">GLUE</text>
    </svg>`,

    paintbrush: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#fef3c7"/>
      <g transform="rotate(-35 60 48)">
        <rect x="20" y="42" width="52" height="12" rx="6" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <rect x="72" y="41" width="12" height="14" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <path d="M84 41 C96 41 104 45 106 48 C100 54 92 56 84 55 Z" fill="#ec4899" stroke="#be185d" stroke-width="2"/>
        <circle cx="101" cy="54" r="3.5" fill="#ec4899"/>
      </g>
    </svg>`,

    scissors: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#fdf2f8"/>
      <line x1="48" y1="54" x2="96" y2="24" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
      <line x1="48" y1="42" x2="96" y2="72" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="62" cy="48" r="4" fill="#1e293b"/>
      <circle cx="34" cy="34" r="13" fill="none" stroke="#ef4444" stroke-width="6"/>
      <circle cx="34" cy="64" r="13" fill="none" stroke="#ef4444" stroke-width="6"/>
    </svg>`,

    // --- Q1b: Jumper / Coat / Jeans ---
    jumper: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#ecfeff"/>
      <path d="M40 22 L20 38 L28 52 L38 44 L38 78 L82 78 L82 44 L92 52 L100 38 L80 22 L68 22 C66 29 54 29 52 22 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M38 46 H82 M38 58 H82" stroke="#fef08a" stroke-width="5"/>
      <path d="M48 22 C52 30 68 30 72 22" fill="none" stroke="#0369a1" stroke-width="3"/>
    </svg>`,

    coat: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#fef2f2"/>
      <path d="M42 18 L22 34 L28 66 L39 64 L39 82 L81 82 L81 64 L92 66 L98 34 L78 18 L66 18 L60 28 L54 18 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="60" y1="28" x2="60" y2="82" stroke="#7f1d1d" stroke-width="2.5"/>
      <circle cx="53" cy="42" r="3" fill="#fef08a"/>
      <circle cx="53" cy="56" r="3" fill="#fef08a"/>
      <circle cx="53" cy="70" r="3" fill="#fef08a"/>
    </svg>`,

    jeans: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#eef2ff"/>
      <path d="M36 18 H84 L88 82 H66 L60 46 L54 82 H32 Z" fill="#3b82f6" stroke="#1e40af" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="36" y1="26" x2="84" y2="26" stroke="#1e3a8a" stroke-width="2"/>
      <circle cx="60" cy="22" r="2.5" fill="#fbbf24"/>
      <path d="M40 32 Q46 38 50 32 M70 32 Q74 38 80 32" fill="none" stroke="#93c5fd" stroke-width="2"/>
    </svg>`,

    // --- Q1c: Basketball / Baseball / Hide and seek ---
    basketball: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#fff7ed"/>
      <circle cx="60" cy="48" r="28" fill="#f97316" stroke="#9a3412" stroke-width="3"/>
      <line x1="32" y1="48" x2="88" y2="48" stroke="#9a3412" stroke-width="2.5"/>
      <line x1="60" y1="20" x2="60" y2="76" stroke="#9a3412" stroke-width="2.5"/>
      <path d="M41 27 Q54 48 41 69" fill="none" stroke="#9a3412" stroke-width="2.5"/>
      <path d="M79 27 Q66 48 79 69" fill="none" stroke="#9a3412" stroke-width="2.5"/>
    </svg>`,

    baseball: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#f0fdf4"/>
      <line x1="24" y1="74" x2="78" y2="22" stroke="#d97706" stroke-width="10" stroke-linecap="round"/>
      <circle cx="80" cy="60" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
      <path d="M72 48 Q78 60 72 72 M88 48 Q82 60 88 72" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
    </svg>`,

    hideAndSeek: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#ecfdf5"/>
      <rect x="48" y="44" width="18" height="38" rx="4" fill="#92400e"/>
      <circle cx="57" cy="36" r="22" fill="#22c55e"/>
      <circle cx="42" cy="40" r="14" fill="#16a34a"/>
      <circle cx="72" cy="40" r="14" fill="#16a34a"/>
      <!-- Peeking kid behind tree -->
      <circle cx="78" cy="62" r="9" fill="#fed7aa" stroke="#78350f" stroke-width="1.5"/>
      <circle cx="75" cy="61" r="1.5" fill="#1e293b"/>
      <circle cx="81" cy="61" r="1.5" fill="#1e293b"/>
      <path d="M74 66 Q78 69 82 66" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Counting kid -->
      <circle cx="28" cy="58" r="9" fill="#fed7aa" stroke="#78350f" stroke-width="1.5"/>
      <rect x="21" y="67" width="14" height="15" rx="4" fill="#3b82f6"/>
      <text x="28" y="45" text-anchor="middle" font-size="9" font-weight="900" fill="#0f766e">1,2,3...</text>
    </svg>`,

    // --- Q1d: Helping dad / Helping grandma / Helping friend ---
    helpDad: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#eff6ff"/>
      <circle cx="44" cy="34" r="11" fill="#fed7aa"/>
      <rect x="34" y="46" width="20" height="30" rx="6" fill="#2563eb"/>
      <circle cx="78" cy="44" r="9" fill="#fed7aa"/>
      <rect x="70" y="54" width="16" height="22" rx="5" fill="#f43f5e"/>
      <rect x="52" y="56" width="20" height="14" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
      <text x="60" y="86" text-anchor="middle" font-size="9" font-weight="800" fill="#1e40af">Dad</text>
    </svg>`,

    helpGrandma: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#f0fdf4"/>
      <!-- Grandma with bun hair -->
      <circle cx="38" cy="24" r="6" fill="#cbd5e1"/>
      <circle cx="38" cy="34" r="10" fill="#fed7aa"/>
      <path d="M28 45 L48 45 L51 74 L25 74 Z" fill="#a855f7"/>
      <!-- Girl watering flowers -->
      <circle cx="76" cy="40" r="9" fill="#fed7aa"/>
      <path d="M68 50 L84 50 L86 74 L66 74 Z" fill="#ec4899"/>
      <!-- Watering can & flower -->
      <rect x="52" y="54" width="14" height="10" rx="3" fill="#0ea5e9"/>
      <line x1="60" y1="68" x2="60" y2="82" stroke="#16a34a" stroke-width="3"/>
      <circle cx="60" cy="68" r="5" fill="#f43f5e"/>
      <circle cx="60" cy="68" r="2" fill="#facc15"/>
      <circle cx="96" cy="70" r="5" fill="#facc15"/>
      <line x1="96" y1="75" x2="96" y2="84" stroke="#16a34a" stroke-width="2.5"/>
    </svg>`,

    helpFriend: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#fefce8"/>
      <circle cx="42" cy="40" r="10" fill="#fed7aa"/>
      <rect x="33" y="51" width="18" height="25" rx="5" fill="#10b981"/>
      <circle cx="78" cy="40" r="10" fill="#fed7aa"/>
      <rect x="69" y="51" width="18" height="25" rx="5" fill="#ec4899"/>
      <!-- Backpack between them -->
      <rect x="51" y="52" width="18" height="22" rx="5" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <rect x="54" y="62" width="12" height="8" rx="2" fill="#fed7aa"/>
    </svg>`,

    // --- Q2: Listening Match activities ---
    throwBall: `<svg viewBox="0 0 140 96" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="132" height="88" rx="16" fill="#e0f2fe"/>
      <circle cx="48" cy="34" r="11" fill="#fed7aa"/>
      <path d="M40 46 H56 L58 72 H38 Z" fill="#3b82f6"/>
      <line x1="56" y1="50" x2="76" y2="36" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
      <circle cx="98" cy="28" r="11" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <path d="M78 36 Q86 24 90 28" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="3,3"/>
      <text x="70" y="86" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Throwing a ball</text>
    </svg>`,

    feedLamb: `<svg viewBox="0 0 140 96" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="132" height="88" rx="16" fill="#ecfdf5"/>
      <!-- Girl -->
      <circle cx="42" cy="36" r="10" fill="#fed7aa"/>
      <path d="M33 48 H51 L54 74 H30 Z" fill="#ec4899"/>
      <line x1="50" y1="54" x2="66" y2="58" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <!-- Little white lamb -->
      <ellipse cx="94" cy="58" rx="18" ry="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="77" cy="53" r="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="75" cy="52" r="1.5" fill="#1e293b"/>
      <line x1="84" y1="68" x2="84" y2="78" stroke="#64748b" stroke-width="3"/>
      <line x1="102" y1="68" x2="102" y2="78" stroke="#64748b" stroke-width="3"/>
      <text x="70" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">Feeding a lamb</text>
    </svg>`,

    doKarate: `<svg viewBox="0 0 140 96" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="132" height="88" rx="16" fill="#fef3c7"/>
      <circle cx="68" cy="26" r="10" fill="#fed7aa"/>
      <rect x="57" y="38" width="22" height="24" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <rect x="57" y="51" width="22" height="5" fill="#1e293b"/>
      <line x1="57" y1="44" x2="36" y2="38" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <line x1="79" y1="44" x2="102" y2="38" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <line x1="63" y1="62" x2="54" y2="78" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <line x1="74" y1="62" x2="96" y2="68" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <text x="70" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Doing karate</text>
    </svg>`,

    writeCard: `<svg viewBox="0 0 140 96" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="132" height="88" rx="16" fill="#fdf2f8"/>
      <rect x="38" y="18" width="64" height="52" rx="8" fill="#ffffff" stroke="#ec4899" stroke-width="3"/>
      <path d="M70 58 C56 46 50 38 56 31 C61 26 67 29 70 34 C73 29 79 26 84 31 C90 38 84 46 70 58 Z" fill="#f43f5e"/>
      <line x1="94" y1="54" x2="112" y2="34" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="70" y="86" text-anchor="middle" font-size="10" font-weight="800" fill="#be185d">Writing a heart card</text>
    </svg>`,

    // --- Q4: Reading Match scenes ---
    rubOutCat: `<svg viewBox="0 0 180 115" class="w-40 h-26 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="172" height="107" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="18" y="14" width="110" height="62" rx="6" fill="#14532d" stroke="#92400e" stroke-width="5"/>
      <text x="58" y="52" font-size="24" font-weight="900" fill="#ffffff" opacity="0.85">cat</text>
      <rect x="86" y="38" width="18" height="12" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
      <!-- Boy -->
      <circle cx="136" cy="44" r="13" fill="#fed7aa"/>
      <path d="M124 38 C126 27 146 27 148 38 Z" fill="#1e293b"/>
      <rect x="124" y="58" width="24" height="36" rx="7" fill="#3b82f6"/>
      <line x1="126" y1="64" x2="104" y2="46" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
    </svg>`,

    grandpaStory: `<svg viewBox="0 0 180 115" class="w-40 h-26 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="172" height="107" rx="16" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
      <!-- Sofa -->
      <rect x="20" y="52" width="140" height="44" rx="12" fill="#f59e0b"/>
      <rect x="14" y="64" width="18" height="32" rx="7" fill="#d97706"/>
      <rect x="148" y="64" width="18" height="32" rx="7" fill="#d97706"/>
      <!-- Grandpa -->
      <circle cx="62" cy="40" r="13" fill="#fed7aa"/>
      <path d="M49 36 Q62 24 75 36" fill="#e2e8f0"/>
      <circle cx="58" cy="40" r="3.5" fill="none" stroke="#334155" stroke-width="1.5"/>
      <circle cx="67" cy="40" r="3.5" fill="none" stroke="#334155" stroke-width="1.5"/>
      <rect x="48" y="54" width="28" height="32" rx="7" fill="#10b981"/>
      <!-- Grandson -->
      <circle cx="116" cy="46" r="11" fill="#fed7aa"/>
      <path d="M105 42 Q116 32 127 42" fill="#1e293b"/>
      <rect x="105" y="58" width="22" height="28" rx="6" fill="#3b82f6"/>
      <!-- Open storybook -->
      <path d="M74 62 L90 58 L106 62 L106 80 L90 76 L74 80 Z" fill="#ffffff" stroke="#6366f1" stroke-width="2.5"/>
      <line x1="90" y1="58" x2="90" y2="76" stroke="#6366f1" stroke-width="2"/>
    </svg>`,

    rollerblading: `<svg viewBox="0 0 180 115" class="w-40 h-26 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="172" height="107" rx="16" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="2"/>
      <rect x="4" y="82" width="172" height="29" rx="10" fill="#cbd5e1"/>
      <!-- Girl 1 -->
      <circle cx="60" cy="34" r="11" fill="#fed7aa"/>
      <path d="M48 33 C50 18 70 18 72 33 Z" fill="#ec4899"/>
      <path d="M50 46 H70 L74 72 H46 Z" fill="#f43f5e"/>
      <rect x="48" y="76" width="12" height="6" rx="2" fill="#1e293b"/>
      <rect x="64" y="76" width="12" height="6" rx="2" fill="#1e293b"/>
      <circle cx="51" cy="85" r="3" fill="#0ea5e9"/><circle cx="58" cy="85" r="3" fill="#0ea5e9"/>
      <circle cx="67" cy="85" r="3" fill="#0ea5e9"/><circle cx="74" cy="85" r="3" fill="#0ea5e9"/>
      <!-- Girl 2 -->
      <circle cx="122" cy="34" r="11" fill="#fed7aa"/>
      <path d="M110 33 C112 18 132 18 134 33 Z" fill="#8b5cf6"/>
      <path d="M112 46 H132 L136 72 H108 Z" fill="#0ea5e9"/>
      <rect x="110" y="76" width="12" height="6" rx="2" fill="#1e293b"/>
      <rect x="126" y="76" width="12" height="6" rx="2" fill="#1e293b"/>
      <circle cx="113" cy="85" r="3" fill="#ec4899"/><circle cx="120" cy="85" r="3" fill="#ec4899"/>
      <circle cx="129" cy="85" r="3" fill="#ec4899"/><circle cx="136" cy="85" r="3" fill="#ec4899"/>
    </svg>`,

    eatChopsticks: `<svg viewBox="0 0 180 115" class="w-40 h-26 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="172" height="107" rx="16" fill="#fff1f2" stroke="#fecdd3" stroke-width="2"/>
      <!-- Girl -->
      <circle cx="90" cy="36" r="14" fill="#fed7aa"/>
      <path d="M75 34 C76 16 104 16 105 34 C108 42 106 50 100 48 L100 32 L80 32 L80 48 C74 50 72 42 75 34 Z" fill="#1e293b"/>
      <circle cx="85" cy="36" r="1.8" fill="#1e293b"/><circle cx="95" cy="36" r="1.8" fill="#1e293b"/>
      <path d="M86 42 Q90 46 94 42" fill="none" stroke="#be185d" stroke-width="2"/>
      <path d="M72 52 H108 L112 80 H68 Z" fill="#fb7185"/>
      <!-- Table & Bowl of rice -->
      <rect x="20" y="78" width="140" height="24" rx="6" fill="#fde68a"/>
      <path d="M68 74 Q90 96 112 74 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <ellipse cx="90" cy="74" rx="20" ry="7" fill="#ffffff"/>
      <!-- Chopsticks -->
      <line x1="94" y1="68" x2="128" y2="52" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
      <line x1="94" y1="71" x2="130" y2="60" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    // --- Q6: Classroom scene (2 boys making heart cards + 1 girl eating cherries) ---
    q6ClassroomScene: `<svg viewBox="0 0 460 210" class="w-full max-w-lg mx-auto rounded-2xl border-2 border-sky-200 shadow-sm" xmlns="http://www.w3.org/2000/svg">
      <!-- Classroom Wall & Board -->
      <rect width="460" height="210" fill="#f0f9ff"/>
      <rect x="24" y="14" width="175" height="62" rx="6" fill="#15803d" stroke="#92400e" stroke-width="5"/>
      <text x="112" y="42" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">CLASSROOM 2A8</text>
      <text x="112" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#fef08a">Art &amp; Craft Time 🎨</text>
      <!-- Window -->
      <rect x="355" y="14" width="82" height="58" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <circle cx="412" cy="34" r="10" fill="#facc15"/>
      <line x1="396" y1="14" x2="396" y2="72" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="355" y1="43" x2="437" y2="43" stroke="#0284c7" stroke-width="2.5"/>
      <!-- Floor -->
      <rect x="0" y="168" width="460" height="42" fill="#e2e8f0"/>

      <!-- LEFT DESK: 2 Boys making heart cards with glue & scissors -->
      <!-- Boy 1 -->
      <circle cx="95" cy="96" r="15" fill="#fed7aa"/>
      <path d="M80 92 Q95 76 110 92" fill="#1e293b"/>
      <circle cx="90" cy="96" r="2" fill="#1e293b"/><circle cx="100" cy="96" r="2" fill="#1e293b"/>
      <path d="M91 103 Q95 106 99 103" fill="none" stroke="#9a3412" stroke-width="2"/>
      <rect x="78" y="112" width="34" height="32" rx="8" fill="#3b82f6"/>
      <!-- Boy 2 -->
      <circle cx="195" cy="96" r="15" fill="#fed7aa"/>
      <path d="M180 92 Q195 76 210 92" fill="#78350f"/>
      <circle cx="190" cy="96" r="2" fill="#1e293b"/><circle cx="200" cy="96" r="2" fill="#1e293b"/>
      <path d="M191 103 Q195 106 199 103" fill="none" stroke="#9a3412" stroke-width="2"/>
      <rect x="178" y="112" width="34" height="32" rx="8" fill="#10b981"/>
      <!-- Desk 1 -->
      <rect x="44" y="136" width="205" height="16" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
      <rect x="56" y="152" width="10" height="38" fill="#b45309"/>
      <rect x="226" y="152" width="10" height="38" fill="#b45309"/>
      <!-- Items on Desk 1: Heart cards, Glue, Scissors -->
      <rect x="74" y="122" width="36" height="22" rx="3" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
      <path d="M92 140 C86 135 84 131 87 128 C89 126 91 128 92 130 C93 128 95 126 97 128 C100 131 98 135 92 140 Z" fill="#f43f5e"/>
      <rect x="128" y="116" width="14" height="22" rx="3" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <polygon points="131,116 139,116 135,109" fill="#f97316"/>
      <text x="135" y="131" text-anchor="middle" font-size="6" font-weight="900" fill="#1d4ed8">GLUE</text>
      <!-- Scissors -->
      <line x1="158" y1="132" x2="178" y2="122" stroke="#64748b" stroke-width="3"/>
      <line x1="158" y1="126" x2="178" y2="136" stroke="#64748b" stroke-width="3"/>
      <circle cx="155" cy="126" r="4" fill="none" stroke="#ef4444" stroke-width="2"/>
      <circle cx="155" cy="134" r="4" fill="none" stroke="#ef4444" stroke-width="2"/>
      <rect x="186" y="122" width="36" height="22" rx="3" fill="#fef08a" stroke="#ec4899" stroke-width="2"/>
      <path d="M204 140 C198 135 196 131 199 128 C201 126 203 128 204 130 C205 128 207 126 209 128 C212 131 210 135 204 140 Z" fill="#f43f5e"/>

      <!-- RIGHT DESK: Girl eating cherries -->
      <circle cx="348" cy="96" r="15" fill="#fed7aa"/>
      <path d="M332 94 C334 74 362 74 364 94 C368 106 364 114 358 110 L358 92 L338 92 L338 110 C332 114 328 106 332 94 Z" fill="#1e293b"/>
      <circle cx="343" cy="96" r="2" fill="#1e293b"/><circle cx="353" cy="96" r="2" fill="#1e293b"/>
      <path d="M344 103 Q348 107 352 103" fill="none" stroke="#be185d" stroke-width="2"/>
      <rect x="332" y="112" width="32" height="32" rx="8" fill="#ec4899"/>
      <!-- Desk 2 -->
      <rect x="288" y="136" width="132" height="16" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
      <rect x="300" y="152" width="10" height="38" fill="#b45309"/>
      <rect x="398" y="152" width="10" height="38" fill="#b45309"/>
      <!-- Bowl of cherries -->
      <path d="M324 132 Q348 148 372 132 Z" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
      <circle cx="338" cy="129" r="6" fill="#dc2626"/>
      <circle cx="350" cy="128" r="6" fill="#ef4444"/>
      <circle cx="360" cy="129" r="6" fill="#b91c1c"/>
      <path d="M338 123 Q344 112 350 122 M350 122 Q356 112 360 123" fill="none" stroke="#16a34a" stroke-width="2"/>
    </svg>`,

    // --- Q7d: Lamb ---
    lamb: `<svg viewBox="0 0 120 96" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="84" rx="16" fill="#ecfdf5"/>
      <circle cx="56" cy="48" r="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="72" cy="48" r="15" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="64" cy="38" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="38" cy="46" r="11" fill="#fef3c7" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="35" cy="45" r="2" fill="#1e293b"/>
      <path d="M32 50 Q36 53 40 50" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <ellipse cx="45" cy="40" rx="5" ry="3" fill="#fed7aa"/>
      <line x1="50" y1="62" x2="50" y2="78" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="62" x2="76" y2="78" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    // --- Q9: Writing Complete Sentence Scenes ---
    bakeCookies: `<svg viewBox="0 0 220 120" class="w-48 h-28 mx-auto rounded-2xl border border-amber-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="120" fill="#fffbeb"/>
      <!-- Girl chef -->
      <path d="M88 26 C84 14 100 10 110 14 C120 10 136 14 132 26 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="110" cy="42" r="14" fill="#fed7aa"/>
      <circle cx="105" cy="42" r="2" fill="#1e293b"/><circle cx="115" cy="42" r="2" fill="#1e293b"/>
      <path d="M106 48 Q110 52 114 48" fill="none" stroke="#be185d" stroke-width="2"/>
      <rect x="92" y="57" width="36" height="32" rx="8" fill="#f472b6"/>
      <!-- Kitchen counter & cookie tray -->
      <rect x="20" y="84" width="180" height="30" rx="6" fill="#fed7aa"/>
      <rect x="64" y="74" width="92" height="14" rx="4" fill="#64748b"/>
      <circle cx="84" cy="79" r="7" fill="#d97706"/><circle cx="82" cy="78" r="1.2" fill="#451a03"/><circle cx="86" cy="80" r="1.2" fill="#451a03"/>
      <circle cx="110" cy="79" r="7" fill="#d97706"/><circle cx="108" cy="78" r="1.2" fill="#451a03"/><circle cx="112" cy="81" r="1.2" fill="#451a03"/>
      <circle cx="136" cy="79" r="7" fill="#d97706"/><circle cx="134" cy="77" r="1.2" fill="#451a03"/><circle cx="138" cy="80" r="1.2" fill="#451a03"/>
    </svg>`,

    snowyHouse: `<svg viewBox="0 0 220 120" class="w-48 h-28 mx-auto rounded-2xl border border-sky-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="120" fill="#dbeafe"/>
      <rect x="0" y="92" width="220" height="28" fill="#ffffff"/>
      <!-- House -->
      <rect x="74" y="54" width="72" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
      <polygon points="64,56 110,24 156,56" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <path d="M64,56 L110,24 L156,56" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      <rect x="100" y="70" width="20" height="28" rx="3" fill="#92400e"/>
      <rect x="82" y="64" width="12" height="12" fill="#fde047" stroke="#92400e" stroke-width="1.5"/>
      <!-- Snowflakes -->
      <circle cx="32" cy="26" r="4" fill="#ffffff"/><circle cx="52" cy="48" r="3.5" fill="#ffffff"/>
      <circle cx="28" cy="70" r="4" fill="#ffffff"/><circle cx="176" cy="30" r="4.5" fill="#ffffff"/>
      <circle cx="192" cy="60" r="3.5" fill="#ffffff"/><circle cx="164" cy="76" r="4" fill="#ffffff"/>
      <circle cx="144" cy="18" r="3.5" fill="#ffffff"/><circle cx="72" cy="20" r="3.5" fill="#ffffff"/>
    </svg>`,

    peopleAtStore: `<svg viewBox="0 0 220 120" class="w-48 h-28 mx-auto rounded-2xl border border-emerald-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="120" fill="#f0fdf4"/>
      <!-- Storefront -->
      <rect x="26" y="24" width="168" height="84" rx="6" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/>
      <rect x="22" y="16" width="176" height="22" rx="6" fill="#0ea5e9"/>
      <text x="110" y="31" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">STORE / SHOP</text>
      <!-- Shelves -->
      <rect x="38" y="48" width="58" height="8" rx="2" fill="#f59e0b"/>
      <circle cx="50" cy="44" r="5" fill="#ef4444"/><circle cx="64" cy="44" r="5" fill="#22c55e"/><circle cx="78" cy="44" r="5" fill="#facc15"/>
      <rect x="38" y="68" width="58" height="8" rx="2" fill="#f59e0b"/>
      <rect x="44" y="58" width="10" height="10" fill="#60a5fa"/><rect x="60" y="58" width="10" height="10" fill="#f472b6"/>
      <!-- People shopping -->
      <circle cx="128" cy="58" r="9" fill="#fed7aa"/><rect x="120" y="68" width="16" height="28" rx="5" fill="#6366f1"/>
      <circle cx="164" cy="62" r="8" fill="#fed7aa"/><rect x="157" y="71" width="14" height="25" rx="5" fill="#ec4899"/>
      <rect x="138" y="76" width="16" height="14" rx="3" fill="#f97316"/>
    </svg>`,

    // --- MODULE 4 PART 2: Classroom Picture Questions (Rich Detailed SVG) ---
    speakingClassroomPicture: `<svg viewBox="0 0 560 280" class="w-full max-w-2xl mx-auto rounded-3xl border-2 border-indigo-200 shadow-md" xmlns="http://www.w3.org/2000/svg">
      <!-- Background Wall & Floor -->
      <rect width="560" height="215" fill="#fefce8"/>
      <rect y="215" width="560" height="65" fill="#e2e8f0"/>

      <!-- Sunny Window on Right -->
      <rect x="415" y="20" width="120" height="88" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>
      <circle cx="496" cy="48" r="16" fill="#facc15"/>
      <g stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round">
        <line x1="496" y1="24" x2="496" y2="28"/><line x1="496" y1="68" x2="496" y2="72"/>
        <line x1="472" y1="48" x2="476" y2="48"/><line x1="516" y1="48" x2="520" y2="48"/>
      </g>
      <ellipse cx="448" cy="58" rx="18" ry="10" fill="#ffffff" opacity="0.9"/>
      <line x1="475" y1="20" x2="475" y2="108" stroke="#0284c7" stroke-width="3"/>
      <line x1="415" y1="64" x2="535" y2="64" stroke="#0284c7" stroke-width="3"/>

      <!-- Classroom Poster on Left Wall -->
      <rect x="24" y="22" width="115" height="66" rx="8" fill="#15803d" stroke="#92400e" stroke-width="4"/>
      <text x="81" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">WORKING</text>
      <text x="81" y="64" text-anchor="middle" font-size="11" font-weight="900" fill="#fef08a">TOGETHER!</text>

      <!-- BACKGROUND: 2 Classmates sharing a glue bottle -->
      <g>
        <rect x="215" y="102" width="130" height="12" rx="4" fill="#cbd5e1"/>
        <!-- Kid A -->
        <circle cx="246" cy="70" r="13" fill="#fed7aa"/>
        <path d="M233 66 Q246 52 259 66" fill="#1e293b"/>
        <rect x="234" y="84" width="24" height="22" rx="6" fill="#0ea5e9"/>
        <!-- Kid B -->
        <circle cx="314" cy="70" r="13" fill="#fed7aa"/>
        <path d="M300 66 Q314 50 328 66" fill="#78350f"/>
        <rect x="302" y="84" width="24" height="22" rx="6" fill="#a855f7"/>
        <!-- Shared Glue bottle in center -->
        <rect x="272" y="78" width="16" height="22" rx="3" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <polygon points="276,78 284,78 280,71" fill="#f97316"/>
        <text x="280" y="92" text-anchor="middle" font-size="5.5" font-weight="900" fill="#1d4ed8">GLUE</text>
        <text x="280" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Sharing glue 🤝</text>
      </g>

      <!-- TEACHER standing on the left beside the main table -->
      <g>
        <circle cx="72" cy="118" r="18" fill="#fed7aa"/>
        <path d="M53 116 C54 92 90 92 91 116 C94 128 90 138 84 134 L84 112 L60 112 L60 134 C54 138 50 128 53 116 Z" fill="#78350f"/>
        <circle cx="66" cy="118" r="2" fill="#1e293b"/><circle cx="78" cy="118" r="2" fill="#1e293b"/>
        <path d="M67 126 Q72 131 77 126" fill="none" stroke="#be185d" stroke-width="2"/>
        <path d="M52 138 H92 L98 228 H46 Z" fill="#6366f1"/>
        <text x="72" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#4338ca">Teacher</text>
      </g>

      <!-- 4 STUDENTS AROUND THE MAIN CRAFT TABLE -->
      <!-- Student 1 (back left) -->
      <circle cx="195" cy="144" r="14" fill="#fed7aa"/>
      <path d="M181 140 Q195 124 209 140" fill="#1e293b"/>
      <rect x="180" y="159" width="30" height="24" rx="7" fill="#3b82f6"/>
      <!-- Student 2 (back right) -->
      <circle cx="345" cy="144" r="14" fill="#fed7aa"/>
      <path d="M330 142 C332 124 358 124 360 142" fill="#92400e"/>
      <rect x="330" y="159" width="30" height="24" rx="7" fill="#ec4899"/>
      <!-- Student 3 (left side) -->
      <circle cx="144" cy="166" r="14" fill="#fed7aa"/>
      <path d="M130 162 Q144 148 158 162" fill="#451a03"/>
      <rect x="129" y="181" width="30" height="36" rx="7" fill="#10b981"/>
      <!-- Student 4 (right side) -->
      <circle cx="408" cy="166" r="14" fill="#fed7aa"/>
      <path d="M394 162 Q408 148 422 162" fill="#1e293b"/>
      <rect x="393" y="181" width="30" height="36" rx="7" fill="#f97316"/>

      <!-- MAIN TABLE -->
      <rect x="155" y="176" width="242" height="58" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
      <rect x="172" y="234" width="12" height="32" fill="#b45309"/>
      <rect x="368" y="234" width="12" height="32" fill="#b45309"/>

      <!-- ITEMS ON THE TABLE -->
      <!-- 1. Box of Crayons -->
      <rect x="172" y="188" width="36" height="28" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <rect x="176" y="181" width="5" height="9" fill="#ef4444"/>
      <rect x="183" y="181" width="5" height="9" fill="#3b82f6"/>
      <rect x="190" y="181" width="5" height="9" fill="#22c55e"/>
      <rect x="197" y="181" width="5" height="9" fill="#a855f7"/>
      <text x="190" y="207" text-anchor="middle" font-size="7" font-weight="900" fill="#854d0e">CRAYONS</text>

      <!-- 2. Flower & Heart Card in center -->
      <rect x="234" y="184" width="68" height="42" rx="6" fill="#ffffff" stroke="#ec4899" stroke-width="2.5"/>
      <path d="M256 216 C246 208 243 202 247 197 C250 194 254 196 256 199 C258 196 262 194 265 197 C269 202 266 208 256 216 Z" fill="#f43f5e"/>
      <!-- Little flower on card -->
      <circle cx="284" cy="204" r="4" fill="#facc15"/>
      <circle cx="284" cy="197" r="3.5" fill="#fb7185"/><circle cx="284" cy="211" r="3.5" fill="#fb7185"/>
      <circle cx="277" cy="204" r="3.5" fill="#fb7185"/><circle cx="291" cy="204" r="3.5" fill="#fb7185"/>

      <!-- 3. Glue bottle -->
      <rect x="314" y="188" width="18" height="28" rx="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <polygon points="318,188 328,188 323,180" fill="#f97316"/>
      <text x="323" y="205" text-anchor="middle" font-size="6" font-weight="900" fill="#1d4ed8">GLUE</text>

      <!-- 4. Scissors -->
      <line x1="346" y1="202" x2="368" y2="190" stroke="#475569" stroke-width="3"/>
      <line x1="346" y1="196" x2="368" y2="208" stroke="#475569" stroke-width="3"/>
      <circle cx="343" cy="195" r="4.5" fill="none" stroke="#ef4444" stroke-width="2.5"/>
      <circle cx="343" cy="205" r="4.5" fill="none" stroke="#ef4444" stroke-width="2.5"/>

      <!-- 5. Colored paper sheets -->
      <rect x="364" y="210" width="24" height="16" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="368" y="214" width="24" height="16" rx="2" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
    </svg>`
  },

  // ==========================================================================
  // MODULE 1: BÀI HỌC THEO NGÀY (THÁNG 12/2026 — 10 BUỔI HỌC: 01/12 → 21/12)
  // ==========================================================================
  dailyLessons: [
    {
      id: 'dec01_02',
      dateLabel: '01/12 & 02/12',
      sessionCount: 2,
      unit: 'Unit 1',
      title: 'Why are relationships important? (Gia đình lớn)',
      themeColor: 'sky',
      icon: '👨‍👩‍👧‍👦',
      vocab: [
        { word: 'grandparents', phonetic: '/ˈɡræn.peə.rənts/', meaning: 'ông bà', emoji: '👴👵', example: 'I love visiting my grandparents on weekends.' },
        { word: 'grandson', phonetic: '/ˈɡræn.sʌn/', meaning: 'cháu trai', emoji: '👦', example: 'He is a helpful grandson.' },
        { word: 'granddaughter', phonetic: '/ˈɡræn.dɔː.tər/', meaning: 'cháu gái', emoji: '👧', example: 'She is a sweet granddaughter.' },
        { word: 'cook a meal', phonetic: '/kʊk ə miːl/', meaning: 'nấu bữa ăn', emoji: '🍳', example: 'We cook a meal together every Sunday.' },
        { word: 'tell a story', phonetic: '/tel ə ˈstɔː.ri/', meaning: 'kể chuyện', emoji: '📖', example: 'My grandpa likes to tell a story before bed.' },
        { word: 'take a walk', phonetic: '/teɪk ə wɔːk/', meaning: 'đi dạo', emoji: '🚶', example: 'My family likes to take a walk in the park.' },
        { word: 'do chores', phonetic: '/duː tʃɔːrz/', meaning: 'làm việc nhà', emoji: '🧹', example: 'I do chores to help my mom.' },
        { word: 'treats', phonetic: '/triːts/', meaning: 'đồ ăn vặt / quà thưởng', emoji: '🧁', example: 'Grandma makes yummy treats for us.' },
        { word: 'watering can', phonetic: '/ˈwɔː.tə.rɪŋ kæn/', meaning: 'bình tưới cây', emoji: '🪴', example: 'I use a watering can to water the flowers.' },
        { word: 'card', phonetic: '/kɑːrd/', meaning: 'tấm thiệp', emoji: '💌', example: 'I make a birthday card for my friend.' }
      ],
      patterns: [
        { en: 'Why are relationships important? – They help each other / spend time together.', vi: 'Tại sao các mối quan hệ lại quan trọng? – Vì mọi người giúp đỡ nhau / dành thời gian bên nhau.' },
        { en: 'What does your family do together? – We cook a meal / take a walk together.', vi: 'Gia đình con thường làm gì cùng nhau? – Chúng con nấu ăn / đi dạo cùng nhau.' }
      ],
      quiz: [
        {
          id: 'd01_q1', type: 'mcq',
          prompt: 'Từ tiếng Anh nào có nghĩa là "ông bà"?',
          options: ['grandson', 'grandparents', 'granddaughter', 'parents'],
          answer: 'grandparents',
          hint: 'Gồm "grand" + "parents" (bố mẹ của bố/mẹ).',
          explanation: '<b>grandparents</b> nghĩa là ông bà (grandson: cháu trai, granddaughter: cháu gái).'
        },
        {
          id: 'd01_q2', type: 'mcq',
          prompt: 'Điền cụm từ đúng: "My grandpa likes to _____ before bed." (Ông nội tớ thích kể chuyện trước khi ngủ.)',
          options: ['do chores', 'cook a meal', 'tell a story', 'take a walk'],
          answer: 'tell a story',
          hint: 'Kể chuyện là "tell a ...".',
          explanation: '<b>tell a story</b> = kể một câu chuyện.'
        },
        {
          id: 'd01_q3', type: 'mcq',
          prompt: 'Bé dùng vật nào để tưới hoa? "I use a _____ to water the flowers."',
          options: ['card', 'treats', 'watering can', 'grandson'],
          answer: 'watering can',
          hint: 'Bình tưới cây có từ "water" (nước).',
          explanation: '<b>watering can</b> = bình tưới cây.'
        },
        {
          id: 'd01_q4', type: 'fill',
          prompt: 'Điền 1 từ còn thiếu: "Grandma makes yummy _____ for us." (Bà làm đồ ăn vặt/quà thưởng ngon cho chúng tớ.)',
          answers: ['treats'],
          displayAnswer: 'treats',
          hint: 'Từ bắt đầu bằng chữ "t", có 6 chữ cái, số nhiều.',
          explanation: '<b>treats</b> nghĩa là đồ ăn vặt hoặc quà thưởng.'
        },
        {
          id: 'd01_q5', type: 'mcq',
          prompt: 'Trả lời câu hỏi: "What does your family do together?"',
          options: ['We do chores together.', 'Yes, it is sunny.', 'It is a card.', 'She is my granddaughter.'],
          answer: 'We do chores together.',
          hint: 'Câu hỏi hỏi gia đình con làm gì cùng nhau → dùng "We ... together."',
          explanation: 'Mẫu câu chuẩn: <b>We [hoạt động] together.</b> (We do chores together = Chúng con làm việc nhà cùng nhau).'
        }
      ]
    },
    {
      id: 'dec03',
      dateLabel: '03/12',
      sessionCount: 1,
      unit: 'Unit 1 – Lesson 4',
      title: 'Hoạt động tình bạn (Friendship Activities)',
      themeColor: 'pink',
      icon: '🍪',
      vocab: [
        { word: 'bake cookies', phonetic: '/beɪk ˈkʊk.iz/', meaning: 'nướng bánh quy', emoji: '🍪', example: 'We like to bake cookies in the kitchen.' },
        { word: 'watch cartoons', phonetic: '/wɒtʃ kɑːrˈtuːnz/', meaning: 'xem hoạt hình', emoji: '📺', example: 'My friends and I watch cartoons together.' },
        { word: 'do puzzles', phonetic: '/duː ˈpʌz.əlz/', meaning: 'chơi xếp hình', emoji: '🧩', example: 'We like to do puzzles after school.' },
        { word: 'do karate', phonetic: '/duː kəˈrɑː.ti/', meaning: 'tập võ karate', emoji: '🥋', example: 'They do karate every Tuesday.' },
        { word: 'forget', phonetic: '/fərˈɡet/', meaning: 'quên', emoji: '🤔', example: "Don't forget your notebook!" },
        { word: 'alone', phonetic: '/əˈləʊn/', meaning: 'một mình', emoji: '🧍', example: "I don't want to play alone." }
      ],
      patterns: [
        { en: 'What do you and your friends like to do? – We like to bake cookies / do puzzles.', vi: 'Con và các bạn thích làm gì? – Chúng con thích nướng bánh quy / chơi xếp hình.' }
      ],
      quiz: [
        {
          id: 'd03_q1', type: 'mcq',
          prompt: '"We like to _____ in the kitchen." (Chúng tớ thích nướng bánh quy trong bếp.)',
          options: ['do karate', 'bake cookies', 'watch cartoons', 'forget'],
          answer: 'bake cookies',
          hint: 'Trong bếp (kitchen) mình làm bánh quy nhé!',
          explanation: '<b>bake cookies</b> = nướng bánh quy.'
        },
        {
          id: 'd03_q2', type: 'mcq',
          prompt: 'Cụm từ "chơi xếp hình" trong tiếng Anh là gì?',
          options: ['do puzzles', 'do karate', 'do chores', 'watch cartoons'],
          answer: 'do puzzles',
          hint: 'Mảnh ghép xếp hình là "puzzles".',
          explanation: '<b>do puzzles</b> = chơi xếp hình / ghép tranh.'
        },
        {
          id: 'd03_q3', type: 'fill',
          prompt: 'Điền 1 từ: "I don\'t want to play _____." (Tớ không muốn chơi một mình.)',
          answers: ['alone'],
          displayAnswer: 'alone',
          hint: 'Từ gồm 5 chữ cái, bắt đầu bằng "a".',
          explanation: '<b>alone</b> = một mình.'
        },
        {
          id: 'd03_q4', type: 'mcq',
          prompt: 'Chọn nghĩa đúng của câu: "Don\'t forget your notebook!"',
          options: ['Đừng quên quyển vở của con nhé!', 'Hãy xem hoạt hình đi!', 'Chúng ta cùng tập võ karate nhé!', 'Tớ thích nướng bánh quy.'],
          answer: 'Đừng quên quyển vở của con nhé!',
          hint: 'Từ "forget" có nghĩa là quên.',
          explanation: '<b>Don\'t forget</b> = Đừng quên; <b>notebook</b> = quyển vở.'
        },
        {
          id: 'd03_q5', type: 'mcq',
          prompt: 'Từ nào đi cùng với động từ "do"?',
          options: ['cookies', 'cartoons', 'karate', 'alone'],
          answer: 'karate',
          hint: 'Tập võ karate là "do ...".',
          explanation: 'Ta nói <b>do karate</b> (tập võ karate) và <b>do puzzles</b> (chơi xếp hình).'
        }
      ]
    },
    {
      id: 'dec04',
      dateLabel: '04/12',
      sessionCount: 1,
      unit: 'Unit 1 – Grammar',
      title: 'Đại từ Chủ ngữ & Tân ngữ (Subject & Object Pronouns)',
      themeColor: 'violet',
      icon: '🔗',
      grammarNote: 'Đại từ chủ ngữ (đứng trước động từ: I, you, he, she, it, we, they) chuyển thành Đại từ tân ngữ (đứng sau động từ hoặc giới từ như "with": me, you, him, her, it, us, them).',
      pronounPairs: [
        { subject: 'I', object: 'me', vi: 'tôi / con' },
        { subject: 'you', object: 'you', vi: 'bạn' },
        { subject: 'he', object: 'him', vi: 'anh ấy / ông ấy' },
        { subject: 'she', object: 'her', vi: 'cô ấy / bà ấy' },
        { subject: 'it', object: 'it', vi: 'nó (đồ vật/con vật)' },
        { subject: 'we', object: 'us', vi: 'chúng tôi / chúng con' },
        { subject: 'they', object: 'them', vi: 'họ / chúng' }
      ],
      vocab: [
        { word: 'I → me', phonetic: '/aɪ/ → /miː/', meaning: 'tôi / con', emoji: '🙋', example: 'She helps me.' },
        { word: 'you → you', phonetic: '/juː/ → /juː/', meaning: 'bạn', emoji: '🫵', example: 'I like playing with you.' },
        { word: 'he → him', phonetic: '/hiː/ → /hɪm/', meaning: 'anh ấy / ông ấy', emoji: '👦', example: 'I help him with the chores.' },
        { word: 'she → her', phonetic: '/ʃiː/ → /hɜːr/', meaning: 'cô ấy / bà ấy', emoji: '👧', example: 'Grandpa tells her a story.' },
        { word: 'it → it', phonetic: '/ɪt/ → /ɪt/', meaning: 'nó', emoji: '🐶', example: 'This is my dog. I feed it every day.' },
        { word: 'we → us', phonetic: '/wiː/ → /ʌs/', meaning: 'chúng tôi', emoji: '👨‍👩‍👧', example: 'Grandma makes yummy treats for us.' },
        { word: 'they → them', phonetic: '/ðeɪ/ → /ðem/', meaning: 'họ', emoji: '👫', example: 'I am playing basketball with them.' }
      ],
      patterns: [
        { en: 'She helps me.', vi: 'Cô ấy / Bạn ấy giúp tớ.' },
        { en: 'I help him with the chores.', vi: 'Con giúp ông ấy / anh ấy làm việc nhà.' },
        { en: 'I am playing basketball with them.', vi: 'Con đang chơi bóng rổ cùng với các bạn ấy.' }
      ],
      quiz: [
        {
          id: 'd04_q1', type: 'mcq',
          prompt: 'Điền đại từ đúng: "This is my grandpa. I help _____ with the chores."',
          options: ['he', 'him', 'her', 'they'],
          answer: 'him',
          hint: 'Ông nội là "he" → sau động từ "help" đổi thành gì nào?',
          explanation: 'Chủ ngữ <b>he</b> đổi thành đại từ tân ngữ <b>him</b> đứng sau động từ <i>help</i>.'
        },
        {
          id: 'd04_q2', type: 'mcq',
          prompt: 'Điền đại từ đúng: "These are my friends. I am playing basketball with _____."',
          options: ['they', 'us', 'them', 'him'],
          answer: 'them',
          hint: 'Các bạn ấy là "they" → sau giới từ "with" dùng tân ngữ nào?',
          explanation: 'Chủ ngữ <b>they</b> đổi thành đại từ tân ngữ <b>them</b> đứng sau <i>with</i>.'
        },
        {
          id: 'd04_q3', type: 'mcq',
          prompt: 'Điền đại từ đúng: "My sister is very kind. She always helps _____." (Chị giúp tớ.)',
          options: ['I', 'me', 'us', 'her'],
          answer: 'me',
          hint: 'Đại từ tân ngữ của "I" là gì?',
          explanation: 'Chủ ngữ <b>I</b> đổi thành tân ngữ <b>me</b> đứng sau động từ <i>helps</i>.'
        },
        {
          id: 'd04_q4', type: 'mcq',
          prompt: 'Điền đại từ đúng: "Look at Grandma! Let\'s make a card for _____."',
          options: ['she', 'him', 'her', 'them'],
          answer: 'her',
          hint: 'Bà là "she" → tân ngữ của "she" là gì?',
          explanation: 'Chủ ngữ <b>she</b> đổi thành tân ngữ <b>her</b> đứng sau <i>for</i>.'
        },
        {
          id: 'd04_q5', type: 'fill',
          prompt: 'Điền 1 đại từ tân ngữ đúng: "Grandma makes yummy treats for _____." (cho chúng tớ — đổi từ "we")',
          answers: ['us'],
          displayAnswer: 'us',
          hint: 'Cặp đại từ: we → ___ (2 chữ cái).',
          explanation: 'Đại từ tân ngữ tương ứng của <b>we</b> là <b>us</b>.'
        }
      ]
    },
    {
      id: 'dec08',
      dateLabel: '08/12',
      sessionCount: 1,
      unit: 'Unit 2',
      title: 'Hoạt động ở trường & Hợp tác (School & Teamwork)',
      themeColor: 'amber',
      icon: '🏆',
      vocab: [
        { word: 'first', phonetic: '/fɜːrst/', meaning: 'thứ nhất', emoji: '🥇', example: 'Lan is first in the race.' },
        { word: 'second', phonetic: '/ˈsek.ənd/', meaning: 'thứ hai', emoji: '🥈', example: 'Nam is second in the contest.' },
        { word: 'spelling bee', phonetic: '/ˈspel.ɪŋ biː/', meaning: 'cuộc thi đánh vần', emoji: '🐝', example: 'We join a spelling bee at school.' },
        { word: 'contest', phonetic: '/ˈkɒn.test/', meaning: 'cuộc thi', emoji: '🏆', example: 'I was first in the Math contest.' },
        { word: 'project', phonetic: '/ˈprɒdʒ.ekt/', meaning: 'dự án', emoji: '📊', example: 'We work on our school project.' },
        { word: 'unhappy', phonetic: '/ʌnˈhæp.i/', meaning: 'không vui', emoji: '😢', example: 'He is unhappy when he loses his toy.' },
        { word: 'pair', phonetic: '/peər/', meaning: 'cặp đôi', emoji: '👯', example: 'We work in a pair.' },
        { word: 'jellyfish', phonetic: '/ˈdʒel.i.fɪʃ/', meaning: 'con sứa', emoji: '🪼', example: 'A jellyfish lives in the ocean.' },
        { word: 'habitat', phonetic: '/ˈhæb.ɪ.tæt/', meaning: 'môi trường sống', emoji: '🌊', example: 'The ocean is the habitat of the jellyfish.' },
        { word: 'glue', phonetic: '/ɡluː/', meaning: 'keo dán', emoji: '🧴', example: 'Please pass me the glue.' }
      ],
      patterns: [
        { en: 'I was first in the Math contest!', vi: 'Con đã đạt giải nhất cuộc thi Toán!' },
        { en: 'We work in a pair on our school project.', vi: 'Chúng con làm việc theo cặp cho dự án ở trường.' }
      ],
      quiz: [
        {
          id: 'd08_q1', type: 'mcq',
          prompt: 'Cuộc thi đánh vần ở trường gọi là gì?',
          options: ['project', 'spelling bee', 'habitat', 'pair'],
          answer: 'spelling bee',
          hint: 'Có từ "spelling" (đánh vần) và "bee" (con ong).',
          explanation: '<b>spelling bee</b> = cuộc thi đánh vần tiếng Anh.'
        },
        {
          id: 'd08_q2', type: 'mcq',
          prompt: 'Điền từ đúng: "The ocean is the _____ of the jellyfish." (Đại dương là môi trường sống của con sứa.)',
          options: ['contest', 'glue', 'habitat', 'second'],
          answer: 'habitat',
          hint: 'Từ có nghĩa là "môi trường sống".',
          explanation: '<b>habitat</b> = môi trường sống tự nhiên của động/thực vật.'
        },
        {
          id: 'd08_q3', type: 'mcq',
          prompt: 'Từ trái nghĩa với "happy" (vui vẻ) là gì?',
          options: ['unhappy', 'first', 'pair', 'jellyfish'],
          answer: 'unhappy',
          hint: 'Thêm tiền tố "un-" vào trước "happy".',
          explanation: '<b>unhappy</b> = không vui, buồn bã.'
        },
        {
          id: 'd08_q4', type: 'fill',
          prompt: 'Điền 1 từ: "Please pass me the _____." (Làm ơn đưa cho tớ lọ keo dán.)',
          answers: ['glue'],
          displayAnswer: 'glue',
          hint: 'Từ gồm 4 chữ cái, bắt đầu bằng "g".',
          explanation: '<b>glue</b> = keo dán / hồ dán.'
        },
        {
          id: 'd08_q5', type: 'mcq',
          prompt: '"Lan is first in the race. Nam is _____." (Nam về thứ hai.)',
          options: ['pair', 'second', 'contest', 'project'],
          answer: 'second',
          hint: 'Sau "first" (thứ nhất) là thứ hai!',
          explanation: '<b>first</b> = thứ nhất (1st), <b>second</b> = thứ hai (2nd).'
        }
      ]
    },
    {
      id: 'dec09',
      dateLabel: '09/12',
      sessionCount: 1,
      unit: 'Unit 1 (Mở rộng)',
      title: 'Động vật trang trại (Farm Animals)',
      themeColor: 'emerald',
      icon: '🐑',
      vocab: [
        { word: 'lamb', phonetic: '/læm/', meaning: 'cừu non', emoji: '🐑', example: 'The white lamb is very cute.' },
        { word: 'bark', phonetic: '/bɑːrk/', meaning: 'sủa', emoji: '🐕', example: 'The farm dog can bark loudly.' },
        { word: 'chase', phonetic: '/tʃeɪs/', meaning: 'đuổi theo', emoji: '🏃', example: 'Dogs chase the wolves.' },
        { word: 'run away', phonetic: '/rʌn əˈweɪ/', meaning: 'chạy trốn', emoji: '💨', example: 'The wolves run away.' },
        { word: 'feed', phonetic: '/fiːd/', meaning: 'cho ăn', emoji: '🌾', example: 'Farmers feed the animals every morning.' },
        { word: 'get dark', phonetic: '/ɡet dɑːrk/', meaning: 'trời tối dần', emoji: '🌙', example: 'We go home when it starts to get dark.' }
      ],
      patterns: [
        { en: 'Farmers feed the animals every morning.', vi: 'Bác nông dân cho các con vật ăn mỗi sáng.' },
        { en: 'The farm dog barks and chases the wolves away.', vi: 'Chú chó trang trại sủa và đuổi bầy sói chạy đi.' }
      ],
      quiz: [
        {
          id: 'd09_q1', type: 'mcq',
          prompt: 'Con vật nào có tên tiếng Anh là "lamb"?',
          options: ['Con chó', 'Con sói', 'Cừu non', 'Con sứa'],
          answer: 'Cừu non',
          hint: '"The white lamb is very cute." (Chữ b cuối là âm câm).',
          explanation: '<b>lamb</b> = cừu non (phát âm là /læm/, không đọc chữ b).'
        },
        {
          id: 'd09_q2', type: 'mcq',
          prompt: 'Điền động từ đúng: "The farm dog can _____ loudly."',
          options: ['feed', 'bark', 'get dark', 'lamb'],
          answer: 'bark',
          hint: 'Chú chó phát ra tiếng gì nào?',
          explanation: '<b>bark</b> = sủa (gâu gâu).'
        },
        {
          id: 'd09_q3', type: 'mcq',
          prompt: '"Dogs _____ the wolves, so the wolves run away."',
          options: ['chase', 'feed', 'get dark', 'cook'],
          answer: 'chase',
          hint: 'Đuổi theo là từ nào?',
          explanation: '<b>chase</b> = đuổi theo; <b>run away</b> = chạy trốn.'
        },
        {
          id: 'd09_q4', type: 'fill',
          prompt: 'Điền 1 từ: "Farmers _____ the animals every morning." (cho ăn)',
          answers: ['feed'],
          displayAnswer: 'feed',
          hint: 'Từ gồm 4 chữ cái, bắt đầu bằng "f", có hai chữ "e".',
          explanation: '<b>feed</b> = cho ăn.'
        },
        {
          id: 'd09_q5', type: 'mcq',
          prompt: 'Cụm từ "get dark" có nghĩa là gì?',
          options: ['Trời nắng to', 'Trời tối dần', 'Chạy trốn', 'Chơi xếp hình'],
          answer: 'Trời tối dần',
          hint: 'Từ "dark" nghĩa là tối.',
          explanation: '<b>get dark</b> = trời tối dần.'
        }
      ]
    },
    {
      id: 'dec10',
      dateLabel: '10/12',
      sessionCount: 1,
      unit: 'Unit 2',
      title: 'How can we make good relationships?',
      themeColor: 'teal',
      icon: '🤝',
      vocab: [
        { word: 'take turns', phonetic: '/teɪk tɜːrnz/', meaning: 'lần lượt, thay phiên nhau', emoji: '🔄', example: 'We take turns on the slide.' },
        { word: 'share', phonetic: '/ʃeər/', meaning: 'chia sẻ', emoji: '🤲', example: 'Good classmates share their crayons.' },
        { word: 'be polite', phonetic: '/biː pəˈlaɪt/', meaning: 'lịch sự', emoji: '🙇', example: 'We should always be polite.' },
        { word: 'say "please"', phonetic: '/seɪ pliːz/', meaning: 'nói "làm ơn"', emoji: '🙏', example: 'Say "please" when you ask for glue.' },
        { word: 'choose together', phonetic: '/tʃuːz təˈɡeð.ər/', meaning: 'cùng lựa chọn', emoji: '✅', example: 'My friends and I choose together.' },
        { word: 'listen', phonetic: '/ˈlɪs.ən/', meaning: 'lắng nghe', emoji: '👂', example: 'We listen to our teacher.' },
        { word: 'be kind', phonetic: '/biː kaɪnd/', meaning: 'tốt bụng', emoji: '💖', example: 'Be kind to your friends and animals.' },
        { word: 'work / do things together', phonetic: '/wɜːrk təˈɡeð.ər/', meaning: 'cùng làm việc / làm mọi thứ cùng nhau', emoji: '🧩', example: 'We work together on our project.' },
        { word: 'listen to other people', phonetic: '/ˈlɪs.ən tuː ˈʌð.ər ˈpiː.pəl/', meaning: 'lắng nghe người khác', emoji: '🗣️', example: 'We listen to other people in class.' }
      ],
      patterns: [
        { en: 'How can we make friends? – We can take turns / share / be polite / be kind / work together.', vi: 'Làm thế nào để kết bạn? – Chúng ta có thể lần lượt / chia sẻ / lịch sự / tốt bụng / cùng làm việc.' },
        { en: 'What do you like to do with your classmates? – We like to share / choose together / do things together.', vi: 'Con thích làm gì cùng bạn cùng lớp? – Chúng con thích chia sẻ / cùng chọn / cùng làm mọi việc.' },
        { en: 'How can we make good relationships with classmates? – We can work together and be kind.', vi: 'Làm sao xây dựng tình bạn tốt ở lớp? – Chúng ta có thể hợp tác cùng nhau và thật tốt bụng.' }
      ],
      quiz: [
        {
          id: 'd10_q1', type: 'mcq',
          prompt: 'Khi muốn mượn lọ keo dán của bạn, con nên làm gì để lịch sự?',
          options: ['say "please"', 'run away', 'be unhappy', 'forget'],
          answer: 'say "please"',
          hint: 'Nói từ "làm ơn" bằng tiếng Anh nhé!',
          explanation: '<b>say "please"</b> = nói "làm ơn" để thể hiện sự lịch sự (<b>be polite</b>).'
        },
        {
          id: 'd10_q2', type: 'mcq',
          prompt: 'Cụm từ "take turns" có nghĩa là gì?',
          options: ['Chạy trốn', 'Lần lượt / thay phiên nhau', 'Nấu ăn', 'Tập võ'],
          answer: 'Lần lượt / thay phiên nhau',
          hint: 'Khi chơi cầu trượt hoặc chơi game, mỗi bạn đến lượt mình.',
          explanation: '<b>take turns</b> = thay phiên nhau, xếp hàng lần lượt.'
        },
        {
          id: 'd10_q3', type: 'fill',
          prompt: 'Điền 1 từ: "Good classmates _____ their crayons and glue." (chia sẻ)',
          answers: ['share'],
          displayAnswer: 'share',
          hint: 'Từ gồm 5 chữ cái, bắt đầu bằng "sh".',
          explanation: '<b>share</b> = chia sẻ.'
        },
        {
          id: 'd10_q4', type: 'mcq',
          prompt: 'Trả lời câu hỏi: "How can we make good relationships with classmates?"',
          options: ['We can work together and be kind.', 'It is snowy.', 'The lamb is cute.', 'I play alone.'],
          answer: 'We can work together and be kind.',
          hint: 'Tìm câu có "We can ..." nói về cách đối xử tốt với bạn cùng lớp.',
          explanation: '<b>We can work together and be kind.</b> = Chúng ta có thể cùng làm việc và tốt bụng với nhau.'
        },
        {
          id: 'd10_q5', type: 'mcq',
          prompt: 'Cụm từ nào nghĩa là "lắng nghe người khác"?',
          options: ['choose together', 'listen to other people', 'be polite', 'take turns'],
          answer: 'listen to other people',
          hint: 'Động từ lắng nghe là "listen".',
          explanation: '<b>listen to other people</b> = lắng nghe người khác.'
        }
      ]
    },
    {
      id: 'dec16',
      dateLabel: '16/12',
      sessionCount: 1,
      unit: 'Unit 2 – Lesson 5',
      title: 'Celebrations & Trying new things (Spring in Japan)',
      themeColor: 'rose',
      icon: '🌸',
      linkToModule2: true,
      vocab: [
        { word: 'cherry', phonetic: '/ˈtʃer.i/', meaning: 'quả anh đào / hoa anh đào (cherry blossom)', emoji: '🍒', example: 'I love cherry ice-cream.' },
        { word: 'chopsticks', phonetic: '/ˈtʃɒp.stɪks/', meaning: 'đôi đũa', emoji: '🥢', example: 'I eat my dinner with chopsticks.' },
        { word: 'excited', phonetic: '/ɪkˈsaɪ.tɪd/', meaning: 'hào hứng, phấn khích', emoji: '🤩', example: "She's very excited at the park." },
        { word: 'ask', phonetic: '/ɑːsk/', meaning: 'hỏi', emoji: '🙋‍♀️', example: 'I want to ask you a question.' },
        { word: 'celebration', phonetic: '/ˌsel.əˈbreɪ.ʃən/', meaning: 'lễ kỷ niệm, tiệc mừng', emoji: '🎉', example: "We're having a new year celebration." },
        { word: 'invite', phonetic: '/ɪnˈvaɪt/', meaning: 'mời', emoji: '✉️', example: 'Can I invite her to the party?' }
      ],
      patterns: [
        { en: 'How can we make good relationships in a new place? – We can try new things and be brave to say "Hello".', vi: 'Làm sao kết bạn ở một nơi mới? – Chúng ta có thể thử những điều mới và dũng cảm nói "Xin chào".' }
      ],
      quiz: [
        {
          id: 'd16_q1', type: 'mcq',
          prompt: 'Bé dùng vật gì để ăn cơm ở Nhật Bản và Việt Nam? "I eat my dinner with _____."',
          options: ['cherry', 'chopsticks', 'celebration', 'ask'],
          answer: 'chopsticks',
          hint: 'Đôi đũa trong tiếng Anh là gì nào?',
          explanation: '<b>chopsticks</b> = đôi đũa.'
        },
        {
          id: 'd16_q2', type: 'mcq',
          prompt: '"Can I _____ her to the party?" (Tớ có thể mời bạn ấy tới bữa tiệc không?)',
          options: ['ask', 'excited', 'invite', 'cherry'],
          answer: 'invite',
          hint: 'Động từ có nghĩa là "mời".',
          explanation: '<b>invite</b> = mời ai đó đến tiệc / lễ hội.'
        },
        {
          id: 'd16_q3', type: 'fill',
          prompt: 'Điền 1 từ: "She\'s very _____ at the park." (hào hứng, phấn khích)',
          answers: ['excited'],
          displayAnswer: 'excited',
          hint: 'Từ gồm 7 chữ cái, bắt đầu bằng "ex".',
          explanation: '<b>excited</b> = hào hứng, phấn khích.'
        },
        {
          id: 'd16_q4', type: 'mcq',
          prompt: 'Từ "celebration" có nghĩa là gì?',
          options: ['Câu hỏi', 'Đôi đũa', 'Lễ kỷ niệm / tiệc mừng', 'Hàng rào'],
          answer: 'Lễ kỷ niệm / tiệc mừng',
          hint: 'Ví dụ: "a new year celebration".',
          explanation: '<b>celebration</b> = lễ kỷ niệm, lễ hội mừng.'
        },
        {
          id: 'd16_q5', type: 'fill',
          prompt: 'Điền 1 từ: "I want to _____ you a question." (hỏi)',
          answers: ['ask'],
          displayAnswer: 'ask',
          hint: 'Từ ngắn gồm 3 chữ cái: a - s - k.',
          explanation: '<b>ask</b> = hỏi (ask a question = đặt một câu hỏi).'
        }
      ]
    },
    {
      id: 'dec18',
      dateLabel: '18/12',
      sessionCount: 1,
      unit: 'Grammar Focus',
      title: "What's + noun + like? – It's ... (Thời tiết & Đặc điểm)",
      themeColor: 'cyan',
      icon: '🌤️',
      grammarNote: 'Quy tắc viết tắt: what\'s = what is; it\'s = it is. Cấu trúc "What\'s + danh từ + like?" dùng để hỏi về đặc điểm, tính chất (thời tiết, đồ vật, con người). Trả lời: "It\'s + tính từ."',
      vocab: [
        { word: 'sunny', phonetic: '/ˈsʌn.i/', meaning: 'có nắng', emoji: '☀️', example: "What's the weather like? – It's sunny." },
        { word: 'windy', phonetic: '/ˈwɪn.di/', meaning: 'có gió', emoji: '🌬️', example: "It's windy today. Let's fly a kite!" },
        { word: 'cold', phonetic: '/kəʊld/', meaning: 'lạnh', emoji: '🥶', example: "It's cold. Wear your jumper!" },
        { word: 'snowy', phonetic: '/ˈsnəʊ.i/', meaning: 'có tuyết rơi', emoji: '❄️', example: "It's cold and snowy in winter." },
        { word: 'rainy', phonetic: '/ˈreɪ.ni/', meaning: 'có mưa', emoji: '🌧️', example: "It's rainy. Take an umbrella!" }
      ],
      patterns: [
        { en: "What's the weather like? – It's windy.", vi: 'Thời tiết thế nào? – Trời có gió.' },
        { en: "What's the weather like? – It's cold and snowy.", vi: 'Thời tiết thế nào? – Trời lạnh và có tuyết.' }
      ],
      quiz: [
        {
          id: 'd18_q1', type: 'mcq',
          prompt: '"What\'s" là dạng viết tắt của cụm từ nào?',
          options: ['What are', 'What is', 'What was', 'What were'],
          answer: 'What is',
          hint: 'Dấu phẩy \'s viết tắt cho "is".',
          explanation: '<b>what\'s = what is</b> và <b>it\'s = it is</b>.'
        },
        {
          id: 'd18_q2', type: 'mcq',
          prompt: 'Chọn câu hỏi đúng về thời tiết:',
          options: ["What's the weather like?", "Where's the weather like?", "Who's the weather like?", "What's the weather do?"],
          answer: "What's the weather like?",
          hint: 'Cấu trúc chuẩn: What\'s + danh từ + like?',
          explanation: 'Hỏi thời tiết luôn dùng: <b>What\'s the weather like?</b>'
        },
        {
          id: 'd18_q3', type: 'mcq',
          prompt: 'Ngoài trời có tuyết rơi trắng xóa và rất lạnh. Con trả lời thế nào?',
          options: ["It's sunny.", "It's cold and snowy.", "It's rainy.", "It's a card."],
          answer: "It's cold and snowy.",
          hint: 'Tuyết là "snow" → có tuyết là "snowy".',
          explanation: '<b>It\'s cold and snowy.</b> = Trời lạnh và có tuyết rơi.'
        },
        {
          id: 'd18_q4', type: 'fill',
          prompt: 'Điền 1 từ: "What\'s the weather _____? – It\'s sunny."',
          answers: ['like'],
          displayAnswer: 'like',
          hint: 'Từ gồm 4 chữ cái ở cuối câu hỏi đặc điểm.',
          explanation: 'Cấu trúc chuẩn: <b>What\'s + noun + like?</b>'
        },
        {
          id: 'd18_q5', type: 'mcq',
          prompt: 'Từ nào có nghĩa là "có gió"?',
          options: ['rainy', 'sunny', 'windy', 'snowy'],
          answer: 'windy',
          hint: 'Gió là "wind" → thêm "y" thành tính từ.',
          explanation: '<b>windy</b> = có gió (sunny: nắng, rainy: mưa, snowy: tuyết).'
        }
      ]
    },
    {
      id: 'dec21',
      dateLabel: '21/12',
      sessionCount: 1,
      unit: 'Unit 3 – Lesson 1 (SB tr.30, WB tr.20)',
      title: 'What relationships are important in nature?',
      themeColor: 'indigo',
      icon: '🦁',
      vocab: [
        { word: 'tracks', phonetic: '/træks/', meaning: 'dấu vết / dấu chân', emoji: '🐾', example: 'Look! Those are lion tracks on the sand.' },
        { word: 'cub', phonetic: '/kʌb/', meaning: 'thú con (sư tử con, hổ con, gấu con)', emoji: '🐯', example: 'The tiger cub stays close to its mother.' },
        { word: 'dangerous', phonetic: '/ˈdeɪn.dʒər.əs/', meaning: 'nguy hiểm', emoji: '⚠️', example: 'Wild lions can be dangerous.' },
        { word: 'cattle', phonetic: '/ˈkæt.əl/', meaning: 'gia súc (trâu, bò)', emoji: '🐄', example: 'The farmer takes care of his cattle.' },
        { word: 'helpful', phonetic: '/ˈhelp.fəl/', meaning: 'có ích, hay giúp đỡ', emoji: '🐝', example: 'Bees are very helpful to flowers.' },
        { word: 'cross', phonetic: '/krɒs/', meaning: 'đi ngang qua, băng qua', emoji: '🚸', example: 'Look left and right before you cross the road.' },
        { word: 'fence', phonetic: '/fens/', meaning: 'hàng rào', emoji: '🪵', example: 'There is a wooden fence around the farm.' },
        { word: 'tourist', phonetic: '/ˈtʊə.rɪst/', meaning: 'du khách', emoji: '📸', example: 'The tourist takes photos of the elephants.' },
        { word: 'hundred thousand', phonetic: '/ˈhʌn.drəd ˈθaʊ.zənd/', meaning: 'trăm nghìn (100,000)', emoji: '🔢', example: 'There are one hundred thousand stars in the sky.' },
        { word: 'surprised', phonetic: '/səˈpraɪzd/', meaning: 'bất ngờ, ngạc nhiên', emoji: '😮', example: 'I am surprised to see a rabbit in the garden.' }
      ],
      patterns: [
        { en: 'Do you like wild animals? – Yes, I like tigers / elephants.', vi: 'Con có thích động vật hoang dã không? – Có, con thích hổ / voi.' },
        { en: "What's your favorite wild animal? – I like lion cubs.", vi: 'Động vật hoang dã yêu thích của con là gì? – Con thích sư tử con.' }
      ],
      quiz: [
        {
          id: 'd21_q1', type: 'mcq',
          prompt: '"Look! Those are lion _____ on the sand." (dấu chân / dấu vết)',
          options: ['fence', 'tracks', 'cattle', 'tourist'],
          answer: 'tracks',
          hint: 'Dấu chân con vật để lại trên cát.',
          explanation: '<b>tracks</b> = dấu vết, dấu chân.'
        },
        {
          id: 'd21_q2', type: 'mcq',
          prompt: 'Hổ con, sư tử con gọi bằng từ tiếng Anh nào?',
          options: ['lamb', 'cub', 'cattle', 'jellyfish'],
          answer: 'cub',
          hint: 'Từ ngắn gồm 3 chữ cái: c - u - b.',
          explanation: '<b>cub</b> = thú con (hổ con, sư tử con, gấu con); còn <i>lamb</i> là cừu non.'
        },
        {
          id: 'd21_q3', type: 'mcq',
          prompt: '"Bees are very _____ to flowers." (Ong rất có ích cho hoa.)',
          options: ['dangerous', 'unhappy', 'helpful', 'surprised'],
          answer: 'helpful',
          hint: 'Từ có gốc "help" (giúp đỡ).',
          explanation: '<b>helpful</b> = có ích, hay giúp đỡ.'
        },
        {
          id: 'd21_q4', type: 'fill',
          prompt: 'Điền 1 từ: "There is a wooden _____ around the farm." (hàng rào)',
          answers: ['fence'],
          displayAnswer: 'fence',
          hint: 'Từ gồm 5 chữ cái, bắt đầu bằng "f".',
          explanation: '<b>fence</b> = hàng rào.'
        },
        {
          id: 'd21_q5', type: 'mcq',
          prompt: '"The _____ takes photos of the elephants." (Du khách chụp ảnh những chú voi.)',
          options: ['tourist', 'cattle', 'cross', 'cub'],
          answer: 'tourist',
          hint: 'Người đi du lịch (tour).',
          explanation: '<b>tourist</b> = du khách.'
        }
      ]
    }
  ],

  // ==========================================================================
  // MODULE 2: CHUYÊN ĐỀ "SPRING IN JAPAN" (UNIT 2 – LESSON 5, SB tr.24–25)
  // ==========================================================================
  springInJapan: {
    title: 'Chuyên đề: Spring in Japan',
    subtitle: 'Unit 2 – Lesson 5 (SB tr.24–25) • Bài 1 & Bài 2 có file nghe MP3 • 4 Bài tập tương tác & Connect Poster',
    ex1AudioKey: 'springEx1Audio',
    ex2AudioKey: 'springEx2Audio',
    ex1AudioScript: 'Learn new words. Cherry. Chopsticks. Excited. Invite. Ask. Celebration.',

    // Phần 1A: Học 6 từ mới theo đúng thứ tự file bluedot2_listening_17.mp3
    ex1NewWords: [
      { word: 'Cherry', phonetic: '/ˈtʃer.i/', meaning: 'quả anh đào / hoa anh đào', emoji: '🍒' },
      { word: 'Chopsticks', phonetic: '/ˈtʃɒp.stɪks/', meaning: 'đôi đũa', emoji: '🥢' },
      { word: 'Excited', phonetic: '/ɪkˈsaɪ.tɪd/', meaning: 'hào hứng, phấn khích', emoji: '🤩' },
      { word: 'Invite', phonetic: '/ɪnˈvaɪt/', meaning: 'mời', emoji: '✉️' },
      { word: 'Ask', phonetic: '/ɑːsk/', meaning: 'hỏi', emoji: '🙋' },
      { word: 'Celebration', phonetic: '/ˌsel.əˈbreɪ.ʃən/', meaning: 'lễ kỷ niệm, tiệc mừng', emoji: '🎉' }
    ],

    // Phần 1B: Điền từ / Ghép chữ vào câu (6 câu)
    ex1Scramble: [
      {
        id: 'sj1_1',
        word: 'chopsticks',
        fullSentence: 'I eat my dinner with chopsticks.',
        sentenceBefore: 'I eat my dinner with',
        sentenceAfter: '.',
        scrambled: 's c i t k p c h o s',
        answer: 'chopsticks',
        emoji: '🥢',
        hint: 'Vật dùng để gắp thức ăn, gồm 10 chữ cái, bắt đầu bằng "chop...".',
        explanation: '<b>chopsticks</b> (/ˈtʃɒp.stɪks/ — đôi đũa): <i>I eat my dinner with chopsticks.</i>'
      },
      {
        id: 'sj1_2',
        word: 'invite',
        fullSentence: 'Can I invite her to the party?',
        sentenceBefore: 'Can I',
        sentenceAfter: 'her to the party?',
        scrambled: 'v i t e n i',
        answer: 'invite',
        emoji: '✉️',
        hint: 'Động từ nghĩa là "mời", bắt đầu bằng "in...".',
        explanation: '<b>invite</b> (/ɪnˈvaɪt/ — mời): <i>Can I invite her to the party?</i>'
      },
      {
        id: 'sj1_3',
        word: 'celebration',
        fullSentence: "We're having a new year celebration.",
        sentenceBefore: "We're having a new year",
        sentenceAfter: '.',
        scrambled: 'b r a t e c e l i o n',
        answer: 'celebration',
        emoji: '🎉',
        hint: 'Lễ kỷ niệm / tiệc mừng, gồm 11 chữ cái, bắt đầu bằng "cel...".',
        explanation: '<b>celebration</b> (/ˌsel.əˈbreɪ.ʃən/ — lễ kỷ niệm): <i>We\'re having a new year celebration.</i>'
      },
      {
        id: 'sj1_4',
        word: 'ask',
        fullSentence: 'I want to ask you a question.',
        sentenceBefore: 'I want to',
        sentenceAfter: 'you a question.',
        scrambled: 'k s a',
        answer: 'ask',
        emoji: '🙋',
        hint: 'Động từ nghĩa là "hỏi", gồm 3 chữ cái.',
        explanation: '<b>ask</b> (/ɑːsk/ — hỏi): <i>I want to ask you a question.</i>'
      },
      {
        id: 'sj1_5',
        word: 'cherry',
        fullSentence: 'I love cherry ice-cream.',
        sentenceBefore: 'I love',
        sentenceAfter: 'ice-cream.',
        scrambled: 'r e r c h y',
        answer: 'cherry',
        emoji: '🍒',
        hint: 'Quả anh đào màu đỏ, bắt đầu bằng "ch...".',
        explanation: '<b>cherry</b> (/ˈtʃer.i/ — quả anh đào): <i>I love cherry ice-cream.</i>'
      },
      {
        id: 'sj1_6',
        word: 'excited',
        fullSentence: "She's very excited at the park.",
        sentenceBefore: "She's very",
        sentenceAfter: 'at the park.',
        scrambled: 'd e t i x c e',
        answer: 'excited',
        emoji: '🤩',
        hint: 'Tính từ nghĩa là "hào hứng, phấn khích", bắt đầu bằng "ex...".',
        explanation: '<b>excited</b> (/ɪkˈsaɪ.tɪd/ — hào hứng): <i>She\'s very excited at the park.</i>'
      }
    ],

    // Bài 2: Sắp xếp thứ tự câu chuyện "Spring in Japan" (5 mốc — có file nghe bluedot2_listening_16.mp3)
    ex2StoryOrder: {
      audioScript: "Spring in Japan. Rafa lives in Japan now. Akari invites Rafa's family to a cherry blossom celebration. Rafa tries hard to use chopsticks and eats Sakura mochi. Rafa and Akari sing a Japanese song together.",
      correctOrder: ['japan', 'cherry_blossom', 'chopsticks', 'sakura_mochi', 'song'],
      items: [
        { id: 'sakura_mochi', label: 'Sakura mochi', vi: 'Bánh mochi hoa anh đào', emoji: '🍡', order: 4 },
        { id: 'japan', label: 'Japan', vi: 'Nước Nhật Bản (Rafa chuyển đến sống)', emoji: '🇯🇵', order: 1 },
        { id: 'song', label: 'song', vi: 'Hát bài hát tiếng Nhật cùng nhau', emoji: '🎵', order: 5 },
        { id: 'cherry_blossom', label: 'cherry blossom', vi: 'Ngắm hoa anh đào nở mùa xuân', emoji: '🌸', order: 2 },
        { id: 'chopsticks', label: 'chopsticks', vi: 'Tập gắp đồ ăn bằng đôi đũa', emoji: '🥢', order: 3 }
      ],
      hint: 'Nhớ lại mạch truyện: Đầu tiên Rafa đến đất nước nào (1) → đi lễ hội ngắm hoa gì (2) → tập dùng dụng cụ gì để ăn (3) → thưởng thức món bánh gì (4) → cuối cùng hai bạn cùng hát gì (5)?',
      explanation: 'Thứ tự chuẩn trong sách Oxford Blue Dot 2 (SB tr.24–25): <b>1. Japan</b> → <b>2. cherry blossom</b> → <b>3. chopsticks</b> → <b>4. Sakura mochi</b> → <b>5. song</b>.'
    },

    // Bài 3: Hoàn thành câu & Phân biệt FACT (Sự thật) / OPINION (Cảm nhận)
    ex3FactOpinion: {
      wordBank: ['friends', 'celebration', 'songs', 'beautiful', 'lives', 'good'],
      items: [
        {
          id: 'sj3_1',
          before: 'Rafa',
          after: 'in Japan now.',
          wordAnswer: 'lives',
          typeAnswer: 'fact',
          hint: 'Rafa hiện đang sống (lives) ở Nhật. Đây là thông tin có thật trong truyện hay chỉ là cảm nhận?',
          explanation: 'Từ đúng: <b>lives</b>. Đây là <b>Fact (Sự thật)</b> vì ta có thể kiểm chứng trực tiếp trong câu chuyện.'
        },
        {
          id: 'sj3_2',
          before: "Akari invites Rafa's family to a",
          after: '.',
          wordAnswer: 'celebration',
          typeAnswer: 'fact',
          hint: 'Akari mời gia đình Rafa đến một buổi lễ mừng (celebration). Hành động mời này là sự thật có diễn ra.',
          explanation: 'Từ đúng: <b>celebration</b>. Đây là <b>Fact (Sự thật)</b> vì sự việc này thực sự xảy ra trong truyện.'
        },
        {
          id: 'sj3_3',
          before: "Rafa's Japanese is very",
          after: '.',
          wordAnswer: 'good',
          typeAnswer: 'opinion',
          hint: 'Tiếng Nhật của Rafa rất tốt/giỏi (good). "Giỏi" là đánh giá cảm nhận của mỗi người.',
          explanation: 'Từ đúng: <b>good</b>. Đây là <b>Opinion (Cảm nhận / Ý kiến)</b> vì "very good" là lời khen mang tính đánh giá.'
        },
        {
          id: 'sj3_4',
          before: 'The cherry blossom is very',
          after: '.',
          wordAnswer: 'beautiful',
          typeAnswer: 'opinion',
          hint: 'Hoa anh đào rất đẹp (beautiful). Từ chỉ cảm xúc khen đẹp là Opinion nhé!',
          explanation: 'Từ đúng: <b>beautiful</b>. Đây là <b>Opinion (Cảm nhận / Ý kiến)</b> vì vẻ đẹp là cảm nhận cá nhân.'
        },
        {
          id: 'sj3_5',
          before: 'Rafa and Akari sing',
          after: 'together.',
          wordAnswer: 'songs',
          typeAnswer: 'fact',
          hint: 'Họ cùng nhau hát những bài hát (songs). Hành động có thật trong câu chuyện.',
          explanation: 'Từ đúng: <b>songs</b>. Đây là <b>Fact (Sự thật)</b> vì hai bạn thật sự cùng hát với nhau.'
        },
        {
          id: 'sj3_6',
          before: 'Now, Rafa and Akari are',
          after: '.',
          wordAnswer: 'friends',
          typeAnswer: 'fact',
          hint: 'Bây giờ Rafa và Akari là bạn bè (friends).',
          explanation: 'Từ đúng: <b>friends</b>. Đây là <b>Fact (Sự thật)</b> về kết quả câu chuyện.'
        }
      ]
    },

    // Bài 4: Nối hành động của Rafa và Akari (6 hành động)
    ex4RafaAkari: [
      {
        id: 'sj4_1',
        action: 'learns a Japanese song',
        vi: 'học một bài hát tiếng Nhật',
        answer: 'Rafa',
        hint: 'Ai là người mới chuyển đến Nhật Bản và học hát tiếng Nhật?',
        explanation: '<b>Rafa</b> là bạn mới đến Nhật nên bạn ấy <i>learns a Japanese song</i>.'
      },
      {
        id: 'sj4_2',
        action: 'invites neighbors to a celebration',
        vi: 'mời hàng xóm tới dự lễ hội',
        answer: 'Akari',
        hint: 'Ai là cô bạn người Nhật thân thiện mời nhà Rafa đi lễ hội hoa anh đào?',
        explanation: '<b>Akari</b> mời hàng xóm đến dự lễ hội (<i>invites neighbors to a celebration</i>).'
      },
      {
        id: 'sj4_3',
        action: 'tries hard to use chopsticks',
        vi: 'cố gắng tập dùng đôi đũa',
        answer: 'Rafa',
        hint: 'Ai chưa quen dùng đũa và đang rất cố gắng tập gắp?',
        explanation: '<b>Rafa</b> <i>tries hard to use chopsticks</i>.'
      },
      {
        id: 'sj4_4',
        action: 'brings lunch boxes to the celebration',
        vi: 'mang hộp cơm trưa tới buổi lễ',
        answer: 'Akari',
        hint: 'Ai chuẩn bị hộp cơm trưa (bento) mang đi dã ngoại ngắm hoa?',
        explanation: '<b>Akari</b> <i>brings lunch boxes to the celebration</i>.'
      },
      {
        id: 'sj4_5',
        action: 'eats new foods',
        vi: 'thử ăn những món ăn mới',
        answer: 'Rafa',
        hint: 'Ai là người lần đầu thử ăn món Nhật như bánh Sakura mochi?',
        explanation: '<b>Rafa</b> <i>eats new foods</i> (thử các món ăn Nhật mới lạ).'
      },
      {
        id: 'sj4_6',
        action: 'teaches other people about the celebration',
        vi: 'giới thiệu cho mọi người về lễ hội',
        answer: 'Akari',
        hint: 'Ai là người bản địa giới thiệu cho bạn mới về lễ hội mùa xuân?',
        explanation: '<b>Akari</b> <i>teaches other people about the celebration</i>.'
      }
    ],

    // Connect Poster: 6 cách kết bạn ở nơi mới
    connectPoster: [
      { en: 'Try new things', vi: 'Thử những điều mới mẻ', emoji: '🌟' },
      { en: "Be brave to say 'Hello'", vi: 'Dũng cảm nói "Xin chào"', emoji: '👋' },
      { en: 'Listen', vi: 'Lắng nghe mọi người', emoji: '👂' },
      { en: 'Learn about other cultures', vi: 'Tìm hiểu về các nền văn hóa khác', emoji: '🌍' },
      { en: 'Teach each other new things', vi: 'Cùng dạy nhau những điều hay', emoji: '🤝' },
      { en: 'Find out about different countries', vi: 'Khám phá các đất nước khác nhau', emoji: '🗺️' }
    ]
  },

  // ==========================================================================
  // MODULE 3: ĐỀ THI THỬ HỌC KỲ 1 (END-TERM 1 PRACTICE TEST – 30 ĐIỂM / 35 PHÚT)
  // ==========================================================================
  endterm1Exam: {
    id: 'endterm1_lrw',
    title: 'Đề Thi Thử Học Kỳ 1 (End-Term 1 LRW)',
    subtitle: '3 Kỹ năng: Listening (10đ) • Reading (10đ) • Writing (10đ) — Tổng 30 điểm / 35 phút',
    durationMinutes: 35,
    maxScore: 30,
    videoKey: 'endterm1ReviewVideo',
    sections: [
      { id: 'listening', name: 'Section 1 – Listening', vi: 'Kỹ năng Nghe', maxPoints: 10, color: 'sky', bar: 'bg-sky-500', badge: 'bg-sky-100 text-sky-800 border-sky-200' },
      { id: 'reading', name: 'Section 2 – Reading', vi: 'Kỹ năng Đọc', maxPoints: 10, color: 'emerald', bar: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
      { id: 'writing', name: 'Section 3 – Writing', vi: 'Kỹ năng Viết', maxPoints: 10, color: 'amber', bar: 'bg-amber-500', badge: 'bg-amber-100 text-amber-800 border-amber-200' }
    ],

    // 30 câu hỏi con (mỗi câu 1 điểm = 30 điểm chuẩn theo SPEC)
    questions: [
      // ----------------- SECTION 1: LISTENING (10 điểm) -----------------
      // Q1: Listen and tick the correct box (4 điểm: 1a–1d)
      {
        id: 'q1a', numLabel: '1a', group: 'Q1. Listen and tick the correct box (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'What does she need?',
        audioUrl: '',
        audioScript: [
          { speaker: 'Boy', voice: 'male', text: 'What are you doing, Lucy?' },
          { speaker: 'Girl', voice: 'female', text: "I'm painting a picture for my mum." },
          { speaker: 'Boy', voice: 'male', text: 'Do you need any help?' },
          { speaker: 'Girl', voice: 'female', text: 'Yes, please. I need a paintbrush.' }
        ],
        options: [
          { value: 'A', label: 'A. Glue', svgKey: 'glue' },
          { value: 'B', label: 'B. Paintbrush', svgKey: 'paintbrush' },
          { value: 'C', label: 'C. Scissors', svgKey: 'scissors' }
        ],
        answer: 'B',
        displayAnswer: 'B. Paintbrush',
        hint: 'Nghe thật kỹ xem Lucy đang vẽ tranh (painting) và cần dụng cụ gì ở câu cuối nhé!',
        explanation: 'Trong đoạn hội thoại, Lucy nói: <i>"Yes, please. I need a <b>paintbrush</b>."</i> → Đáp án đúng là <b>B (Paintbrush)</b>.'
      },
      {
        id: 'q1b', numLabel: '1b', group: 'Q1. Listen and tick the correct box (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'What is he wearing?',
        audioUrl: '',
        audioScript: [
          { speaker: 'Girl', voice: 'female', text: 'Look! Tom is playing in the park.' },
          { speaker: 'Boy', voice: 'male', text: "It's cold today. What is he wearing?" },
          { speaker: 'Girl', voice: 'female', text: "He's wearing his favorite jumper." }
        ],
        options: [
          { value: 'A', label: 'A. Jumper', svgKey: 'jumper' },
          { value: 'B', label: 'B. Coat', svgKey: 'coat' },
          { value: 'C', label: 'C. Jeans', svgKey: 'jeans' }
        ],
        answer: 'A',
        displayAnswer: 'A. Jumper',
        hint: 'Nghe từ chỉ chiếc áo len yêu thích (favorite ...) mà Tom đang mặc.',
        explanation: 'Bạn nữ trả lời: <i>"He\'s wearing his favorite <b>jumper</b>."</i> → Đáp án đúng là <b>A (Jumper)</b>.'
      },
      {
        id: 'q1c', numLabel: '1c', group: 'Q1. Listen and tick the correct box (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'What are they playing?',
        audioUrl: '',
        audioScript: [
          { speaker: 'Woman', voice: 'female', text: 'Look at the children in the park.' },
          { speaker: 'Man', voice: 'male', text: 'What are they playing?' },
          { speaker: 'Woman', voice: 'female', text: "They're playing hide and seek." }
        ],
        options: [
          { value: 'A', label: 'A. Basketball', svgKey: 'basketball' },
          { value: 'B', label: 'B. Baseball', svgKey: 'baseball' },
          { value: 'C', label: 'C. Hide and seek', svgKey: 'hideAndSeek' }
        ],
        answer: 'C',
        displayAnswer: 'C. Hide and seek',
        hint: 'Trò chơi trốn tìm trong tiếng Anh gọi là gì nào?',
        explanation: 'Người phụ nữ nói: <i>"They\'re playing <b>hide and seek</b>."</i> → Đáp án đúng là <b>C (Hide and seek)</b>.'
      },
      {
        id: 'q1d', numLabel: '1d', group: 'Q1. Listen and tick the correct box (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'Who is she helping?',
        audioUrl: '',
        audioScript: [
          { speaker: 'Boy', voice: 'male', text: 'Where is Lucy?' },
          { speaker: 'Girl', voice: 'female', text: "She's in the garden." },
          { speaker: 'Boy', voice: 'male', text: 'What is she doing?' },
          { speaker: 'Girl', voice: 'female', text: "She's helping her grandma water the flowers." }
        ],
        options: [
          { value: 'A', label: 'A. Her dad', svgKey: 'helpDad' },
          { value: 'B', label: 'B. Her grandma (watering flowers)', svgKey: 'helpGrandma' },
          { value: 'C', label: 'C. Her friend (carrying backpack)', svgKey: 'helpFriend' }
        ],
        answer: 'B',
        displayAnswer: 'B. Her grandma (watering flowers)',
        hint: 'Nghe xem Lucy đang ở trong vườn (garden) giúp ai tưới hoa nhé!',
        explanation: 'Bạn nữ nói: <i>"She\'s helping her <b>grandma</b> water the flowers."</i> → Đáp án đúng là <b>B (Her grandma)</b>.'
      },

      // Q2: Listen and match the name with the correct activity (4 điểm: 2a–2d)
      {
        id: 'q2a', numLabel: '2a', group: 'Q2. Listen and match the name with the correct activity (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'Listen and choose what Ben is doing:',
        audioUrl: '',
        audioScript: [
          { speaker: 'Girl', voice: 'female', text: 'Can you see Ben?' },
          { speaker: 'Boy', voice: 'male', text: "Yes! He's throwing a ball. He looks very happy!" }
        ],
        options: [
          { value: 'throw_ball', label: 'Throwing a ball', svgKey: 'throwBall' },
          { value: 'feed_lamb', label: 'Feeding a little lamb', svgKey: 'feedLamb' },
          { value: 'do_karate', label: 'Doing karate', svgKey: 'doKarate' },
          { value: 'write_card', label: 'Writing a card with a big heart', svgKey: 'writeCard' }
        ],
        answer: 'throw_ball',
        displayAnswer: 'Throwing a ball',
        hint: 'Nghe hành động của Ben: "throwing a ...".',
        explanation: 'Đoạn nghe: <i>"Can you see Ben? Yes! He\'s <b>throwing a ball</b>. He looks very happy!"</i> → <b>Ben → Throwing a ball</b>.'
      },
      {
        id: 'q2b', numLabel: '2b', group: 'Q2. Listen and match the name with the correct activity (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'Listen and choose what Mia is doing:',
        audioUrl: '',
        audioScript: [
          { speaker: 'Boy', voice: 'male', text: 'Look at Mia! What is she doing?' },
          { speaker: 'Girl', voice: 'female', text: "She's feeding a little lamb." }
        ],
        options: [
          { value: 'throw_ball', label: 'Throwing a ball', svgKey: 'throwBall' },
          { value: 'feed_lamb', label: 'Feeding a little lamb', svgKey: 'feedLamb' },
          { value: 'do_karate', label: 'Doing karate', svgKey: 'doKarate' },
          { value: 'write_card', label: 'Writing a card with a big heart', svgKey: 'writeCard' }
        ],
        answer: 'feed_lamb',
        displayAnswer: 'Feeding a little lamb',
        hint: 'Mia đang cho con vật nhỏ màu trắng nào ăn?',
        explanation: 'Đoạn nghe: <i>"She\'s <b>feeding a little lamb</b>."</i> → <b>Mia → Feeding a little lamb</b>.'
      },
      {
        id: 'q2c', numLabel: '2c', group: 'Q2. Listen and match the name with the correct activity (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'Listen and choose what Tom is doing:',
        audioUrl: '',
        audioScript: [
          { speaker: 'Girl', voice: 'female', text: 'Where is Tom?' },
          { speaker: 'Boy', voice: 'male', text: "Look over there! He's doing karate. Wow! He likes doing karate." }
        ],
        options: [
          { value: 'throw_ball', label: 'Throwing a ball', svgKey: 'throwBall' },
          { value: 'feed_lamb', label: 'Feeding a little lamb', svgKey: 'feedLamb' },
          { value: 'do_karate', label: 'Doing karate', svgKey: 'doKarate' },
          { value: 'write_card', label: 'Writing a card with a big heart', svgKey: 'writeCard' }
        ],
        answer: 'do_karate',
        displayAnswer: 'Doing karate',
        hint: 'Nghe môn võ mà Tom thích tập nhé!',
        explanation: 'Đoạn nghe: <i>"He\'s <b>doing karate</b>. Wow! He likes doing karate."</i> → <b>Tom → Doing karate</b>.'
      },
      {
        id: 'q2d', numLabel: '2d', group: 'Q2. Listen and match the name with the correct activity (4 điểm)',
        section: 'listening', type: 'mcq_visual', points: 1,
        prompt: 'Listen and choose what Lucy is doing:',
        audioUrl: '',
        audioScript: [
          { speaker: 'Boy', voice: 'male', text: 'What is Lucy doing?' },
          { speaker: 'Girl', voice: 'female', text: "She's writing a card for her friend. There's a big heart on the card!" }
        ],
        options: [
          { value: 'throw_ball', label: 'Throwing a ball', svgKey: 'throwBall' },
          { value: 'feed_lamb', label: 'Feeding a little lamb', svgKey: 'feedLamb' },
          { value: 'do_karate', label: 'Doing karate', svgKey: 'doKarate' },
          { value: 'write_card', label: 'Writing a card with a big heart', svgKey: 'writeCard' }
        ],
        answer: 'write_card',
        displayAnswer: 'Writing a card with a big heart',
        hint: 'Nghe xem Lucy đang viết gì có hình trái tim to (big heart) nhé!',
        explanation: 'Đoạn nghe: <i>"She\'s <b>writing a card</b> for her friend. There\'s a big heart on the card!"</i> → <b>Lucy → Writing a card with a big heart</b>.'
      },

      // Q3: Listen and fill in the blank with ONE word from the box (2 điểm: 3a–3b)
      {
        id: 'q3a', numLabel: '3a', group: 'Q3. Listen and fill in the blank with ONE word from the box (2 điểm)',
        section: 'listening', type: 'fill_box', points: 1,
        wordBox: ['sunny', 'puzzles', 'jumper', 'cookies'],
        prompt: 'Yesterday, it was _____.',
        audioUrl: '',
        audioScript: [
          { speaker: 'Woman', voice: 'female', text: 'What was the weather like yesterday, Jack?' },
          { speaker: 'Jack', voice: 'male', text: 'It was sunny. I was in the park with my friends.' }
        ],
        answers: ['sunny'],
        displayAnswer: 'sunny',
        hint: 'Chọn 1 từ chỉ thời tiết trong khung: sunny, puzzles, jumper, cookies.',
        explanation: 'Jack trả lời: <i>"It was <b>sunny</b>. I was in the park with my friends."</i> → Đáp án: <b>sunny</b>.'
      },
      {
        id: 'q3b', numLabel: '3b', group: 'Q3. Listen and fill in the blank with ONE word from the box (2 điểm)',
        section: 'listening', type: 'fill_box', points: 1,
        wordBox: ['sunny', 'puzzles', 'jumper', 'cookies'],
        prompt: 'On Sunday morning, Jack does _____ with his Grandpa.',
        audioUrl: '',
        audioScript: [
          { speaker: 'Woman', voice: 'female', text: 'What do you and your grandpa like doing together?' },
          { speaker: 'Jack', voice: 'male', text: 'We love doing puzzles together.' }
        ],
        answers: ['puzzles'],
        displayAnswer: 'puzzles',
        hint: 'Động từ "does" đi cùng từ nào trong khung? (does ...)',
        explanation: 'Jack trả lời: <i>"We love doing <b>puzzles</b> together."</i> → Đáp án: <b>puzzles</b>.'
      },

      // ----------------- SECTION 2: READING (10 điểm) -----------------
      // Q4: Match each description with the correct picture/scene (4 điểm: 4a–4d)
      {
        id: 'q4a', numLabel: '4a', group: 'Q4. Match each description with the correct picture/scene (4 điểm)',
        section: 'reading', type: 'mcq_visual', points: 1,
        prompt: 'The boy is in the classroom. He is rubbing out a word.',
        options: [
          { value: 'rub_out', label: 'A. Erasing "cat" on blackboard', svgKey: 'rubOutCat' },
          { value: 'grandpa_story', label: 'B. Grandpa reading on sofa', svgKey: 'grandpaStory' },
          { value: 'rollerblade', label: 'C. Girls rollerblading in park', svgKey: 'rollerblading' },
          { value: 'chopsticks', label: 'D. Girl eating rice with chopsticks', svgKey: 'eatChopsticks' }
        ],
        answer: 'rub_out',
        displayAnswer: 'A. Boy erasing "cat" on blackboard',
        hint: '"classroom" là lớp học, "rubbing out a word" là xóa một chữ trên bảng.',
        explanation: 'Cậu bé ở trong lớp học và đang xóa chữ "cat" trên bảng đen → Chọn <b>A</b>.'
      },
      {
        id: 'q4b', numLabel: '4b', group: 'Q4. Match each description with the correct picture/scene (4 điểm)',
        section: 'reading', type: 'mcq_visual', points: 1,
        prompt: 'Grandpa often tells stories to his grandson. The boy likes listening to him.',
        options: [
          { value: 'rub_out', label: 'A. Erasing "cat" on blackboard', svgKey: 'rubOutCat' },
          { value: 'grandpa_story', label: 'B. Grandpa reading on sofa', svgKey: 'grandpaStory' },
          { value: 'rollerblade', label: 'C. Girls rollerblading in park', svgKey: 'rollerblading' },
          { value: 'chopsticks', label: 'D. Girl eating rice with chopsticks', svgKey: 'eatChopsticks' }
        ],
        answer: 'grandpa_story',
        displayAnswer: 'B. Grandpa reading storybook to grandson on sofa',
        hint: '"Grandpa" (ông nội), "tells stories" (kể chuyện), "grandson" (cháu trai).',
        explanation: 'Tranh ông nội ngồi trên ghế sofa đọc sách truyện cho cháu trai nghe → Chọn <b>B</b>.'
      },
      {
        id: 'q4c', numLabel: '4c', group: 'Q4. Match each description with the correct picture/scene (4 điểm)',
        section: 'reading', type: 'mcq_visual', points: 1,
        prompt: 'The girls are having fun in the park. They are rollerblading together.',
        options: [
          { value: 'rub_out', label: 'A. Erasing "cat" on blackboard', svgKey: 'rubOutCat' },
          { value: 'grandpa_story', label: 'B. Grandpa reading on sofa', svgKey: 'grandpaStory' },
          { value: 'rollerblade', label: 'C. Girls rollerblading in park', svgKey: 'rollerblading' },
          { value: 'chopsticks', label: 'D. Girl eating rice with chopsticks', svgKey: 'eatChopsticks' }
        ],
        answer: 'rollerblade',
        displayAnswer: 'C. Two girls wearing helmets rollerblading in the park',
        hint: '"rollerblading" = trượt patin.',
        explanation: 'Hai bạn nữ đội mũ bảo hiểm đang cùng trượt patin trong công viên → Chọn <b>C</b>.'
      },
      {
        id: 'q4d', numLabel: '4d', group: 'Q4. Match each description with the correct picture/scene (4 điểm)',
        section: 'reading', type: 'mcq_visual', points: 1,
        prompt: 'The girl is eating her lunch. She uses chopsticks to eat rice.',
        options: [
          { value: 'rub_out', label: 'A. Erasing "cat" on blackboard', svgKey: 'rubOutCat' },
          { value: 'grandpa_story', label: 'B. Grandpa reading on sofa', svgKey: 'grandpaStory' },
          { value: 'rollerblade', label: 'C. Girls rollerblading in park', svgKey: 'rollerblading' },
          { value: 'chopsticks', label: 'D. Girl eating rice with chopsticks', svgKey: 'eatChopsticks' }
        ],
        answer: 'chopsticks',
        displayAnswer: 'D. Girl eating rice from a bowl with chopsticks',
        hint: '"uses chopsticks to eat rice" = dùng đũa để ăn cơm.',
        explanation: 'Bạn nữ đang ăn bát cơm bằng đôi đũa → Chọn <b>D</b>.'
      },

      // Q5: Read and complete with ONE word from the box (3 điểm: 5a–5c)
      {
        id: 'q5a', numLabel: '5a', group: 'Q5. Read and complete with ONE word from the box (3 điểm)',
        section: 'reading', type: 'fill_box', points: 1,
        wordBox: ["weren't", 'Are', 'was'],
        prompt: '_____ there any notebooks on the desk? Yes, there are.',
        answers: ['are'],
        displayAnswer: 'Are',
        hint: 'Nhìn câu trả lời "Yes, there are." và đầu câu cần viết hoa!',
        explanation: 'Câu trả lời là <i>"Yes, there <b>are</b>."</i> và <i>notebooks</i> là số nhiều → Điền <b>Are</b>.'
      },
      {
        id: 'q5b', numLabel: '5b', group: 'Q5. Read and complete with ONE word from the box (3 điểm)',
        section: 'reading', type: 'fill_box', points: 1,
        wordBox: ["weren't", 'Are', 'was'],
        prompt: 'Yesterday, I _____ afraid of the dog.',
        answers: ['was'],
        displayAnswer: 'was',
        hint: '"Yesterday" là quá khứ, chủ ngữ "I" đi với động từ to be quá khứ số ít.',
        explanation: 'Với quá khứ (Yesterday) và chủ ngữ số ít <i>I</i>, ta dùng <b>was</b>.'
      },
      {
        id: 'q5c', numLabel: '5c', group: 'Q5. Read and complete with ONE word from the box (3 điểm)',
        section: 'reading', type: 'fill_box', points: 1,
        wordBox: ["weren't", 'Are', 'was'],
        prompt: 'The boys _____ at home yesterday. They were at school.',
        answers: ["weren't", 'werent', 'were not'],
        displayAnswer: "weren't",
        hint: 'Các bạn nam đã ở trường (were at school) nên hôm qua họ KHÔNG ở nhà!',
        explanation: 'Chủ ngữ số nhiều <i>The boys</i> + phủ định quá khứ → Điền <b>weren\'t</b>.'
      },

      // Q6: Look, read and circle the correct answers (3 điểm: 6a–6c)
      {
        id: 'q6a', numLabel: '6a', group: 'Q6. Look, read and circle the correct answers (3 điểm)',
        section: 'reading', type: 'mcq', points: 1,
        sceneSvgKey: 'q6ClassroomScene',
        prompt: 'Where are the children?',
        options: [
          { value: 'A', label: 'A. In the classroom' },
          { value: 'B', label: 'B. In the park' },
          { value: 'C', label: 'C. On the farm' }
        ],
        answer: 'A',
        displayAnswer: 'A. In the classroom',
        hint: 'Nhìn bảng xanh và bàn ghế trong tranh nhé!',
        explanation: 'Trong tranh có bảng xanh "CLASSROOM 2A8" và bàn học → Đáp án <b>A. In the classroom</b>.'
      },
      {
        id: 'q6b', numLabel: '6b', group: 'Q6. Look, read and circle the correct answers (3 điểm)',
        section: 'reading', type: 'mcq', points: 1,
        sceneSvgKey: 'q6ClassroomScene',
        prompt: 'What is the girl eating?',
        options: [
          { value: 'A', label: 'A. Cookies' },
          { value: 'B', label: 'B. Cherries' },
          { value: 'C', label: 'C. Cake' }
        ],
        answer: 'B',
        displayAnswer: 'B. Cherries',
        hint: 'Nhìn bát quả màu đỏ có cuống xanh trên bàn bạn nữ bên phải.',
        explanation: 'Bạn nữ đang ăn những quả anh đào đỏ trong bát → Đáp án <b>B. Cherries</b>.'
      },
      {
        id: 'q6c', numLabel: '6c', group: 'Q6. Look, read and circle the correct answers (3 điểm)',
        section: 'reading', type: 'mcq', points: 1,
        sceneSvgKey: 'q6ClassroomScene',
        prompt: 'What are the boys doing?',
        options: [
          { value: 'A', label: 'A. Playing a game' },
          { value: 'B', label: 'B. Counting crayons' },
          { value: 'C', label: 'C. Making cards' }
        ],
        answer: 'C',
        displayAnswer: 'C. Making cards',
        hint: 'Hai bạn nam đang dùng keo dán, kéo và thiệp trái tim để làm gì nào?',
        explanation: 'Hai bạn nam đang làm thiệp trái tim bằng kéo và keo dán → Đáp án <b>C. Making cards</b>.'
      },

      // ----------------- SECTION 3: WRITING (10 điểm) -----------------
      // Q7: Unscramble the letters to write the correct word (4 điểm: 7a–7d)
      {
        id: 'q7a', numLabel: '7a', group: 'Q7. Unscramble the letters to write the correct word (4 điểm)',
        section: 'writing', type: 'unscramble', points: 1,
        scrambled: 't a o c',
        svgKey: 'coat',
        prompt: 'Sắp xếp các chữ cái thành từ đúng (áo khoác):',
        answers: ['coat'],
        displayAnswer: 'coat',
        hint: 'Áo khoác gồm 4 chữ cái, bắt đầu bằng chữ "c".',
        explanation: '<b>t-a-o-c</b> → <b>coat</b> (áo khoác).'
      },
      {
        id: 'q7b', numLabel: '7b', group: 'Q7. Unscramble the letters to write the correct word (4 điểm)',
        section: 'writing', type: 'unscramble', points: 1,
        scrambled: 's n a e j',
        svgKey: 'jeans',
        prompt: 'Sắp xếp các chữ cái thành từ đúng (quần bò):',
        answers: ['jeans'],
        displayAnswer: 'jeans',
        hint: 'Quần bò gồm 5 chữ cái, bắt đầu bằng chữ "j" và kết thúc bằng "s".',
        explanation: '<b>s-n-a-e-j</b> → <b>jeans</b> (quần bò).'
      },
      {
        id: 'q7c', numLabel: '7c', group: 'Q7. Unscramble the letters to write the correct word (4 điểm)',
        section: 'writing', type: 'unscramble', points: 1,
        scrambled: 's o s c r s i s',
        svgKey: 'scissors',
        prompt: 'Sắp xếp các chữ cái thành từ đúng (cái kéo):',
        answers: ['scissors'],
        displayAnswer: 'scissors',
        hint: 'Cái kéo gồm 8 chữ cái: s - c - i - s - s - o - r - s.',
        explanation: '<b>s-o-s-c-r-s-i-s</b> → <b>scissors</b> (cái kéo).'
      },
      {
        id: 'q7d', numLabel: '7d', group: 'Q7. Unscramble the letters to write the correct word (4 điểm)',
        section: 'writing', type: 'unscramble', points: 1,
        scrambled: 'b m l a',
        svgKey: 'lamb',
        prompt: 'Sắp xếp các chữ cái thành từ đúng (cừu non):',
        answers: ['lamb'],
        displayAnswer: 'lamb',
        hint: 'Cừu non gồm 4 chữ cái, bắt đầu bằng "l" và có chữ "b" câm ở cuối.',
        explanation: '<b>b-m-l-a</b> → <b>lamb</b> (cừu non).'
      },

      // Q8: Complete the sentences with words from the box (3 điểm: 8a–8c)
      {
        id: 'q8a', numLabel: '8a', group: 'Q8. Complete the sentences with words from the box (3 điểm)',
        section: 'writing', type: 'fill_box', points: 1,
        wordBox: ['him', 'contest', 'basketball', 'us'],
        prompt: 'This is my grandpa. I help _____ with the chores.',
        answers: ['him'],
        displayAnswer: 'him',
        hint: 'Grandpa là ông nội (he) → đại từ tân ngữ đứng sau "help" là gì?',
        explanation: 'Đại từ tân ngữ thay cho <i>my grandpa</i> là <b>him</b>.'
      },
      {
        id: 'q8b', numLabel: '8b', group: 'Q8. Complete the sentences with words from the box (3 điểm)',
        section: 'writing', type: 'fill_box', points: 1,
        wordBox: ['him', 'contest', 'basketball', 'us'],
        prompt: 'These are my friends. I am playing _____ with them.',
        answers: ['basketball'],
        displayAnswer: 'basketball',
        hint: 'Tìm tên môn thể thao có trong khung từ.',
        explanation: 'Môn thể thao chơi cùng bạn: <b>playing basketball</b> (chơi bóng rổ).'
      },
      {
        id: 'q8c', numLabel: '8c', group: 'Q8. Complete the sentences with words from the box (3 điểm)',
        section: 'writing', type: 'fill_box', points: 1,
        wordBox: ['him', 'contest', 'basketball', 'us'],
        prompt: 'I was so happy. I was first in the Math _____.',
        answers: ['contest'],
        displayAnswer: 'contest',
        hint: 'Cuộc thi Toán gọi là "Math ...".',
        explanation: '<b>Math contest</b> = cuộc thi Toán học.'
      },

      // Q9: Answer the question in a COMPLETE sentence (3 điểm: 9a–9c)
      {
        id: 'q9a', numLabel: '9a', group: 'Q9. Answer the question in a COMPLETE sentence (3 điểm)',
        section: 'writing', type: 'sentence', points: 1,
        svgKey: 'bakeCookies',
        prompt: 'What is she doing?',
        starter: 'She is',
        placeholder: 'Ví dụ: She is baking cookies.',
        answers: ['she is baking cookies', "she's baking cookies", 'baking cookies'],
        displayAnswer: 'She is baking cookies.',
        hint: 'Nhìn tranh: bạn gái đang nướng bánh quy (bake cookies → baking cookies). Nhớ viết cả câu bắt đầu bằng "She is ...".',
        explanation: 'Câu trả lời đầy đủ chuẩn: <b>She is baking cookies.</b>'
      },
      {
        id: 'q9b', numLabel: '9b', group: 'Q9. Answer the question in a COMPLETE sentence (3 điểm)',
        section: 'writing', type: 'sentence', points: 1,
        svgKey: 'snowyHouse',
        prompt: 'What is the weather like?',
        starter: 'It is',
        placeholder: 'Ví dụ: It is snowy.',
        answers: ['it is snowy', "it's snowy", 'it is snowing', "it's snowing", 'snowy', 'snowing'],
        displayAnswer: 'It is snowy. (hoặc It is snowing.)',
        hint: 'Trời đang có tuyết rơi quanh ngôi nhà. Bắt đầu câu bằng "It is ...".',
        explanation: 'Câu trả lời đầy đủ chuẩn: <b>It is snowy.</b> (cũng chấp nhận <b>It is snowing.</b>).'
      },
      {
        id: 'q9c', numLabel: '9c', group: 'Q9. Answer the question in a COMPLETE sentence (3 điểm)',
        section: 'writing', type: 'sentence', points: 1,
        svgKey: 'peopleAtStore',
        prompt: 'Where are they?',
        starter: 'They are at a',
        placeholder: 'Ví dụ: They are at a store.',
        answers: ['they are at a store', "they're at a store", 'they are at the store', "they're at the store", 'they are at a shop', "they're at a shop", 'they are at the shop', "they're at the shop", 'store', 'shop'],
        displayAnswer: 'They are at a store. (hoặc They are at a shop.)',
        hint: 'Mọi người đang ở cửa hàng (store / shop). Bắt đầu câu bằng "They are at a ...".',
        explanation: 'Câu trả lời đầy đủ chuẩn: <b>They are at a store.</b> (cũng chấp nhận <b>They are at a shop.</b>).'
      }
    ]
  },

  // ==========================================================================
  // MODULE 4: LUYỆN NÓI HỌC KỲ 1 (SPEAKING PRACTICE – 10 ĐIỂM)
  // ==========================================================================
  speakingPractice: {
    title: 'Luyện Nói Học Kỳ 1 (Speaking Practice – 10 điểm)',
    subtitle: 'Video ôn tập + 3 phần hỏi đáp chuẩn đề thi: Personal • Picture • Inference',
    videoKey: 'endterm1ReviewVideo',
    parts: [
      {
        id: 'part1',
        title: 'Part 1: Personal Questions',
        vi: 'Câu hỏi cá nhân (4 câu)',
        badge: 'bg-sky-100 text-sky-800 border-sky-200',
        icon: '👋',
        questions: [
          {
            id: 'sp1_1',
            question: "What's your name? How old are you?",
            viQuestion: 'Tên con là gì? Con mấy tuổi rồi?',
            hint: 'Dùng mẫu câu: "My name is ... I am ... years old."',
            sampleAnswer: 'My name is Dieu Nhi Sim. I am 7 years old.',
            sampleDisplay: 'My name is Dieu Nhi (Sim). I am 7 (or 8) years old.',
            tip: 'Mỉm cười tự tin, nhìn thẳng thầy/cô và nói rõ tên đầy đủ + tuổi của con nhé!'
          },
          {
            id: 'sp1_2',
            question: 'Do you have a brother or a sister?',
            viQuestion: 'Con có anh/em trai hay chị/em gái không?',
            hint: 'Nếu có: "Yes, I have a ..." / Nếu không: "No, I don\'t."',
            sampleAnswer: 'Yes, I have a brother.',
            sampleDisplay: "Yes, I have a brother / sister. (hoặc No, I don't.)",
            tip: 'Nhớ phát âm rõ âm cuối của "brother" hoặc "sister", và trả lời trọn câu nhé!'
          },
          {
            id: 'sp1_3',
            question: 'What do you like doing with your family?',
            viQuestion: 'Con thích làm gì cùng với gia đình?',
            hint: 'Sau "like" dùng động từ thêm "-ing" (cooking, taking, doing, watching).',
            sampleAnswer: 'I like cooking a meal, taking a walk, doing puzzles, and watching cartoons with my family.',
            sampleDisplay: 'I like cooking a meal / taking a walk / doing puzzles / watching cartoons with my family.',
            tip: 'Con chỉ cần chọn 1–2 hoạt động con thích nhất để nói thật tự nhiên là được điểm cao!'
          },
          {
            id: 'sp1_4',
            question: 'What weather do you like? What do you like doing on sunny days?',
            viQuestion: 'Con thích thời tiết nào? Vào ngày nắng con thích làm gì?',
            hint: 'Trả lời đủ 2 ý: thời tiết con thích + hoạt động ngày nắng.',
            sampleAnswer: 'I like sunny weather. On sunny days, I like playing in the park and riding my bike.',
            sampleDisplay: 'I like sunny weather. On sunny days, I like playing in the park / riding my bike / taking a walk.',
            tip: 'Chú ý nghe kỹ vì câu này có 2 vế hỏi liên tiếp nhau nhé!'
          }
        ]
      },
      {
        id: 'part2',
        title: 'Part 2: Picture Questions',
        vi: 'Mô tả tranh lớp học làm thiệp (4 câu)',
        badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        icon: '🖼️',
        pictureSvgKey: 'speakingClassroomPicture',
        pictureCaption: 'Tranh minh họa: Cô giáo đứng cạnh bàn có 4 bạn học sinh cùng làm thiệp hoa trái tim; trên bàn có bút màu (crayons), keo dán (glue), kéo (scissors), giấy màu (paper); ngoài cửa sổ trời nắng (sunny); phía sau có 2 bạn chia sẻ lọ keo dán.',
        questions: [
          {
            id: 'sp2_1',
            question: 'What can you see on the table? Name 3 things on the table.',
            viQuestion: 'Con thấy gì trên bàn? Hãy kể tên 3 đồ vật trên bàn.',
            hint: 'Nhìn kỹ mặt bàn: crayons, glue, scissors, paper, card.',
            sampleAnswer: 'I can see crayons, glue, scissors, paper, and a card on the table.',
            sampleDisplay: 'I can see crayons, glue, scissors, paper, and a card on the table.',
            tip: 'Bắt đầu câu bằng "I can see ..." và chỉ tay vào từng đồ vật trong tranh khi nói.'
          },
          {
            id: 'sp2_2',
            question: 'What are the students doing here?',
            viQuestion: 'Các bạn học sinh ở đây đang làm gì?',
            hint: 'Dùng thì hiện tại tiếp diễn: "They are ...-ing".',
            sampleAnswer: 'They are making a card and working together.',
            sampleDisplay: 'They are making a card / working together.',
            tip: 'Nhớ âm /ŋ/ ở cuối "making" và "working".'
          },
          {
            id: 'sp2_3',
            question: 'What is the weather like?',
            viQuestion: 'Thời tiết ngoài trời như thế nào?',
            hint: 'Nhìn ra ngoài cửa sổ bên phải có ông mặt trời tỏa nắng!',
            sampleAnswer: 'It is sunny.',
            sampleDisplay: 'It is sunny.',
            tip: 'Trả lời ngắn gọn, rõ ràng: "It is sunny!"'
          },
          {
            id: 'sp2_4',
            question: 'What are they sharing? Are they good classmates?',
            viQuestion: 'Các bạn ấy đang chia sẻ gì? Các bạn ấy có phải là những bạn cùng lớp tốt không?',
            hint: 'Nhìn 2 bạn phía sau đang chia sẻ lọ keo (glue) và bàn phía trước chia sẻ bút màu, đồ thủ công.',
            sampleAnswer: 'They are sharing glue, crayons, and craft items. Yes, they are good classmates because they work together and share.',
            sampleDisplay: 'They are sharing glue, crayons, and craft items. Yes, they are good classmates because they work together and share.',
            tip: 'Trả lời đủ cả 2 câu hỏi và thêm lý do "because they work together and share" để đạt điểm tuyệt đối 10/10!'
          }
        ]
      },
      {
        id: 'part3',
        title: 'Part 3: Inference Questions',
        vi: 'Câu hỏi liên hệ thực tế (4 câu)',
        badge: 'bg-rose-100 text-rose-800 border-rose-200',
        icon: '💭',
        questions: [
          {
            id: 'sp3_1',
            question: 'Who is your best friend?',
            viQuestion: 'Bạn thân nhất của con là ai?',
            hint: 'Mẫu câu: "My best friend is [tên bạn]."',
            sampleAnswer: 'My best friend is Minh Anh.',
            sampleDisplay: 'My best friend is [tên bạn của con].',
            tip: 'Con hãy thay bằng tên bạn thân thật ở lớp 2A8 của con nhé!'
          },
          {
            id: 'sp3_2',
            question: 'What do you like doing with your friend?',
            viQuestion: 'Con thích làm gì cùng với bạn của con?',
            hint: 'Dùng các cụm đã học ở Unit 1: do puzzles, bake cookies, play together, watch cartoons.',
            sampleAnswer: 'We like to do puzzles, bake cookies, and play together.',
            sampleDisplay: 'We like to do puzzles / bake cookies / play together.',
            tip: 'Có thể dùng "We like to + động từ" hoặc "We like + động từ-ing" đều đúng!'
          },
          {
            id: 'sp3_3',
            question: 'What do you do when your friend needs glue?',
            viQuestion: 'Con sẽ làm gì khi bạn của con cần keo dán?',
            hint: 'Dùng từ "share" (chia sẻ): "I can share my glue with my friend."',
            sampleAnswer: 'I can share my glue with my friend.',
            sampleDisplay: 'I can share my glue with my friend.',
            tip: 'Thể hiện tinh thần sẵn sàng giúp đỡ bạn cùng lớp thật đáng yêu!'
          },
          {
            id: 'sp3_4',
            question: 'How do you feel when sharing?',
            viQuestion: 'Con cảm thấy thế nào khi chia sẻ với bạn?',
            hint: 'Dùng tính từ chỉ cảm xúc vui vẻ: happy, excited.',
            sampleAnswer: 'I feel happy and excited when sharing!',
            sampleDisplay: 'I feel happy and excited when sharing!',
            tip: 'Nói bằng giọng vui tươi, nhấn mạnh vào "happy" và "excited" nhé!'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // MODULE 5: OXFORD BLUE DOT 2 – WORKBOOK (18 UNITS & WRITING RESOURCE)
  // --------------------------------------------------------------------------
  // Hướng dẫn cập nhật từng Unit Workbook:
  // 1. Tạo file lop2/workbook/unit_XX.js đăng ký dữ liệu vào:
  //      window.ESL_WORKBOOK_UNITS = window.ESL_WORKBOOK_UNITS || {};
  //      window.ESL_WORKBOOK_UNITS['unit_01'] = { id: 'unit_01', sections: [...] };
  // 2. Đổi `available: true` cho Unit tương ứng bên dưới để mở sáng thẻ trên web!
  //    (Khi bé bấm vào Unit, trang sẽ tự động nạp lop2/workbook/unit_XX.js.)
  // ==========================================================================
  workbook: {
    title: 'OXFORD BLUE DOT 2 – WORKBOOK',
    subtitle: '18 Units & Writing Resource • Làm bài theo trang sách Workbook (khóa lời giải 100%)',
    standardSections: [
      { id: 'vocab1', name: 'Vocabulary 1', icon: '🔤' },
      { id: 'grammar', name: 'Grammar', icon: '📐' },
      { id: 'reading', name: 'Reading', icon: '📖' },
      { id: 'vocab2', name: 'Vocabulary 2', icon: '🧩' },
      { id: 'vocab3', name: 'Vocabulary 3', icon: '✨' },
      { id: 'writing', name: 'Writing study', icon: '✍️' },
      { id: 'review', name: 'Unit Review', icon: '🏆' }
    ],
    units: [
      { id: 'unit_01', num: 1, label: 'Unit 1', title: 'Why are relationships important?', page: 2, icon: '👨‍👩‍👧‍👦', file: './workbook/unit_01.js', available: false },
      { id: 'unit_02', num: 2, label: 'Unit 2', title: 'How can we make good relationships?', page: 11, icon: '🤝', file: './workbook/unit_02.js', available: true, ready: true },
      { id: 'unit_03', num: 3, label: 'Unit 3', title: 'What relationships are important in nature?', page: 20, icon: '🦁', file: './workbook/unit_03.js', available: false },
      { id: 'unit_04', num: 4, label: 'Unit 4', title: 'How does form help us?', page: 29, icon: '🔷', file: './workbook/unit_04.js', available: false },
      { id: 'unit_05', num: 5, label: 'Unit 5', title: 'Why do things have different forms?', page: 38, icon: '🧊', file: './workbook/unit_05.js', available: false },
      { id: 'unit_06', num: 6, label: 'Unit 6', title: 'Why do we change the form of things?', page: 47, icon: '🎨', file: './workbook/unit_06.js', available: false },
      { id: 'unit_07', num: 7, label: 'Unit 7', title: 'Why are places special?', page: 56, icon: '🏞️', file: './workbook/unit_07.js', available: false },
      { id: 'unit_08', num: 8, label: 'Unit 8', title: 'How do places affect people, plants, and animals?', page: 65, icon: '🌴', file: './workbook/unit_08.js', available: false },
      { id: 'unit_09', num: 9, label: 'Unit 9', title: 'How do places change?', page: 74, icon: '🏗️', file: './workbook/unit_09.js', available: false },
      { id: 'unit_10', num: 10, label: 'Unit 10', title: 'How can we tell the time?', page: 83, icon: '⏰', file: './workbook/unit_10.js', available: false },
      { id: 'unit_11', num: 11, label: 'Unit 11', title: 'Why is understanding time important?', page: 92, icon: '📅', file: './workbook/unit_11.js', available: false },
      { id: 'unit_12', num: 12, label: 'Unit 12', title: 'How can we learn about the past?', page: 101, icon: '🏺', file: './workbook/unit_12.js', available: false },
      { id: 'unit_13', num: 13, label: 'Unit 13', title: 'Where can we see development?', page: 110, icon: '🌱', file: './workbook/unit_13.js', available: false },
      { id: 'unit_14', num: 14, label: 'Unit 14', title: 'What do people and animals need to develop skills?', page: 119, icon: '🎯', file: './workbook/unit_14.js', available: false },
      { id: 'unit_15', num: 15, label: 'Unit 15', title: 'Why are small ideas important?', page: 128, icon: '💡', file: './workbook/unit_15.js', available: false },
      { id: 'unit_16', num: 16, label: 'Unit 16', title: 'What does a system need to work?', page: 137, icon: '⚙️', file: './workbook/unit_16.js', available: false },
      { id: 'unit_17', num: 17, label: 'Unit 17', title: 'Why are natural systems important?', page: 146, icon: '🌊', file: './workbook/unit_17.js', available: false },
      { id: 'unit_18', num: 18, label: 'Unit 18', title: 'Why do people make systems?', page: 155, icon: '🚦', file: './workbook/unit_18.js', available: false },
      { id: 'unit_19', num: 19, label: 'Writing resource', title: 'Writing resource', page: 164, icon: '📝', file: './workbook/unit_19.js', available: false }
    ]
  }
};
