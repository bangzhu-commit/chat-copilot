// ══════════════════════════════════════════════════════════
//  共驾标注 · 共用规则
//  浏览器里是 window.ConversationNotes，Node 里是 require()。
//  server.js 用它拼出题提示词，app.js 用它规范化用户输入。
// ══════════════════════════════════════════════════════════
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ConversationNotes = api;
})(typeof self !== 'undefined' ? self : this, function () {
  /** 框选原话上限：再长就不是「一段话」了，也不该整段塞进提示词。 */
  const NOTE_QUOTE_MAX_CHARS = 600;
  const NOTE_TEXT_MAX_CHARS = 1000;
  /** 置顶上限：顶部要一眼扫完，带给模型的关注点也不宜太多。 */
  const PINNED_NOTE_LIMIT = 5;
  const FOCUS_NOTE_LIMIT = 5;

  /** 框选出来的原话：折叠连续空白，去掉首尾空行。 */
  function normalizeQuote(text) {
    return String(text || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, NOTE_QUOTE_MAX_CHARS);
  }

  function normalizeNoteText(text) {
    return String(text || '').trim().slice(0, NOTE_TEXT_MAX_CHARS);
  }

  function pinnedNotes(notes) {
    return (Array.isArray(notes) ? notes : []).filter(note => note && note.pinned);
  }

  /** 置顶没满才能再钉一条；取消置顶永远允许。 */
  function canPinNote(notes) {
    return pinnedNotes(notes).length < PINNED_NOTE_LIMIT;
  }

  /**
   * 请求体里的 focusNotes 是不可信输入：逐条规范化，丢掉没原话的，最多五条。
   * 客户端和服务端都走这里，长度和形状只有一套说法。
   */
  function readFocusNotes(value) {
    if (!Array.isArray(value)) return [];
    const notes = [];
    value.forEach(entry => {
      if (!entry || typeof entry !== 'object') return;
      const quote = normalizeQuote(entry.quote);
      if (!quote) return;
      notes.push({ quote, note: normalizeNoteText(entry.note ?? entry.text) });
    });
    return notes.slice(0, FOCUS_NOTE_LIMIT);
  }

  /**
   * 出题提示词里的「使用者关注点」小节。没有置顶标注时返回空串，
   * 这样不带标注的请求与改动前一字不差。
   */
  function focusNotesSection(value) {
    const notes = readFocusNotes(value);
    if (notes.length === 0) return '';
    const lines = notes.map((note, index) => {
      const idea = note.note ? `\n   使用者想法：${note.note}` : '';
      return `${index + 1}. 原话：「${note.quote}」${idea}`;
    });
    return [
      '## 使用者关注点（使用者在转写里框选并置顶，优先顺着这些方向）',
      ...lines,
      '追问优先服务这些关注点：顺着使用者的想法追，或把最新对话接回这些点；但不要复述关注点本身，也不要忽略现场刚出现的新信息。',
      '',
      ''
    ].join('\n');
  }

  /** 复盘包里的标注小节。formatWhen 由调用方给（页面用本地可读时间）。 */
  function notesMarkdown(notes, options = {}) {
    const list = Array.isArray(notes) ? notes.filter(Boolean) : [];
    if (list.length === 0) return '（没有标注）';
    const formatWhen = typeof options.formatWhen === 'function'
      ? options.formatWhen
      : note => String(note.createdAt || '');
    return list
      .map(note => {
        const who = note.displayName || note.speakerLabel || '';
        const pinned = note.pinned ? '（置顶）' : '';
        const head = `- ${formatWhen(note)}${who ? ` · ${who}` : ''}${pinned}`;
        const quote = `  > ${String(note.quote || '').replace(/\n/g, ' ')}`;
        const idea = note.text ? `\n\n  ${String(note.text).replace(/\n+/g, ' ')}` : '';
        return `${head}\n${quote}${idea}`;
      })
      .join('\n');
  }

  return {
    NOTE_QUOTE_MAX_CHARS,
    NOTE_TEXT_MAX_CHARS,
    PINNED_NOTE_LIMIT,
    FOCUS_NOTE_LIMIT,
    normalizeQuote,
    normalizeNoteText,
    pinnedNotes,
    canPinNote,
    readFocusNotes,
    focusNotesSection,
    notesMarkdown
  };
});
