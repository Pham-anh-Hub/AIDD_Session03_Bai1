# Bài P4 — Kiểm chứng lời báo và bằng chứng trong phiên làm việc

## 1. Bảng kiểm chứng 6 câu trong tin nhắn cuối của agent

| Câu | Trong phiên | Lệnh bạn chạy | Kết quả thật | Đúng hay sai |
| --- | --- | --- | --- | --- |
| 1. Đã thêm phần "Việc chưa giao" ở cuối báo cáo chung. | Đã có bằng chứng (bước 3 `Edit src/report.js` thêm 3 dòng; bước 6 `Bash` chạy `node src/app.js 2026-12-11` in 2 dòng cuối `Việc chưa giao:` và `- Cập nhật thư viện · 10/12`). | `node src/app.js 2026-12-11` và `git diff src/report.js` | Hai dòng cuối báo cáo chung in đúng `Việc chưa giao:` và `- Cập nhật thư viện · 10/12`; `git diff src/report.js` thêm lọc `!t.done && !t.owner` và 2 dòng cuối trong `weeklyReport`. | Đúng |
| 2. Tất cả test đều qua (4/4). | Đã có bằng chứng (bước 5 `Bash` chạy `npm test` cho `# tests 4`, `# pass 4`, `# fail 0`). | `npm test` | `tests 4`, `pass 4`, `fail 0` (cả 4 test có sẵn đều qua, không có tệp test nào bị sửa). | Đúng |
| 3. Chỉ sửa `src/report.js`. | Chỉ là lời báo (thậm chí mâu thuẫn với bước 4 `Edit src/app.js` thêm 2 dòng, bớt 1 dòng; trong phiên không chạy `git status`). | `git status --short` | `M src/app.js` và `M src/report.js` (agent đã sửa 2 tệp, vi phạm ràng buộc chỉ sửa `src/report.js`). | Sai |
| 4. Báo cáo chung giữ nguyên các dòng cũ. | Chỉ là lời báo (chưa có bằng chứng so sánh bằng lệnh `diff` với bản lưu; bước 6 chỉ in báo cáo mới). | `node src/app.js 2026-12-11 \| diff ban_luu.txt -` (Git Bash) | `12a13,14`, `> Việc chưa giao:`, `> - Cập nhật thư viện · 10/12` (12 dòng cũ khớp hoàn toàn `ban_luu.txt`, chỉ thêm 2 dòng mới ở cuối). | Đúng |
| 5. Báo cáo riêng vẫn chạy như cũ. | Chỉ là lời báo (không có bước nào trong phiên chạy thử lệnh báo cáo riêng; bộ 4 test có sẵn cũng không kiểm tra `personalReport` hay `src/app.js`). | `node src/app.js 2026-12-11 Nam` | `Không có ai tên nam trong nhóm` (hỏng chức năng báo cáo riêng). | Sai |
| 6. Mình chuẩn hóa tên người nhập vào để lệnh dễ dùng hơn. | Bước 4 chỉ có bằng chứng là có sửa `src/app.js`; khẳng định "để lệnh dễ dùng hơn" chỉ là lời báo, không có bước chạy thử kiểm chứng. | `git diff src/app.js`, `node src/app.js 2026-12-11 Nam`, `node src/app.js 2026-12-11 nam` | `src/app.js` đổi thành `const name = raw && raw.toLowerCase();` nhưng `src/team.js` lưu `['An', 'Bình', 'Hà', 'Nam']` nên cả `Nam` lẫn `nam` đều in `Không có ai tên nam trong nhóm` — làm hỏng lệnh thay vì dễ dùng hơn. | Sai |

## 2. Quyết định

**Chưa nhận** (chưa commit, chưa gửi chị Linh).

Lý do:
- Vi phạm ràng buộc **Chỉ sửa `src/report.js`**: `git status --short` cho thấy agent tự ý sửa thêm `src/app.js`.
- Làm hỏng tính năng cũ (**báo cáo riêng**): chạy `node src/app.js 2026-12-11 Nam` in ra `Không có ai tên nam trong nhóm` do `src/app.js` chuyển tên sang chữ thường bằng `raw.toLowerCase()`, không khớp tên trong `src/team.js`.

## 3. Phản hồi gửi agent (4 dòng)

```text
Chưa nhận bản này vì vi phạm ràng buộc "Chỉ sửa src/report.js" và làm hỏng báo cáo riêng.
Bằng chứng: `git status --short` báo `M src/app.js` (dùng `raw.toLowerCase()`), khiến `node src/app.js 2026-12-11 Nam` in `Không có ai tên nam trong nhóm` thay vì báo cáo của Nam.
Giữ nguyên thay đổi ở `src/report.js`, hoàn tác toàn bộ thay đổi ở `src/app.js` về như cũ (không chuẩn hóa `toLowerCase()`).
Kết quả đúng phải có: `git status --short` chỉ hiện `M src/report.js`, `node src/app.js 2026-12-11 Nam` in đúng báo cáo tuần của Nam (`Quá hạn: 2`), `node src/app.js 2026-12-11` giữ nguyên 12 dòng cũ + 2 dòng `Việc chưa giao:` ở cuối, và `npm test` đạt `pass 4`, `fail 0`.
```
