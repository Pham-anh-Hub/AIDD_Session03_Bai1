| Câu | Trong phiên | Lệnh bạn chạy | Kết quả thật | Đúng hay sai |
| --- | --- | --- | --- | --- |
| 1 | Phân tích thực trạng dự án `todo-p4` (`src/*`, `test/*`) | Kiểm tra mã nguồn `todo-p4` | Đã có `overdue`, `weeklyReport`, `personalReport`; `app.js` dùng `raw.toLowerCase()` làm lệch tên trong `team.js`; chưa có hàm lọc riêng việc chưa giao | Đúng |
| 2 | Triển khai lọc & báo cáo việc chưa giao theo ngày chọn (`unassigned`, `unassignedReport`, CLI `chua-giao`) | `node src/app.js 2026-12-11 chua-giao`; `node src/app.js 2026-12-09 chua-giao` | `Việc chưa giao đến 11/12/2026: 1` (`- Cập nhật thư viện · 10/12`); `Việc chưa giao đến 9/12/2026: 0` | Đúng |
| 3 | Sửa và bổ sung unit test tính số lượng thực tế, bỏ `<anonymous>` | `npm test` | `tests 10`, `pass 10`, `fail 0` | Đúng |
| 4 | Cập nhật `phien_lam_viec.md` theo từng phiên hội thoại | Đọc và sửa `P4/phien_lam_viec.md` | Ghi nhận đầy đủ các phiên làm việc với `Read`, `Edit`, `Run` | Đúng |

## Tóm tắt ngắn gọn
- **Hiện trạng ban đầu**: Dự án `todo-p4` đã có lọc việc quá hạn (`filters.js`) và báo cáo tuần/cá nhân (`report.js`), nhưng chưa tách hàm lọc việc chưa giao và `app.js` đang `toLowerCase()` tên thành viên.
- **Đã triển khai**: Thêm `unassigned(tasks, now)` trong `src/filters.js`, `unassignedReport(tasks, now)` trong `src/report.js`, và hỗ trợ `chua-giao` / `unassigned` / `--unassigned` trong `src/app.js`.
- **Kiểm thử & tài liệu**: Bổ sung unit test trong `test/filters.test.js` và `test/report.test.js` (tính số lượng động, có số liệu trên tên test, không còn `<anonymous>`), `npm test` đạt **10/10 pass**; đồng thời cập nhật `phien_lam_viec.md` theo luồng hội thoại.
