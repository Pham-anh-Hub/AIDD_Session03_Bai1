# Phiên làm việc của agent: phần Việc chưa giao
## Phiên 1: Phân tích thực trạng dự án

### Yêu cầu Nam gửi

```text
Phân tích thực trạng dự án hiện tại (đã có các chức năng lọc công việc quá hạn, báo cáo tuần).
Yêu cầu của PM: cần thêm chức năng lọc các công việc chưa được giao, từ đó nắm bắt được và phân công rõ ràng, phù hợp hơn cho đúng thành viên, cá nhân.
```

### Các lần gọi công cụ

| Bước | Công cụ | Nội dung | Kết quả |
|---|---|---|---|
| 1 | Run | Liệt kê các file trong `todo-p4` | Danh sách file trong `todo-p4` |
| 2 | Read | `package.json`, `src/app.js`, `src/filters.js`, `src/report.js`, `src/tasks.js`, `src/team.js` | Đọc mã nguồn chính |
| 3 | Read | `test/filters.test.js`, `test/report.test.js` | Đọc các test hiện có |
| 4 | Edit | `P4/phien_lam_viec.md` | Cập nhật nội dung theo yêu cầu |

### Tin nhắn cuối của agent

```text
Đã phân tích thực trạng dự án `todo-p4` và cập nhật lại nội dung `phien_lam_viec.md` theo yêu cầu:
1. Hiện trạng đã có: dữ liệu công việc & thành viên (`tasks.js`, `team.js`), lọc công việc quá hạn (`overdue` trong `filters.js`), báo cáo tuần chung và báo cáo cá nhân (`weeklyReport`, `personalReport` trong `report.js`), CLI (`app.js`) và 4 unit test (`filters.test.js`, `report.test.js`).
2. Phần việc chưa giao: trong `report.js` đã có thống kê số việc trễ chưa giao trong `overdueByOwner` và mục `Việc chưa giao:` trong `weeklyReport`, nhưng chưa có hàm lọc riêng trong `filters.js` hay chế độ lọc/hiển thị riêng cho việc chưa giao để PM theo dõi và phân công trực tiếp.
3. Lưu ý kỹ thuật phát hiện khi đọc code: `app.js` đang chuẩn hóa tên nhập vào bằng `raw.toLowerCase()`, trong khi `team.js` lưu tên viết hoa chữ cái đầu (`An`, `Bình`, `Hà`, `Nam`), làm `personalReport` không khớp được tên thành viên.
```

---

## Phiên 2: Triển khai lọc việc chưa được giao theo ngày người dùng chọn

### Yêu cầu Nam gửi

```text
triển khai bổ sung chức năng lọc việc chưa được giao theo ngày người dùng chọn
```

### Các lần gọi công cụ

| Bước | Công cụ | Nội dung | Kết quả |
|---|---|---|---|
| 1 | Edit | `src/filters.js` | Thêm hàm `unassigned(tasks, now)` |
| 2 | Edit | `src/report.js` | Cập nhật `weeklyReport` và thêm `unassignedReport(tasks, now)` |
| 3 | Edit | `src/app.js` | Hỗ trợ tham số `chua-giao` / `unassigned` / `--unassigned` |
| 4 | Edit | `test/filters.test.js`, `test/report.test.js` | Bổ sung test cho lọc và báo cáo việc chưa giao |
| 5 | Run | `npm test` | `# tests 9`, `# pass 9`, `# fail 0` |
| 6 | Run | `node src/app.js 2026-12-11 chua-giao` và `node src/app.js 2026-12-09 chua-giao` | xem khối dưới |

Kết quả bước 6:

```text
Việc chưa giao đến 11/12/2026: 1
- Cập nhật thư viện · 10/12
Việc chưa giao đến 9/12/2026: 0
```

### Tin nhắn cuối của agent

```text
Đã triển khai xong chức năng lọc và báo cáo việc chưa được giao theo ngày người dùng chọn:
1. Thêm `unassigned(tasks, now)` trong `src/filters.js` để lọc việc chưa xong, chưa giao tính đến ngày đã chọn.
2. Cập nhật `weeklyReport` dùng `unassigned(tasks, now)` và thêm `unassignedReport(tasks, now)` trong `src/report.js`.
3. Cập nhật CLI `src/app.js` hỗ trợ `chua-giao` / `unassigned` / `--unassigned`.
4. Bổ sung unit test trong `test/filters.test.js` và `test/report.test.js`; `npm test` pass 9/9.
```

---

## Phiên 3: Sửa và bổ sung unit test báo cáo việc chưa giao

### Yêu cầu Nam gửi

```text
sửa lại unit test 
1. báo cáo công việc chưa giao đến 11/12 chứa cả số lượng công việc
2. báo cáo việc chưa giao đến 09/12 
3. bổ sung bổ sung cv chưa giao đến 10/12
```

### Các lần gọi công cụ

| Bước | Công cụ | Nội dung | Kết quả |
|---|---|---|---|
| 1 | Read | `test/report.test.js` | Đọc các test hiện có |
| 2 | Edit | `test/report.test.js` | Sửa test 11/12, giữ test 09/12 và bổ sung test 10/12 |
| 3 | Run | `npm test` | `# tests 10`, `# pass 10`, `# fail 0` |

### Tin nhắn cuối của agent

```text
Đã sửa và bổ sung unit test trong `test/report.test.js`:
1. `báo cáo công việc chưa giao đến 11/12: 1 việc`: kiểm tra đầy đủ chuỗi kết quả gồm số lượng và chi tiết công việc.
2. `báo cáo việc chưa giao đến 09/12: 0 việc`: kiểm tra kết quả khi chưa có việc nào đến hạn.
3. `báo cáo công việc chưa giao đến 10/12: 1 việc`: bổ sung kiểm tra trường hợp đến đúng ngày 10/12.
Kết quả chạy `npm test`: 10/10 test pass.
```
