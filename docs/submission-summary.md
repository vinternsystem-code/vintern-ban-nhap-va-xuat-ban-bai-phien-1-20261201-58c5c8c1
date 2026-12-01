# Nội dung tóm tắt để tự nộp

Đã đọc hợp đồng gói MINI-BLOG-V1 version 2 và chuẩn bị môi trường Node.js v22.23.2; không cài thêm dependency. Đã chạy node demo.cjs (exit 0), node demo.cjs --run (exit 2, TODO: listPublished) và node --test test/acceptance.test.cjs (exit 1, 1 pass / 1 fail do starter chưa implement). Đã ghi stdout/stderr, exit code và giải thích giới hạn của test assert.throws khi hàm còn TODO.

Đã mô tả chữ ký saveDraft(posts, draft), publishPost(posts, id), listPublished(posts); lập checklist id/title trim, slug đúng định dạng và unique, lưu luôn về draft, publish yêu cầu body có nội dung, chỉ lọc published theo thứ tự và không mutate input. Chi tiết tại docs/readme-run.md; evidence tại evidence/read-contract/.

Repo ban đầu chỉ có README khởi tạo; nhánh này đưa nguyên gói starter công khai được cấp cho dự án vào để tái hiện các lệnh. Chưa implement ba hàm, không sửa public tests và không tuyên bố các bài triển khai tiếp theo đã hoàn thành. Nhánh: feature/read-contract.

Bổ sung đối chiếu phản hồi tại docs/review-response.md: bốn file đầu ra đã có trong commit ban đầu; nay chuyển nguyên nội dung sang .txt để công cụ đọc được. commands.json chứa cả stdout/stderr, không chỉ số tổng hợp. Chưa có protected-runner suite riêng cho nhiệm vụ này; repo không tự cấp chữ ký hoặc khai kiểm thử tin cậy đã hoàn tất.
