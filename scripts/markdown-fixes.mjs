// Notion'dan kelgan Markdown matniga sinxronlashda qo'llanadigan tuzatishlar.

// Notion matndagi nuqtali so'zlarni (`jadvallar.py`, `word.at`) avtomatik havolaga aylantiradi:
// [jadvallar.py](http://jadvallar.py/). Fayl kengaytmasi yoki metod nomiga o'xshaganlari oddiy matn qilinadi;
// haqiqiy saytlar (masalan qt.io) qoladi.
const FAKE_TLD = new Set(['py', 'at', 'md', 'sh', 'rs', 'pl', 'so', 'h', 'c', 'cpp', 'hpp', 'js', 'ts', 'json', 'csv', 'txt', 'sql', 'db', 'exe', 'size', 'length']);

export function unlinkFakeAutolinks(md) {
  return md.replace(/\[([^\]\s]+)\]\(http:\/\/([^)\s/]+)\/?\)/g, (all, text, host) => {
    const bare = text.replace(/^[*_`]+|[*_`]+$/g, ''); // **jadvallar.py** yoki `jadvallar.py`
    if (bare !== host || bare.startsWith('www.')) return all;
    return FAKE_TLD.has(bare.split('.').pop().toLowerCase()) ? text : all;
  });
}

// Sahifada bitta h1 bo'lishi kerak (dars sarlavhasi). Matnda "Heading 1" bo'lsa, barcha sarlavhalar
// bir pog'ona pasaytiriladi: # -> ##, ## -> ###, ### -> ####. Kod bloklari ichiga tegilmaydi.
export function demoteHeadings(md) {
  const lines = md.split('\n');
  let fence = false;
  const isHeading = [];
  let hasH1 = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const h = !fence && /^#{1,5} /.test(line);
    isHeading.push(h);
    if (h && line.startsWith('# ')) hasH1 = true;
  }
  if (!hasH1) return md;
  return lines.map((line, i) => (isHeading[i] ? '#' + line : line)).join('\n');
}
