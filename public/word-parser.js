/* ==========================================================================
 * Gác Sách Nhỏ — Smart Word / HTML / DOCX / Text -> Structured Book Parser
 * UMD module: works directly in browser (<script>) and in Node.js (require).
 * Zero external dependencies. Safe against XSS (plain-text structured output).
 * ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GSNWordParser = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var GENRES = ['Thơ', 'Truyện ngắn', 'Tiểu thuyết', 'Tản văn', 'Tùy bút', 'Nghị luận', 'Kịch ngắn'];
  var COVERS = ['kem-nang', 'hong-dao', 'xanh-ngoc', 'troi-som', 'giay-kraft', 'phuong-do'];
  var EFFECTS = ['birds', 'butterflies', 'petals', 'sunbeams', 'rainbow', 'fireflies', 'none'];

  function vnNorm(s) {
    return String(s || '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/\u00A0/g, ' ');
  }

  function fold(s) {
    return vnNorm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();
  }

  function slugify(s) {
    var base = fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
    return base || 'tac-pham-moi';
  }

  function collapseSpaces(s) {
    return String(s || '').replace(/[ \t\f\v]+/g, ' ').trim();
  }

  function cleanTextLine(s) {
    return collapseSpaces(vnNorm(s).replace(/[\u200B-\u200D\uFEFF]/g, ''));
  }

  function countWords(blocks) {
    var total = 0;
    for (var i = 0; i < (blocks || []).length; i++) {
      var b = blocks[i];
      if (!b || b.type === 'pagebreak') continue;
      var txt = (b.name ? b.name + ' ' : '') + (b.text || '');
      var m = txt.trim().match(/\S+/g);
      if (m) total += m.length;
    }
    return total;
  }

  function decodeEntities(str) {
    return String(str || '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&#(\d+);/g, function (_, n) {
        var code = parseInt(n, 10);
        return code > 0 && code < 0x10FFFF ? String.fromCodePoint(code) : '';
      })
      .replace(/&#x([0-9a-f]+);/gi, function (_, h) {
        var code = parseInt(h, 16);
        return code > 0 && code < 0x10FFFF ? String.fromCodePoint(code) : '';
      });
  }

  function isOpeningQuoteOrDash(text) {
    var t = String(text || '').trim();
    return /^[“"'‘’«\-–—]/.test(t);
  }

  function isAllCapsHeading(line) {
    var t = line.trim();
    if (t.length < 3 || t.length > 72) return false;
    if (/[.!?…]$/.test(t) && !/^(CHƯƠNG|PHẦN|MÀN|CẢNH|HỒI|BÀI|NGOẠI TRUYỆN)/i.test(t)) return false;
    var letters = t.replace(/[^A-Za-zÀ-ỹà-ỹ]/g, '');
    if (letters.length < 3) return false;
    return letters === letters.toUpperCase();
  }

  function isExplicitHeading(line) {
    var t = line.trim();
    if (!t || t.length > 100) return false;
    if (/^#{1,4}\s+/.test(t)) return true;
    if (/^(chương|chuong|phần|phan|hồi|hoi|mục|muc|màn|man|cảnh|canh|ngoại truyện|ngoai truyen|lời mở đầu|loi mo dau|kết luận|ket luan|mở bài|mo bai|thân bài|than bai|kết bài|ket bai|phụ lục|phu luc)\b[\s\dIVXLC.:–—-]*/i.test(t)) {
      if (t.length <= 85 && !/[.!?]$/.test(t.replace(/[.!?]+$/, ''))) return true;
      if (/^(chương|phần|màn|cảnh|hồi|ngoại truyện)\s+([0-9]+|[IVXLC]+|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)\b/i.test(t) && t.length <= 90) return true;
    }
    if (/^(I{1,3}|IV|V|VI{0,3}|IX|X)\.\s+\S/.test(t) && t.length <= 80 && !/[.!?]$/.test(t)) return true;
    return false;
  }

  function isPageBreakLine(line) {
    var t = line.trim();
    return /^(-{3,}|\*{3,}|_{3,}|={3,}|•\s*•\s*•|\*\s*\*\s*\*|PAGE_BREAK)$/i.test(t);
  }

  function isAuthorMetaLine(line) {
    var t = cleanTextLine(line);
    var m = t.match(/^(?:tác\s*giả|tac\s*gia|người\s*viết|nguoi\s*viet|bút\s*danh|but\s*danh|học\s*sinh|hoc\s*sinh|thực\s*hiện|thuc\s*hien|sáng\s*tác|sang\s*tac)\s*[:–—-]\s*(.+)$/i);
    if (m && m[1].trim().length >= 2 && m[1].trim().length <= 80) return m[1].trim();
    return '';
  }

  function isTrailingSignature(line) {
    var t = cleanTextLine(line);
    if (/^[-–—]{1,2}\s*[A-ZÀ-Ỹ][A-Za-zÀ-ỹ\s.0-9-]{1,50}$/.test(t) && !/[.!?]$/.test(t)) {
      return t.replace(/^[-–—]+\s*/, '').trim();
    }
    return '';
  }

  function isGenreHintLine(line) {
    var f = fold(line).replace(/^(the loai|the-loai)\s*[:–—-]\s*/, '').replace(/[()\[\].]/g, '').trim();
    var map = {
      'tho': 'Thơ', 'tap tho': 'Thơ', 'tho luc bat': 'Thơ', 'tho tu do': 'Thơ', 'bai tho': 'Thơ',
      'truyen ngan': 'Truyện ngắn', 'tap truyen ngan': 'Truyện ngắn', 'truyen': 'Truyện ngắn',
      'tieu thuyet': 'Tiểu thuyết', 'chuong tieu thuyet': 'Tiểu thuyết',
      'tan van': 'Tản văn', 'tuy but': 'Tùy bút',
      'nghi luan': 'Nghị luận', 'bai van nghi luan': 'Nghị luận', 'van nghi luan': 'Nghị luận',
      'kich ngan': 'Kịch ngắn', 'kich': 'Kịch ngắn', 'kich ban': 'Kịch ngắn'
    };
    return map[f] || '';
  }

  function parseScriptDialogue(line) {
    // Matches "NAM: Chào cậu!" or "BÀ NỘI (cười): Ừ vào đi."
    var t = line.trim();
    var m = t.match(/^([A-ZÀ-Ỹ][A-ZÀ-Ỹ0-9\s]{0,24}(?:\s*\([^)]{1,30}\))?)\s*:\s*(.+)$/);
    if (!m) return null;
    var speaker = m[1].trim();
    var speech = m[2].trim();
    // Avoid matching normal headings like "NGOẠI TRUYỆN: ..." or URLs "HTTP: ..." or meta "TÁC GIẢ: ..."
    var fSpeaker = fold(speaker);
    if (/^(http|https|tac gia|nguoi viet|the loai|chuong|phan|man|canh|ngoai truyen|lop|truong|ngay|nam hoc|cuoc thi|ten bai|tieu de|bai du thi|loi mo dau|thoi gian|dia diem|luu y|chu y|vi du|goi y)$/.test(fSpeaker)) {
      return null;
    }
    var letters = speaker.replace(/\(.*?\)/g, '').replace(/[^A-Za-zÀ-ỹ]/g, '');
    if (letters.length < 2 || letters !== letters.toUpperCase()) return null;
    if (!speech) return null;
    return { name: speaker, text: speech };
  }

  function isStageDirection(line) {
    var t = line.trim();
    if (t.length < 4 || t.length > 260) return false;
    if (/^\([^)]+\)$/.test(t) || /^\[[^\]]+\]$/.test(t)) return true;
    return false;
  }

  function isProseLineContinuation(line) {
    var t = line.trim();
    if (!t) return false;
    if (/^[—–-]\s+/.test(t)) return true;
    if (/^[“"‘]/.test(t)) return true;
    return false;
  }

  function isVerseStanza(lines) {
    if (!lines || lines.length < 2) return false;
    var nonEmpty = lines.map(cleanTextLine).filter(Boolean);
    if (nonEmpty.length < 2) return false;
    var maxLen = 0;
    var avgLen = 0;
    var shortCount = 0;
    var quoteDashCount = 0;
    var proseEndCount = 0;
    var scriptCount = 0;
    for (var i = 0; i < nonEmpty.length; i++) {
      var l = nonEmpty[i];
      if (l.length > maxLen) maxLen = l.length;
      avgLen += l.length;
      if (l.length <= 62) shortCount++;
      if (/^[—–\-“"]/.test(l)) quoteDashCount++;
      if (/[.!?]$/.test(l) && l.length > 48) proseEndCount++;
      if (parseScriptDialogue(l)) scriptCount++;
    }
    avgLen /= nonEmpty.length;
    if (scriptCount >= 1) return false;
    if (quoteDashCount >= Math.ceil(nonEmpty.length * 0.5)) return false;
    if (maxLen > 78 || avgLen > 54) return false;
    if (proseEndCount >= 2 && nonEmpty.length <= 4) return false;
    // Word counts typical of Vietnamese verse (3..15 words/line)
    var wordOk = 0;
    for (var j = 0; j < nonEmpty.length; j++) {
      var wc = (nonEmpty[j].match(/\S+/g) || []).length;
      if (wc >= 2 && wc <= 14) wordOk++;
    }
    if (nonEmpty.length >= 2 && shortCount === nonEmpty.length && wordOk >= Math.ceil(nonEmpty.length * 0.75)) {
      return true;
    }
    return false;
  }

  /**
   * Convert pasted Word / Google Docs HTML into structured paragraph items.
   * Strips all unsafe tags (<script>, <style>, comments, Word XML o:p, etc.).
   */
  function htmlToItems(html) {
    if (!html || typeof html !== 'string') return [];
    // Guard against huge clipboard HTML causing slow parsing
    var s = vnNorm(html.length > 600000 ? html.slice(0, 600000) : html);
    // Strip Word conditional comments, style/script/head blocks, xml declarations
    s = s
      .replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|head|meta|link|xml|title|object|iframe|svg)\b[\s\S]*?<\/\1>/gi, '')
      .replace(/<\/?(?:o|w|m|v|st1):[^>]*>/gi, '')
      .replace(/\sclass=("[^"]*"|'[^']*')/gi, '')
      .replace(/\sstyle=("([^"]*)"|'([^']*)')/gi, function (_, _full, st1, st2) {
        var st = st1 || st2 || '';
        var extra = '';
        if (/page-break-before\s*:\s*always/i.test(st) || /break-before\s*:\s*page/i.test(st)) {
          extra += ' data-pb="1"';
        }
        if (/text-align\s*:\s*center/i.test(st)) extra += ' data-center="1"';
        if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(st)) extra += ' data-bold="1"';
        if (/font-style\s*:\s*italic/i.test(st)) extra += ' data-italic="1"';
        return extra;
      });

    // If browser DOMParser is available, use it for exact HTML parsing
    if (typeof DOMParser !== 'undefined') {
      try {
        var doc = new DOMParser().parseFromString('<div>' + s + '</div>', 'text/html');
        var container = doc.body.firstChild || doc.body;
        var items = [];
        var pushBlock = function (el, forcedKind) {
          if (el.getAttribute && el.getAttribute('data-pb') === '1') {
            items.push({ kind: 'pagebreak', text: '' });
          }
          // Preserve soft <br> inside block elements
          var clone = el.cloneNode(true);
          var brs = clone.querySelectorAll('br');
          for (var i = 0; i < brs.length; i++) {
            var rep = doc.createTextNode('\n');
            brs[i].parentNode.replaceChild(rep, brs[i]);
          }
          var rawText = vnNorm(clone.textContent || '');
          var lines = rawText.split('\n').map(cleanTextLine);
          var nonEmpty = lines.filter(Boolean);
          if (!nonEmpty.length) {
            items.push({ kind: 'blank', text: '' });
            return;
          }
          var tag = (el.tagName || '').toLowerCase();
          var isHeadingTag = /^h[1-4]$/.test(tag);
          var isCenter = el.getAttribute && el.getAttribute('data-center') === '1';
          var isBoldAttr = el.getAttribute && el.getAttribute('data-bold') === '1';
          var isItalicAttr = el.getAttribute && el.getAttribute('data-italic') === '1';
          var onlyBold = !!(el.querySelector && el.querySelector('b,strong') && cleanTextLine(el.querySelector('b,strong').textContent) === nonEmpty.join(' '));
          var onlyItalic = !!(el.querySelector && el.querySelector('i,em') && cleanTextLine(el.querySelector('i,em').textContent) === nonEmpty.join(' '));
          var joined = nonEmpty.join('\n');
          items.push({
            kind: forcedKind || (isHeadingTag ? 'heading' : (tag === 'blockquote' ? 'quote' : (tag === 'hr' ? 'pagebreak' : 'p'))),
            text: joined,
            bold: isBoldAttr || onlyBold || isHeadingTag,
            italic: isItalicAttr || onlyItalic,
            center: isCenter,
            headingLevel: isHeadingTag ? parseInt(tag.charAt(1), 10) : 0
          });
        };

        var walk = function (node) {
          if (!node) return;
          for (var i = 0; i < node.childNodes.length; i++) {
            var ch = node.childNodes[i];
            if (ch.nodeType === 3) {
              var t = cleanTextLine(ch.textContent);
              if (t) items.push({ kind: 'p', text: t, bold: false, italic: false, center: false, headingLevel: 0 });
              continue;
            }
            if (ch.nodeType !== 1) continue;
            var tag = ch.tagName.toLowerCase();
            if (tag === 'hr') { items.push({ kind: 'pagebreak', text: '' }); continue; }
            if (tag === 'br') { items.push({ kind: 'blank', text: '' }); continue; }
            if (/^(h[1-4]|p|li|blockquote|pre)$/.test(tag)) {
              pushBlock(ch);
            } else if (/^(ul|ol|div|section|article|table|tbody|thead|tr)$/.test(tag)) {
              if (tag === 'tr') {
                var cells = Array.prototype.map.call(ch.querySelectorAll('td,th'), function (c) { return cleanTextLine(c.textContent); }).filter(Boolean);
                if (cells.length) items.push({ kind: 'p', text: cells.join(' — '), bold: false, italic: false, center: false, headingLevel: 0 });
              } else {
                walk(ch);
              }
            } else {
              var inlineT = cleanTextLine(ch.textContent);
              if (inlineT) items.push({ kind: 'p', text: inlineT, bold: tag === 'b' || tag === 'strong', italic: tag === 'i' || tag === 'em', center: false, headingLevel: 0 });
            }
          }
        };
        walk(container);
        return items;
      } catch (e) {
        // fall through to regex fallback
      }
    }

    // Regex fallback for Node.js (tests / non-DOM environments)
    var out = [];
    var prepared = s
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<hr\s*\/?>/gi, '\n---PAGEBREAK---\n')
      .replace(/<(h[1-4])([^>]*)>([\s\S]*?)<\/\1>/gi, function (_, tag, attrs, inner) {
        var txt = cleanTextLine(decodeEntities(inner.replace(/<[^>]+>/g, ' ')));
        return '\n@@H' + tag.charAt(1) + '@@' + txt + '@@END@@\n';
      })
      .replace(/<(p|div|li|blockquote)([^>]*)>([\s\S]*?)<\/\1>/gi, function (_, tag, attrs, inner) {
        var pb = /data-pb="1"/i.test(attrs) ? '@@PB@@\n' : '';
        var bold = /data-bold="1"/i.test(attrs) || /^\s*<(b|strong)\b[^>]*>[\s\S]*<\/\1>\s*$/i.test(inner);
        var italic = /data-italic="1"/i.test(attrs) || /^\s*<(i|em)\b[^>]*>[\s\S]*<\/\1>\s*$/i.test(inner);
        var center = /data-center="1"/i.test(attrs);
        var cleaned = decodeEntities(inner.replace(/<[^>]+>/g, '')).split('\n').map(cleanTextLine).filter(Boolean).join('\n');
        var flag = (bold ? 'B' : '') + (italic ? 'I' : '') + (center ? 'C' : '');
        return '\n' + pb + '@@P:' + flag + '@@' + cleaned + '@@END@@\n';
      });

    var chunks = prepared.replace(/<[^>]+>/g, '').split(/\n/);
    var buf = '';
    var inToken = false;
    var flushToken = function (raw) {
      if (raw === '@@PB@@') { out.push({ kind: 'pagebreak', text: '' }); return; }
      var hm = raw.match(/^@@H([1-4])@@([\s\S]*?)@@END@@$/);
      if (hm) {
        var ht = cleanTextLine(hm[2]);
        if (ht) out.push({ kind: 'heading', text: ht, bold: true, italic: false, center: false, headingLevel: parseInt(hm[1], 10) });
        return;
      }
      var pm = raw.match(/^@@P:([BIC]*)@@([\s\S]*?)@@END@@$/);
      if (pm) {
        var pt = pm[2].split('\n').map(cleanTextLine).filter(Boolean).join('\n');
        if (!pt) { out.push({ kind: 'blank', text: '' }); return; }
        if (pt === '---PAGEBREAK---') { out.push({ kind: 'pagebreak', text: '' }); return; }
        out.push({ kind: 'p', text: pt, bold: pm[1].indexOf('B') >= 0, italic: pm[1].indexOf('I') >= 0, center: pm[1].indexOf('C') >= 0, headingLevel: 0 });
        return;
      }
      var plain = cleanTextLine(decodeEntities(raw));
      if (!plain) out.push({ kind: 'blank', text: '' });
      else if (plain === '---PAGEBREAK---') out.push({ kind: 'pagebreak', text: '' });
      else out.push({ kind: 'p', text: plain, bold: false, italic: false, center: false, headingLevel: 0 });
    };

    for (var k = 0; k < chunks.length; k++) {
      var line = chunks[k];
      if (!inToken && /^@@(H[1-4]|P:[BIC]*)@@/.test(line) && line.indexOf('@@END@@') === -1) {
        inToken = true;
        buf = line;
        continue;
      }
      if (inToken) {
        buf += '\n' + line;
        if (line.indexOf('@@END@@') >= 0) {
          inToken = false;
          flushToken(buf);
          buf = '';
        }
        continue;
      }
      flushToken(line);
    }
    if (buf) flushToken(buf);
    return out;
  }

  /**
   * Convert plain text into structured paragraph items (preserving blank lines and single-line breaks).
   */
  function plainToItems(text) {
    var s = vnNorm(text || '');
    var rawLines = s.split('\n');
    var items = [];
    for (var i = 0; i < rawLines.length; i++) {
      var line = cleanTextLine(rawLines[i]);
      if (!line) {
        items.push({ kind: 'blank', text: '' });
      } else if (isPageBreakLine(line)) {
        items.push({ kind: 'pagebreak', text: '' });
      } else {
        items.push({ kind: 'p', text: line, bold: false, italic: false, center: false, headingLevel: 0 });
      }
    }
    return items;
  }

  function detectGenre(blocks, titleHint, explicitGenre) {
    if (explicitGenre && GENRES.indexOf(explicitGenre) >= 0) return explicitGenre;
    var poemLines = 0;
    var poemBlocks = 0;
    var proseBlocks = 0;
    var proseWords = 0;
    var scriptDialogues = 0;
    var stageBlocks = 0;
    var chapterHeadings = 0;
    var fullText = '';

    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (!b || b.type === 'pagebreak') continue;
      var txt = b.text || '';
      fullText += '\n' + txt;
      if (b.type === 'poem') {
        poemBlocks++;
        poemLines += txt.split('\n').filter(Boolean).length;
      } else if (b.type === 'dialogue') {
        scriptDialogues++;
      } else if (b.type === 'stage') {
        stageBlocks++;
      } else if (b.type === 'heading') {
        if (/^(chương|chuong|hồi|hoi)\s+([0-9]+|[IVXLC]+|một|hai|ba|bốn|năm)/i.test(txt)) chapterHeadings++;
      } else if (b.type === 'para' || b.type === 'dropcap') {
        proseBlocks++;
        var wc = (txt.match(/\S+/g) || []).length;
        proseWords += wc;
      }
    }

    var folded = fold((titleHint || '') + ' ' + fullText);
    if (scriptDialogues >= 3 || (scriptDialogues >= 2 && stageBlocks >= 1) || /\b(man mot|man 1|canh mot|canh 1|kich ban|nhan vat:)\b/.test(folded)) {
      return 'Kịch ngắn';
    }
    if (poemBlocks >= 1 && (poemLines >= 4 && (poemBlocks >= proseBlocks || proseWords < 120))) {
      return 'Thơ';
    }
    if (chapterHeadings >= 2 || (chapterHeadings >= 1 && proseWords >= 1100)) {
      return 'Tiểu thuyết';
    }
    var argHits = (folded.match(/\b(thu nhat|thu hai|thu ba|mot la|hai la|truoc het|ben canh do|ngoai ra|tuy nhien|tom lai|chinh vi vay|tu do co the thay|trong cuoc song|moi chung ta|gioi tre|nhu vay)\b/g) || []).length;
    if (argHits >= 3 && scriptDialogues === 0) {
      return 'Nghị luận';
    }
    if (proseBlocks > 0) {
      var hasStoryQuotes = /[“"']/.test(fullText) || /\n[—–-]\s+/.test('\n' + fullText);
      if (/\b(tan van)\b/.test(fold(titleHint))) return 'Tản văn';
      if (/\b(tuy but)\b/.test(fold(titleHint))) return 'Tùy bút';
      if (!hasStoryQuotes && proseWords > 80 && proseWords < 850 && /\b(toi|minh|ta)\b/.test(folded) && /\b(mua|chieu|nang|ky uc|ki uc|tuoi tho|que huong|pho|mua thu|mua dong)\b/.test(folded)) {
        return 'Tản văn';
      }
      return 'Truyện ngắn';
    }
    return 'Truyện ngắn';
  }

  function pickCoverAndEffect(title, genre, blocks) {
    var f = fold((title || '') + ' ' + (blocks || []).slice(0, 3).map(function (b) { return b.text || ''; }).join(' '));
    var cover = 'kem-nang';
    var effect = 'sunbeams';
    if (/\b(mua|song|bien|suong|dem|trang|troi|may|gio|lanh|dong|sao)\b/.test(f)) {
      cover = 'troi-som';
      effect = /\b(dem|sao|trang)\b/.test(f) ? 'fireflies' : 'butterflies';
    } else if (/\b(dao|hoa|hong|me|yeu|thuong|xuan|nang am)\b/.test(f)) {
      cover = 'hong-dao';
      effect = 'petals';
    } else if (/\b(rung|nui|xanh|cay|la|doi|que|truong|lao cai|sa pa|bac ha)\b/.test(f)) {
      cover = 'xanh-ngoc';
      effect = genre === 'Thơ' ? 'birds' : 'fireflies';
    } else if (/\b(phuong|he|ha|lua|do|chay|thanh xuan|hao quang)\b/.test(f)) {
      cover = 'phuong-do';
      effect = 'petals';
    } else if (/\b(ky uc|ki uc|cu|ao cu|thu|com|den|ban|sach|coi|ngay xua)\b/.test(f)) {
      cover = 'giay-kraft';
      effect = 'fireflies';
    }
    if (genre === 'Kịch ngắn') effect = 'sunbeams';
    if (genre === 'Nghị luận') effect = 'birds';
    return { coverTemplate: cover, effect: effect };
  }

  function buildSynopsis(blocks, title) {
    var parts = [];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (!b || b.type === 'heading' || b.type === 'pagebreak') continue;
      var t = String(b.text || '').replace(/\n+/g, b.type === 'poem' ? ' / ' : ' ').trim();
      if (!t || t === title) continue;
      parts.push(t);
      if (parts.join(' ').length >= 135) break;
    }
    var syn = parts.join(' ').trim();
    if (syn.length > 180) {
      syn = syn.slice(0, 177).replace(/\s+\S*$/, '') + '…';
    }
    return syn || 'Tác phẩm được tạo tự động từ bản thảo của bạn tại Gác Sách Nhỏ.';
  }

  /**
   * Main parser: accepts { text, html, title, authorName, genre, defaultAuthor }.
   * Returns { title, authorName, genre, synopsis, coverTemplate, effect, blocks, wordCount, mins, stats }.
   */
  function parseWordToBook(input) {
    input = input || {};
    var rawHtml = typeof input.html === 'string' ? input.html : '';
    var rawText = typeof input.text === 'string' ? input.text : '';
    var hasHtml = rawHtml && /<[a-z][\s\S]*>/i.test(rawHtml);

    var rawItems = hasHtml ? htmlToItems(rawHtml) : plainToItems(rawText);
    // Fallback if HTML parsed empty (e.g. malformed snippet)
    if (!rawItems.some(function (it) { return it.kind !== 'blank'; }) && rawText.trim()) {
      rawItems = plainToItems(rawText);
    }

    // Flatten leading/trailing blank items and normalize consecutive blanks to a single blank
    var items = [];
    for (var i = 0; i < rawItems.length; i++) {
      var it = rawItems[i];
      if (it.kind === 'blank') {
        if (items.length && items[items.length - 1].kind !== 'blank') items.push(it);
      } else {
        items.push(it);
      }
    }
    while (items.length && items[items.length - 1].kind === 'blank') items.pop();

    if (!items.length) {
      return {
        title: (input.title || '').trim(),
        authorName: (input.authorName || input.defaultAuthor || '').trim(),
        genre: input.genre || 'Truyện ngắn',
        synopsis: '',
        coverTemplate: 'kem-nang',
        effect: 'sunbeams',
        blocks: [],
        wordCount: 0,
        mins: 1,
        stats: { headings: 0, paras: 0, poems: 0, dialogues: 0, stages: 0, pagebreaks: 0 }
      };
    }

    // Step 1: Extract optional title / author / genre header metadata from first 4 non-blank items
    var detectedTitle = '';
    var detectedAuthor = '';
    var detectedGenre = '';
    var idx = 0;
    var nonBlankSeen = 0;

    while (idx < items.length && nonBlankSeen < 4) {
      var cur = items[idx];
      if (cur.kind === 'blank') { idx++; continue; }
      if (cur.kind === 'pagebreak') break;
      var line = cleanTextLine(cur.text.split('\n')[0]);
      var singleLine = cur.text.indexOf('\n') === -1;

      if (singleLine) {
        var authMeta = isAuthorMetaLine(line);
        if (authMeta && !detectedAuthor) {
          detectedAuthor = authMeta;
          idx++;
          continue;
        }
        var gHint = isGenreHintLine(line);
        if (gHint && !detectedGenre && nonBlankSeen <= 3) {
          detectedGenre = gHint;
          idx++;
          continue;
        }
        // Only treat first non-blank line as title when user didn't supply one
        if (nonBlankSeen === 0 && !detectedTitle && !(input.title || '').trim()) {
          var cleanHeading = line.replace(/^#{1,4}\s+/, '').replace(/^(tên bài|tên tác phẩm|tiêu đề)\s*[:–—-]\s*/i, '').trim();
          var looksLikeTitle = cur.kind === 'heading' || cur.bold || cur.center ||
            (cleanHeading.length >= 2 && cleanHeading.length <= 72 && !/[.!?…]$/.test(cleanHeading) && !isOpeningQuoteOrDash(cleanHeading) && !parseScriptDialogue(cleanHeading));
          // Avoid stealing a poem's first verse line if followed directly by another content line (unless next line is author/genre/signature metadata)
          var next1 = items[idx + 1];
          var nextIsMeta = !!(next1 && next1.kind === 'p' && next1.text.indexOf('\n') === -1 && (isAuthorMetaLine(next1.text) || isGenreHintLine(next1.text) || isTrailingSignature(next1.text)));
          var isPartOfSingleBlock = next1 && next1.kind === 'p' && !nextIsMeta && !cur.bold && !cur.center && cur.kind !== 'heading' && !/^#/.test(line);
          if (looksLikeTitle && !isPartOfSingleBlock && !isAllCapsChapter(line)) {
            detectedTitle = cleanHeading;
            idx++;
            nonBlankSeen++;
            continue;
          }
          // Even if followed directly, consume if explicitly heading/bold/markdown #
          if ((cur.kind === 'heading' || cur.bold || /^#/.test(line)) && cleanHeading.length >= 2 && cleanHeading.length <= 90 && !isAllCapsChapter(line)) {
            detectedTitle = cleanHeading;
            idx++;
            nonBlankSeen++;
            continue;
          }
        }
      }
      // Signature right below title (e.g. "— Vương Nhật Minh")
      if (singleLine && nonBlankSeen === 1 && !detectedAuthor && detectedTitle) {
        var sig = isTrailingSignature(line);
        if (sig) {
          detectedAuthor = sig;
          idx++;
          continue;
        }
      }
      nonBlankSeen++;
      break;
    }

    function isAllCapsChapter(str) {
      return /^(chương|chuong|phần|phan|màn|man|cảnh|canh|hồi|hoi)\s+([0-9]+|[IVXLC]+)\b/i.test(str.trim());
    }

    // Consume trailing author signature at very end if no author detected yet
    var endIdx = items.length;
    if (!detectedAuthor && !(input.authorName || '').trim()) {
      for (var t = items.length - 1; t >= idx; t--) {
        if (items[t].kind === 'blank') continue;
        if (items[t].text && items[t].text.indexOf('\n') === -1) {
          var endAuth = isAuthorMetaLine(items[t].text) || isTrailingSignature(items[t].text);
          if (endAuth) {
            detectedAuthor = endAuth;
            endIdx = t;
          }
        }
        break;
      }
    }

    // Step 2: Group remaining items into stanzas / paragraphs separated by blanks
    var groups = [];
    var curGroup = [];
    for (var g = idx; g < endIdx; g++) {
      var gi = items[g];
      if (gi.kind === 'blank') {
        if (curGroup.length) { groups.push(curGroup); curGroup = []; }
        continue;
      }
      if (gi.kind === 'pagebreak') {
        if (curGroup.length) { groups.push(curGroup); curGroup = []; }
        groups.push([gi]);
        continue;
      }
      // Isolate explicit headings so they don't get glued to poem stanzas
      if (gi.kind === 'heading' || (gi.text.indexOf('\n') === -1 && (isExplicitHeading(gi.text) || isAllCapsHeading(gi.text)))) {
        if (curGroup.length) { groups.push(curGroup); curGroup = []; }
        groups.push([gi]);
        continue;
      }
      // If a single item contains multi-line embedded text (from Word HTML <p> with <br>), keep it as one item or split if heading
      curGroup.push(gi);
    }
    if (curGroup.length) groups.push(curGroup);

    // Step 3: Convert each group to reader blocks
    var blocks = [];
    for (var giIdx = 0; giIdx < groups.length; giIdx++) {
      var grp = groups[giIdx];
      if (grp.length === 1 && grp[0].kind === 'pagebreak') {
        if (blocks.length && blocks[blocks.length - 1].type !== 'pagebreak') {
          blocks.push({ type: 'pagebreak' });
        }
        continue;
      }

      // Single item with heading marker or markdown #
      if (grp.length === 1 && grp[0].text.indexOf('\n') === -1) {
        var one = grp[0];
        var txt = cleanTextLine(one.text);
        if (isPageBreakLine(txt)) {
          if (blocks.length && blocks[blocks.length - 1].type !== 'pagebreak') blocks.push({ type: 'pagebreak' });
          continue;
        }
        var mdH = txt.match(/^#{1,4}\s+(.+)$/);
        if (mdH) {
          blocks.push({ type: 'heading', text: mdH[1].trim() });
          continue;
        }
        if (one.kind === 'heading' || isExplicitHeading(txt) || isAllCapsHeading(txt) || (one.bold && txt.length <= 72 && !/[.!?]$/.test(txt))) {
          blocks.push({ type: 'heading', text: txt });
          continue;
        }
        var sdOne = parseScriptDialogue(txt);
        if (sdOne) {
          blocks.push({ type: 'dialogue', name: sdOne.name, text: sdOne.text });
          continue;
        }
        if (isStageDirection(txt)) {
          blocks.push({ type: 'stage', text: txt });
          continue;
        }
        blocks.push({ type: 'para', text: txt });
        continue;
      }

      // Flatten lines inside group (respecting embedded soft breaks <br/>)
      var flatLines = [];
      for (var fi = 0; fi < grp.length; fi++) {
        var subLines = grp[fi].text.split('\n').map(cleanTextLine).filter(Boolean);
        for (var si = 0; si < subLines.length; si++) {
          flatLines.push({
            text: subLines[si],
            bold: grp[fi].bold,
            italic: grp[fi].italic,
            center: grp[fi].center,
            kind: grp[fi].kind
          });
        }
      }
      if (!flatLines.length) continue;

      // Handle leading short heading line glued to a poem stanza without blank line
      if (flatLines.length >= 3 && (isExplicitHeading(flatLines[0].text) || isAllCapsHeading(flatLines[0].text) || /^#{1,4}\s+/.test(flatLines[0].text))) {
        blocks.push({ type: 'heading', text: flatLines[0].text.replace(/^#{1,4}\s+/, '').trim() });
        flatLines = flatLines.slice(1);
      }

      // Check if group contains script dialogues or stage directions
      var hasScript = flatLines.some(function (l) { return !!parseScriptDialogue(l.text); });
      if (hasScript) {
        for (var sci = 0; sci < flatLines.length; sci++) {
          var sl = flatLines[sci].text;
          var sd = parseScriptDialogue(sl);
          if (sd) blocks.push({ type: 'dialogue', name: sd.name, text: sd.text });
          else if (isStageDirection(sl)) blocks.push({ type: 'stage', text: sl });
          else if (isExplicitHeading(sl) || isAllCapsHeading(sl)) blocks.push({ type: 'heading', text: sl });
          else blocks.push({ type: 'para', text: sl });
        }
        continue;
      }

      // Check if group is a verse stanza
      var plainLines = flatLines.map(function (l) { return l.text; });
      if (isVerseStanza(plainLines)) {
        blocks.push({ type: 'poem', text: plainLines.join('\n') });
        continue;
      }

      // Otherwise treat prose lines individually (never glue separate spoken dialogue lines together!)
      for (var pi = 0; pi < flatLines.length; pi++) {
        var pl = flatLines[pi].text;
        if (isPageBreakLine(pl)) {
          if (blocks.length && blocks[blocks.length - 1].type !== 'pagebreak') blocks.push({ type: 'pagebreak' });
        } else if (isExplicitHeading(pl) || isAllCapsHeading(pl) || /^#{1,4}\s+/.test(pl)) {
          blocks.push({ type: 'heading', text: pl.replace(/^#{1,4}\s+/, '').trim() });
        } else if (isStageDirection(pl) && flatLines.length > 1) {
          blocks.push({ type: 'stage', text: pl });
        } else if (isProseLineContinuation(pl) || pi === 0 || flatLines.length > 1) {
          blocks.push({ type: 'para', text: pl });
        }
      }
    }

    // Remove trailing pagebreaks
    while (blocks.length && blocks[blocks.length - 1].type === 'pagebreak') blocks.pop();

    // Step 4: Determine title, author, genre, cover, effect
    var finalTitle = cleanTextLine(input.title || '') || detectedTitle;
    if (!finalTitle) {
      var firstH = blocks.find(function (b) { return b.type === 'heading' && b.text.length <= 80; });
      if (firstH) {
        finalTitle = firstH.text;
        blocks = blocks.filter(function (b) { return b !== firstH; });
      } else {
        var firstContent = blocks.find(function (b) { return b.type !== 'pagebreak' && b.text; });
        if (firstContent) {
          var firstLine = firstContent.text.split('\n')[0].trim();
          finalTitle = firstLine.length > 48 ? (firstLine.slice(0, 48).replace(/\s+\S*$/, '') || firstLine.slice(0, 48)) : firstLine;
        } else {
          finalTitle = 'Tác phẩm chưa đặt tên';
        }
      }
    }
    var finalAuthor = cleanTextLine(input.authorName || '') || detectedAuthor || cleanTextLine(input.defaultAuthor || '') || 'Tác giả';
    var finalGenre = (input.genre && GENRES.indexOf(input.genre) >= 0) ? input.genre : detectGenre(blocks, finalTitle, detectedGenre);

    // Step 5: Promote first suitable prose paragraph to dropcap (never quote/dash/poem/short line)
    if (finalGenre !== 'Thơ' && finalGenre !== 'Kịch ngắn') {
      for (var di = 0; di < blocks.length; di++) {
        var db = blocks[di];
        if (db.type === 'para' && db.text.length >= 65 && !isOpeningQuoteOrDash(db.text)) {
          db.type = 'dropcap';
          break;
        }
        if (db.type === 'poem' || db.type === 'dialogue') break;
      }
    }

    var look = pickCoverAndEffect(finalTitle, finalGenre, blocks);
    var wc = countWords(blocks);
    var stats = { headings: 0, paras: 0, poems: 0, dialogues: 0, stages: 0, pagebreaks: 0 };
    for (var st = 0; st < blocks.length; st++) {
      var bt = blocks[st].type;
      if (bt === 'heading') stats.headings++;
      else if (bt === 'para' || bt === 'dropcap') stats.paras++;
      else if (bt === 'poem') stats.poems++;
      else if (bt === 'dialogue') stats.dialogues++;
      else if (bt === 'stage') stats.stages++;
      else if (bt === 'pagebreak') stats.pagebreaks++;
    }

    return {
      title: finalTitle.slice(0, 140),
      authorName: finalAuthor.slice(0, 80),
      genre: finalGenre,
      synopsis: buildSynopsis(blocks, finalTitle),
      coverTemplate: look.coverTemplate,
      effect: look.effect,
      blocks: blocks,
      wordCount: wc,
      mins: Math.max(1, Math.round(wc / 190)),
      stats: stats
    };
  }

  /* ======================================================================
   * Pure JS .docx Reader (zero dependencies, uses browser DecompressionStream
   * + DOMParser). Extracts word/document.xml -> structured HTML for parser.
   * ====================================================================== */
  async function extractDocxXml(arrayBuffer) {
    var view = new DataView(arrayBuffer);
    var bytes = new Uint8Array(arrayBuffer);
    if (bytes.length < 22 || view.getUint32(0, true) !== 0x04034b50) {
      throw new Error('Tệp không phải định dạng .docx hợp lệ (hãy lưu từ Word dưới dạng .docx).');
    }
    // Locate End of Central Directory (EOCD) record
    var eocdOffset = -1;
    var minOff = Math.max(0, bytes.length - 65557);
    for (var i = bytes.length - 22; i >= minOff; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset < 0) throw new Error('Cấu trúc tệp .docx bị lỗi hoặc chưa tải xong.');

    var totalEntries = view.getUint16(eocdOffset + 10, true);
    var cdOffset = view.getUint32(eocdOffset + 16, true);
    var decoder = new TextDecoder('utf-8');
    var ptr = cdOffset;

    for (var e = 0; e < totalEntries; e++) {
      if (ptr + 46 > bytes.length || view.getUint32(ptr, true) !== 0x02014b50) break;
      var method = view.getUint16(ptr + 10, true);
      var compSize = view.getUint32(ptr + 20, true);
      var nameLen = view.getUint16(ptr + 28, true);
      var extraLen = view.getUint16(ptr + 30, true);
      var commentLen = view.getUint16(ptr + 32, true);
      var localOff = view.getUint32(ptr + 42, true);
      var name = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;

      if (name === 'word/document.xml') {
        if (localOff + 30 > bytes.length || view.getUint32(localOff, true) !== 0x04034b50) {
          throw new Error('Không đọc được nội dung word/document.xml trong tệp .docx.');
        }
        var lNameLen = view.getUint16(localOff + 26, true);
        var lExtraLen = view.getUint16(localOff + 28, true);
        var dataStart = localOff + 30 + lNameLen + lExtraLen;
        if (dataStart + compSize > bytes.length) {
          throw new Error('Tệp .docx bị cắt cụt hoặc hỏng cấu trúc dữ liệu nén.');
        }
        var MAX_XML_BYTES = 5 * 1024 * 1024;
        var compData = bytes.subarray(dataStart, dataStart + compSize);
        if (method === 0) {
          if (compData.length > MAX_XML_BYTES) {
            throw new Error('Tài liệu .docx quá lớn để mở trực tiếp (vượt 5 MB nội dung văn bản).');
          }
          return decoder.decode(compData);
        }
        if (method === 8) {
          if (typeof DecompressionStream === 'undefined') {
            throw new Error('Trình duyệt của bạn chưa hỗ trợ đọc trực tiếp tệp .docx. Bạn có thể copy nội dung trong Word rồi dán thẳng vào ô bên dưới nhé!');
          }
          var ds = new DecompressionStream('deflate-raw');
          var reader = new Blob([compData]).stream().pipeThrough(ds).getReader();
          var chunks = [];
          var totalOut = 0;
          while (true) {
            var step = await reader.read();
            if (step.done) break;
            totalOut += step.value.byteLength;
            if (totalOut > MAX_XML_BYTES) {
              try { await reader.cancel(); } catch (err) {}
              throw new Error('Nội dung giải nén của tệp .docx vượt quá giới hạn an toàn (5 MB). Hãy copy riêng phần chữ dán trực tiếp nhé.');
            }
            chunks.push(step.value);
          }
          var merged = new Uint8Array(totalOut);
          var pos = 0;
          for (var ci = 0; ci < chunks.length; ci++) {
            merged.set(chunks[ci], pos);
            pos += chunks[ci].byteLength;
          }
          return decoder.decode(merged);
        }
        throw new Error('Kiểu nén trong tệp .docx chưa được hỗ trợ. Hãy copy nội dung từ Word và dán trực tiếp nhé.');
      }
    }
    throw new Error('Không tìm thấy nội dung văn bản trong tệp .docx này.');
  }

  function docxXmlToHtml(xmlText) {
    if (typeof DOMParser === 'undefined') {
      throw new Error('Môi trường hiện tại không có DOMParser để đọc XML .docx.');
    }
    var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) {
      throw new Error('Nội dung XML trong tệp .docx bị lỗi định dạng.');
    }
    var escHtml = function (s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };
    var rawParagraphs = doc.getElementsByTagName('w:p');
    if (!rawParagraphs.length) rawParagraphs = doc.getElementsByTagNameNS('*', 'p');
    // Skip nested paragraphs inside textboxes to avoid duplicated text
    var paragraphs = [];
    for (var pi = 0; pi < rawParagraphs.length && paragraphs.length < 2500; pi++) {
      var cand = rawParagraphs[pi];
      var par = cand.parentNode;
      var inTextbox = false;
      while (par && par.nodeType === 1) {
        var pln = (par.localName || par.nodeName || '').replace(/^w:/, '');
        if (pln === 'txbxContent') { inTextbox = true; break; }
        par = par.parentNode;
      }
      if (!inTextbox) paragraphs.push(cand);
    }
    var htmlParts = [];

    for (var i = 0; i < paragraphs.length; i++) {
      var p = paragraphs[i];
      var pPr = p.getElementsByTagName('w:pPr')[0] || p.getElementsByTagNameNS('*', 'pPr')[0];
      var pStyle = '';
      var isCenter = false;
      var hasPageBreakBefore = false;
      if (pPr) {
        var stEl = pPr.getElementsByTagName('w:pStyle')[0] || pPr.getElementsByTagNameNS('*', 'pStyle')[0];
        if (stEl) pStyle = stEl.getAttribute('w:val') || stEl.getAttribute('val') || '';
        var jcEl = pPr.getElementsByTagName('w:jc')[0] || pPr.getElementsByTagNameNS('*', 'jc')[0];
        if (jcEl) isCenter = /^(center|both)$/i.test(jcEl.getAttribute('w:val') || '') && /center/i.test(jcEl.getAttribute('w:val') || '');
        var pbEl = pPr.getElementsByTagName('w:pageBreakBefore')[0] || pPr.getElementsByTagNameNS('*', 'pageBreakBefore')[0];
        if (pbEl) hasPageBreakBefore = true;
      }

      var hasBreakInRun = false;
      var allBold = true;
      var hasText = false;
      var segs = [];

      var runs = p.childNodes;
      for (var r = 0; r < runs.length; r++) {
        var node = runs[r];
        if (node.nodeType !== 1) continue;
        var ln = (node.localName || node.nodeName || '').replace(/^w:/, '');
        if (ln !== 'r' && ln !== 'hyperlink') continue;
        var innerRuns = ln === 'r' ? [node] : node.getElementsByTagName('w:r');
        if (ln === 'hyperlink' && !innerRuns.length) innerRuns = node.getElementsByTagNameNS('*', 'r');
        for (var ir = 0; ir < innerRuns.length; ir++) {
          var rn = innerRuns[ir];
          var rPr = rn.getElementsByTagName('w:rPr')[0] || rn.getElementsByTagNameNS('*', 'rPr')[0];
          var isBold = !!(rPr && (rPr.getElementsByTagName('w:b')[0] || rPr.getElementsByTagNameNS('*', 'b')[0]));
          if (isBold && rPr) {
            var bEl = rPr.getElementsByTagName('w:b')[0] || rPr.getElementsByTagNameNS('*', 'b')[0];
            if (bEl && /^(0|false)$/i.test(bEl.getAttribute('w:val') || '')) isBold = false;
          }
          for (var c = 0; c < rn.childNodes.length; c++) {
            var ch = rn.childNodes[c];
            if (ch.nodeType !== 1) continue;
            var cln = (ch.localName || ch.nodeName || '').replace(/^w:/, '');
            if (cln === 't') {
              var tv = ch.textContent || '';
              if (tv.trim()) {
                hasText = true;
                if (!isBold) allBold = false;
              }
              segs.push(escHtml(tv));
            } else if (cln === 'tab') {
              segs.push(' ');
            } else if (cln === 'br' || cln === 'cr') {
              var bt = ch.getAttribute('w:type') || '';
              if (bt === 'page') hasBreakInRun = true;
              else segs.push('<br>');
            }
          }
        }
      }

      if (hasPageBreakBefore || hasBreakInRun) htmlParts.push('<hr>');
      var content = segs.join('');
      if (!hasText) { htmlParts.push('<p></p>'); continue; }

      var isHeading = /^heading\s*[1-4]?$|^title$/i.test(pStyle);
      var styleAttrs = [];
      if (isCenter) styleAttrs.push('text-align:center');
      if (allBold) styleAttrs.push('font-weight:bold');
      var attrStr = styleAttrs.length ? ' style="' + styleAttrs.join(';') + '"' : '';
      if (isHeading) {
        var lvl = /^title$/i.test(pStyle) ? '1' : (pStyle.replace(/\D/g, '') || '2');
        htmlParts.push('<h' + lvl + attrStr + '>' + content + '</h' + lvl + '>');
      } else {
        htmlParts.push('<p' + attrStr + '>' + content + '</p>');
      }
    }
    return htmlParts.join('\n');
  }

  async function readDocxFile(file) {
    if (!file) throw new Error('Chưa chọn tệp nào.');
    var name = (file.name || '').toLowerCase();
    if (name.endsWith('.txt') || name.endsWith('.md')) {
      if (file.size > 2 * 1024 * 1024) {
        throw new Error('Tệp văn bản quá lớn (trên 2 MB). Bạn hãy chia nhỏ hoặc copy phần cần tạo sách nhé.');
      }
      var text = await file.text();
      return { text: text, html: '' };
    }
    if (name.endsWith('.doc') && !name.endsWith('.docx')) {
      throw new Error('Định dạng .doc cũ chưa đọc trực tiếp được. Bạn hãy mở trong Word → Save As .docx, hoặc copy toàn bộ dán vào ô văn bản nhé!');
    }
    if (!name.endsWith('.docx')) {
      throw new Error('Vui lòng chọn tệp .docx, .txt hoặc .md.');
    }
    var maxBytes = 8 * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error('Tệp hơi lớn (trên 8 MB). Bạn hãy copy riêng phần chữ dán trực tiếp vào ô văn bản nhé.');
    }
    var buf = await file.arrayBuffer();
    var xml = await extractDocxXml(buf);
    var html = docxXmlToHtml(xml);
    return { text: '', html: html };
  }

  return {
    GENRES: GENRES,
    COVERS: COVERS,
    EFFECTS: EFFECTS,
    parseWordToBook: parseWordToBook,
    htmlToItems: htmlToItems,
    plainToItems: plainToItems,
    docxXmlToHtml: docxXmlToHtml,
    readDocxFile: readDocxFile,
    countWords: countWords,
    slugify: slugify,
    fold: fold
  };
});
