/* zones.js — 同事维护的专区（2026-12 起）
   读取 zones/<专区>/pages.txt 列出的 Markdown 文件，转成网页，插进导航（「关于本站」之前）。
   专区作者只写 Markdown，不需要改本文件。任何一页出错，只影响那一页，主站不受影响。
   支持的写法见 zones/vibe-coding/_模板.md。 */
(function () {
  'use strict';

  // ---------- 专区列表：新增专区时在这里加一行 ----------
  const ZONES = [
    { dir: 'vibe-coding', key: 'vc', group: { zh: 'AI Vibe Coding', en: 'AI Vibe Coding' } },
    { dir: 'hardware', key: 'hw', group: { zh: 'AI 与硬件', en: 'AI & Hardware' } }
  ];

  // 出错提示写给专区作者看，中英文模式都用中文
  const MSG = {
    errTitle: '这一页暂时显示不出来',
    errLead: '下面是给本页作者的提示。在 GitHub 上改好文件，等一两分钟后刷新网页即可。',
    missingFile: f => `pages.txt 里写了「${f}」，但专区文件夹里找不到这个文件。请检查文件名是否完全一致（包括 .md 和大小写）。`,
    noFront: '文件开头缺少页面信息。第一行写 ---，接着写「标题: ……」等几行，再写一行 --- 结束。可以照着 _模板.md 写。',
    noTitle: '页面信息里缺少「标题」。',
    quiz: m => `这道选择题的格式有问题：${m}。请对照 _模板.md 里的选择题写法。`
  };
  const UI = {
    zh: { author: '本页作者', ai: 'AI 参与', none: '未填写', sep: '：', enMissing: '' },
    en: { author: 'Author', ai: 'AI use', none: 'not provided', sep: ': ',
          enMissing: 'The English version of this page is not ready yet. The Chinese original is shown below.' }
  };

  // ---------- 小工具 ----------
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const isCJK = c => /[⺀-鿿豈-﫿＀-￯　-〿]/.test(c || '');
  // 把多行文字接成一段：中文之间不加空格，英文之间加空格
  const joinLines = arr => arr.reduce((a, b) => (!a ? b : a + (isCJK(a.slice(-1)) || isCJK(b[0]) ? '' : ' ') + b), '');
  // 相对路径（如 images/a.png）补成专区路径；拦截 javascript: 一类的地址
  function href(u, base) {
    u = u.trim();
    if (/^(https?:)?\/\//i.test(u) || u.startsWith('#') || /^mailto:/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '#';
    return base + u.replace(/^\.\//, '');
  }

  // 行内格式：`代码`、![图](地址)、[链接](地址)、**加粗**、*斜体*。原文中的 HTML 一律按文字显示。
  function inline(s, base) {
    const keep = [];
    const hold = h => '\u0000' + (keep.push(h) - 1) + '\u0000';
    s = s.replace(/`([^`]+)`/g, (_, c) => hold('<code>' + esc(c) + '</code>'));
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => hold(`<img src="${esc(href(u, base))}" alt="${esc(a)}" loading="lazy">`));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
      const h = href(u, base), ext = /^(https?:)?\/\//i.test(h);
      return hold(`<a href="${esc(h)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(t)}${ext ? ' ↗' : ''}</a>`);
    });
    s = esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)]);
  }

  // ---------- 选择题 ----------
  // ::: 选择题
  // 题目
  // - [ ] 选项
  // - [x] 正确选项
  // 解析：……
  // :::
  function parseQuiz(lines, base) {
    const q = [], opts = [], exp = [];
    let correct = -1, mode = 'q';
    for (const raw of lines) {
      const l = raw.trim();
      if (!l) continue;
      const o = l.match(/^[-*]\s*\[( |x|X)\]\s*(.+)$/);
      if (o) {
        if (o[1].toLowerCase() === 'x') {
          if (correct >= 0) return { err: '标了不止一个正确选项 [x]' };
          correct = opts.length;
        }
        opts.push(inline(o[2], base)); mode = 'o'; continue;
      }
      const e = l.match(/^(解析|explanation)\s*[:：]\s*(.*)$/i);
      if (e) { mode = 'e'; if (e[2]) exp.push(e[2]); continue; }
      (mode === 'q' ? q : exp).push(l);
    }
    if (!q.length) return { err: '缺少题目' };
    if (opts.length < 2) return { err: '至少要有两个选项，每个选项单独一行，以 - [ ] 开头' };
    if (correct < 0) return { err: '没有标出正确选项，请把正确的那一项写成 - [x]' };
    // explain 由 app.js 以纯文字显示，所以这里不转 HTML
    return { quiz: { q: inline(joinLines(q), base), options: opts, correct, explain: joinLines(exp) } };
  }

  // ---------- 段落级格式 ----------
  function blocks(lines, base, quizzes) {
    const out = [], para = [];
    const flush = () => { if (para.length) { out.push('<p>' + inline(joinLines(para), base) + '</p>'); para.length = 0; } };
    let i = 0;
    while (i < lines.length) {
      const line = lines[i], t = line.trim();
      if (!t) { flush(); i++; continue; }

      if (/^```/.test(t)) {                                   // 代码块
        flush(); const code = []; i++;
        while (i < lines.length && !/^```/.test(lines[i].trim())) code.push(lines[i++]);
        i++; out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); continue;
      }
      if (/^:::/.test(t)) {                                    // 想一想框 / 选择题
        flush(); const label = t.replace(/^:::\s*/, '').trim(); const inner = []; i++;
        while (i < lines.length && lines[i].trim() !== ':::') inner.push(lines[i++]);
        i++;
        if (/^(选择题|quiz)$/i.test(label)) {
          const r = parseQuiz(inner, base);
          if (r.err) out.push(`<div class="zone-error"><p>${esc(MSG.quiz(r.err))}</p></div>`);
          else { quizzes.push(r.quiz); out.push(`<div class="qslot" data-i="${quizzes.length - 1}"></div>`); }
        } else {
          out.push(`<div class="example"><div class="example-label">${esc(label || '想一想')}</div>${blocks(inner, base, quizzes)}</div>`);
        }
        continue;
      }
      const h = t.match(/^(#{1,4})\s+(.+)$/);                  // 小标题
      if (h) { flush(); out.push(h[1].length <= 2 ? `<h2>${inline(h[2], base)}</h2>` : `<h3>${inline(h[2], base)}</h3>`); i++; continue; }
      if (/^(-{3,}|\*{3,})$/.test(t)) { flush(); out.push('<hr>'); i++; continue; }   // 分隔线

      if (t.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {   // 表格
        flush();
        const cells = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => inline(c.trim(), base));
        const head = cells(t); i += 2; const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
        out.push('<div class="tablewrap"><table><tr>' + head.map(c => `<th>${c}</th>`).join('') + '</tr>' +
          rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</table></div>');
        continue;
      }
      const img = t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);    // 单独一行的图片
      if (img) {
        flush();
        out.push(`<figure class="figure wide"><img src="${esc(href(img[2], base))}" alt="${esc(img[1])}" loading="lazy">${img[1] ? `<figcaption>${esc(img[1])}</figcaption>` : ''}</figure>`);
        i++; continue;
      }
      const ul = /^[-*]\s+/, ol = /^\d+[.、)]\s*/;             // 列表
      if (ul.test(t) || ol.test(t)) {
        flush(); const ordered = ol.test(t) && !ul.test(t), re = ordered ? ol : ul, items = [];
        while (i < lines.length && lines[i].trim() && (re.test(lines[i].trim()) || /^\s{2,}\S/.test(lines[i]))) {
          const x = lines[i].trim();
          if (re.test(x)) items.push([x.replace(re, '')]); else items[items.length - 1].push(x);
          i++;
        }
        out.push(`<${ordered ? 'ol' : 'ul'}>` + items.map(it => `<li>${inline(joinLines(it), base)}</li>`).join('') + `</${ordered ? 'ol' : 'ul'}>`);
        continue;
      }
      if (t.startsWith('>')) {                                 // 引用 → 提示框
        flush(); const inner = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) inner.push(lines[i++].trim().replace(/^>\s?/, ''));
        out.push(`<div class="example">${blocks(inner, base, quizzes)}</div>`); continue;
      }
      para.push(t); i++;
    }
    flush();
    return out.join('\n');
  }

  // ---------- 页面信息（开头 --- 之间的几行）----------
  function front(md) {
    md = md.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
    const m = md.match(/^\s*---[ \t]*\n([\s\S]*?)\n---[ \t]*(\n|$)/);
    if (!m) return null;
    const meta = {};
    m[1].split('\n').forEach(l => {
      const k = l.match(/^\s*([^:：]+?)\s*[:：]\s*(.*)$/);
      if (k) meta[k[1].replace(/\s+/g, '').toLowerCase()] = k[2].trim();
    });
    return { meta, body: md.slice(m[0].length) };
  }
  const pick = (meta, ...keys) => { for (const k of keys) { const v = meta[k.replace(/\s+/g, '').toLowerCase()]; if (v) return v; } return ''; };

  // ---------- 组装成一页 ----------
  function errorPage(zone, file, id, lang, msg) {
    return {
      id, group: zone.group[lang], label: esc(file), en: zone.group.en.toUpperCase(),
      title: MSG.errTitle, lead: MSG.errLead, goal: '',
      body: `<div class="zone-error"><p><strong>${esc(file)}</strong></p><p>${esc(msg)}</p></div>`,
      quizzes: [], sources: []
    };
  }
  function buildPage(zone, file, id, lang, md, fallback) {
    const f = front(md);
    if (!f) return errorPage(zone, file, id, lang, MSG.noFront);
    const title = pick(f.meta, '标题', 'title');
    if (!title) return errorPage(zone, file, id, lang, MSG.noTitle);
    const base = 'zones/' + zone.dir + '/', quizzes = [];
    const body = blocks(f.body.split('\n'), base, quizzes);
    const author = pick(f.meta, '作者', 'author'), ai = pick(f.meta, 'AI参与', 'aiuse', 'ai');
    const ui = UI[lang];
    return {
      id, group: zone.group[lang],
      label: esc(pick(f.meta, '导航名', 'label') || title),
      en: zone.group.en.toUpperCase(),
      title: esc(title), lead: esc(pick(f.meta, '导语', 'lead')), goal: pick(f.meta, '学会这件事', 'goal'),
      body: (fallback ? `<p class="zone-note">${esc(ui.enMissing)}</p>` : '') + body +
        `<div class="zone-meta"><span>${ui.author}${ui.sep}${esc(author || ui.none)}</span><span>${ui.ai}${ui.sep}${esc(ai || ui.none)}</span></div>`,
      quizzes, sources: []
    };
  }

  // ---------- 读取 ----------
  async function getText(path) {
    const r = await fetch(path, { cache: 'no-cache' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.text();
  }
  const encPath = p => p.split('/').map(encodeURIComponent).join('/');

  async function loadZone(zone) {
    const base = 'zones/' + zone.dir + '/';
    let list = [];
    try {
      list = (await getText(base + 'pages.txt')).replace(/^﻿/, '').split(/\r?\n/)
        .map(s => s.trim()).filter(s => s && !s.startsWith('#'));
    } catch (e) { return { zh: [], en: [] }; }
    const used = new Set();
    const ids = list.map((file, i) => {
      let slug = file.replace(/\.md$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'p' + (i + 1);
      if (used.has(slug)) slug += '-' + (i + 1);
      used.add(slug);
      return `z-${zone.key}-${slug}`;
    });
    const pages = await Promise.all(list.map(async (file, i) => {
      const id = ids[i];
      try {
        let md;
        try { md = await getText(base + encPath(file)); }
        catch (e) { return [errorPage(zone, file, id, 'zh', MSG.missingFile(file)), errorPage(zone, file, id, 'en', MSG.missingFile(file))]; }
        let mdEn = null;
        if (/\.md$/i.test(file)) { try { mdEn = await getText(base + encPath(file.replace(/\.md$/i, '.en.md'))); } catch (e) { mdEn = null; } }
        return [buildPage(zone, file, id, 'zh', md, false), buildPage(zone, file, id, 'en', mdEn || md, !mdEn)];
      } catch (e) {
        console.warn('[zones]', file, e);
        return null;
      }
    }));
    const ok = pages.filter(Boolean);
    return { zh: ok.map(p => p[0]), en: ok.map(p => p[1]) };
  }

  // ---------- 插进导航 ----------
  function insert(arr, list) {
    if (!arr || !list.length) return;
    const at = arr.findIndex(p => p.id === 'about');
    arr.splice(at < 0 ? arr.length : at, 0, ...list);
  }

  Promise.all(ZONES.map(z => loadZone(z).catch(e => { console.warn('[zones]', z.dir, e); return { zh: [], en: [] }; })))
    .then(res => {
      const zh = res.flatMap(r => r.zh), en = res.flatMap(r => r.en);
      if (!zh.length) return;
      insert(window.LESSONS, zh);
      insert(window.LESSONS_EN, en);
      if (typeof render !== 'function') return;
      // 读者正在专区页，或还没在当前页答题：整页重画；否则只更新导航，免得清掉已经选好的答案
      const id = location.hash.slice(1);
      if (id.startsWith('z-') || !document.querySelector('.option.selected')) render();
      else if (typeof nav === 'function' && typeof PAGES !== 'undefined' && typeof lang !== 'undefined') {
        const L = PAGES[lang];
        document.getElementById('chapters').innerHTML = nav(L, Math.max(0, L.findIndex(x => x.id === (id || 'home'))));
      }
    })
    .catch(e => console.warn('[zones]', e));
})();
