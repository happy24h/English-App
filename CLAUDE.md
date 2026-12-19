# CLAUDE.md — English Learning App (Web + Mobile)

> File này là nguồn sự thật về yêu cầu và kiến trúc dự án. Đọc kỹ trước khi sinh code.
> Quy ước: **[ĐÃ CÓ]** = đã tồn tại trong repo; **[CHƯA LÀM]** = kế hoạch, chưa triển khai.

---

## 1. Mục tiêu dự án

Ứng dụng học tiếng Anh gồm Web (Next.js) và Mobile (React Native + Expo, làm sau), dùng chung backend NestJS và database PostgreSQL.

### 1.1 Tính năng

**[MVP]**
- Thư viện 1.500 từ vựng theo chủ đề (phiên âm, nghĩa, ví dụ)
- Flashcards tương tác
- Quiz ôn tập
- Bảng tiến độ cá nhân

**[Phát âm]**
- Nghe phát âm tự động (Web: `Web Speech API`; Mobile: `expo-speech`)
- Chấm điểm phát âm (`Azure Speech SDK`, gọi qua proxy NestJS)

**[Đọc tin — Web Next.js]**
- Lấy bài qua RSS Feed, cache bằng ISR
- Pop-up dịch từ khi chạm / bôi đen
- One-click Save từ được chọn sang Flashcards, kèm câu ví dụ gốc
- Highlight từ đang học trong bài đọc
- Chế độ song ngữ

**[Hệ thống]**
- Chế độ học Offline (browser storage / SQLite)
- Tách module `user`, `vocabulary`, `topic` dùng chung DB giữa web và mobile

---

## 2. Kiến trúc & Stack

### 2.1 Frontend Web — `apps/web` [ĐÃ CÓ: Next.js 15 + React 19 + TS, trang mẫu]
- Next.js App Router (đang dùng `^15.3.0`)
- TypeScript bắt buộc, type đồng bộ với NestJS qua `@english-app/shared`
- Tailwind CSS + Shadcn UI — **[CHƯA LÀM]**
- TanStack Query (React Query) — quản lý state server, cache API — **[CHƯA LÀM]**
- Zustand — state client nhẹ (thay Redux) — **[CHƯA LÀM]**
- Web Speech API — TTS cho phát âm — **[CHƯA LÀM]**

### 2.2 Backend API — `apps/api` [ĐÃ CÓ: NestJS 11 + AppController mẫu]
- NestJS (TypeScript)
- Prisma ORM qua `@english-app/database` — **[CHƯA LÀM: chưa gắn vào module nào]**
- Passport.js + JWT (login, register) — **[CHƯA LÀM]**
- class-validator + class-transformer để validate DTO — **[CHƯA LÀM]**
- BullMQ + Redis (job nền: fetch RSS định kỳ, email nhắc học) — **[CHƯA LÀM]**
- Azure Speech SDK proxy — **[CHƯA LÀM]**
- OpenAI API / Gemini API (gợi ý ví dụ, dịch nghĩa, sửa writing) — optional, **[CHƯA LÀM]**

### 2.3 Database & Cache
- PostgreSQL — database chính — **[ĐÃ CÓ schema]**
- Redis — cache RSS feed, session, rate limit — **[CHƯA LÀM]**

### 2.4 Mobile — `apps/mobile` [CHƯA LÀM, làm sau]
- React Native + Expo (cùng hệ sinh thái JS/TS với web)
- expo-speech — TTS
- expo-sqlite hoặc WatermelonDB — chế độ Offline
- React Query — đồng bộ với backend

### 2.5 DevOps
- Docker + Docker Compose — chạy toàn bộ stack bằng 1 lệnh — **[CHƯA LÀM]**
- Vercel — deploy Next.js
- Railway / Render / AWS EC2 — deploy NestJS + PostgreSQL + Redis
- GitHub Actions — CI/CD: test và deploy tự động — **[CHƯA LÀM]**

### 2.6 Bảng tóm tắt

| Tầng | Công nghệ |
|---|---|
| Frontend Web | Next.js 15 + TypeScript + Tailwind + Shadcn UI |
| Backend API | NestJS 11 + Prisma 6 + Passport JWT |
| Database | PostgreSQL + Redis |
| AI / Speech | Azure Speech SDK + OpenAI API / Gemini |
| Mobile (sau) | React Native + Expo |
| DevOps | Docker + Vercel + Railway |
| Monorepo | pnpm workspaces + Turborepo |

---

## 3. Cấu trúc monorepo [ĐÃ CÓ]

```
english-app/
├── apps/
│   ├── web/        # @english-app/web   — Next.js (App Router)
│   ├── api/        # @english-app/api   — NestJS
│   └── mobile/     # (chưa tạo) React Native + Expo
├── packages/
│   ├── shared/     # @english-app/shared   — types/constants dùng chung
│   ├── database/   # @english-app/database — Prisma schema + PrismaClient
│   └── ui/         # (chưa tạo) component UI dùng chung nếu cần
├── CLAUDE.md
├── package.json        # scripts: build, dev, lint, typecheck, test, clean (turbo)
├── pnpm-workspace.yaml # apps/*, packages/*
├── turbo.json
└── tsconfig.base.json  # strict, ES2022, commonjs
```

### 3.1 Lệnh thường dùng
- Cài dependency: `pnpm install`
- Chạy tất cả dev: `pnpm dev` (turbo)
- Build: `pnpm build`
- Typecheck: `pnpm typecheck`
- Web riêng: `pnpm --filter @english-app/web dev` (port 3000)
- API riêng: `pnpm --filter @english-app/api build && pnpm --filter @english-app/api start`
- Database (chạy trong `packages/database`): `pnpm validate`, `pnpm generate`, `pnpm migrate:dev`, `pnpm migrate:deploy`, `pnpm studio`
- Biến môi trường: sao chép `packages/database/.env.example` thành `.env` và điền `DATABASE_URL`.

### 3.2 Quy ước code
- Mọi package dùng TypeScript `strict`.
- Type dùng chung định nghĩa trong `packages/shared/src`, không khai báo lặp ở web/api.
- Truy cập DB chỉ qua `@english-app/database` (export `prisma`).
- Import giữa các package dùng alias `@english-app/*`, không import đường dẫn tương đối chéo giữa `apps/`.
- Không commit `.env*` (trừ `.env.example`), `dist/`, `.next/`, `.turbo/`, `node_modules/`.

---

## 4. Mô hình dữ liệu [ĐÃ CÓ trong `packages/database/prisma/schema.prisma`]

- `User` (bảng `users`): id, email (unique), passwordHash, name, dailyGoal (mặc định 20), createdAt, updatedAt.
- `Topic` (bảng `topics`): id, slug (unique), name, description?, timestamps.
- `Vocabulary` (bảng `vocabularies`): id, word, phonetic, meaning, example, exampleTranslation?, level (`CefrLevel`), audioUrl?, topicId, timestamps. Unique `(word, topicId)`; index `topicId`, `level`.
- `UserProgress` (bảng `user_progress`): userId, vocabularyId, status (`ProgressStatus`), **SM-2**: easeFactor (2.5), intervalDays, repetitions; correctCount, incorrectCount, dueAt, lastReviewedAt. Unique `(userId, vocabularyId)`; index `(userId, dueAt)`.
- Enum `CefrLevel`: A1, A2, B1, B2, C1, C2.
- Enum `ProgressStatus`: NEW, LEARNING, REVIEW, MASTERED.

Shared types hiện có trong `packages/shared/src/index.ts`: `CefrLevel`, `UserDTO`, `VocabularyResponse`, `HealthResponse`.

**Lưu ý:** Schema đã có nhưng chưa thấy thư mục `prisma/migrations/` trong repo. Cần chạy `pnpm --filter @english-app/database migrate:dev` để tạo migration đầu tiên.

---

## 5. Lộ trình triển khai đề xuất

1. Gắn Prisma vào `apps/api`: PrismaModule, migration đầu tiên, seed chủ đề và từ vựng.
2. Module `auth`: register/login, JWT, Passport guard, DTO với class-validator.
3. Module `topic` và `vocabulary`: list/detail, lọc theo level, phân trang.
4. Module `progress`: thuật toán SM-2 cho ôn tập ngắt quãng, endpoint quiz/flashcard.
5. Web UI: Tailwind + Shadcn, TanStack Query, Zustand; trang flashcard, quiz, tiến độ.
6. Module `news`: lấy RSS, cache Redis + ISR, job BullMQ định kỳ; trang đọc tin với pop-up dịch, Save to flashcard, highlight, song ngữ.
7. Module `speech`: proxy Azure Speech SDK để chấm điểm phát âm.
8. Docker Compose (PostgreSQL + Redis + API), CI GitHub Actions.
9. Mobile Expo (sau khi web/API ổn định).

---

## 6. Ràng buộc & lưu ý khi sinh code

- Dùng đúng phiên bản đã khai báo trong `package.json`; không thêm thư viện mới khi chưa được yêu cầu.
- Không hard-code secret; đọc từ biến môi trường.
- Giữ đồng bộ type: thay đổi response API phải cập nhật `packages/shared`.
- Thay đổi schema Prisma phải kèm migration.
- Mỗi tính năng mới cần test tương ứng (`pnpm test`) và chạy `pnpm typecheck` trước khi kết thúc.
- Khi yêu cầu chưa rõ, hỏi lại thay vì tự giả định.
