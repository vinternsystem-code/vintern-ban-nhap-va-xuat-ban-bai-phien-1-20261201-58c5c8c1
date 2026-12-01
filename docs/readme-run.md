# Đọc hợp đồng và chạy starter

## Phạm vi nhiệm vụ

Nhiệm vụ: **Đọc đề và chạy starter** (`MINIBLOGV1P1-122`), dự án **Bản nháp và xuất bản bài viết**. Nhánh: `feature/read-contract`.

Mục tiêu của lần bàn giao này là chuẩn bị môi trường, chạy trạng thái ban đầu, đọc hợp đồng và lập checklist cho bước triển khai tiếp theo. Chưa implement `saveDraft`, `publishPost` hoặc `listPublished`; chưa sửa public acceptance tests và chưa tuyên bố sản phẩm đã hoàn thành.

Ghi chú được chuẩn bị với sự hỗ trợ của AI. Đầu ra bên dưới được thu từ các lệnh chạy thật, không phải kết quả dự đoán.

## Nguồn starter và môi trường

- Repo lúc lấy về chỉ có README khởi tạo, tại commit `77fdc00d9619452ba9d9a675ec6b79ae87cbca4b`.
- Gói được cấp cho chính dự án trong V-INTERN là `MINI-BLOG-V1`, template version **2**. Gói công khai này có đủ README, package.json, demo, source TODO, public tests và sample data; đã lấy nguyên bản các tệp này vào nhánh để thực hiện bài. Không tự viết một starter thay thế khi thấy repo trống.
- Danh sách tệp và SHA-256 lúc nhận gói: [starter-manifest.json](../evidence/read-contract/starter-manifest.json). Không truy cập bộ chấm riêng hoặc hidden tests.
- Node.js đã kiểm tra: **v22.23.2**, đáp ứng yêu cầu Node 22+. Xem [node-version.log](../evidence/read-contract/node-version.log).
- Không chạy `npm install`; package không cần dependency, database, dịch vụ mạng hay secret để chạy các lệnh của bài.
- Chạy lệnh từ thư mục gốc chứa `package.json`. Dữ liệu `data/sample.json` là dữ liệu giả đi kèm đề.

## Kết quả chạy ban đầu

| Lệnh thực tế | Exit code | Quan sát | Kết luận trong phạm vi nhiệm vụ này |
| --- | ---: | --- | --- |
| `node demo.cjs` | 0 | In dữ liệu bài viết mẫu và ba API cần làm | Starter khởi động được; lệnh này chưa gọi nghiệp vụ để nghiệm thu |
| `node demo.cjs --run` | 2 | In dữ liệu mẫu rồi báo `TODO: listPublished` | Đúng trạng thái khởi tạo khi hàm chưa được cài đặt |
| `node --test test/acceptance.test.cjs` | 1 | 2 test: 1 pass, 1 fail; test vòng đời bài viết dừng ở `TODO: saveDraft` | Public suite còn đỏ, chưa thể kết luận nghiệp vụ đã đúng |

Đầu ra đầy đủ:

- [demo.log](../evidence/read-contract/demo.log)
- [demo-run.log](../evidence/read-contract/demo-run.log)
- [acceptance.log](../evidence/read-contract/acceptance.log)
- [commands.json](../evidence/read-contract/commands.json): thời điểm chạy, exit code, stdout và stderr.

Đường dẫn tuyệt đối của máy trong stack trace được thay bằng `<workspace>` và xuống dòng của file log được chuẩn hóa LF trước khi đưa lên Git. Nội dung lệnh, thông báo lỗi, số test và exit code được giữ nguyên; log thô lưu riêng tại máy thực hiện.

**Lưu ý về test xanh ban đầu:** test “từ chối slug trùng/sai và publish nội dung rỗng” dùng `assert.throws`. Một hàm chỉ ném lỗi TODO cũng làm các assertion đó pass. Vì vậy 1 test pass hiện tại không chứng minh validation đã được triển khai. Bước triển khai phải chạy cả các trường hợp hợp lệ và xác nhận lỗi đúng business rule, thay vì dựa vào một test `throws` chung.

## Hợp đồng ba hàm

| Chữ ký cần triển khai | Đầu vào | Kết quả và business rules |
| --- | --- | --- |
| `saveDraft(posts, { id, slug, title, body })` | Mảng bài hợp lệ và thông tin bài mới/cập nhật | Trả mảng mới; insert hoặc update theo id. id/title trim không rỗng; slug đúng định dạng và duy nhất giữa các bài. Kết quả lưu luôn có `status: 'draft'`, kể cả sửa bài đã published. |
| `publishPost(posts, id)` | Mảng bài và id cần xuất bản | Trả mảng mới; id lạ ném Error. Chỉ publish khi body trim không rỗng. Publish lại bài đã published giữ nguyên giá trị. |
| `listPublished(posts)` | Mảng bài hợp lệ | Chỉ trả bài có `status: 'published'`, theo thứ tự ban đầu. Draft không xuất hiện trong danh sách công khai. |

Các hàm nằm trong `src/model.cjs`, export bằng CommonJS với đúng ba tên trên. Starter hiện khai báo hàm không có tham số và ném TODO; chữ ký cần thực hiện được lấy từ README của gói, không suy ra từ `function.length` của TODO.

Yêu cầu chung: không mutate mảng hoặc object đầu vào; body là plain text, không thực thi nội dung. Mảng `posts` đầu vào được giả định chứa bản ghi hợp lệ theo hợp đồng. Bài này là core domain, không phải HTTP API.

## Checklist đầu vào hợp lệ và không hợp lệ

Checklist dưới đây là **kế hoạch kiểm tra khi implement**, chưa phải danh sách test đã pass. Đánh dấu hoàn tất sau khi có lời giải và bằng chứng thực thi phù hợp.

### `saveDraft`

- [ ] Thêm bài mới vào mảng rỗng với id/title/slug hợp lệ; trả mảng mới và giữ `posts` cũ không đổi.
- [ ] id và title có khoảng trắng ở hai đầu được trim; giá trị chỉ gồm khoảng trắng phải bị từ chối.
- [ ] Slug hợp lệ: `hoc-git`, `bai-2`, `react22`; không bị tự đổi thành một chuỗi khác để né validation.
- [ ] Slug sai: `Sai Slug`, `hoc_git`, `-hoc`, `hoc-`, `hoc--git`, chuỗi rỗng hoặc có khoảng trắng; ném Error và không sửa input.
- [ ] Slug trùng với một bài **khác id**, dù bài đó draft hay published, phải bị từ chối.
- [ ] Cập nhật chính bài hiện có mà giữ nguyên slug của nó không bị coi là trùng với chính mình.
- [ ] Cập nhật theo id giữ thứ tự các bài; không làm thay đổi bài không liên quan.
- [ ] Sửa bài published đưa bài đó về draft; `listPublished` không còn trả bài đó.
- [ ] Có thể lưu draft với body là chuỗi rỗng để viết tiếp; không dùng điều kiện body của publish để cấm việc lưu nháp.
- [ ] Plain text trong body được giữ như dữ liệu; không eval, render HTML hoặc gọi mạng từ nội dung.

### `publishPost`

- [ ] Publish draft có body có nội dung; mảng mới có bài published và input vẫn là draft.
- [ ] id không tồn tại ném Error; không tạo thêm bài hoặc thay đổi input.
- [ ] body rỗng hoặc chỉ gồm khoảng trắng không được publish.
- [ ] Publish lại bài đã published không đổi giá trị dữ liệu và không làm xuất hiện bản ghi trùng.
- [ ] Khi publish một bài, thứ tự và giá trị các bài khác giữ nguyên.

### `listPublished` và tính bất biến

- [ ] Mảng rỗng trả danh sách rỗng.
- [ ] Tất cả draft trả danh sách rỗng.
- [ ] Trộn draft/published chỉ trả published; giữ nguyên thứ tự các bài đã published trong input.
- [ ] Sau thao tác lưu/publish/lọc, so sánh input với bản chụp trước đó để phát hiện mutation.
- [ ] Khi có lỗi validation, cả mảng và object đầu vào vẫn giữ nguyên.

## Quyết định nhỏ cho bước triển khai

1. Dự kiến kiểm slug bằng `^[a-z0-9]+(?:-[a-z0-9]+)*$`: chấp nhận chữ thường/số, gạch ngang chỉ ở giữa các nhóm, không chấp nhận gạch ngang liên tiếp hoặc hai đầu. Đây là kế hoạch validation, chưa được thêm vào TODO.
2. Không tự lowercase hoặc thay khoảng trắng bằng gạch ngang: README yêu cầu từ chối slug sai; tự chuyển đổi sẽ che giấu đầu vào không hợp lệ.
3. Khi kiểm slug unique cho update, loại trừ đúng bài đang cập nhật theo id; các bài còn lại vẫn phải được kiểm tra.
4. Dùng thao tác tạo mảng mới và copy object bị thay đổi; không gán trực tiếp vào object trong input. Không thêm yêu cầu deep-clone mọi dữ liệu nếu hợp đồng không yêu cầu.
5. Không mở rộng thành API auth, editor account, upload ảnh, bình luận hoặc rich HTML. `listPublished` là domain filter, không phải bằng chứng đã có backend authorization.
6. Những hành vi không được gói quy định rõ (ví dụ cách xử lý field dư hoặc thông báo Error cụ thể) cần xác nhận hoặc ghi rõ giả định trước khi mở rộng hợp đồng.

## Tự đối chiếu tiêu chí nghiệm thu nhiệm vụ đọc đề

- [x] Có Node 22+ và nhận đúng gói starter được gán.
- [x] Đã chạy demo thường và demo `--run`, ghi rõ stdout/stderr và exit code ban đầu.
- [x] Đã chạy nguyên public acceptance suite, ghi trung thực 1 pass / 1 fail và giới hạn của kết quả này.
- [x] Đã chỉ ra ba chữ ký hàm và vị trí export.
- [x] Có checklist các trường hợp hợp lệ, không hợp lệ và không mutate input.
- [x] Có nhánh `feature/read-contract`, note và evidence để review.
- [ ] Người học tự kiểm tra lại nội dung và tự gửi bài trên V-INTERN; tài liệu này không tự xác nhận chấm đạt.
