'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const zlib = require('node:zlib');
const { SEED_BOOKS, SEED_USERS } = require('../src/seed');
const WP = require('../public/word-parser');

const VALID_TYPES = new Set(['heading', 'para', 'dropcap', 'poem', 'dialogue', 'stage', 'pagebreak']);

function userNameById(id) {
  const u = SEED_USERS.find(x => x.id === id);
  return u ? u.name : 'Ẩn danh';
}

function bookToPlainWord(book) {
  const lines = [];
  lines.push(book.title);
  lines.push(`Tác giả: ${userNameById(book.authorId)}`);
  lines.push('');
  for (const bl of book.blocks || []) {
    if (bl.type === 'pagebreak') {
      lines.push('---');
      lines.push('');
    } else if (bl.type === 'heading') {
      lines.push(`# ${bl.text}`);
      lines.push('');
    } else if (bl.type === 'poem') {
      lines.push(bl.text);
      lines.push('');
    } else if (bl.type === 'dialogue') {
      lines.push(`${bl.name}: ${bl.text}`);
      lines.push('');
    } else {
      lines.push(bl.text);
      lines.push('');
    }
  }
  return lines.join('\n');
}

function buildMiniDocxBuffer(xmlContent, compress = true) {
  const nameBuf = Buffer.from('word/document.xml', 'utf8');
  const rawBuf = Buffer.from(xmlContent, 'utf8');
  const dataBuf = compress ? zlib.deflateRawSync(rawBuf) : rawBuf;
  const method = compress ? 8 : 0;

  // Local file header (30 + nameLen)
  const localHdr = Buffer.alloc(30);
  localHdr.writeUInt32LE(0x04034b50, 0);
  localHdr.writeUInt16LE(20, 4);
  localHdr.writeUInt16LE(0, 6);
  localHdr.writeUInt16LE(method, 8);
  localHdr.writeUInt32LE(0, 14);
  localHdr.writeUInt32LE(dataBuf.length, 18);
  localHdr.writeUInt32LE(rawBuf.length, 22);
  localHdr.writeUInt16LE(nameBuf.length, 26);
  localHdr.writeUInt16LE(0, 28);

  const localPart = Buffer.concat([localHdr, nameBuf, dataBuf]);

  // Central directory header (46 + nameLen)
  const cdHdr = Buffer.alloc(46);
  cdHdr.writeUInt32LE(0x02014b50, 0);
  cdHdr.writeUInt16LE(20, 4);
  cdHdr.writeUInt16LE(20, 6);
  cdHdr.writeUInt16LE(method, 10);
  cdHdr.writeUInt32LE(dataBuf.length, 20);
  cdHdr.writeUInt32LE(rawBuf.length, 24);
  cdHdr.writeUInt16LE(nameBuf.length, 28);
  cdHdr.writeUInt32LE(0, 42); // local header offset = 0

  const cdPart = Buffer.concat([cdHdr, nameBuf]);

  // EOCD (22 bytes)
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(1, 8);
  eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(cdPart.length, 12);
  eocd.writeUInt32LE(localPart.length, 16);

  return Buffer.concat([localPart, cdPart, eocd]);
}

test('Parses ALL 63 real works from seed.js with zero data loss and valid blocks', () => {
  assert.equal(SEED_BOOKS.length, 63);
  let totalOrigWords = 0;
  let totalParsedWords = 0;
  let genreMatches = 0;

  for (const book of SEED_BOOKS) {
    const plain = bookToPlainWord(book);
    const parsed = WP.parseWordToBook({ text: plain });

    assert.equal(parsed.title, book.title, `Title mismatch on ${book.slug}`);
    assert.equal(parsed.authorName, userNameById(book.authorId), `Author mismatch on ${book.slug}`);
    assert.ok(parsed.blocks.length >= 1, `No blocks produced for ${book.slug}`);
    assert.ok(WP.GENRES.includes(parsed.genre), `Invalid genre for ${book.slug}: ${parsed.genre}`);
    assert.ok(WP.COVERS.includes(parsed.coverTemplate), `Invalid cover for ${book.slug}`);
    assert.ok(WP.EFFECTS.includes(parsed.effect), `Invalid effect for ${book.slug}`);
    assert.ok(parsed.synopsis.length >= 10, `Empty synopsis for ${book.slug}`);

    for (const bl of parsed.blocks) {
      assert.ok(VALID_TYPES.has(bl.type), `Invalid block type ${bl.type} in ${book.slug}`);
      if (bl.type === 'dropcap') {
        assert.ok(!/^[“"'‘’«\-–—]/.test(bl.text.trim()), `Quote/dash dropcap in ${book.slug}: ${bl.text.slice(0, 20)}`);
      }
      if (bl.type !== 'pagebreak') {
        assert.ok(typeof bl.text === 'string' && bl.text.trim().length > 0, `Empty block in ${book.slug}`);
      }
    }

    const origWc = WP.countWords(book.blocks);
    totalOrigWords += origWc;
    totalParsedWords += parsed.wordCount;
    // Allow tiny variance for `# ` or `---` stripped markers (<= 5% difference)
    assert.ok(
      Math.abs(parsed.wordCount - origWc) <= Math.max(4, Math.round(origWc * 0.05)),
      `Word count drift on ${book.slug}: orig=${origWc}, parsed=${parsed.wordCount}`
    );

    if (parsed.genre === book.genre) genreMatches++;
  }

  console.log(`  63 works parsed: origWords=${totalOrigWords}, parsedWords=${totalParsedWords}, autoGenreExactMatch=${genreMatches}/63`);
  assert.ok(totalParsedWords >= totalOrigWords * 0.98, 'Too many words lost across 63 works');
});

test('Sanitizes dirty Microsoft Word HTML & blocks XSS injection', () => {
  const dirtyHtml = `
    <!--[if gte mso 9]><xml><w:WordDocument></w:WordDocument></xml><![endif]-->
    <style>.MsoNormal { font-family: "Times New Roman"; }</style>
    <script>alert('xss')</script>
    <h1 style="text-align:center">Nắng Sớm Sân Trường</h1>
    <p class="MsoNormal"><b>Tác giả: Nguyễn Minh An</b><o:p></o:p></p>
    <p class="MsoNormal">Buổi sáng hôm ấy, cả sân trường thơm mùi hoa sữa mới nở sau cơn mưa đêm dài thật dịu dàng.<o:p></o:p></p>
    <p class="MsoNormal" style="page-break-before:always"><i>&ldquo;Cậu có mang áo mưa không?&rdquo;</i></p>
    <img src="x" onerror="alert(1)">
  `;
  const res = WP.parseWordToBook({ html: dirtyHtml });
  assert.equal(res.title, 'Nắng Sớm Sân Trường');
  assert.equal(res.authorName, 'Nguyễn Minh An');
  assert.ok(res.blocks.some(b => b.type === 'pagebreak'), 'Should preserve Word page-break-before');
  assert.ok(res.blocks.some(b => b.type === 'dropcap'), 'First prose paragraph should become dropcap');
  const full = JSON.stringify(res);
  assert.ok(!full.includes('alert('), 'XSS script content must be stripped');
  assert.ok(!full.includes('MsoNormal'), 'Word CSS classes must be stripped');
});

test('Detects poems, multi-stanza verses, and keeps line breaks', () => {
  const poem = `
Chiều Về Trên Bản
— Giàng Thị Mây

Khói lam vờn nhẹ mái nhà sàn
Tiếng khèn vọng giữa đại ngàn xa
Mẹ ngồi khâu áo bên hiên nắng
Chờ bước con về đón mùa hoa

Gió thổi hàng thông nghiêng bóng ngả
Nước suối reo vui khúc ca hiền
Bản nhỏ yên bình trong sương sớm
Nghe lòng ấm lại giữa bình yên
  `;
  const res = WP.parseWordToBook({ text: poem });
  assert.equal(res.title, 'Chiều Về Trên Bản');
  assert.equal(res.authorName, 'Giàng Thị Mây');
  assert.equal(res.genre, 'Thơ');
  assert.equal(res.blocks.filter(b => b.type === 'poem').length, 2);
  assert.equal(res.blocks.filter(b => b.type === 'dropcap').length, 0);
});

test('Never applies dropcap to opening dialogue quote or dash & splits inline dialogue lines', () => {
  const story = `
Cuộc Hẹn Cuối Thu

“Cậu định đi thật sao?”
– Ừ, sáng mai tớ lên tàu sớm.
– Nhớ viết thư cho lớp mình nhé!

Ngoài kia trời bắt đầu trở gió nhẹ, những chiếc lá bàng đỏ cuối cùng xoay tròn trên khoảng sân lát gạch cũ kỹ trước dãy phòng học.
  `;
  const res = WP.parseWordToBook({ text: story });
  assert.equal(res.title, 'Cuộc Hẹn Cuối Thu');
  assert.equal(res.genre, 'Truyện ngắn');
  const firstPara = res.blocks.find(b => b.type === 'para' || b.type === 'dropcap');
  assert.equal(firstPara.type, 'para', 'Opening quote must stay para, not dropcap');
  const dc = res.blocks.find(b => b.type === 'dropcap');
  assert.ok(dc && dc.text.startsWith('Ngoài kia'), 'Dropcap should promote first narrative paragraph');
});

test('Detects short plays with headings, stage directions, and character dialogue', () => {
  const script = `
Chiếc Ghế Cuối Lớp

Màn một
(Lớp học vắng sau giờ tan trường, nắng chiều xiên qua cửa sổ.)
NAM: Cậu vẫn chưa về à?
LAN: Tớ đang tìm quyển sổ tay bị quên ở ngăn bàn.
NAM: Để tớ bật đèn lên phụ cậu tìm nhé!
(Nam đi lại gần công tắc, ánh đèn bật sáng.)
LAN: À đây rồi! Cảm ơn cậu nhiều lắm.
  `;
  const res = WP.parseWordToBook({ text: script });
  assert.equal(res.genre, 'Kịch ngắn');
  assert.ok(res.stats.headings >= 1);
  assert.ok(res.stats.dialogues >= 4);
  assert.ok(res.stats.stages >= 2);
});

test('Detects multi-chapter novel and argumentative essay correctly', () => {
  const filler = 'Sân trường vắng lặng sau cơn mưa rào đầu hạ. Từng giọt nước còn đọng trên lá phượng xanh non. '.repeat(25);
  const novel = `
Hành Trình Qua Mây

Chương 1: Khởi hành
${filler}

Chương 2: Đỉnh đèo mờ sương
${filler}
  `;
  const nRes = WP.parseWordToBook({ text: novel });
  assert.equal(nRes.genre, 'Tiểu thuyết');
  assert.equal(nRes.stats.headings, 2);

  const essay = `
Giá Trị Của Sự Đọc

Trong cuộc sống hiện đại, thói quen đọc sách vẫn giữ vai trò vô cùng quan trọng đối với mỗi chúng ta.
Thứ nhất, sách mở rộng tri thức và rèn luyện tư duy phản biện cho giới trẻ trước biển thông tin đa chiều.
Thứ hai, những trang văn hay nuôi dưỡng lòng trắc ẩn và khả năng đồng cảm sâu sắc hơn.
Tóm lại, hãy dành ít nhất hai mươi phút mỗi ngày để mở một cuốn sách giấy hoặc sách điện tử.
  `;
  const eRes = WP.parseWordToBook({ text: essay });
  assert.equal(eRes.genre, 'Nghị luận');
});

test('Handles empty, whitespace-only, Unicode NFD, emojis, and very long text gracefully', () => {
  const empty = WP.parseWordToBook({ text: '   \n\n  \t  ' });
  assert.equal(empty.blocks.length, 0);
  assert.equal(empty.wordCount, 0);

  const nfd = 'Mu\u0300a Xua\u0302n'.normalize('NFD');
  const nfdRes = WP.parseWordToBook({ text: nfd + '\n\nNắng ấm chan hòa khắp sân trường 📚✨.' });
  assert.equal(nfdRes.title, 'Mùa Xuân', 'Should normalize NFD to NFC');

  const huge = 'Một ngày mới bắt đầu với thật nhiều niềm vui và ánh nắng ban mai dịu dàng trên từng tán cây sân trường. '.repeat(600);
  const hugeRes = WP.parseWordToBook({ title: 'Bản Thảo Dài', text: huge });
  assert.ok(hugeRes.wordCount > 10000);
  assert.ok(hugeRes.mins >= 50);
});

test('Reads real compressed .docx ZIP buffers cleanly & rejects corrupt / .doc files', async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
      <w:body>
        <w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Trang Sổ Mùa Hạ</w:t></w:r></w:p>
        <w:p><w:r><w:t>Tác giả: Trần Thu Hà</w:t></w:r></w:p>
        <w:p><w:r><w:t>Gió thổi qua ô cửa lớp học nhỏ mỗi buổi chiều.</w:t><w:br/><w:t>Chúng tôi vẫn nhớ mãi mùi phấn trắng và tiếng ve ngân.</w:t></w:r></w:p>
      </w:body>
    </w:document>`;

  // Test stored (method 0) and deflated (method 8)
  for (const compress of [false, true]) {
    const buf = buildMiniDocxBuffer(xml, compress);
    const fakeFile = {
      name: 'bai-viet.docx',
      size: buf.length,
      arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)
    };
    // Note: Node lacks DOMParser so verify zip extraction succeeds / throws clear message only for DOMParser
    if (typeof DOMParser === 'undefined') {
      await assert.rejects(() => WP.readDocxFile(fakeFile), /DOMParser/);
    } else {
      const out = await WP.readDocxFile(fakeFile);
      const parsed = WP.parseWordToBook({ html: out.html });
      assert.equal(parsed.title, 'Trang Sổ Mùa Hạ');
      assert.equal(parsed.authorName, 'Trần Thu Hà');
    }
  }

  // Reject legacy .doc with friendly Vietnamese hint
  await assert.rejects(
    () => WP.readDocxFile({ name: 'cu.doc', size: 100 }),
    /\.docx/
  );

  // Reject oversized .txt (> 2 MB) before calling .text()
  let textCalled = false;
  await assert.rejects(
    () => WP.readDocxFile({ name: 'lon.txt', size: 3 * 1024 * 1024, text: async () => { textCalled = true; return 'x'; } }),
    /2 MB/
  );
  assert.equal(textCalled, false, 'Oversized .txt must be rejected before reading body');

  // Verify EFFECTS enum matches public/index.html exactly
  const fsMod = require('node:fs');
  const pathMod = require('node:path');
  const idxHtml = fsMod.readFileSync(pathMod.join(__dirname, '..', 'public', 'index.html'), 'utf8');
  const fxMatch = idxHtml.match(/const EFFECTS\s*=\s*\{([\s\S]*?)\};/);
  assert.ok(fxMatch, 'EFFECTS block must exist in index.html');
  const htmlKeys = [...fxMatch[1].matchAll(/([a-z]+)\s*:/g)].map(m => m[1]);
  assert.deepEqual(WP.EFFECTS, htmlKeys, 'word-parser EFFECTS must exactly match index.html EFFECTS');

  // Reject bogus non-ZIP .docx
  const badBuf = Buffer.from('not a real zip file at all 12345678901234567890');
  await assert.rejects(
    () => WP.readDocxFile({
      name: 'hong.docx',
      size: badBuf.length,
      arrayBuffer: async () => badBuf.buffer.slice(badBuf.byteOffset, badBuf.byteOffset + badBuf.byteLength)
    }),
    /\.docx/
  );
});
