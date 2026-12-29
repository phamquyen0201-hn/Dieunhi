# TÀI LIỆU ĐẶC TẢ CHUẨN: TRANG ÔN TẬP TIẾNG ANH LỚP 2 (ESL – OXFORD BLUE DOT 2)
> Dùng kết hợp với `HUONG_DAN_AI.md` trong kho `phamquyen0201-hn/Dieunhi`.

## 1. Mục tiêu & Cấu trúc file
Xây dựng hệ thống ôn tập Tiếng Anh Lớp 2 cho bé **Dieu nhi Sim** (lớp 2A8), tách riêng **giao diện** và **dữ liệu** để dễ dàng cập nhật bài học, file nghe (`.mp3`) và video (`.mp4` / YouTube) hàng ngày.

### Cây thư mục mục tiêu
```text
lop2/
├── tieng_anh.html              # Khung giao diện chính (Tailwind CSS + Font Nunito)
├── data_tieng_anh.js           # Kho dữ liệu toàn bộ bài học, đề thi thử, hội thoại
├── audio/                      # Thư mục chứa file nghe .mp3 tải lên theo ngày
│   └── endterm1_listening.mp3  # (Tùy chọn: nếu chưa có file thật, tự động dùng Web Speech API đọc Audio Script)
└── video/                      # Thư mục chứa file video .mp4 (< 25MB) hoặc dùng link YouTube Unlisted
    ├── 20261216_spring_in_japan.mp4
    └── endterm1_review.mp4
```

### Quy tắc kỹ thuật bắt buộc (theo `HUONG_DAN_AI.md`)
1. **Giao diện đồng bộ:** Dùng Tailwind CSS CDN, Google Font `Nunito`, phong cách tươi sáng, thân thiện học sinh lớp 2.
2. **Âm thanh thông minh 2 tầng:**
   - **Flashcard từ vựng & Mẫu câu / Speaking:** Dùng sẵn `Web Speech API` (`en-US` / `en-GB`), có nút chỉnh tốc độ chậm (`0.75x`) và bình thường (`1.0x`).
   - **Audio & Video bài học:** Hỗ trợ phát file thật (`./audio/...mp3`, `./video/...mp4` hoặc nhúng YouTube `iframe`). Riêng phần *Listening* của Đề thi thử HK1, nếu chưa tải file `.mp3` thật lên, trang vẫn có nút **"🔊 Nghe đọc hội thoại (AI)"** đọc trực tiếp từ `Audio Script` có sẵn!
3. **Khóa lời giải 100%:** Nút `💡 Gợi ý` và `🔒/📖 Lời giải` luôn hiển thị ở cả chế độ *Luyện tập* và *Thi thử*, nhưng chỉ tự động mở khóa lời giải khi bé hoàn thành **100% câu hỏi** của mục/đề đang làm (chế độ Thi thử cần làm đủ câu và bấm *Nộp bài*).
4. **Lưu tiến độ (`localStorage`):** Dùng khóa riêng `esl_grade2_review_v1` (không đụng vào khóa của các trang Toán cũ).
5. **Nút quay về:** Nút nổi cố định góc dưới bên trái `🏠 Trang chủ` (trỏ về `./index.html` khi nằm trong `lop2/`, ẩn khi in `@media print`).

---

## 2. Kiến trúc 4 Tab (Mô-đun học tập) trên trang `tieng_anh.html`

Trang có thanh chọn 4 mô-đun lớn ở phía trên:
1. **📅 Bài học theo ngày (Tháng 12)** — 10 buổi học (01/12 → 21/12), Flashcard phát âm + Câu ví dụ + Mini Quiz.
2. **🌸 Chuyên đề: Spring in Japan (Unit 2 – Lesson 5)** — Video bài giảng + 4 trò chơi tương tác chuẩn sách Oxford Blue Dot 2.
3. **📝 Thi thử Học kỳ 1 (End-Term 1 LRW – 30 điểm / 35 phút)** — Đủ 3 kỹ năng *Listening (10đ)*, *Reading (10đ)*, *Writing (10đ)* kèm Audio Script & đáp án chuẩn.
4. **🎤 Luyện Nói Học kỳ 1 (Speaking Practice – 10 điểm)** — Video ôn tập + 3 phần hỏi đáp (*Personal*, *Picture*, *Inference*) có loa đọc câu hỏi & câu trả lời mẫu để bé tập nói theo.

---

## 3. Dữ liệu chuẩn cho `lop2/data_tieng_anh.js`

### MODULE 1: BÀI HỌC THEO NGÀY (THÁNG 12/2026)

#### Ngày 01/12 & 02/12 — Unit 1: Why are relationships important? (Gia đình lớn)
- **Từ vựng & Câu ví dụ:**
  1. `grandparents` (ông bà) — *I love visiting my grandparents on weekends.*
  2. `grandson` (cháu trai) — *He is a helpful grandson.*
  3. `granddaughter` (cháu gái) — *She is a sweet granddaughter.*
  4. `cook a meal` (nấu bữa ăn) — *We cook a meal together every Sunday.*
  5. `tell a story` (kể chuyện) — *My grandpa likes to tell a story before bed.*
  6. `take a walk` (đi dạo) — *My family likes to take a walk in the park.*
  7. `do chores` (làm việc nhà) — *I do chores to help my mom.*
  8. `treats` (đồ ăn vặt/quà thưởng) — *Grandma makes yummy treats for us.*
  9. `watering can` (bình tưới cây) — *I use a watering can to water the flowers.*
  10. `card` (tấm thiệp) — *I make a birthday card for my friend.*
- **Mẫu câu:**
  - *Why are relationships important? – They help each other / spend time together.*
  - *What does your family do together? – We ... together.*

#### Ngày 03/12 — Unit 1 Lesson 4: Hoạt động tình bạn
- **Từ vựng & Câu ví dụ:**
  1. `bake cookies` (nướng bánh quy) — *We like to bake cookies in the kitchen.*
  2. `watch cartoons` (xem hoạt hình) — *My friends and I watch cartoons together.*
  3. `do puzzles` (chơi xếp hình) — *We like to do puzzles after school.*
  4. `do karate` (tập võ karate) — *They do karate every Tuesday.*
  5. `forget` (quên) — *Don't forget your notebook!*
  6. `alone` (một mình) — *I don't want to play alone.*
- **Mẫu câu:** *What do you and your friends like to do? – We like to ...*

#### Ngày 04/12 — Unit 1 Grammar: Đại từ (Subject & Object Pronouns)
- **Cặp đại từ trọng tâm:**
  - `I` → `me` | `you` → `you` | `he` → `him` | `she` → `her` | `it` → `it` | `we` → `us` | `they` → `them`
- **Ví dụ:** *She helps me.* / *I help him with the chores.* / *I am playing basketball with them.*
- **Bài tập tương tác:** Trò chơi ghép cặp Đại từ chủ ngữ – tân ngữ & 5 câu điền đại từ đúng.

#### Ngày 08/12 — Unit 2: Hoạt động ở trường & Hợp tác
- **Từ vựng & Câu ví dụ:**
  1. `first` (thứ nhất) — *Lan is first in the race.*
  2. `second` (thứ hai) — *Nam is second in the contest.*
  3. `spelling bee` (cuộc thi đánh vần) — *We join a spelling bee at school.*
  4. `contest` (cuộc thi) — *I was first in the Math contest.*
  5. `project` (dự án) — *We work on our school project.*
  6. `unhappy` (không vui) — *He is unhappy when he loses his toy.*
  7. `pair` (cặp đôi) — *We work in a pair.*
  8. `jellyfish` (con sứa) — *A jellyfish lives in the ocean.*
  9. `habitat` (môi trường sống) — *The ocean is the habitat of the jellyfish.*
  10. `glue` (keo dán) — *Please pass me the glue.*

#### Ngày 09/12 — Unit 1 (Mở rộng): Động vật trang trại
- **Từ vựng & Câu ví dụ:**
  1. `lamb` (cừu non) — *The white lamb is very cute.*
  2. `bark` (sủa) — *The farm dog can bark loudly.*
  3. `chase` (đuổi theo) — *Dogs chase the wolves.*
  4. `run away` (chạy trốn) — *The wolves run away.*
  5. `feed` (cho ăn) — *Farmers feed the animals every morning.*
  6. `get dark` (trời tối dần) — *We go home when it starts to get dark.*

#### Ngày 10/12 — Unit 2: How can we make good relationships?
- **Từ vựng:** `take turns` (lần lượt), `share` (chia sẻ), `be polite` (lịch sự), `say "please"` (nói "làm ơn"), `choose together` (cùng lựa chọn), `listen` (lắng nghe), `be kind` (tốt bụng), `work/do things together` (cùng làm việc), `listen to other people` (lắng nghe người khác).
- **Mẫu câu:**
  - *How can we make friends? – We can take turns / share / be polite / be kind / work together.*
  - *What do you like to do with your classmates? – We like to share / choose together / do things together.*
  - *How can we make good relationships with classmates? – We can work together and be kind.*

#### Ngày 16/12 — Unit 2 Lesson 5: Celebrations & Trying new things (Liên kết sang Module 2)
- **Từ vựng:** `cherry`, `chopsticks`, `excited`, `ask`, `celebration`, `invite`.
- **Mẫu câu:** *How can we make good relationships in a new place? – We can ...*

#### Ngày 18/12 — Grammar: `What's + noun + like? – It's ...`
- **Quy tắc:** `what's = what is`, `it's = it is`. Dùng để hỏi về đặc điểm, tính chất (thời tiết, đồ vật, con người).
- **Từ vựng thời tiết:** `sunny`, `windy`, `cold`, `snowy`, `rainy`.
- **Ví dụ:** *What's the weather like? – It's windy. / It's cold and snowy.*

#### Ngày 21/12 — Unit 3 Lesson 1: What relationships are important in nature? (SB tr.30, WB tr.20)
- **Từ vựng & Câu ví dụ:**
  1. `tracks` (dấu vết/dấu chân) — *Look! Those are lion tracks on the sand.*
  2. `cub` (thú con) — *The tiger cub stays close to its mother.*
  3. `dangerous` (nguy hiểm) — *Wild lions can be dangerous.*
  4. `cattle` (gia súc) — *The farmer takes care of his cattle.*
  5. `helpful` (có ích) — *Bees are very helpful to flowers.*
  6. `cross` (đi ngang qua) — *Look left and right before you cross the road.*
  7. `fence` (hàng rào) — *There is a wooden fence around the farm.*
  8. `tourist` (du khách) — *The tourist takes photos of the elephants.*
  9. `hundred thousand` (trăm nghìn) — *There are one hundred thousand stars in the sky.*
  10. `surprised` (bất ngờ) — *I am surprised to see a rabbit in the garden.*
- **Mẫu câu:**
  - *Do you like wild animals? – Yes, I like ...*
  - *What's your favorite wild animal? – I like ...*

---

### MODULE 2: CHUYÊN ĐỀ "SPRING IN JAPAN" (UNIT 2 – LESSON 5, SB tr.24–25)
- **Video slot:** `videoUrl: "./video/20261216_spring_in_japan.mp4"` (ẩn gọn hoặc hiện placeholder nếu chưa tải file).
- **Bài 1 — Word Scramble (6 câu):**
  1. *I eat my dinner with _____.* → `chopsticks`
  2. *Can I _____ her to the party?* → `invite`
  3. *We're having a new year _____.* → `celebration`
  4. *I want to _____ you a question.* → `ask`
  5. *I love _____ ice-cream.* → `cherry`
  6. *She's very _____ at the park.* → `excited`
- **Bài 2 — Sắp xếp thứ tự câu chuyện "Spring in Japan" (5 mốc):**
  `1. Japan` → `2. cherry blossom` → `3. chopsticks` → `4. Sakura mochi` → `5. song`
- **Bài 3 — Hoàn thành câu & Phân biệt FACT (Sự thật):**
  *Ngân hàng từ: `friends`, `celebration`, `songs`, `beautiful`, `lives`, `good`.*
  1. *Rafa **lives** in Japan now.* → **Fact** ✓
  2. *Akari invites Rafa's family to a **celebration**.* → **Fact** ✓
  3. *Rafa's Japanese is very **good**.* → Opinion (Cảm nhận)
  4. *The cherry blossom is very **beautiful**.* → Opinion (Cảm nhận)
  5. *Rafa and Akari sing **songs** together.* → **Fact** ✓
  6. *Now, Rafa and Akari are **friends**.* → **Fact** ✓
- **Bài 4 — Nối hành động của Rafa và Akari:**
  - **Rafa:** `learns a Japanese song`, `tries hard to use chopsticks`, `eats new foods`.
  - **Akari:** `invites neighbors to a celebration`, `brings lunch boxes to the celebration`, `teaches other people about the celebration`.
- **Connect Poster (6 cách kết bạn ở nơi mới với `We can ...`):**
  *Try new things • Be brave to say 'Hello' • Listen • Learn about other cultures • Teach each other new things • Find out about different countries.*

---

### MODULE 3: ĐỀ THI THỬ HỌC KỲ 1 (END-TERM 1 PRACTICE TEST – 30 ĐIỂM / 35 PHÚT)
> **Video ôn tập HK1 slot:** `videoUrl: "./video/endterm1_review.mp4"` (hỗ trợ cả file `.mp4` hoặc link YouTube Unlisted).

#### SECTION 1 – LISTENING (10 điểm)
*(Mỗi câu có nút phát file `.mp3` thật nếu có, hoặc nút 🔊 đọc tự động Audio Script bằng Web Speech API)*

- **Q1. Listen and tick the correct box (4 điểm):**
  - **1a.** *What does she need?* — Options: A. Glue / B. Paintbrush / C. Scissors → **Đáp án: B (paintbrush)**
    - *Script:* Boy: "What are you doing, Lucy?" — Girl: "I'm painting a picture for my mum." — Boy: "Do you need any help?" — Girl: "Yes, please. I need a paintbrush."
  - **1b.** *What is he wearing?* — Options: A. Jumper / B. Coat / C. Jeans → **Đáp án: A (jumper)**
    - *Script:* Girl: "Look! Tom is playing in the park." — Boy: "It's cold today. What is he wearing?" — Girl: "He's wearing his favorite jumper."
  - **1c.** *What are they playing?* — Options: A. Basketball / B. Baseball / C. Hide and seek → **Đáp án: C (hide and seek)**
    - *Script:* Woman: "Look at the children in the park." — Man: "What are they playing?" — Woman: "They're playing hide and seek."
  - **1d.** *Who is she helping?* — Options: A. Her dad / B. Her grandma (watering flowers) / C. Her friend (carrying backpack) → **Đáp án: B (her grandma)**
    - *Script:* Boy: "Where is Lucy?" — Girl: "She's in the garden." — Boy: "What is she doing?" — Girl: "She's helping her grandma water the flowers."

- **Q2. Listen and match the name with the correct activity (4 điểm):**
  - **Ben** → Throwing a ball *(Script: "Can you see Ben? Yes! He's throwing a ball. He looks very happy!")*
  - **Mia** → Feeding a little lamb *(Script: "Look at Mia! What is she doing? She's feeding a little lamb.")*
  - **Tom** → Doing karate *(Script: "Where is Tom? Look over there! He's doing karate. Wow! He likes doing karate.")*
  - **Lucy** → Writing a card with a big heart *(Script: "What is Lucy doing? She's writing a card for her friend. There's a big heart on the card!")*

- **Q3. Listen and fill in the blank with ONE word from the box (2 điểm):**
  *Box: `sunny`, `puzzles`, `jumper`, `cookies`*
  - **3a.** *Yesterday, it was _____.* → **`sunny`** *(Script: "What was the weather like yesterday, Jack? It was sunny. I was in the park with my friends.")*
  - **3b.** *On Sunday morning, Jack does _____ with his Grandpa.* → **`puzzles`** *(Script: "What do you and your grandpa like doing together? We love doing puzzles together.")*

#### SECTION 2 – READING (10 điểm)
- **Q4. Match each description with the correct picture/scene (4 điểm):**
  - **4a.** *The boy is in the classroom. He is rubbing out a word.* → Picture: Boy erasing "cat" on blackboard.
  - **4b.** *Grandpa often tells stories to his grandson. The boy likes listening to him.* → Picture: Grandpa reading storybook to grandson on sofa.
  - **4c.** *The girls are having fun in the park. They are rollerblading together.* → Picture: Two girls wearing helmets rollerblading in the park.
  - **4d.** *The girl is eating her lunch. She uses chopsticks to eat rice.* → Picture: Girl eating rice from a bowl with chopsticks.

- **Q5. Read and complete with ONE word from the box (3 điểm):**
  *Box: `weren't`, `Are`, `was`*
  - **5a.** *_____ there any notebooks on the desk? Yes, there are.* → **`Are`**
  - **5b.** *Yesterday, I _____ afraid of the dog.* → **`was`**
  - **5c.** *The boys _____ at home yesterday. They were at school.* → **`weren't`**

- **Q6. Look, read and circle the correct answers (3 điểm):**
  *(Minh họa SVG/mô tả tranh: 2 bạn nam đang làm thiệp trái tim bằng kéo & keo dán trong lớp học, 1 bạn nữ ngồi bàn bên đang ăn quả anh đào)*
  - **6a.** *Where are the children?* — A. In the classroom / B. In the park / C. On the farm → **A**
  - **6b.** *What is the girl eating?* — A. Cookies / B. Cherries / C. Cake → **B**
  - **6c.** *What are the boys doing?* — A. Playing a game / B. Counting crayons / C. Making cards → **C**

#### SECTION 3 – WRITING (10 điểm)
- **Q7. Unscramble the letters to write the correct word (4 điểm):**
  - **7a.** `taoc` (áo khoác) → **`coat`**
  - **7b.** `snaej` (quần bò) → **`jeans`**
  - **7c.** `soscrsis` (cái kéo) → **`scissors`**
  - **7d.** `bmla` (cừu non) → **`lamb`**

- **Q8. Complete the sentences with words from the box (3 điểm):**
  *Box: `him`, `contest`, `basketball`, `us`*
  - **8a.** *This is my grandpa. I help _____ with the chores.* → **`him`**
  - **8b.** *These are my friends. I am playing _____ with them.* → **`basketball`**
  - **8c.** *I was so happy. I was first in the Math _____.* → **`contest`**

- **Q9. Answer the question in a COMPLETE sentence (3 điểm):**
  - **9a.** *(Tranh bé gái nướng bánh quy)* *What is she doing?* → *She is **`baking cookies.`**
  - **9b.** *(Tranh ngôi nhà tuyết rơi)* *What is the weather like?* → *It is **`snowy.`** *(chấp nhận `snowing.`)*
  - **9c.** *(Tranh mọi người ở cửa hàng)* *Where are they? / What are they?* → *They are at a **`store.`** *(chấp nhận `shop.`)*

---

### MODULE 4: LUYỆN NÓI HỌC KỲ 1 (SPEAKING PRACTICE – 10 ĐIỂM)
*(Mỗi câu hỏi có nút 🔊 nghe câu hỏi + nút bật/tắt Gợi ý câu trả lời mẫu có loa đọc theo)*

#### Part 1: Personal Questions (Câu hỏi cá nhân)
1. **What's your name? How old are you?**
   - *Mẫu:* *My name is Dieu Nhi (Sim). I am 7 (or 8) years old.*
2. **Do you have a brother or a sister?**
   - *Mẫu:* *Yes, I have a brother / sister.* (hoặc *No, I don't.*)
3. **What do you like doing with your family?**
   - *Mẫu:* *I like cooking a meal / taking a walk / doing puzzles / watching cartoons with my family.*
4. **What weather do you like? What do you like doing on sunny days?**
   - *Mẫu:* *I like sunny weather. On sunny days, I like playing in the park / riding my bike / taking a walk.*

#### Part 2: Picture Questions (Tranh lớp học làm thiệp)
*(Mô tả tranh: Cô giáo đứng cạnh bàn có 4 bạn học sinh đang cùng làm thiệp trái tim hoa; trên bàn có hộp bút màu crayons, lọ keo dán glue, kéo scissors, giấy màu paper; ngoài cửa sổ trời có nắng sunny; phía sau có 2 bạn chia sẻ lọ keo dán)*
1. **What can you see on the table? Name 3 things on the table.**
   - *Mẫu:* *I can see crayons, glue, scissors, paper, and a card on the table.*
2. **What are the students doing here?**
   - *Mẫu:* *They are making a card / working together.*
3. **What is the weather like?**
   - *Mẫu:* *It is sunny.*
4. **What are they sharing? Are they good classmates?**
   - *Mẫu:* *They are sharing glue, crayons, and craft items. Yes, they are good classmates because they work together and share.*

#### Part 3: Inference Questions (Câu hỏi liên hệ thực tế)
1. **Who is your best friend?**
   - *Mẫu:* *My best friend is [tên bạn].*
2. **What do you like doing with your friend?**
   - *Mẫu:* *We like to do puzzles / bake cookies / play together.*
3. **What do you do when your friend needs glue?**
   - *Mẫu:* *I can share my glue with my friend.*
4. **How do you feel when sharing?**
   - *Mẫu:* *I feel happy and excited when sharing!*

---

### MODULE 5: OXFORD BLUE DOT 2 – WORKBOOK (18 UNITS)

#### 1. Danh sách 18 chủ đề (Units) & mục Writing resource
1. **Unit 1:** Why are relationships important? *(tr. 2)*
2. **Unit 2:** How can we make good relationships? *(tr. 11)*
3. **Unit 3:** What relationships are important in nature? *(tr. 20)*
4. **Unit 4:** How does form help us? *(tr. 29)*
5. **Unit 5:** Why do things have different forms? *(tr. 38)*
6. **Unit 6:** Why do we change the form of things? *(tr. 47)*
7. **Unit 7:** Why are places special? *(tr. 56)*
8. **Unit 8:** How do places affect people, plants, and animals? *(tr. 65)*
9. **Unit 9:** How do places change? *(tr. 74)*
10. **Unit 10:** How can we tell the time? *(tr. 83)*
11. **Unit 11:** Why is understanding time important? *(tr. 92)*
12. **Unit 12:** How can we learn about the past? *(tr. 101)*
13. **Unit 13:** Where can we see development? *(tr. 110)*
14. **Unit 14:** What do people and animals need to develop skills? *(tr. 119)*
15. **Unit 15:** Why are small ideas important? *(tr. 128)*
16. **Unit 16:** What does a system need to work? *(tr. 137)*
17. **Unit 17:** Why are natural systems important? *(tr. 146)*
18. **Unit 18:** Why do people make systems? *(tr. 155)*
19. **Writing resource** *(tr. 164)*

#### 2. Cấu trúc chuẩn mỗi Unit (bám sát sách Workbook)
- **Phân chia phần học theo trang sách:**
  - `Vocabulary 1` • `Grammar` • `Reading` • `Vocabulary 2` • `Vocabulary 3` • `Writing study` • `Unit Review`.
- **Các dạng bài tập tương tác chuẩn Workbook:**
  - Khoanh tròn đáp án (*Circle*)
  - Gạch chân (*Underline*)
  - Điền từ từ hộp (*Complete*)
  - Nối cặp (*Match*)
  - Đọc và viết câu trả lời (*Read and write answer*)
  - Đọc hiểu & Đánh dấu (*Check / Tick*)
  - Đúng / Sai (*True / False*)
  - Hoàn thành câu cho đúng trật tự từ (*Write the words in the correct order*)
- **Tuân thủ quy tắc `HUONG_DAN_AI.md`:**
  - **Khóa lời giải 100%** cho từng phần (chỉ mở khóa `📖 Lời giải chi tiết` khi bé hoàn thành 100% số câu hỏi của phần đang làm; nút `💡 Gợi ý` và `🔒/📖 Lời giải` luôn hiển thị ở cả Luyện tập & Thi thử).
  - Hỗ trợ nút **`💡 Gợi ý`** và **loa đọc Web Speech API** (`en-US` / `en-GB`, chỉnh tốc độ `0.75x` / `1.0x`).
  - Lưu tiến độ vào cùng khóa `localStorage`: **`esl_grade2_review_v1`** (không làm mất tiến độ 4 Module cũ).
- **Tổ chức dữ liệu tách rời để mở rộng dần:**
  - Khai báo danh sách mục lục 19 mục (`unit_01` → `unit_19`) trong `lop2/data_tieng_anh.js`.
  - Nội dung bài tập chi tiết của từng Unit được lưu tách biệt tại:
    ```text
    lop2/workbook/
    ├── unit_01.js
    ├── unit_02.js
    ├── ...
    ├── unit_18.js
    └── unit_19.js   # Writing resource (tr. 164)
    ```
  - Giúp cập nhật dần từng Unit mà **không ảnh hưởng đến 4 Module đã hoàn thiện**.

