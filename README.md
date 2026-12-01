# Bản nháp và xuất bản bài viết

Module Blog plain text: lưu bản nháp, xuất bản theo slug và chỉ trả bài công khai; không dựng hệ thống CMS lớn.

## Chuẩn bị
Node.js 22 trở lên. Không cần npm install, database, tài khoản cloud hay secret. Mở terminal ngay thư mục chứa package.json.

## Chạy và hiểu kết quả
- node demo.cjs: xem dữ liệu giả và các hàm phải hoàn thành; lệnh này chưa chạy nghiệp vụ.
- node demo.cjs --run: chạy một tình huống; ban đầu báo TODO và exit 2 là có chủ đích.
- node --test test/acceptance.test.cjs: kiểm tiêu chí công khai; ban đầu đỏ vì src/model.cjs chưa hoàn thành.
- Sau khi làm bài, hai lệnh cuối phải exit 0. Test xanh chưa đồng nghĩa đã được giảng viên chấm đạt.

## Hợp đồng hàm
- saveDraft(posts, {id,slug,title,body}) → mảng mới (insert/update theo id)
- publishPost(posts, id) → mảng mới
- listPublished(posts) → mảng bài published
Mảng đầu vào chứa các bản ghi hợp lệ được tạo theo hợp đồng. Cần kiểm dữ liệu mới đi vào hàm; không đổi thứ tự hoặc ghi vào object gốc.

## Quy tắc
1. id/title trim không rỗng; slug lowercase chữ/số với gạch ngang giữa từ, duy nhất. body là plain text, không thực thi nội dung.
2. saveDraft ghi status=draft kể cả cập nhật bài đã publish. Publish yêu cầu body trim không rỗng; id lạ ném Error. Publish lại giữ nguyên giá trị.
3. Danh sách public chỉ có status=published theo thứ tự gốc; không để draft lọt ra. Không sửa input. Đây là domain filter, không phải chứng minh API authorization.

## Demo bàn giao
- Tạo nháp chưa có trong listPublished; xuất bản rồi mới thấy.
- Sửa bài đã xuất bản đưa về draft cho lần duyệt tiếp.
- Slug trùng/sai hoặc publish body rỗng: báo lỗi, giữ dữ liệu cũ.

## Ngoài phạm vi
Tài khoản editor và API auth; Markdown/rich HTML; Upload ảnh và bình luận. Không mở rộng thành ứng dụng production. Có thể thêm giao diện sau khi core đã đạt, nhưng không thay hợp đồng hàm.

## Nộp bài
Giữ chữ ký export, thêm kiểm thử biên, ghi lệnh/kết quả và giới hạn trong README. Commit code vào repository được giao, gửi link PR và SHA theo luồng nộp bài của V-Intern. Không đưa credential hoặc thông tin sinh viên thật vào bài.

Starter là đề để hoàn thành. P03 sẽ kiểm lời giải, biến thể lỗi và runner riêng; gói này không chứa hidden test/lời giải hay suite binding đã tin cậy.
