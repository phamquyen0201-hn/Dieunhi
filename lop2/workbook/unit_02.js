/**
 * ============================================================================
 * OXFORD BLUE DOT 2 – WORKBOOK: UNIT 2 (Trang 11–19)
 * Chủ đề: How can we make good relationships?
 * Bao gồm đầy đủ 7 phần:
 *   1. Vocabulary 1 (tr. 11)
 *   2. Grammar: Past Tense Be Statements (tr. 12–13)
 *   3. Reading: A Fun Day at School (tr. 14–15)
 *   4. Vocabulary 2 (tr. 16)
 *   5. Vocabulary 3 (tr. 17)
 *   6. Writing Study: Punctuation Review (tr. 18)
 *   7. Unit Review (tr. 19)
 * ============================================================================
 */

window.ESL_WORKBOOK_UNITS = window.ESL_WORKBOOK_UNITS || {};

(function () {
  // --- Inline SVG illustrations so bé can do every picture question without needing the paper book ---
  const SVG = {
    swimmingPodium: `<svg viewBox="0 0 380 145" class="w-full max-w-md mx-auto rounded-2xl border-2 border-sky-200 shadow-sm" xmlns="http://www.w3.org/2000/svg">
      <rect width="380" height="145" fill="#e0f2fe"/>
      <text x="190" y="20" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">🏊 School Swimming Contest — Podium</text>
      <!-- 2nd place (Blue shark team - 1 girl, 1 boy) -->
      <rect x="42" y="92" width="88" height="42" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>
      <text x="86" y="118" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">2nd 🦈</text>
      <circle cx="68" cy="56" r="10" fill="#fed7aa"/><rect x="59" y="67" width="18" height="23" rx="5" fill="#2563eb"/>
      <circle cx="104" cy="56" r="10" fill="#fed7aa"/><rect x="95" y="67" width="18" height="23" rx="5" fill="#3b82f6"/>
      <text x="86" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">Blue Shark</text>
      <!-- 1st place (Green turtle team - 1 girl, 1 boy) -->
      <rect x="146" y="76" width="88" height="58" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
      <text x="190" y="109" text-anchor="middle" font-size="14" font-weight="900" fill="#14532d">1st 🐢🥇</text>
      <circle cx="172" cy="44" r="10" fill="#fed7aa"/><rect x="163" y="55" width="18" height="21" rx="5" fill="#16a34a"/>
      <circle cx="208" cy="44" r="10" fill="#fed7aa"/><rect x="199" y="55" width="18" height="21" rx="5" fill="#22c55e"/>
      <text x="190" y="32" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">Green Turtle</text>
      <!-- 3rd place (Purple jellyfish team - 1 girl, 1 boy) -->
      <rect x="250" y="100" width="88" height="34" rx="6" fill="#d8b4fe" stroke="#9333ea" stroke-width="2"/>
      <text x="294" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="#581c87">3rd 🪼</text>
      <circle cx="276" cy="64" r="10" fill="#fed7aa"/><rect x="267" y="75" width="18" height="23" rx="5" fill="#9333ea"/>
      <circle cx="312" cy="64" r="10" fill="#fed7aa"/><rect x="303" y="75" width="18" height="23" rx="5" fill="#a855f7"/>
      <text x="294" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#7e22ce">Purple Jellyfish</text>
    </svg>`,

    laraSpellingBee: `<svg viewBox="0 0 210 100" class="w-44 h-24 mx-auto rounded-xl border border-amber-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="210" height="100" fill="#fef3c7"/>
      <rect x="115" y="12" width="82" height="74" rx="8" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
      <text x="156" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">A B C</text>
      <text x="156" y="54" text-anchor="middle" font-size="22">🐝</text>
      <text x="156" y="76" text-anchor="middle" font-size="10" font-weight="900" fill="#92400e">Spelling</text>
      <!-- Lara with #2 ribbon -->
      <circle cx="56" cy="36" r="16" fill="#8d5524"/>
      <circle cx="40" cy="32" r="7" fill="#1e293b"/><circle cx="72" cy="32" r="7" fill="#1e293b"/>
      <circle cx="51" cy="35" r="2" fill="#fff"/><circle cx="61" cy="35" r="2" fill="#fff"/>
      <path d="M50 43 Q56 48 62 43" fill="none" stroke="#fff" stroke-width="2"/>
      <rect x="38" y="54" width="36" height="36" rx="8" fill="#db2777"/>
      <circle cx="56" cy="69" r="9" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
      <text x="56" y="73" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">2</text>
    </svg>`,

    kidsProject: `<svg viewBox="0 0 210 100" class="w-44 h-24 mx-auto rounded-xl border border-indigo-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="210" height="100" fill="#eef2ff"/>
      <circle cx="44" cy="34" r="12" fill="#fed7aa"/><rect x="33" y="48" width="22" height="34" rx="6" fill="#ef4444"/>
      <circle cx="166" cy="34" r="12" fill="#fed7aa"/><rect x="155" y="48" width="22" height="34" rx="6" fill="#16a34a"/>
      <!-- Robot project -->
      <rect x="85" y="28" width="40" height="54" rx="8" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="98" cy="44" r="4" fill="#fef08a"/><circle cx="112" cy="44" r="4" fill="#fef08a"/>
      <text x="105" y="68" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">PROJECT</text>
      <!-- Glue & scissors -->
      <rect x="64" y="68" width="12" height="18" rx="2" fill="#fff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="140" y="84" font-size="16">✂️</text>
    </svg>`,

    oceanHabitat: `<svg viewBox="0 0 210 100" class="w-44 h-24 mx-auto rounded-xl border border-sky-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="210" height="100" fill="#0ea5e9"/>
      <rect y="78" width="210" height="22" fill="#0369a1"/>
      <text x="36" y="42" font-size="24">🪼</text>
      <text x="90" y="58" font-size="30">🦈</text>
      <text x="156" y="40" font-size="22">🐠</text>
      <text x="152" y="72" font-size="18">🪸</text>
    </svg>`,

    singingContest: `<svg viewBox="0 0 210 100" class="w-44 h-24 mx-auto rounded-xl border border-purple-200" xmlns="http://www.w3.org/2000/svg">
      <rect width="210" height="100" fill="#f5f3ff"/>
      <rect x="52" y="14" width="106" height="68" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="3"/>
      <text x="105" y="48" text-anchor="middle" font-size="24">🎤👩‍🎤🎵</text>
      <text x="105" y="70" text-anchor="middle" font-size="10" font-weight="900" fill="#fde047">SINGING CONTEST</text>
      <text x="26" y="72" font-size="24">👧</text><text x="166" y="72" font-size="24">👦</text>
    </svg>`,

    grammarClassroom: `<svg viewBox="0 0 460 175" class="w-full max-w-lg mx-auto rounded-2xl border-2 border-indigo-200 shadow-sm" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="175" fill="#fdf2f8"/>
      <!-- 1. Joanna friendly with new student -->
      <rect x="8" y="10" width="96" height="155" rx="12" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/>
      <circle cx="24" cy="26" r="10" fill="#22c55e"/><text x="24" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">1</text>
      <text x="56" y="78" text-anchor="middle" font-size="28">👧🤝👧</text>
      <text x="56" y="108" text-anchor="middle" font-size="10" font-weight="900" fill="#1e3a8a">Joanna</text>
      <text x="56" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#16a34a">Smiling &amp; friendly</text>
      <!-- 2. Daniel unhappy with messy project -->
      <rect x="112" y="10" width="84" height="155" rx="12" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/>
      <circle cx="128" cy="26" r="10" fill="#ef4444"/><text x="128" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">2</text>
      <text x="154" y="76" text-anchor="middle" font-size="28">😟</text>
      <text x="154" y="106" text-anchor="middle" font-size="10" font-weight="900" fill="#1e3a8a">Daniel</text>
      <text x="154" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Sad / messy</text>
      <!-- 4. Penguin polar habitat project (NOT desert!) -->
      <rect x="204" y="10" width="84" height="155" rx="12" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="220" cy="26" r="10" fill="#0284c7"/><text x="220" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">4</text>
      <text x="246" y="76" text-anchor="middle" font-size="26">🐧❄️</text>
      <text x="246" y="106" text-anchor="middle" font-size="10" font-weight="900" fill="#0369a1">Polar Ice</text>
      <text x="246" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">(Not desert!)</text>
      <!-- 5. Empty desk (Kayin absent) -->
      <rect x="296" y="10" width="76" height="155" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="312" cy="26" r="10" fill="#64748b"/><text x="312" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">5</text>
      <text x="334" y="78" text-anchor="middle" font-size="26">🪑</text>
      <text x="334" y="106" text-anchor="middle" font-size="10" font-weight="900" fill="#475569">Kayin's desk</text>
      <text x="334" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Empty!</text>
      <!-- 3. Boy with #1 Art Contest ribbon -->
      <rect x="380" y="10" width="72" height="155" rx="12" fill="#fef9c3" stroke="#facc15" stroke-width="2"/>
      <circle cx="396" cy="26" r="10" fill="#f59e0b"/><text x="396" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">3</text>
      <text x="416" y="76" text-anchor="middle" font-size="28">👦🥇</text>
      <text x="416" y="106" text-anchor="middle" font-size="10" font-weight="900" fill="#92400e">1st Place!</text>
      <text x="416" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Art contest</text>
    </svg>`,

    revCherries: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-rose-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#fff1f2"/><text x="65" y="48" text-anchor="middle" font-size="30">👧🍒</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">Box of cherries</text></svg>`,
    revFirst: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-amber-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#fefce8"/><text x="65" y="48" text-anchor="middle" font-size="28">👦🏆👧</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Trophy #1</text></svg>`,
    revPair: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-sky-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#f0f9ff"/><text x="65" y="48" text-anchor="middle" font-size="28">👦📖👧</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">2 students (Pair)</text></svg>`,
    revAfraid: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-cyan-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#ecfeff"/><text x="65" y="48" text-anchor="middle" font-size="28">😨🪼</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">Scared of jellyfish</text></svg>`,
    revAsk: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-indigo-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#eef2ff"/><text x="65" y="48" text-anchor="middle" font-size="28">🙋‍♂️🙋‍♀️</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#4338ca">Raising hands</text></svg>`,
    revInvite: `<svg viewBox="0 0 130 88" class="w-28 h-20 mx-auto rounded-xl border border-purple-200" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="88" fill="#faf5ff"/><text x="65" y="48" text-anchor="middle" font-size="28">💌🧺</text><text x="65" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#7e22ce">Card "Mai" (Picnic)</text></svg>`
  };

  // Descriptive punctuation options so norm() grades cleanly and teaches English names
  const PUNC = {
    period: '. (period — dấu chấm)',
    excl: '! (exclamation point — dấu chấm than)',
    quest: '? (question mark — dấu chấm hỏi)',
    comma: ', (comma — dấu phẩy)'
  };
  const PUNC_4 = [PUNC.period, PUNC.excl, PUNC.quest, PUNC.comma];

  window.ESL_WORKBOOK_UNITS['unit_02'] = {
    id: 'unit_02',
    title: 'Unit 2: How can we make good relationships?',
    page: '11–19',
    sections: [
      // ======================================================================
      // 1. VOCABULARY 1 (Trang 11)
      // ======================================================================
      {
        id: 'vocab1',
        name: 'Vocabulary 1',
        icon: '🔤',
        page: '11',
        instruction: 'Bài A: Điền từ từ hộp (Complete) • Bài B: Khoanh tròn đáp án đúng (Circle)',
        svg: SVG.swimmingPodium,
        questions: [
          // Part A (5 items)
          {
            id: 'u2_v1_a1',
            type: 'complete',
            wordBox: ['first', 'pair', 'second', 'Contest', 'jellyfish'],
            prompt: '[Bài A – 1] Điền tên cuộc thi bơi ở trường: "School Swimming _____."',
            speakText: 'School Swimming Contest.',
            answer: 'Contest',
            displayAnswer: 'Contest',
            hint: 'Cuộc thi trong tiếng Anh là từ nào (viết hoa chữ C cho tiêu đề)?',
            explanation: '<b>Contest</b> (cuộc thi): <i>School Swimming Contest</i> = Cuộc thi Bơi của trường.'
          },
          {
            id: 'u2_v1_a2',
            type: 'complete',
            wordBox: ['first', 'pair', 'second', 'Contest', 'jellyfish'],
            prompt: '[Bài A – 2] Nhìn tranh bục trao giải: "There is one girl and one boy in each _____."',
            speakText: 'There is one girl and one boy in each pair.',
            answer: 'pair',
            displayAnswer: 'pair',
            hint: '1 bạn nữ và 1 bạn nam hợp thành một cặp đôi gọi là gì?',
            explanation: '<b>pair</b> = cặp đôi (2 người trong một đội).'
          },
          {
            id: 'u2_v1_a3',
            type: 'complete',
            wordBox: ['first', 'pair', 'second', 'Contest', 'jellyfish'],
            prompt: '[Bài A – 3] 1st 🐢: "The green turtle team is _____."',
            speakText: 'The green turtle team is first.',
            answer: 'first',
            displayAnswer: 'first',
            hint: 'Đội rùa xanh đứng trên bục cao nhất số 1st!',
            explanation: 'Đội rùa xanh về nhất (1st) → <b>first</b>.'
          },
          {
            id: 'u2_v1_a4',
            type: 'complete',
            wordBox: ['first', 'pair', 'second', 'Contest', 'jellyfish'],
            prompt: '[Bài A – 4] 2nd 🦈: "The blue shark team is _____."',
            speakText: 'The blue shark team is second.',
            answer: 'second',
            displayAnswer: 'second',
            hint: 'Đội cá mập xanh đứng ở bục số 2nd!',
            explanation: 'Đội cá mập xanh về nhì (2nd) → <b>second</b>.'
          },
          {
            id: 'u2_v1_a5',
            type: 'complete',
            wordBox: ['first', 'pair', 'second', 'Contest', 'jellyfish'],
            prompt: '[Bài A – 5] 3rd 🪼: "The purple _____ team is third."',
            speakText: 'The purple jellyfish team is third.',
            answer: 'jellyfish',
            displayAnswer: 'jellyfish',
            hint: 'Đội màu tím mặc đồ hình con vật biển nào (con sứa)?',
            explanation: 'Đội màu tím là đội con sứa → <b>jellyfish</b>.'
          },
          // Part B (8 items)
          {
            id: 'u2_v1_b1',
            type: 'circle',
            svg: SVG.laraSpellingBee,
            prompt: '[Bài B – 1] Nhìn tranh bạn Lara đứng cạnh bảng "ABC – Spelling": Lara is in the _____.',
            speakText: 'Lara is in the spelling bee.',
            options: ['spelling bee', 'habitat'],
            answer: 'spelling bee',
            hint: 'Trên bảng có chữ ABC, hình con ong và chữ Spelling!',
            explanation: 'Lara tham gia cuộc thi đánh vần → <b>spelling bee</b>.'
          },
          {
            id: 'u2_v1_b2',
            type: 'circle',
            prompt: '[Bài B – 2] Nhìn huy chương số "2" trên áo Lara: She\'s _____ in the contest.',
            speakText: "She's second in the contest.",
            options: ['first', 'second'],
            answer: 'second',
            hint: 'Trên áo Lara có đeo ruy-băng số 2.',
            explanation: 'Số 2 là thứ nhì → <b>second</b>.'
          },
          {
            id: 'u2_v1_b3',
            type: 'circle',
            svg: SVG.kidsProject,
            prompt: '[Bài B – 3] Nhìn tranh 2 bạn đang làm mô hình người máy: The children are doing a _____.',
            speakText: 'The children are doing a project.',
            options: ['pair', 'project'],
            answer: 'project',
            hint: 'Hai bạn đang làm một dự án / mô hình thủ công ở trường.',
            explanation: '<b>project</b> = dự án học tập (doing a project).'
          },
          {
            id: 'u2_v1_b4',
            type: 'circle',
            prompt: '[Bài B – 4] Nhìn đồ dùng bên cạnh 2 bạn: They need scissors and _____.',
            speakText: 'They need scissors and glue.',
            options: ['glue', 'jellyfish'],
            answer: 'glue',
            hint: 'Dùng cùng với kéo (scissors) để dán giấy là gì nào?',
            explanation: '<b>glue</b> = keo dán / hồ dán.'
          },
          {
            id: 'u2_v1_b5',
            type: 'circle',
            svg: SVG.oceanHabitat,
            prompt: '[Bài B – 5] Nhìn tranh đại dương: Fish live in an ocean _____.',
            speakText: 'Fish live in an ocean habitat.',
            options: ['contest', 'habitat'],
            answer: 'habitat',
            hint: 'Môi trường sống của cá ở đại dương gọi là gì?',
            explanation: '<b>habitat</b> = môi trường sống (an ocean habitat = môi trường sống đại dương).'
          },
          {
            id: 'u2_v1_b6',
            type: 'circle',
            prompt: '[Bài B – 6] Nhìn tranh đại dương: There are sharks and _____ there, too.',
            speakText: 'There are sharks and jellyfish there, too.',
            options: ['projects', 'jellyfish'],
            answer: 'jellyfish',
            hint: 'Ngoài cá mập (sharks), trong tranh còn có những con sứa 🪼!',
            explanation: 'Trong đại dương có cá mập và sứa → <b>jellyfish</b>.'
          },
          {
            id: 'u2_v1_b7',
            type: 'circle',
            svg: SVG.singingContest,
            prompt: '[Bài B – 7] Nhìn tranh 2 bạn xem ca sĩ hát trên màn hình: Let\'s watch the singing _____.',
            speakText: "Let's watch the singing contest.",
            options: ['contest', 'bee'],
            answer: 'contest',
            hint: 'Cuộc thi hát gọi là "singing ...".',
            explanation: '<b>singing contest</b> = cuộc thi hát.'
          },
          {
            id: 'u2_v1_b8',
            type: 'circle',
            prompt: '[Bài B – 8] Hai bạn rất thích màn trình diễn: The singers are _____!',
            speakText: 'The singers are wonderful!',
            options: ['wonderful', 'second'],
            answer: 'wonderful',
            hint: 'Tính từ khen "tuyệt vời" là gì nào?',
            explanation: '<b>wonderful</b> = tuyệt vời (Các ca sĩ hát thật tuyệt vời!).'
          }
        ]
      },

      // ======================================================================
      // 2. GRAMMAR: PAST TENSE BE STATEMENTS (Trang 12–13)
      // ======================================================================
      {
        id: 'grammar',
        name: 'Grammar',
        icon: '📐',
        page: '12–13',
        instruction: 'Thì quá khứ đơn của động từ To be (was / wasn\'t / were / weren\'t)',
        svg: SVG.grammarClassroom,
        questions: [
          // Part A (p. 12 — 5 items)
          {
            id: 'u2_gr_a1',
            type: 'circle',
            prompt: '[Bài A – Tranh 1] Joanna cười tươi và giới thiệu lớp học cho bạn mới: Joanna _____ friendly with the new student.',
            speakText: 'Joanna was friendly with the new student.',
            options: ['was', "wasn't"],
            answer: 'was',
            hint: 'Tranh 1: Joanna rất thân thiện với bạn học sinh mới → dùng khẳng định "was".',
            explanation: 'Joanna thân thiện với bạn mới → <b>was</b>.'
          },
          {
            id: 'u2_gr_a2',
            type: 'circle',
            prompt: '[Bài A – Tranh 2] Daniel cau mày buồn bã nhìn mô hình bị hỏng trên bàn: Daniel _____ happy with his project.',
            speakText: "Daniel wasn't happy with his project.",
            options: ['was', "wasn't"],
            answer: "wasn't",
            hint: 'Tranh 2: Daniel mặt buồn, KHÔNG vui với dự án của mình → phủ định!',
            explanation: 'Daniel không vui với bài làm của mình → <b>wasn\'t</b> (was not).'
          },
          {
            id: 'u2_gr_a3',
            type: 'circle',
            prompt: '[Bài A – Tranh 3] Bạn nam mặc áo xanh đeo huy chương số 1: I _____ first in the art contest.',
            speakText: 'I was first in the art contest.',
            options: ['was', "wasn't"],
            answer: 'was',
            hint: 'Tranh 3: Bạn ấy đeo huy chương giải nhất số 1!',
            explanation: 'Bạn ấy đạt giải nhất cuộc thi vẽ → <b>was</b>.'
          },
          {
            id: 'u2_gr_a4',
            type: 'circle',
            prompt: '[Bài A – Tranh 4] Mô hình trên bàn có tuyết và chim cánh cụt (vùng cực, không phải sa mạc!): The project _____ to make a desert habitat.',
            speakText: "The project wasn't to make a desert habitat.",
            options: ['was', "wasn't"],
            answer: "wasn't",
            hint: 'Chim cánh cụt 🐧 sống ở vùng băng tuyết chứ KHÔNG phải sa mạc (desert)!',
            explanation: 'Dự án làm môi trường băng cực chứ không phải sa mạc → <b>wasn\'t</b>.'
          },
          {
            id: 'u2_gr_a5',
            type: 'circle',
            prompt: '[Bài A – Tranh 5] Bàn học cạnh cửa sổ trống trơn, không có ai ngồi: My friend Kayin _____ at school.',
            speakText: "My friend Kayin wasn't at school.",
            options: ['was', "wasn't"],
            answer: "wasn't",
            hint: 'Tranh 5 là bàn ghế trống → bạn Kayin KHÔNG có ở trường!',
            explanation: 'Bàn trống nên Kayin không đi học hôm đó → <b>wasn\'t</b>.'
          },
          // Part B (p. 12 — Adriana's diary, 6 items)
          {
            id: 'u2_gr_b1',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 1] Nhật ký hôm qua của Adriana: "There\'s a contest today at my chess club. I\'m not nervous. My friend is here to cheer for me. The other team isn\'t very good. There\'s a prize. It\'s a cool board game."\n→ Viết lại ở quá khứ: There _____ a chess contest.',
            speakText: 'There was a chess contest.',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'Câu gốc: "There\'s a contest today at my chess club." → đổi sang quá khứ!',
            explanation: 'Đổi <i>There\'s (There is)</i> sang quá khứ là <b>There was</b>.'
          },
          {
            id: 'u2_gr_b2',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 2] Theo nhật ký ("I\'m not nervous."): Adriana _____ nervous.',
            speakText: "Adriana wasn't nervous.",
            answers: ["wasn't", 'was not'],
            displayAnswer: "wasn't",
            hint: 'Nhật ký ghi "I\'m NOT nervous" (tớ không lo lắng) → dùng dạng phủ định.',
            explanation: 'Adriana không lo lắng → <b>wasn\'t</b>.'
          },
          {
            id: 'u2_gr_b3',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 3] Theo nhật ký ("My friend is here to cheer for me."): Her friend _____ there.',
            speakText: 'Her friend was there.',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'Bạn của Adriana CÓ ở đó để cổ vũ cho cô ấy!',
            explanation: '<i>My friend is here</i> → quá khứ: <b>Her friend was there</b>.'
          },
          {
            id: 'u2_gr_b4',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 4] Theo nhật ký ("The other team isn\'t very good."): The other team _____ very good.',
            speakText: "The other team wasn't very good.",
            answers: ["wasn't", 'was not'],
            displayAnswer: "wasn't",
            hint: '<i>isn\'t</i> đổi sang quá khứ là gì nào?',
            explanation: '<i>isn\'t</i> → quá khứ là <b>wasn\'t</b>.'
          },
          {
            id: 'u2_gr_b5',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 5] Theo nhật ký ("There\'s a prize."): There _____ a prize.',
            speakText: 'There was a prize.',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'Có một giải thưởng (There\'s a prize) → quá khứ khẳng định!',
            explanation: '<i>There\'s a prize</i> → quá khứ: <b>There was a prize</b>.'
          },
          {
            id: 'u2_gr_b6',
            type: 'complete',
            wordBox: ['was', "wasn't"],
            prompt: '[Bài B – 6] Theo nhật ký ("It\'s a cool board game."): The prize _____ a board game.',
            speakText: 'The prize was a board game.',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'Giải thưởng đúng là một bộ trò chơi bàn cờ (board game).',
            explanation: '<i>It\'s a cool board game</i> → quá khứ: <b>The prize was a board game</b>.'
          },
          // Part C (p. 13 — 6 pictures, 12 clauses grouped cleanly as 6 paired/12 items -> let's make 6 clear pairs or 12 crisp items! Making 12 items ensures bé answers EVERY single circle in Part C!)
          {
            id: 'u2_gr_c1a',
            type: 'circle',
            prompt: '[Bài C – Tranh 1 🎢🥵] Bé gái đang ngồi xích đu trong công viên, mặt đổ mồ hôi dưới nắng:\n(a) You _____ in the park.',
            speakText: 'You were in the park.',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Bạn ấy đang ngồi trên xích đu ở công viên!',
            explanation: 'Bạn ấy có ở công viên → <b>were</b>.'
          },
          {
            id: 'u2_gr_c1b',
            type: 'circle',
            prompt: '[Bài C – Tranh 1 🎢🥵] (b) You _____ hot in the sun.',
            speakText: 'You were hot in the sun.',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Mặt bạn ấy đỏ bừng và đổ mồ hôi vì trời nắng nóng!',
            explanation: 'Bạn ấy bị nóng dưới nắng → <b>were</b>.'
          },
          {
            id: 'u2_gr_c2a',
            type: 'circle',
            prompt: '[Bài C – Tranh 2 🏆 2nd place] Hai bạn giơ tay reo vui dưới biển "2nd place":\n(a) They _____ first in the contest.',
            speakText: "They weren't first in the contest.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Biển ghi "2nd place" (hạng nhì), KHÔNG phải hạng nhất (first)!',
            explanation: 'Hai bạn về nhì nên không phải hạng nhất → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c2b',
            type: 'circle',
            prompt: '[Bài C – Tranh 2 🏆 2nd place] (b) They _____ happy to be second.',
            speakText: 'They were happy to be second.',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Hai bạn cười tươi và giơ tay ăn mừng rất vui!',
            explanation: 'Hai bạn rất vui khi đạt giải nhì → <b>were</b>.'
          },
          {
            id: 'u2_gr_c3a',
            type: 'circle',
            prompt: '[Bài C – Tranh 3 💻👧👦👧] Ba bạn (nhóm 3 người) đang cùng làm dự án trên máy tính:\n(a) We _____ in pairs for the project.',
            speakText: "We weren't in pairs for the project.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Có 3 bạn chứ không phải theo cặp (pairs = 2 bạn)!',
            explanation: '3 bạn là một nhóm (group), không phải cặp đôi (pairs) → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c3b',
            type: 'circle',
            prompt: '[Bài C – Tranh 3 💻👧👦👧] (b) We _____ in a spelling bee.',
            speakText: "We weren't in a spelling bee.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Các bạn đang dùng máy tính làm project, KHÔNG phải thi đánh vần!',
            explanation: 'Các bạn không thi đánh vần → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c4a',
            type: 'circle',
            prompt: '[Bài C – Tranh 4 🐕💤🐕] Hai chú chó đang nằm nhắm mắt ngủ ngoan trước chuồng:\n(a) The dogs _____ barking.',
            speakText: "The dogs weren't barking.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Hai chú chó đang ngủ yên, KHÔNG sủa (barking)!',
            explanation: 'Hai chú chó không sủa → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c4b',
            type: 'circle',
            prompt: '[Bài C – Tranh 4 🐕💤🐕] (b) They _____ sleeping.',
            speakText: 'They were sleeping.',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Hai chú chó đang nằm ngủ rất say!',
            explanation: 'Hai chú chó đang ngủ → <b>were</b>.'
          },
          {
            id: 'u2_gr_c5a',
            type: 'circle',
            prompt: '[Bài C – Tranh 5 ⚽🌳] Hai bạn nam đang đá bóng ngoài công viên:\n(a) The boys _____ at home,',
            speakText: "The boys weren't at home.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Hai bạn đang ở ngoài sân cỏ có cây xanh, KHÔNG ở nhà!',
            explanation: 'Hai bạn không ở nhà → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c5b',
            type: 'circle',
            prompt: '[Bài C – Tranh 5 ⚽🌳] (b) and they _____ reading books.',
            speakText: "and they weren't reading books.",
            options: ['were', "weren't"],
            answer: "weren't",
            hint: 'Hai bạn đang đá bóng chứ KHÔNG đọc sách!',
            explanation: 'Hai bạn không đọc sách → <b>weren\'t</b>.'
          },
          {
            id: 'u2_gr_c6a',
            type: 'circle',
            prompt: '[Bài C – Tranh 6 📺🧩] Ba người bạn ngồi trong phòng khách, TV đang chiếu hoạt hình mèo-chuột và trên bàn có bộ xếp hình:\n(a) The friends _____ watching cartoons,',
            speakText: 'The friends were watching cartoons,',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Trên TV đang chiếu phim hoạt hình và câu nối bằng từ "and" (vừa... vừa...).',
            explanation: 'Các bạn đang xem hoạt hình → <b>were</b>.'
          },
          {
            id: 'u2_gr_c6b',
            type: 'circle',
            prompt: '[Bài C – Tranh 6 📺🧩] (b) and they _____ doing puzzles.',
            speakText: 'and they were doing puzzles.',
            options: ['were', "weren't"],
            answer: 'were',
            hint: 'Trên tay các bạn đang cầm các mảnh ghép xếp hình (puzzles)!',
            explanation: 'Các bạn cũng đang chơi xếp hình → <b>were</b>.'
          },
          // Part D (p. 13 — Complete with was or were, 4 items)
          {
            id: 'u2_gr_d1',
            type: 'complete',
            wordBox: ['was', 'were'],
            prompt: '[Bài D – 1 📦🤖] (Tranh 2 chiếc hộp giấy làm trang phục người máy): These _____ boxes. Now they\'re robot costumes.',
            speakText: "These were boxes. Now they're robot costumes.",
            answers: ['were'],
            displayAnswer: 'were',
            hint: '"These" và "boxes" là số nhiều → dùng "was" hay "were"?',
            explanation: 'Chủ ngữ số nhiều (<i>These ... boxes</i>) dùng <b>were</b>.'
          },
          {
            id: 'u2_gr_d2',
            type: 'complete',
            wordBox: ['was', 'were'],
            prompt: '[Bài D – 2 🧤🐘] (Tranh 1 chiếc găng tay đỏ khâu thành chú voi): This _____ my old glove. Now it\'s an elephant.',
            speakText: "This was my old glove. Now it's an elephant.",
            answers: ['was'],
            displayAnswer: 'was',
            hint: '"This" và "my old glove" là số ít (1 chiếc) → dùng "was" hay "were"?',
            explanation: 'Chủ ngữ số ít (<i>This ... my old glove</i>) dùng <b>was</b>.'
          },
          {
            id: 'u2_gr_d3',
            type: 'complete',
            wordBox: ['was', 'were'],
            prompt: '[Bài D – 3 🧴🐱] (Tranh 1 chai nhựa cắt thành ống đựng bút hình mèo): This _____ a plastic bottle. Now it\'s a pencil holder.',
            speakText: "This was a plastic bottle. Now it's a pencil holder.",
            answers: ['was'],
            displayAnswer: 'was',
            hint: '"This" và "a plastic bottle" là số ít → dùng "was"!',
            explanation: 'Chủ ngữ số ít (<i>This ... a plastic bottle</i>) dùng <b>was</b>.'
          },
          {
            id: 'u2_gr_d4',
            type: 'complete',
            wordBox: ['was', 'were'],
            prompt: '[Bài D – 4 🥾🌺] (Tranh đôi ủng đi mưa trồng hoa bên trong): These _____ my old boots. Now they\'re flowerpots.',
            speakText: "These were my old boots. Now they're flowerpots.",
            answers: ['were'],
            displayAnswer: 'were',
            hint: '"These" và "boots" là số nhiều (2 chiếc ủng) → dùng "were"!',
            explanation: 'Chủ ngữ số nhiều (<i>These ... my old boots</i>) dùng <b>were</b>.'
          }
        ]
      },

      // ======================================================================
      // 3. READING: A FUN DAY AT SCHOOL (Trang 14–15)
      // ======================================================================
      {
        id: 'reading',
        name: 'Reading',
        icon: '📖',
        page: '14–15',
        instruction: 'Đọc câu chuyện "A Fun Day at School" rồi làm các bài A, B, C, D, E',
        passageTitle: 'A Fun Day at School (Sports Day)',
        passage: `Today is a special day at school. It's Sports Day.
"Welcome to Sports Day, everyone!" says Ms. Santos. "There are four activities in this contest. Do the activities in pairs. You need to work together. Ready?"

"Come on, Lionel!" shouts Tiwa. "You can do it!" Lionel is running, but the bag falls from his head. "Don't worry, Lionel. We're second. Let's keep trying!"

"Throw the ball slowly, Lionel," says Tiwa. "I know how to do it, Tiwa," says Lionel. Lionel gets five points for the team.

"Wonderful, Tiwa! Ten points!" says Lionel. But Tiwa is unhappy. "There's one more game," says Tiwa. "Let's try to be first!"

The last game is different. "Look at the shapes. We need to make a square." The children are thinking. But the other team is fast. Tiwa and Lionel are second.
"Good job, everyone!" says Ms. Santos. "You were all wonderful!"`,
        questions: [
          // Part A (p. 14)
          {
            id: 'u2_rd_a1',
            type: 'circle',
            prompt: '[Bài A] Read the story. How many activities do they do? (Các bạn chơi mấy hoạt động trong Ngày hội Thể thao?)',
            speakText: 'How many activities do they do?',
            options: ['2 activities', '3 activities', '4 activities', '5 activities'],
            answer: '4 activities',
            hint: 'Đọc lời cô Ms. Santos ngay đoạn đầu: "There are _____ activities in this contest."',
            explanation: 'Cô Ms. Santos nói: <i>"There are <b>four</b> activities in this contest."</i> → <b>4 activities</b>.'
          },
          // Part B (p. 15 — Underline these words in the text -> interactive multi-check!)
          {
            id: 'u2_rd_b1',
            type: 'tick',
            prompt: '[Bài B] Tìm và đánh dấu ĐỦ 5 từ vựng xuất hiện trong câu chuyện "A Fun Day at School" (Underline these words in the text):',
            speakText: 'contest, pairs, second, unhappy, first',
            options: ['contest', 'pairs', 'second', 'unhappy', 'first', 'habitat', 'glue', 'jellyfish'],
            answers: ['contest', 'pairs', 'second', 'unhappy', 'first'],
            displayAnswer: 'contest, pairs, second, unhappy, first',
            hint: 'Dò lại bài đọc bên trên: các từ về cuộc thi, cặp đôi, hạng nhất/nhì và cảm xúc không vui đều xuất hiện!',
            explanation: '5 từ cần gạch chân trong sách là: <b>contest</b>, <b>pairs</b>, <b>second</b>, <b>unhappy</b>, và <b>first</b> (3 từ habitat, glue, jellyfish không có trong truyện).'
          },
          // Part C (p. 15 — Circle True or False, 5 items)
          {
            id: 'u2_rd_c1',
            type: 'true_false',
            prompt: '[Bài C – 1] The children can choose how many people are on their team. (Các bạn nhỏ có thể tự chọn số người trong đội.)',
            speakText: 'The children can choose how many people are on their team.',
            answer: 'False',
            hint: 'Cô Ms. Santos yêu cầu: "Do the activities in pairs." (Phải làm theo cặp 2 người!)',
            explanation: '<b>False (Sai)</b> — Cô giáo quy định chơi theo cặp (<i>in pairs</i> = 2 người), không được tự chọn số người.'
          },
          {
            id: 'u2_rd_c2',
            type: 'true_false',
            prompt: '[Bài C – 2] After the running activity, Lionel and Tiwa are second. (Sau phần thi chạy, Lionel và Tiwa đứng thứ nhì.)',
            speakText: 'After the running activity, Lionel and Tiwa are second.',
            answer: 'True',
            hint: 'Đọc đoạn 2 lời của Tiwa sau khi Lionel chạy rơi túi trên đầu!',
            explanation: '<b>True (Đúng)</b> — Tiwa nói: <i>"Don\'t worry, Lionel. We\'re second."</i>'
          },
          {
            id: 'u2_rd_c3',
            type: 'true_false',
            prompt: '[Bài C – 3] Lionel scores five points in the ball game. (Lionel ghi được 5 điểm ở trò ném bóng.)',
            speakText: 'Lionel scores five points in the ball game.',
            answer: 'True',
            hint: 'Đọc câu cuối đoạn 3: "Lionel gets ... points for the team."',
            explanation: '<b>True (Đúng)</b> — Truyện viết: <i>"Lionel gets five points for the team."</i>'
          },
          {
            id: 'u2_rd_c4',
            type: 'true_false',
            prompt: '[Bài C – 4] Tiwa is happy when she gets ten points. (Tiwa vui khi bạn ấy ghi được 10 điểm.)',
            speakText: 'Tiwa is happy when she gets ten points.',
            answer: 'False',
            hint: 'Đọc đoạn 4: "Wonderful, Tiwa! Ten points! ... But Tiwa is ___."',
            explanation: '<b>False (Sai)</b> — Truyện viết rõ: <i>"But Tiwa is <b>unhappy</b>."</i> (vì đội vẫn đang đứng thứ 3 trên bảng điểm).'
          },
          {
            id: 'u2_rd_c5',
            type: 'true_false',
            prompt: '[Bài C – 5] Ms. Santos is unhappy with Tiwa and Lionel. (Cô Ms. Santos không hài lòng với Tiwa và Lionel.)',
            speakText: 'Ms. Santos is unhappy with Tiwa and Lionel.',
            answer: 'False',
            hint: 'Đọc lời khen của cô Ms. Santos ở hai dòng cuối cùng của câu chuyện!',
            explanation: '<b>False (Sai)</b> — Cô Ms. Santos khen ngợi: <i>"Good job, everyone! You were all wonderful!"</i>'
          },
          // Part D (p. 15 — Match the sentences to the characters, 4 items)
          {
            id: 'u2_rd_d1',
            type: 'circle',
            prompt: '[Bài D – 1] Câu này của nhân vật nào?\n"We were second in the puzzle game." (Chúng tớ về nhì ở trò xếp hình vuông.)',
            speakText: 'We were second in the puzzle game.',
            options: ['👧 Tiwa', '👦 Lionel', '👫 Tiwa and Lionel'],
            answer: '👫 Tiwa and Lionel',
            hint: 'Chủ ngữ là "We" (chúng tớ — cả 2 bạn)!',
            explanation: 'Cả hai bạn <b>Tiwa and Lionel</b> cùng về nhì trong trò xếp hình (<i>Tiwa and Lionel are second</i>).'
          },
          {
            id: 'u2_rd_d2',
            type: 'circle',
            prompt: '[Bài D – 2] Câu này của nhân vật nào?\n"I was second in the running activity." (Tớ về nhì trong phần thi chạy.)',
            speakText: 'I was second in the running activity.',
            options: ['👧 Tiwa', '👦 Lionel', '👫 Tiwa and Lionel'],
            answer: '👦 Lionel',
            hint: 'Ai là người chạy trên đường đua bị rơi túi trên đầu ở đoạn 2?',
            explanation: '<b>Lionel</b> là người chạy thi (<i>"Come on, Lionel! ... Lionel is running"</i>).'
          },
          {
            id: 'u2_rd_d3',
            type: 'circle',
            prompt: '[Bài D – 3] Câu này của nhân vật nào?\n"I wasn\'t happy with my points." (Tớ không vui với số điểm của mình.)',
            speakText: "I wasn't happy with my points.",
            options: ['👧 Tiwa', '👦 Lionel', '👫 Tiwa and Lionel'],
            answer: '👧 Tiwa',
            hint: 'Ai là người ghi 10 điểm nhưng vẫn "unhappy" ở đoạn 4?',
            explanation: '<b>Tiwa</b> không hài lòng dù ghi được 10 điểm (<i>"But Tiwa is unhappy."</i>).'
          },
          {
            id: 'u2_rd_d4',
            type: 'circle',
            prompt: '[Bài D – 4] Câu này của nhân vật nào?\n"We weren\'t first at the end of Sports Day." (Chúng tớ đã không đứng nhất khi kết thúc Ngày hội Thể thao.)',
            speakText: "We weren't first at the end of Sports Day.",
            options: ['👧 Tiwa', '👦 Lionel', '👫 Tiwa and Lionel'],
            answer: '👫 Tiwa and Lionel',
            hint: 'Chủ ngữ là "We" — cả đôi bạn đã cố gắng nhưng về nhì ở cuối buổi!',
            explanation: 'Cả hai bạn <b>Tiwa and Lionel</b> đều về nhì chứ không về nhất.'
          },
          // Part E (p. 15 — Check the main characters)
          {
            id: 'u2_rd_e1',
            type: 'tick',
            prompt: '[Bài E] Check (✓) the main characters. (Đánh dấu các nhân vật chính của câu chuyện):',
            speakText: 'Check the main characters: Ms. Santos, Lionel, Tiwa.',
            options: ['Ms. Santos', 'Lionel', 'Tiwa'],
            answers: ['Lionel', 'Tiwa'],
            displayAnswer: 'Lionel, Tiwa',
            hint: 'Ai là 2 bạn nhỏ xuất hiện xuyên suốt tất cả các trò chơi trong câu chuyện?',
            explanation: 'Hai nhân vật chính của câu chuyện là <b>Lionel</b> và <b>Tiwa</b> (cô Ms. Santos là nhân vật phụ hướng dẫn đầu và cuối buổi).'
          }
        ]
      },

      // ======================================================================
      // 4. VOCABULARY 2 (Trang 16)
      // ======================================================================
      {
        id: 'vocab2',
        name: 'Vocabulary 2',
        icon: '🧩',
        page: '16',
        instruction: 'Bài A: Hoàn thành hội thoại • Bài B: Đọc và chọn 2 đáp án phù hợp cho mỗi nhóm',
        questions: [
          // Part A (6 blanks across 4 dialogues)
          {
            id: 'u2_v2_a1',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 1 🕳️🌑] (Tranh 2 bạn đứng trước hang tối)\nA: Why don\'t you want to go inside?\nB: Because I\'m _____ of the dark!',
            speakText: "Why don't you want to go inside? Because I'm afraid of the dark!",
            answer: 'afraid',
            displayAnswer: 'afraid',
            hint: 'Cấu trúc "be _____ of..." nghĩa là sợ hãi điều gì đó (sợ bóng tối).',
            explanation: '<b>afraid of</b> = sợ (<i>I\'m afraid of the dark</i> = Tớ sợ bóng tối).'
          },
          {
            id: 'u2_v2_a2',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 2 🪴⛏️] (Tranh ông cầm xẻng bên cái hố và cây non)\nA: Why do you need to _____ a hole?\nB: I want to plant this new tree.',
            speakText: 'Why do you need to dig a hole? I want to plant this new tree.',
            answer: 'dig',
            displayAnswer: 'dig',
            hint: 'Động từ "đào" (đào một cái hố bằng xẻng) là gì?',
            explanation: '<b>dig a hole</b> = đào một cái hố để trồng cây.'
          },
          {
            id: 'u2_v2_a3',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 3 📓🛒] (Tranh bố và con gái nói về quyển vở mới)\nA: I need to _____ a new notebook.',
            speakText: 'I need to buy a new notebook.',
            answer: 'buy',
            displayAnswer: 'buy',
            hint: 'Động từ có nghĩa là "mua".',
            explanation: '<b>buy</b> = mua (<i>buy a new notebook</i> = mua một quyển vở mới).'
          },
          {
            id: 'u2_v2_a4',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 4 🏪] (Tiếp hội thoại 3)\nB: Don\'t worry! We can go to the _____ later.',
            speakText: "Don't worry! We can go to the store later.",
            answer: 'store',
            displayAnswer: 'store',
            hint: 'Nơi bán vở và đồ dùng gọi là cửa hàng (s...).',
            explanation: '<b>store</b> = cửa hàng (<i>go to the store</i> = đi tới cửa hàng).'
          },
          {
            id: 'u2_v2_a5',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 5 👟] (Tranh bạn nam chỉ vào lỗ thủng trên chiếc giày)\nA: I have a _____ in my shoe!',
            speakText: 'I have a hole in my shoe!',
            answer: 'hole',
            displayAnswer: 'hole',
            hint: 'Lỗ thủng / cái hố trong tiếng Anh là gì?',
            explanation: '<b>hole</b> = lỗ thủng (<i>a hole in my shoe</i> = một lỗ thủng trên giày).'
          },
          {
            id: 'u2_v2_a6',
            type: 'complete',
            wordBox: ['take care of', 'hole', 'store', 'dig', 'buy', 'afraid'],
            prompt: '[Bài A – 6 👟] (Tiếp hội thoại 4)\nB: Why don\'t you _____ your shoes?',
            speakText: "Why don't you take care of your shoes?",
            answer: 'take care of',
            displayAnswer: 'take care of',
            hint: 'Cụm động từ nghĩa là "giữ gìn / chăm sóc" (3 từ).',
            explanation: '<b>take care of</b> = giữ gìn, chăm sóc (giữ gìn đôi giày của bạn).'
          },
          // Part B (4 categories, pick 2 answers from the 8-word box)
          {
            id: 'u2_v2_b1',
            type: 'tick',
            prompt: '[Bài B – 1] Places where you can dig a hole (Chọn 2 nơi con có thể đào hố):',
            speakText: 'Places where you can dig a hole.',
            options: ['plants', 'clothes', 'the beach', 'candy', 'the dark', 'a garden', 'pets', 'snakes'],
            answers: ['the beach', 'a garden'],
            displayAnswer: 'the beach, a garden',
            hint: 'Tìm 2 từ chỉ ĐỊA ĐIỂM (bãi biển và khu vườn)!',
            explanation: '2 nơi có thể đào hố: <b>the beach</b> (bãi biển) và <b>a garden</b> (khu vườn).'
          },
          {
            id: 'u2_v2_b2',
            type: 'tick',
            prompt: '[Bài B – 2] Things some people are afraid of (Chọn 2 thứ một số người hay sợ):',
            speakText: 'Things some people are afraid of.',
            options: ['plants', 'clothes', 'the beach', 'candy', 'the dark', 'a garden', 'pets', 'snakes'],
            answers: ['the dark', 'snakes'],
            displayAnswer: 'the dark, snakes',
            hint: 'Mọi người thường sợ bóng tối và loài vật trườn nào?',
            explanation: '2 thứ nhiều người sợ: <b>the dark</b> (bóng tối) và <b>snakes</b> (con rắn).'
          },
          {
            id: 'u2_v2_b3',
            type: 'tick',
            prompt: '[Bài B – 3] Things we take care of (Chọn 2 thứ chúng ta chăm sóc):',
            speakText: 'Things we take care of.',
            options: ['plants', 'clothes', 'the beach', 'candy', 'the dark', 'a garden', 'pets', 'snakes'],
            answers: ['plants', 'pets'],
            displayAnswer: 'plants, pets',
            hint: 'Chúng ta thường chăm sóc cây cối và thú cưng ở nhà!',
            explanation: '2 thứ chúng ta chăm sóc: <b>plants</b> (cây cối) và <b>pets</b> (thú cưng).'
          },
          {
            id: 'u2_v2_b4',
            type: 'tick',
            prompt: '[Bài B – 4] Things we can buy at the store (Chọn 2 thứ chúng ta có thể mua ở cửa hàng):',
            speakText: 'Things we can buy at the store.',
            options: ['plants', 'clothes', 'the beach', 'candy', 'the dark', 'a garden', 'pets', 'snakes'],
            answers: ['clothes', 'candy'],
            displayAnswer: 'clothes, candy',
            hint: '2 từ còn lại trong hộp: quần áo và kẹo!',
            explanation: '2 thứ có thể mua ở cửa hàng: <b>clothes</b> (quần áo) và <b>candy</b> (kẹo).'
          }
        ]
      },

      // ======================================================================
      // 5. VOCABULARY 3 (Trang 17)
      // ======================================================================
      {
        id: 'vocab3',
        name: 'Vocabulary 3',
        icon: '✨',
        page: '17',
        instruction: 'Bài A: Sắp xếp chữ cái hoàn thành câu • Bài B: Chọn từ KHÔNG thuộc nhóm (MY PARTY)',
        questions: [
          // Part A (6 unscrambles)
          {
            id: 'u2_v3_a1',
            type: 'complete',
            prompt: '[Bài A – 1 🥢] Sắp xếp chữ cái (scktschpio): I eat my dinner with c_____.',
            speakText: 'I eat my dinner with chopsticks.',
            answer: 'chopsticks',
            displayAnswer: 'chopsticks',
            hint: 'Đôi đũa dùng để ăn tối, bắt đầu bằng chữ "c".',
            explanation: '<b>chopsticks</b> (đôi đũa): <i>I eat my dinner with chopsticks.</i>'
          },
          {
            id: 'u2_v3_a2',
            type: 'complete',
            prompt: '[Bài A – 2 ✉️] Sắp xếp chữ cái (nvetii): Can you i_____ her to the party?',
            speakText: 'Can you invite her to the party?',
            answer: 'invite',
            displayAnswer: 'invite',
            hint: 'Động từ "mời", bắt đầu bằng chữ "i".',
            explanation: '<b>invite</b> (mời): <i>Can you invite her to the party?</i>'
          },
          {
            id: 'u2_v3_a3',
            type: 'complete',
            prompt: '[Bài A – 3 🎉] Sắp xếp chữ cái (rcebianlteo): We\'re having a new year c_____.',
            speakText: "We're having a new year celebration.",
            answer: 'celebration',
            displayAnswer: 'celebration',
            hint: 'Lễ kỷ niệm / tiệc mừng năm mới, bắt đầu bằng "cel...".',
            explanation: '<b>celebration</b> (lễ kỷ niệm): <i>We\'re having a new year celebration.</i>'
          },
          {
            id: 'u2_v3_a4',
            type: 'complete',
            prompt: '[Bài A – 4 🙋] Sắp xếp chữ cái (ksa): I want to a_____ you a question.',
            speakText: 'I want to ask you a question.',
            answer: 'ask',
            displayAnswer: 'ask',
            hint: 'Động từ "hỏi", gồm 3 chữ cái bắt đầu bằng "a".',
            explanation: '<b>ask</b> (hỏi): <i>I want to ask you a question.</i>'
          },
          {
            id: 'u2_v3_a5',
            type: 'complete',
            prompt: '[Bài A – 5 🍒] Sắp xếp chữ cái (yrhcer): I love c_____ ice cream.',
            speakText: 'I love cherry ice cream.',
            answer: 'cherry',
            displayAnswer: 'cherry',
            hint: 'Quả anh đào màu đỏ, bắt đầu bằng "ch...".',
            explanation: '<b>cherry</b> (quả anh đào): <i>I love cherry ice cream.</i>'
          },
          {
            id: 'u2_v3_a6',
            type: 'complete',
            prompt: '[Bài A – 6 🤩] Sắp xếp chữ cái (cxidete): She\'s very e_____ at the park!',
            speakText: "She's very excited at the park!",
            answer: 'excited',
            displayAnswer: 'excited',
            hint: 'Tính từ "hào hứng, phấn khích", bắt đầu bằng "ex...".',
            explanation: '<b>excited</b> (hào hứng): <i>She\'s very excited at the park!</i>'
          },
          // Part B (Cross out the odd one out — 5 items)
          {
            id: 'u2_v3_b1',
            type: 'circle',
            prompt: '[Bài B – 1 🎉 MY PARTY] Chọn từ KHÔNG phù hợp để gạch bỏ (Cross out):\n"What is the celebration?"',
            speakText: 'What is the celebration? a festival, new year, habitat.',
            options: ['a festival', 'new year', 'habitat'],
            answer: 'habitat',
            hint: 'Lễ hội (festival) và năm mới (new year) là dịp kỷ niệm; từ còn lại nghĩa là môi trường sống!',
            explanation: 'Gạch bỏ <b>habitat</b> vì habitat (môi trường sống) không phải là tên một lễ kỷ niệm.'
          },
          {
            id: 'u2_v3_b2',
            type: 'circle',
            prompt: '[Bài B – 2 🎉 MY PARTY] Chọn từ KHÔNG phù hợp để gạch bỏ:\n"Who do you want to invite?" (Con muốn mời ai?)',
            speakText: 'Who do you want to invite? family, glue, friends.',
            options: ['family', 'glue', 'friends'],
            answer: 'glue',
            hint: 'Câu hỏi "Who" hỏi về NGƯỜI — vật nào là đồ dùng học tập?',
            explanation: 'Gạch bỏ <b>glue</b> (keo dán) vì mình chỉ mời người như family (gia đình) và friends (bạn bè).'
          },
          {
            id: 'u2_v3_b3',
            type: 'circle',
            prompt: '[Bài B – 3 🎉 MY PARTY] Chọn từ KHÔNG phù hợp để gạch bỏ:\n"What food can you have?" (Con có thể có món ăn nào?)',
            speakText: 'What food can you have? cherry cake, ice cream, chopsticks.',
            options: ['cherry cake', 'ice cream', 'chopsticks'],
            answer: 'chopsticks',
            hint: 'Bánh anh đào và kem là đồ ăn; vật nào là dụng cụ để gắp chứ không ăn được?',
            explanation: 'Gạch bỏ <b>chopsticks</b> (đôi đũa) vì đũa không phải đồ ăn.'
          },
          {
            id: 'u2_v3_b4',
            type: 'circle',
            prompt: '[Bài B – 4 🎉 MY PARTY] Chọn từ KHÔNG phù hợp để gạch bỏ:\n"What do you need?" (Con cần gì cho bữa tiệc?)',
            speakText: 'What do you need? jellyfish, snacks, music.',
            options: ['jellyfish', 'snacks', 'music'],
            answer: 'jellyfish',
            hint: 'Tiệc cần đồ ăn vặt (snacks) và âm nhạc (music); con vật biển nào không thuộc bữa tiệc?',
            explanation: 'Gạch bỏ <b>jellyfish</b> (con sứa) vì không dùng cho bữa tiệc.'
          },
          {
            id: 'u2_v3_b5',
            type: 'circle',
            prompt: '[Bài B – 5 🎉 MY PARTY] Chọn từ KHÔNG phù hợp để gạch bỏ:\n"How do you feel?" (Con cảm thấy thế nào?)',
            speakText: 'How do you feel? excited, invite, wonderful.',
            options: ['excited', 'invite', 'wonderful'],
            answer: 'invite',
            hint: 'Tìm từ là ĐỘNG TỪ hành động chứ không phải từ chỉ cảm xúc!',
            explanation: 'Gạch bỏ <b>invite</b> (mời) vì excited (hào hứng) và wonderful (tuyệt vời) mới là từ chỉ cảm giác.'
          }
        ]
      },

      // ======================================================================
      // 6. WRITING STUDY: PUNCTUATION REVIEW (Trang 18)
      // ======================================================================
      {
        id: 'writing',
        name: 'Writing study',
        icon: '✍️',
        page: '18',
        instruction: 'Bài A: Nối câu hoàn chỉnh • Bài B & C: Sửa và điền dấu câu (. , ? !)',
        questions: [
          // Part A (Match 6 pairs)
          {
            id: 'u2_wr_a1',
            type: 'match',
            prompt: '[Bài A] Match — Nối vế đầu câu (Cột A) với vế cuối câu phù hợp (Cột B):',
            speakText: 'Match the two halves of each sentence.',
            pairs: [
              { left: 'I want to invite my friend ...', right: "to my sister's celebration." },
              { left: 'I was very excited to be ...', right: 'first in the spelling bee!' },
              { left: "I'm going to the store to ...", right: 'buy chicken, pasta, and vegetables.' },
              { left: 'Can you take care of ...', right: 'my pet rabbit, please?' },
              { left: 'Why are you digging ...', right: 'a hole in the garden?' },
              { left: 'We need paper, scissors, and glue ...', right: 'for our school project.' }
            ],
            rightOptions: [
              'buy chicken, pasta, and vegetables.',
              'a hole in the garden?',
              'my pet rabbit, please?',
              'first in the spelling bee!',
              "to my sister's celebration.",
              'for our school project.'
            ],
            hint: 'Nhìn dấu câu ở cuối mỗi mảnh Cột B (dấu ? đi với câu hỏi Can/Why; "store" đi với "buy"; "digging" đi với "a hole")!',
            explanation: '1→e (invite... to celebration) • 2→d (excited to be first) • 3→a (store to buy...) • 4→c (take care of pet rabbit?) • 5→b (digging a hole?) • 6→f (paper, scissors, glue for project).'
          },
          // Part B (Read and correct the punctuation — 6 items)
          {
            id: 'u2_wr_b1',
            type: 'circle',
            prompt: '[Bài B – 1 🌸] Sửa dấu câu bị sai ở cuối câu:\n"The cherry trees in Japan are wonderful?" (Câu cảm thán khen đẹp!)',
            speakText: 'The cherry trees in Japan are wonderful!',
            options: [PUNC.period, PUNC.excl, PUNC.quest],
            answer: PUNC.excl,
            hint: 'Đây không phải câu hỏi, mà là câu khen ngợi đầy hào hứng ("wonderful")!',
            explanation: 'Đổi dấu <b>?</b> thành <b>!</b> (<i>The cherry trees in Japan are wonderful!</i>).'
          },
          {
            id: 'u2_wr_b2',
            type: 'circle',
            prompt: '[Bài B – 2] Sửa dấu câu bị sai ở cuối câu:\n"The children were happy with their art project?"',
            speakText: 'The children were happy with their art project.',
            options: [PUNC.period, PUNC.excl, PUNC.quest],
            answers: [PUNC.period, PUNC.excl],
            displayAnswer: PUNC.period,
            hint: 'Đây là câu kể bình thường bắt đầu bằng "The children were...", không phải câu hỏi!',
            explanation: 'Câu kể bình thường kết thúc bằng dấu chấm <b>.</b> (<i>The children were happy with their art project.</i>).'
          },
          {
            id: 'u2_wr_b3',
            type: 'circle',
            prompt: '[Bài B – 3] Sửa dấu câu bị sai ở cuối câu:\n"Can you eat soup with chopsticks."',
            speakText: 'Can you eat soup with chopsticks?',
            options: [PUNC.period, PUNC.excl, PUNC.quest],
            answer: PUNC.quest,
            hint: 'Câu bắt đầu bằng "Can you...?" là một câu hỏi!',
            explanation: 'Câu hỏi kết thúc bằng dấu chấm hỏi <b>?</b> (<i>Can you eat soup with chopsticks?</i>).'
          },
          {
            id: 'u2_wr_b4',
            type: 'circle',
            prompt: '[Bài B – 4] Sửa dấu câu bị sai ở cuối câu:\n"Are you afraid of spiders!"',
            speakText: 'Are you afraid of spiders?',
            options: [PUNC.period, PUNC.excl, PUNC.quest],
            answer: PUNC.quest,
            hint: 'Câu bắt đầu bằng "Are you...?" là câu hỏi nhé!',
            explanation: 'Đổi dấu <b>!</b> thành <b>?</b> (<i>Are you afraid of spiders?</i>).'
          },
          {
            id: 'u2_wr_b5',
            type: 'circle',
            prompt: '[Bài B – 5] Sửa dấu câu bị sai ở cuối câu:\n"I\'m very excited about the winter celebration?"',
            speakText: "I'm very excited about the winter celebration!",
            options: [PUNC.period, PUNC.excl, PUNC.quest],
            answers: [PUNC.excl, PUNC.period],
            displayAnswer: PUNC.excl,
            hint: 'Câu diễn tả cảm xúc rất hào hứng ("very excited") → dùng dấu chấm than!',
            explanation: 'Đổi <b>?</b> thành dấu chấm than <b>!</b> (<i>I\'m very excited about the winter celebration!</i>).'
          },
          {
            id: 'u2_wr_b6',
            type: 'circle',
            prompt: '[Bài B – 6] Sửa 3 dấu câu sai trong câu liệt kê:\n"In this habitat there are sharks[?] fish[.] and jellyfish[!]"',
            speakText: 'In this habitat there are sharks, fish, and jellyfish.',
            options: [
              'sharks, fish, and jellyfish. (2 dấu phẩy và 1 dấu chấm)',
              'sharks. fish. and jellyfish? (2 dấu chấm và 1 dấu hỏi)',
              'sharks! fish, and jellyfish? (dấu chấm than, phẩy, hỏi)'
            ],
            answer: 'sharks, fish, and jellyfish. (2 dấu phẩy và 1 dấu chấm)',
            hint: 'Khi liệt kê 3 đồ vật/con vật trong một câu kể, ta dùng dấu phẩy (,) ngăn cách và dấu chấm (.) ở cuối câu!',
            explanation: 'Câu đúng: <i>In this habitat there are sharks<b>,</b> fish<b>,</b> and jellyfish<b>.</b></i>'
          },
          // Part C (Pedro's letter — 7 punctuation blanks)
          {
            id: 'u2_wr_c1',
            type: 'circle',
            prompt: '[Bài C – Ô 1 ✉️ Thư của Pedro gửi bố mẹ]\n"Dear Mom and Dad,\nHow are you [1]"',
            speakText: 'Dear Mom and Dad, How are you?',
            options: PUNC_4,
            answer: PUNC.quest,
            hint: '"How are you" là câu hỏi thăm sức khỏe bố mẹ!',
            explanation: 'Ô [1] là dấu chấm hỏi <b>?</b> (<i>How are you?</i>).'
          },
          {
            id: 'u2_wr_c2',
            type: 'circle',
            prompt: '[Bài C – Ô 2 ✉️]\n"I\'m enjoying the beach [2]"',
            speakText: "I'm enjoying the beach!",
            options: PUNC_4,
            answers: [PUNC.excl, PUNC.period],
            displayAnswer: '. (hoặc !)',
            hint: 'Câu kết thúc trọn ý bày tỏ sự thích thú ở bãi biển (dấu . hoặc ! đều hợp lý).',
            explanation: 'Ô [2] điền dấu chấm <b>.</b> hoặc chấm than <b>!</b> (<i>I\'m enjoying the beach!</i>).'
          },
          {
            id: 'u2_wr_c3',
            type: 'circle',
            prompt: '[Bài C – Ô 3 ✉️]\n"It\'s very hot here, but we have ice cream [3]"',
            speakText: "It's very hot here, but we have ice cream.",
            options: PUNC_4,
            answers: [PUNC.period, PUNC.excl],
            displayAnswer: '. (hoặc !)',
            hint: 'Hết một câu kể về thời tiết và kem.',
            explanation: 'Ô [3] điền dấu chấm <b>.</b> (hoặc <b>!</b>).'
          },
          {
            id: 'u2_wr_c4',
            type: 'circle',
            prompt: '[Bài C – Ô 4 ✉️]\n"In the store, there\'s chocolate [4] banana, and cherry ice cream."',
            speakText: "In the store, there's chocolate, banana, and cherry ice cream.",
            options: PUNC_4,
            answer: PUNC.comma,
            hint: 'Liệt kê 3 vị kem (chocolate, banana, and cherry) → cần dấu gì giữa chocolate và banana?',
            explanation: 'Ô [4] là dấu phẩy <b>,</b> để ngăn cách các vị kem trong danh sách liệt kê.'
          },
          {
            id: 'u2_wr_c5',
            type: 'circle',
            prompt: '[Bài C – Ô 5 ✉️]\n"Tomorrow, we\'re going to a sports contest at the beach [5]"',
            speakText: "Tomorrow, we're going to a sports contest at the beach.",
            options: PUNC_4,
            answers: [PUNC.period, PUNC.excl],
            displayAnswer: PUNC.period,
            hint: 'Kết thúc một câu kể về kế hoạch ngày mai.',
            explanation: 'Ô [5] là dấu chấm <b>.</b> (period).'
          },
          {
            id: 'u2_wr_c6',
            type: 'circle',
            prompt: '[Bài C – Ô 6 ✉️]\n"There\'s a soccer game and a swimming contest in the ocean [6]"',
            speakText: "There's a soccer game and a swimming contest in the ocean.",
            options: PUNC_4,
            answers: [PUNC.period, PUNC.excl],
            displayAnswer: PUNC.period,
            hint: 'Kết thúc câu kể giới thiệu các trò chơi trong cuộc thi.',
            explanation: 'Ô [6] là dấu chấm <b>.</b> (period).'
          },
          {
            id: 'u2_wr_c7',
            type: 'circle',
            prompt: '[Bài C – Ô 7 ✉️]\n"I\'m very excited [7]\nSee you soon, Pedro"',
            speakText: "I'm very excited!",
            options: PUNC_4,
            answer: PUNC.excl,
            hint: 'Câu cảm thán thể hiện sự hào hứng ("I\'m very excited")!',
            explanation: 'Ô [7] là dấu chấm than <b>!</b> (<i>I\'m very excited!</i>).'
          }
        ]
      },

      // ======================================================================
      // 7. UNIT REVIEW (Trang 19)
      // ======================================================================
      {
        id: 'review',
        name: 'Unit Review',
        icon: '🏆',
        page: '19',
        instruction: 'Ôn tập tổng hợp Unit 2 — Bài A: Khoanh tròn • Bài B: Điền was / wasn\'t / were / weren\'t',
        questions: [
          // Part A (6 illustrated circle items)
          {
            id: 'u2_rv_a1',
            type: 'circle',
            svg: SVG.revCherries,
            prompt: '[Bài A – 1] Nhìn tranh bạn gái cầm hộp quả anh đào đỏ: I\'m at the store to buy _____.',
            speakText: "I'm at the store to buy cherries.",
            options: ['chopsticks', 'cherries'],
            answer: 'cherries',
            hint: 'Trên tay bạn nữ là hộp quả anh đào đỏ 🍒!',
            explanation: 'Bạn nữ mua quả anh đào → <b>cherries</b>.'
          },
          {
            id: 'u2_rv_a2',
            type: 'circle',
            svg: SVG.revFirst,
            prompt: '[Bài A – 2] Nhìn tranh cúp vô địch có số "1": Hassan and Emma were _____ in the spelling bee.',
            speakText: 'Hassan and Emma were first in the spelling bee.',
            options: ['first', 'second'],
            answer: 'first',
            hint: 'Chiếc cúp ở giữa ghi số 1!',
            explanation: 'Giải nhất là <b>first</b>.'
          },
          {
            id: 'u2_rv_a3',
            type: 'circle',
            svg: SVG.revPair,
            prompt: '[Bài A – 3] Nhìn tranh có đúng 2 bạn cùng làm việc ở bàn: Each _____ is working on a different habitat.',
            speakText: 'Each pair is working on a different habitat.',
            options: ['group', 'pair'],
            answer: 'pair',
            hint: '2 bạn học sinh hợp thành một cặp đôi (p...).',
            explanation: '2 người gọi là một cặp → <b>pair</b>.'
          },
          {
            id: 'u2_rv_a4',
            type: 'circle',
            svg: SVG.revAfraid,
            prompt: '[Bài A – 4] Nhìn tranh cậu bé đứng trên bãi biển hốt hoảng nhìn con sứa: He\'s _____ jellyfish.',
            speakText: "He's afraid of jellyfish.",
            options: ['afraid of', 'excited about'],
            answer: 'afraid of',
            hint: 'Khuôn mặt cậu bé rất sợ hãi khi thấy con sứa!',
            explanation: 'Cậu bé sợ sứa → <b>afraid of</b>.'
          },
          {
            id: 'u2_rv_a5',
            type: 'circle',
            svg: SVG.revAsk,
            prompt: '[Bài A – 5] Nhìn tranh 2 bạn học sinh đang giơ tay phát biểu trong lớp: They want to _____.',
            speakText: 'They want to ask a question.',
            options: ['ask a question', 'have a celebration'],
            answer: 'ask a question',
            hint: 'Trong lớp học giơ tay lên là để đặt câu hỏi!',
            explanation: 'Giơ tay để hỏi → <b>ask a question</b>.'
          },
          {
            id: 'u2_rv_a6',
            type: 'circle',
            svg: SVG.revInvite,
            prompt: '[Bài A – 6] Nhìn tranh tấm thiệp mời màu vàng ghi tên "Mai": Please can you _____ Mai to the picnic?',
            speakText: 'Please can you invite Mai to the picnic?',
            options: ['take care of', 'invite'],
            answer: 'invite',
            hint: 'Tấm thiệp mời đi dã ngoại (picnic) dùng động từ "mời".',
            explanation: 'Mời Mai đi dã ngoại → <b>invite</b>.'
          },
          // Part B (Complete with was, wasn't, were, weren't — 5 items)
          {
            id: 'u2_rv_b1',
            type: 'complete',
            wordBox: ['was', "wasn't", 'were', "weren't"],
            prompt: '[Bài B – 1] Albie _____ first in the drawing contest. (✓)',
            speakText: 'Albie was first in the drawing contest.',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'Albie (1 người = số ít) + dấu (✓) khẳng định!',
            explanation: 'Chủ ngữ số ít (Albie) + khẳng định (✓) → <b>was</b>.'
          },
          {
            id: 'u2_rv_b2',
            type: 'complete',
            wordBox: ['was', "wasn't", 'were', "weren't"],
            prompt: '[Bài B – 2] Nadia and Lin _____ hungry and thirsty. (✓)',
            speakText: 'Nadia and Lin were hungry and thirsty.',
            answers: ['were'],
            displayAnswer: 'were',
            hint: 'Nadia and Lin (2 người = số nhiều) + dấu (✓) khẳng định!',
            explanation: 'Chủ ngữ số nhiều (Nadia and Lin) + khẳng định (✓) → <b>were</b>.'
          },
          {
            id: 'u2_rv_b3',
            type: 'complete',
            wordBox: ['was', "wasn't", 'were', "weren't"],
            prompt: '[Bài B – 3] The playground _____ safe for the children to play. (✗)',
            speakText: "The playground wasn't safe for the children to play.",
            answers: ["wasn't", 'was not'],
            displayAnswer: "wasn't",
            hint: 'The playground (1 sân chơi = số ít) + dấu (✗) phủ định!',
            explanation: 'Chủ ngữ số ít (The playground) + phủ định (✗) → <b>wasn\'t</b>.'
          },
          {
            id: 'u2_rv_b4',
            type: 'complete',
            wordBox: ['was', "wasn't", 'were', "weren't"],
            prompt: '[Bài B – 4] The book _____ wonderful! (✓)',
            speakText: 'The book was wonderful!',
            answers: ['was'],
            displayAnswer: 'was',
            hint: 'The book (1 quyển sách = số ít) + dấu (✓) khẳng định!',
            explanation: 'Chủ ngữ số ít (The book) + khẳng định (✓) → <b>was</b>.'
          },
          {
            id: 'u2_rv_b5',
            type: 'complete',
            wordBox: ['was', "wasn't", 'were', "weren't"],
            prompt: '[Bài B – 5] The children were tired, but they _____ grumpy. (✗)',
            speakText: "The children were tired, but they weren't grumpy.",
            answers: ["weren't", 'were not'],
            displayAnswer: "weren't",
            hint: '"they" (số nhiều) + dấu (✗) phủ định!',
            explanation: 'Chủ ngữ số nhiều (they) + phủ định (✗) → <b>weren\'t</b>.'
          }
        ]
      }
    ]
  };
})();
