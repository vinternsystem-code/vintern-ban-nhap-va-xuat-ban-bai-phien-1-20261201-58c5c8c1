# Đối chiếu phản hồi AI

## Bằng chứng đầu ra có trên repository

Commit ban đầu `82eadc441604c8167401f92c9dc6fafffddef96d` có đủ bốn tệp đầu ra trong `evidence/read-contract/`: demo, demo-run, acceptance và node-version, đuôi `.log`. Metadata “chưa kiểm tra nội dung” mô tả việc bộ thu thập chưa đọc định dạng đó, không chứng minh file không tồn tại.

Bản cập nhật này đổi nguyên nội dung các tệp sang đuôi `.txt` để tương thích công cụ review văn bản. Tài liệu được cập nhật đường dẫn tương ứng:

- [demo.txt](../evidence/read-contract/demo.txt)
- [demo-run.txt](../evidence/read-contract/demo-run.txt)
- [acceptance.txt](../evidence/read-contract/acceptance.txt)
- [node-version.txt](../evidence/read-contract/node-version.txt)

`commands.json` cũng chứa từng command, thời điểm chạy, exit code, **stdout và stderr đầy đủ**, không chỉ số tổng hợp. Lần chỉnh tài liệu này không chạy lại các lệnh hoặc thay dữ liệu lần chạy ban đầu.

## Phạm vi nhiệm vụ

Task hiện tại yêu cầu đọc hợp đồng, chạy trạng thái ban đầu và lập checklist. Các hàm trong `src/model.cjs` được giữ nguyên TODO từ gói được cấp. Triển khai chúng hoặc làm public suite xanh là công việc của bước triển khai sau, không phải bằng chứng còn thiếu của bước đọc đề này.

Đầu ra đã ghi nhận trung thực: demo exit 0, demo --run exit 2 với TODO, public tests exit 1 với 1 pass / 1 fail. Không khẳng định module đã đúng nghiệp vụ hoặc các bước triển khai đã xong.

## Giới hạn kiểm chứng độc lập

Các tệp trong repo là evidence của người thực hiện. Chúng **không thay thế signed protected runner** của hệ thống chấm. Repo này không tự cấp chữ ký, tự khai trusted tests completed hoặc yêu cầu hệ thống bỏ qua điều kiện kiểm thử.

Thông báo “chưa có runner/suite tin cậy cho mẫu dự án” cần được giảng viên/vận hành xử lý bằng suite được duyệt cho đúng nhiệm vụ đọc starter. Không gắn suite implementation của task khác để buộc hoàn thành hàm ngoài phạm vi nhiệm vụ hiện tại. Khi chưa có cấu hình này, giới hạn xác minh execution vẫn còn và không nên hứa bài sẽ tự động được chấm đạt.
