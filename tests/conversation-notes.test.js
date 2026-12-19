// ABOUTME: 验证共驾标注的共用规则：原话规范化、置顶上限、服务端对 focusNotes 的不可信输入处理、提示词小节与复盘 Markdown。

const assert = require('node:assert/strict');
const test = require('node:test');
const notes = require('../public/conversation-notes');

test('框选原话折叠空白、截断超长，空内容不成立', () => {
  assert.equal(notes.normalizeQuote('  利润其实是\n下降的  '), '利润其实是 下降的');
  assert.equal(notes.normalizeQuote('   '), '');
  assert.equal(notes.normalizeQuote('x'.repeat(900)).length, notes.NOTE_QUOTE_MAX_CHARS);
});

test('置顶上限：满五条后不能再钉，取消置顶不受限', () => {
  const list = [];
  for (let index = 0; index < notes.PINNED_NOTE_LIMIT; index++) list.push({ id: `n${index}`, pinned: true });
  assert.equal(notes.canPinNote(list), false);
  list[0].pinned = false;
  assert.equal(notes.canPinNote(list), true);
  assert.equal(notes.pinnedNotes(list).length, notes.PINNED_NOTE_LIMIT - 1);
});

test('focusNotes 是不可信输入：丢空项、除噪、最多五条', () => {
  const read = notes.readFocusNotes([
    { quote: '  现金流断掉  ', note: ' 当时怎么撑过来的 ' },
    { quote: '   ', note: '没有原话的要丢掉' },
    { note: '只有想法' },
    null,
    'not-an-object'
  ]);
  assert.deepEqual(read, [{ quote: '现金流断掉', note: '当时怎么撑过来的' }]);

  const many = Array.from({ length: 9 }, (_, index) => ({ quote: `第 ${index} 段` }));
  assert.equal(notes.readFocusNotes(many).length, notes.FOCUS_NOTE_LIMIT);
  assert.deepEqual(notes.readFocusNotes(undefined), []);
  assert.deepEqual(notes.readFocusNotes('oops'), []);
});

test('有置顶标注才拼「使用者关注点」，否则是空串', () => {
  assert.equal(notes.focusNotesSection([]), '');
  assert.equal(notes.focusNotesSection(undefined), '');
  const section = notes.focusNotesSection([
    { quote: '利润其实是下降的', note: '追问利润为什么降' },
    { quote: '价格可以再谈' }
  ]);
  assert.match(section, /## 使用者关注点/);
  assert.match(section, /原话：「利润其实是下降的」/);
  assert.match(section, /使用者想法：追问利润为什么降/);
  assert.match(section, /原话：「价格可以再谈」/);
  assert.doesNotMatch(section, /使用者想法：\s*$/m);
});

test('复盘 Markdown 标出置顶与说话人，没标注时说清楚', () => {
  assert.equal(notes.notesMarkdown([]), '（没有标注）');
  const markdown = notes.notesMarkdown(
    [
      { quote: '差点放弃', text: '问问那一夜', displayName: '嘉宾', createdAt: '2026-12-15T10:00:00.000Z', pinned: true },
      { quote: '推了半年', text: '', speakerLabel: '说话人 2', createdAt: '2026-12-15T10:05:00.000Z', pinned: false }
    ],
    { formatWhen: note => note.createdAt.slice(11, 16) }
  );
  assert.match(markdown, /^- 10:00 · 嘉宾（置顶）$/m);
  assert.match(markdown, /^ {2}> 差点放弃$/m);
  assert.match(markdown, /问问那一夜/);
  assert.match(markdown, /^- 10:05 · 说话人 2$/m);
  assert.doesNotMatch(markdown, /说话人 2（置顶）/);
});
