'use strict';
const sample = require('./data/sample.json');
const model = require('./src/model.cjs');
console.log("Bản nháp và xuất bản bài viết — dữ liệu mẫu; chưa phải kết quả nghiệm thu");
console.log(JSON.stringify(sample, null, 2));
if (process.argv.includes('--run')) {
  try { console.log('Kết quả:', JSON.stringify(model.listPublished(sample), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 2; }
} else console.log('API cần làm: saveDraft, publishPost, listPublished. Xem README; chạy --run sau khi hoàn thành.');
