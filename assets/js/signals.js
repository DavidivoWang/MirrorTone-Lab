(() => {
  const byId = id => document.getElementById(id);
  const zh = document.documentElement.lang.startsWith('zh');
  const q = byId('query'), topic = byId('topic'), month = byId('month');
  const index = byId('matches').querySelector('ul');
  const months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
  const fold = value => value.normalize('NFKC').toLowerCase();
  const rows = Array.from(document.querySelectorAll('.signal-entry'), article => {
    const date = article.querySelector('.signal-entry-date').textContent.trim();
    const title = article.querySelector('h2').textContent.trim();
    const sources = Array.from(article.querySelectorAll('.signal-entry-source a'));
    const tags = Array.from(article.querySelectorAll('.signal-tag'), e => e.textContent.trim());
    const parts = date.split(' · ')[0].split(/\s+/);
    const key = zh ? date.slice(0,7).replace('.', '-') :
      parts[2] + '-' + String(months.indexOf(parts[1]) + 1).padStart(2,'0');
    const li = document.createElement('li'), a = document.createElement('a');
    // Older or newly added entries can be indexed from their existing source link.
    if (!article.id) {
      const seed = sources[0]?.href || title;
      let h = 0;
      for (const char of seed) h = (Math.imul(h,31) + char.codePointAt(0)) >>> 0;
      let id = 'signal-' + h.toString(36);
      while (byId(id)) id += '-2';
      article.id = id;
    }
    a.href = '#' + article.id;
    a.textContent = title;
    li.append(date + ' · ',a);
    index.append(li);
    const corpus = Array.from(article.children).filter(e => !e.classList.contains('lab-cite'))
      .map(e => e.textContent).concat(sources.map(e => e.href), key).join(' ');
    return {article, li, tags, key, text:fold(corpus)};
  });
  const options = (select, values) => values.forEach(v => select.add(new Option(v,v)));
  options(topic,[...new Set(rows.flatMap(row => row.tags))].sort());
  options(month,[...new Set(rows.map(row => row.key))].sort().reverse());
  function filter() {
    const terms = fold(q.value.trim()).split(/\s+/);
    let n = 0;
    for (const row of rows) {
      const show = (!topic.value || row.tags.includes(topic.value)) &&
        (!month.value || row.key === month.value) && terms.every(t => row.text.includes(t));
      row.article.hidden = row.li.hidden = !show;
      if (show) n++;
    }
    byId('count').textContent = n ? (zh ? '顯示 ' + n + ' / ' + rows.length + ' 篇' : 'Showing ' + n + ' of ' + rows.length) :
      (zh ? '找不到符合的文章，請調整條件或清除篩選。' : 'No matches. Change or reset the filters.');
    byId('matches').hidden = !n;
  }
  function reset() { q.value = topic.value = month.value = ''; filter(); }
  function reveal() {
    const row = rows.find(r => '#' + r.article.id === location.hash);
    if (!row) return;
    if (row.article.hidden) reset();
    row.article.scrollIntoView({block:'start',behavior:'instant'});
  }
  q.addEventListener('input',filter);
  for (const el of [topic,month]) el.addEventListener('change',filter);
  byId('reset').addEventListener('click',() => {reset();q.focus();});
  window.addEventListener('hashchange',reveal);
  byId('filters').hidden = false;
  filter();
  reveal();
})();
