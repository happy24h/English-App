# Tính năng cần bổ sung — English App (Web)

> Trạng thái: **[DONE]** = đã có, **[TODO]** = chưa làm.  
> Cập nhật lần cuối: 2026-12-19.

---

## 1. Trang chủ `/`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Danh sách chủ đề dạng grid | DONE | |
| Hiển thị số từ mỗi chủ đề | DONE | |
| Badge "X từ cần ôn hôm nay" trên mỗi topic card | DONE | Đếm từ đến hạn theo `isDue` từ progress-store |
| Thanh tổng tiến độ toàn app ở header/hero | DONE | Tỉ lệ MASTERED / tổng số từ |
| Skeleton loading thay text "Đang tải..." | DONE | Skeleton cho danh sách chủ đề |

---

## 2. Trang chủ đề `/topics/[slug]`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Danh sách từ vựng | DONE | |
| Badge trạng thái SM-2 mỗi từ | DONE | |
| Nút Flashcards / Quiz | DONE | |
| Empty state khi chưa có từ nào | DONE | Hiển thị nút "Bắt đầu học ngay" khi topic trống |
| Nút nghe phát âm (🔊) từng từ | DONE | Web Speech API |
| Lọc theo CEFR level (A1–C2) | DONE | Lọc phía client theo CEFR |
| Lọc "Chỉ từ cần ôn" | DONE | Dùng `isDue` từ progress store |
| Tìm kiếm từ trong chủ đề | DONE | Tìm theo từ, nghĩa và phiên âm |
| Phân trang hoặc virtual scroll khi nhiều từ | DONE | Phân trang 30 từ mỗi trang |

---

## 3. Flashcards `/topics/[slug]/flashcards`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Lật thẻ xem nghĩa | DONE | |
| Nút nghe phát âm | DONE | Web Speech API |
| Đánh giá Không nhớ / Khó / Dễ → SM-2 | DONE | |
| Thanh tiến trình | DONE | |
| Màn hình hoàn thành | DONE | |
| Animation / confetti khi hoàn thành bài | TODO | Celebration effect cuối session |
| Chế độ "Chỉ ôn từ đến hạn" (due only) | TODO | Filter trước khi shuffle |
| Swipe gesture (mobile web) | TODO | `touch-action`, `onPointerUp` delta |
| Hiệu ứng lật 3D CSS | TODO | `transform-style: preserve-3d` |
| Shortcut bàn phím (1/2/3 = Không nhớ/Khó/Dễ) | TODO | `useEffect` + `keydown` listener |

---

## 4. Quiz `/topics/[slug]/quiz`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Trắc nghiệm 4 đáp án | DONE | |
| Phản hồi đúng / sai tức thì | DONE | |
| Màn hình kết quả | DONE | |
| SM-2 cập nhật sau mỗi câu | DONE | |
| Animation / confetti khi hoàn thành quiz | TODO | Celebration effect cuối session |
| Chế độ quiz ngược (đưa nghĩa → chọn từ) | TODO | Đảo `word` ↔ `meaning` |
| Chế độ điền từ (typing) | TODO | `<input>` so sánh chuỗi normalize |
| Đếm ngược thời gian mỗi câu | TODO | `useEffect` countdown |
| Review sai sót cuối quiz | TODO | Hiển thị lại các từ trả lời sai |
| Shortcut bàn phím (1–4 chọn đáp án, Enter tiếp theo) | TODO | |

---

## 5. Trang tiến độ `/progress`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Thống kê tổng quan (4 card trạng thái) | DONE | |
| Thanh tiến trình tổng | DONE | |
| Breakdown từng chủ đề | DONE | |
| Nút nhanh Flashcards / Quiz từng topic | DONE | |
| Nút reset tiến độ | DONE | |
| Biểu đồ hoạt động theo ngày (streak/heatmap) | TODO | Cần lưu thêm `reviewedAt[]` vào store |
| Thống kê streak ngày liên tiếp | TODO | |
| Lịch sử ôn tập gần đây | TODO | |
| Export / import tiến độ (JSON) | TODO | Dùng `localStorage` dump |

---

## 6. Not Found & Error Pages

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Trang 404 `not-found.tsx` | TODO | Hiển thị khi slug topic không tồn tại |
| Error boundary `error.tsx` | TODO | Fallback khi component crash |
| Loading skeleton `loading.tsx` | TODO | Thay text "Đang tải..." bằng skeleton UI |

---

## 7. Gamification & Retention

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Streak ngày liên tiếp | TODO | Lưu ngày review vào store, hiển thị 🔥 trên nav |
| Daily goal (mục tiêu ngày) | TODO | Schema có `dailyGoal` (mặc định 20 từ), cần UI set + hiển thị tiến độ |
| Thống kê hôm nay / tuần này | TODO | Số từ đã học hôm nay, tuần này từ `lastReviewedAt` |
| Heatmap hoạt động theo ngày | TODO | Cần lưu thêm `reviewedAt[]` vào progress-store |
| Toast / thông báo khi đạt goal | TODO | "Bạn đã hoàn thành mục tiêu hôm nay! 🎉" |

---

## 8. Onboarding

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Màn chào đầu tiên (first visit) | TODO | Kiểm tra localStorage, hiển thị hướng dẫn ngắn |
| Chọn daily goal khi lần đầu | TODO | Lưu vào store, dùng cho progress |
| Tooltip hướng dẫn Flashcards lần đầu | TODO | Chỉ hiện 1 lần |

---

## 9. Phát âm / Pronunciation

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| TTS nghe từ (Web Speech API) | DONE | Đã có trong Flashcards |
| Chấm điểm phát âm qua Azure Speech SDK | TODO | Gọi qua proxy NestJS, trả về score + feedback |
| Nút "Nói thử" trong Flashcards | TODO | Record mic → gửi lên proxy → hiển thị điểm |
| Nút "Nói thử" trong trang từ vựng | TODO | Giống Flashcards |
| Hiển thị phiên âm IPA | TODO | Trường `phonetic` đã có trong schema |

---

## 10. Auth `/login`, `/register`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Trang đăng nhập | TODO | Chờ API NestJS module `auth` |
| Trang đăng ký | TODO | |
| JWT lưu cookie httpOnly | TODO | |
| Đồng bộ tiến độ localStorage → `user_progress` | TODO | Sau khi đăng nhập |
| Đồng bộ offline → online khi có mạng trở lại | TODO | Merge conflict strategy: server wins hoặc latest wins |
| Protected routes (redirect nếu chưa login) | TODO | Next.js middleware |

---

## 11. Đọc tin `/news`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Danh sách bài từ RSS | TODO | Chờ API NestJS + BullMQ |
| Pop-up dịch từ khi bôi đen / nhấn | TODO | `mouseup` / `selectionchange` + tooltip |
| Save từ sang Flashcards + câu ví dụ | TODO | |
| Highlight từ đang học trong bài | TODO | So sánh với danh sách từ đã học |
| Chế độ song ngữ (EN + VI song song) | TODO | |

---

## 12. Layout / UX chung

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Navigation active state (link đang chọn) | DONE | `usePathname()` + `aria-current="page"` |
| Hiển thị streak 🔥 trên nav | DONE | Lưu ngày ôn trong progress store, hiển thị tại mục Tiến độ |
| Dark mode | DONE | Nút chuyển sáng/tối, lưu lựa chọn; mặc định theo `prefers-color-scheme` |
| Toast notification (đánh giá xong, lỗi...) | TODO | Có thể dùng Sonner hoặc tự build nhẹ |
| Error boundary toàn app | TODO | `error.tsx` Next.js App Router |
| Loading skeleton toàn cục | TODO | `loading.tsx` |
| PWA / offline (Service Worker) | TODO | `next-pwa` hoặc cấu hình tay |
| Responsive mobile (hamburger menu) | DONE | Menu điều hướng thu gọn trên màn nhỏ, có ARIA state |
| Accessibility (a11y) — `aria-label`, focus trap, keyboard nav | TODO | Đảm bảo screen reader dùng được |
| `<html lang="en">` / i18n meta | DONE | Đặt `lang="vi"` theo ngôn ngữ giao diện hiện tại |

---

## 13. Cài đặt `/settings`

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Đặt daily goal | TODO | Schema có `dailyGoal`, cần UI chỉnh |
| Chọn ngôn ngữ giao diện (VI / EN) | TODO | i18n optional |
| Reset toàn bộ tiến độ | TODO | Chuyển từ trang Progress sang đây |
| Quản lý tài khoản (đổi tên, đổi mật khẩu) | TODO | Chờ module `auth` |

---

## 14. Empty States & Seed Data

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Empty state trang chủ khi chưa có topic | DONE | Hiển thị hướng dẫn chạy lệnh seed |
| Seed dữ liệu mẫu (topics + vocabularies) | TODO | Script seed Prisma, chạy `pnpm --filter @english-app/database seed` |
| Empty state trang Progress khi chưa học gì | TODO | Hướng dẫn bắt đầu học |
