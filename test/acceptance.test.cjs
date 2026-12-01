'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../src/model.cjs');
// Public acceptance tests: starter ban đầu đỏ vì TODO; không phải hidden suite.
test('draft không public; publish rồi sửa trở về draft', () => {
  const draft = model.saveDraft([], { id: 'p1', slug: 'hoc-git', title: 'Git', body: 'Nội dung' });
  assert.deepEqual(model.listPublished(draft), []);
  const published = model.publishPost(draft, 'p1');
  assert.equal(model.listPublished(published).length, 1); assert.equal(draft[0].status, 'draft');
  const edited = model.saveDraft(published, { id: 'p1', slug: 'hoc-git', title: 'Git mới', body: 'Sửa bài' });
  assert.deepEqual(model.listPublished(edited), []); assert.equal(published[0].status, 'published');
});
test('từ chối slug trùng/sai và publish nội dung rỗng', () => {
  const posts = [{ id: 'p1', slug: 'hoc-git', title: 'Git', body: ' ', status: 'draft' }];
  assert.throws(() => model.publishPost(posts, 'p1'));
  assert.throws(() => model.saveDraft(posts, { id: 'p2', slug: 'hoc-git', title: 'Git', body: 'Khác' }));
  assert.throws(() => model.saveDraft([], { id: 'p2', slug: 'Sai Slug', title: 'Git', body: 'Nội dung' }));
});
