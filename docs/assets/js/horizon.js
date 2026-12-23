(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'horizon-theme';
  var LANG_KEY = 'horizon-lang';

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function storageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* noop */ }
  }

  /** Determine score tier from numeric value (0-10) */
  function getScoreTier(score) {
    if (score >= 9) return 'critical';
    if (score >= 7) return 'good';
    if (score >= 5) return 'mid';
    return 'low';
  }

  /** Replace ⭐️ N/10 with a colored tiered badge safely using text nodes */
  function processScoreBadges() {
    var scoreRe = /⭐️\s*(\d+(?:\.\d+)?)\/10/g;
    var container = document.querySelector('.article-body') || document.querySelector('.main-content');
    if (!container) return;

    var targets = container.querySelectorAll('h2, h3, li, p');
    targets.forEach(function (el) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var textNodes = [];
      var node;
      while ((node = walker.nextNode())) {
        if (scoreRe.test(node.nodeValue)) {
          textNodes.push(node);
        }
        scoreRe.lastIndex = 0;
      }

      textNodes.forEach(function (textNode) {
        var text = textNode.nodeValue;
        var frag = document.createDocumentFragment();
        var lastIndex = 0;
        var match;
        scoreRe.lastIndex = 0;
        while ((match = scoreRe.exec(text)) !== null) {
          if (match.index > lastIndex) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
          }
          var badge = document.createElement('span');
          var val = parseFloat(match[1]);
          badge.className = 'score-badge';
          badge.setAttribute('data-tier', getScoreTier(val));
          badge.textContent = '★ ' + match[1] + '/10';
          frag.appendChild(badge);
          lastIndex = scoreRe.lastIndex;
        }
        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        textNode.parentNode.replaceChild(frag, textNode);
      });
    });
  }

  /** Add semantic classes to tag lines and source metadata lines */
  function markSemanticElements() {
    var container = document.querySelector('.article-body') || document.querySelector('.main-content');
    if (!container) return;

    var paragraphs = container.querySelectorAll('p');
    paragraphs.forEach(function (p) {
      var text = p.textContent.trim();

      // Tag line: starts with Tags: or 标签:
      if (/^(Tags|标签)\s*[:：]/.test(text)) {
        p.classList.add('tag-line');
        // Strip pure comma/colon separator text nodes so pills lay out cleanly with flex gap
        var children = Array.prototype.slice.call(p.childNodes);
        children.forEach(function (child) {
          if (child.nodeType === Node.TEXT_NODE) {
            var trimmed = child.nodeValue.trim();
            if (/^[,，:：、\s]+$/.test(trimmed)) {
              child.nodeValue = '';
            }
          }
        });
        return;
      }

      // Source line: pattern like "rss · Site · Date"
      var srcMatch = text.match(/^(rss|reddit|github|hackernews|hn|telegram)\s*·\s*(.+)$/i);
      if (srcMatch) {
        p.classList.add('source-line');
        var sourceKey = srcMatch[1].toLowerCase();
        p.setAttribute('data-source', sourceKey);
        p.textContent = '';
        var chip = document.createElement('span');
        chip.className = 'source-chip';
        chip.textContent = sourceKey;
        p.appendChild(chip);
        p.appendChild(document.createTextNode(srcMatch[2]));
      }
    });
  }

  /** Estimate reading time and render in meta bar */
  function renderReadingTime() {
    var el = document.getElementById('reading-time');
    var body = document.getElementById('article-body');
    if (!el || !body) return;

    var text = (body.textContent || '').trim();
    if (!text) return;

    var cjkCount = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    var wordCount = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/\S+/g) || []).length;
    var minutes = Math.max(1, Math.round(cjkCount / 360 + wordCount / 220));
    el.setAttribute('data-zh', '约 ' + minutes + ' 分钟阅读');
    el.setAttribute('data-en', minutes + ' min read');
    el.textContent = root.getAttribute('data-lang') === 'en'
      ? minutes + ' min read'
      : '约 ' + minutes + ' 分钟阅读';
    el.hidden = false;
  }

  /** Update UI chrome strings for current language */
  function applyLangChrome(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    var nodes = document.querySelectorAll('[data-zh][data-en]');
    nodes.forEach(function (el) {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
    });

    var rssLink = document.getElementById('nav-rss-link');
    if (rssLink) {
      var target = lang === 'en' ? rssLink.getAttribute('data-href-en') : rssLink.getAttribute('data-href-zh');
      if (target) rssLink.setAttribute('href', target);
      rssLink.setAttribute('title', lang === 'en' ? 'RSS Feed (English)' : 'RSS 订阅（中文）');
    }

    var buttons = document.querySelectorAll('.lang-btn[data-set-lang]');
    buttons.forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var zhSection = document.getElementById('lang-zh');
    var enSection = document.getElementById('lang-en');
    if (zhSection && enSection) {
      zhSection.classList.toggle('hidden', lang === 'en');
      enSection.classList.toggle('hidden', lang !== 'en');
    }
  }

  /** Redirect post page to its sibling language edition when available */
  function switchArticleLang(lang) {
    var path = window.location.pathname;
    var hash = window.location.hash || '';
    var params = new URLSearchParams(window.location.search || '');
    params.delete('lang');
    var query = params.toString();
    var search = query ? '?' + query : '';
    var target = null;

    if (lang === 'en') {
      if (/-zh\.html$/.test(path)) {
        target = path.replace(/-zh\.html$/, '-en.html');
      } else if (/-zh\/?$/.test(path)) {
        target = path.replace(/-zh(\/?)$/, '-en$1');
      }
    } else if (lang === 'zh') {
      if (/-en\.html$/.test(path)) {
        target = path.replace(/-en\.html$/, '-zh.html');
      } else if (/-en\/?$/.test(path)) {
        target = path.replace(/-en(\/?)$/, '-zh$1');
      }
    }

    if (target && target !== path) {
      window.location.href = target + search + hash;
      return true;
    }
    return false;
  }

  /** Remove the lang query param from the current URL without reloading */
  function removeLangQueryParam() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      if (!params.has('lang')) return;
      params.delete('lang');
      var query = params.toString();
      var nextUrl = window.location.pathname + (query ? '?' + query : '') + (window.location.hash || '');
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch (e) { /* noop */ }
  }

  /** Set up bilingual language switcher */
  function setupLanguageToggle() {
    var currentLang = root.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
    applyLangChrome(currentLang);

    var buttons = document.querySelectorAll('.lang-btn[data-set-lang]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-set-lang') === 'en' ? 'en' : 'zh';
        storageSet(LANG_KEY, lang);
        var zhSection = document.getElementById('lang-zh');
        var enSection = document.getElementById('lang-en');
        if (zhSection && enSection) {
          applyLangChrome(lang);
          removeLangQueryParam();
        } else if (switchArticleLang(lang)) {
          return;
        } else {
          applyLangChrome(lang);
          removeLangQueryParam();
        }
      });
    });
  }

  /** Set up light/dark theme switcher */
  function setupThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function updateLabel(theme) {
      if (!btn) return;
      var label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }

    updateLabel(root.getAttribute('data-theme') || 'light');

    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        storageSet(THEME_KEY, next);
        updateLabel(next);
      });
    }

    if (media) {
      var onChange = function (e) {
        var saved = storageGet(THEME_KEY);
        if (saved === 'dark' || saved === 'light') return;
        var next = e.matches ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        updateLabel(next);
      };
      if (media.addEventListener) {
        media.addEventListener('change', onChange);
      } else if (media.addListener) {
        media.addListener(onChange);
      }
    }
  }

  /** Set up mobile navigation toggle */
  function setupMobileMenu() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /** Generate unique slug ID for headings lacking an id */
  function slugify(text, usedIds) {
    var base = text
      .toLowerCase()
      .replace(/★\s*\d+(?:\.\d+)?\/10/g, '')
      .replace(/[^\w\u4e00-\u9fff\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 64) || 'section';
    var id = base;
    var i = 2;
    while (usedIds[id] || document.getElementById(id)) {
      id = base + '-' + i;
      i += 1;
    }
    usedIds[id] = true;
    return id;
  }

  /** Build right sticky TOC (desktop) and collapsible TOC (mobile) with scroll-spy */
  function setupTableOfContents() {
    var body = document.getElementById('article-body');
    var shell = document.getElementById('doc-shell');
    var rail = document.getElementById('toc-rail');
    var desktopList = document.getElementById('toc-desktop-list');
    var mobileDetails = document.getElementById('toc-mobile');
    var mobileList = document.getElementById('toc-mobile-list');
    var mobileCount = document.getElementById('toc-mobile-count');
    if (!body || !shell || !rail || !desktopList || !mobileDetails || !mobileList) return;

    var headings = Array.prototype.slice.call(body.querySelectorAll('h2, h3'));
    if (headings.length < 2) return;

    var usedIds = {};
    var items = [];

    headings.forEach(function (heading) {
      // Reuse preceding <a id="..."> or <p><a id="..."></a></p> anchor if present
      var prev = heading.previousElementSibling;
      var id = heading.id;
      if (!id && prev && prev.tagName === 'A' && prev.id) {
        id = prev.id;
      } else if (!id && prev && prev.tagName === 'P' && prev.children.length === 1 &&
                 prev.children[0].tagName === 'A' && prev.children[0].id &&
                 !(prev.textContent || '').trim()) {
        id = prev.children[0].id;
      } else if (!id) {
        id = slugify(heading.textContent || '', usedIds);
        heading.id = id;
      }
      usedIds[id] = true;

      // Strip score badge text for cleaner TOC label
      var clone = heading.cloneNode(true);
      clone.querySelectorAll('.score-badge').forEach(function (b) { b.remove(); });
      var label = (clone.textContent || '').replace(/\s+/g, ' ').trim();
      if (!label) return;

      items.push({ id: id, label: label, level: heading.tagName === 'H3' ? 3 : 2, el: heading });
    });

    if (items.length < 2) return;

    function buildList() {
      var ul = document.createElement('ul');
      ul.className = 'toc-list';
      items.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'toc-item toc-item-h' + item.level;
        var a = document.createElement('a');
        a.className = 'toc-link';
        a.href = '#' + item.id;
        a.textContent = item.label;
        a.setAttribute('data-toc-id', item.id);
        li.appendChild(a);
        ul.appendChild(li);
      });
      return ul;
    }

    desktopList.appendChild(buildList());
    mobileList.appendChild(buildList());
    if (mobileCount) mobileCount.textContent = items.length;

    mobileList.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mobileDetails.removeAttribute('open');
      }
    });

    rail.hidden = false;
    mobileDetails.hidden = false;
    shell.classList.add('has-toc');

    var desktopLinks = desktopList.querySelectorAll('.toc-link');
    var mobileLinks = mobileList.querySelectorAll('.toc-link');

    function setActive(id) {
      [desktopLinks, mobileLinks].forEach(function (list) {
        list.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('data-toc-id') === id);
        });
      });
    }

    setActive(items[0].id);

    // Scroll-spy using scroll listener (reliable for both <a id> and heading targets)
    var ticking = false;
    function updateActiveOnScroll() {
      var offset = 110;
      var activeId = items[0].id;
      for (var i = 0; i < items.length; i += 1) {
        var rect = items[i].el.getBoundingClientRect();
        if (rect.top <= offset) {
          activeId = items[i].id;
        } else {
          break;
        }
      }
      setActive(activeId);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveOnScroll);
        ticking = true;
      }
    }, { passive: true });
  }

  /** Wrap tables in horizontal scroll container and add copy button to code blocks */
  function enhanceArticleBlocks() {
    var body = document.getElementById('article-body');
    if (!body) return;

    body.querySelectorAll('table').forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains('table-scroll')) return;
      var wrapper = document.createElement('div');
      wrapper.className = 'table-scroll';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    body.querySelectorAll('pre').forEach(function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains('code-block-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code');
      btn.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = code ? code.textContent : pre.textContent;
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          btn.textContent = 'N/A';
          return;
        }
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.textContent = 'Copy';
            btn.classList.remove('is-copied');
          }, 1500);
        }, function () {
          btn.textContent = 'Error';
        });
      });
      wrap.appendChild(btn);
    });
  }

  /** Wire up real-time archive search and quick keyword chips on home page */
  function setupArchiveFilters() {
    var sections = document.querySelectorAll('[data-archive-section]');
    sections.forEach(function (section) {
      var input = section.querySelector('[data-archive-search]');
      var clearBtn = section.querySelector('[data-search-clear]');
      var chips = section.querySelectorAll('[data-filter-chip]');
      var cards = Array.prototype.slice.call(section.querySelectorAll('[data-archive-card]'));
      var countEl = section.querySelector('[data-archive-count]');
      var emptyEl = section.querySelector('[data-archive-empty]');
      if (!input || cards.length === 0) return;

      var total = countEl ? parseInt(countEl.getAttribute('data-total') || String(cards.length), 10) : cards.length;
      var isEn = Boolean(section.closest('#lang-en'));

      function applyFilter() {
        var query = (input.value || '').trim().toLowerCase();
        var visible = 0;

        cards.forEach(function (card) {
          var haystack = (card.getAttribute('data-search') || '').toLowerCase();
          var matched = !query || haystack.indexOf(query) !== -1;
          card.hidden = !matched;
          if (matched) visible += 1;
        });

        if (clearBtn) clearBtn.hidden = !query;
        if (emptyEl) emptyEl.hidden = visible > 0;

        if (countEl) {
          if (!query) {
            countEl.textContent = isEn
              ? (total + (total === 1 ? ' issue' : ' issues'))
              : ('共 ' + total + ' 期');
          } else {
            countEl.textContent = isEn
              ? ('Showing ' + visible + ' / ' + cards.length)
              : ('显示 ' + visible + ' / ' + cards.length + ' 期');
          }
        }

        chips.forEach(function (chip) {
          var chipVal = (chip.getAttribute('data-filter-chip') || '').toLowerCase();
          chip.classList.toggle('is-active', chipVal === query);
        });
      }

      input.addEventListener('input', applyFilter);

      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          input.value = '';
          applyFilter();
          input.focus();
        });
      }

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          input.value = chip.getAttribute('data-filter-chip') || '';
          applyFilter();
        });
      });
    });
  }

  /** Show floating back-to-top button on scroll */
  function setupBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    function updateVisibility() {
      btn.hidden = window.scrollY < 320;
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    btn.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupThemeToggle();
    setupLanguageToggle();
    setupMobileMenu();
    processScoreBadges();
    markSemanticElements();
    renderReadingTime();
    enhanceArticleBlocks();
    setupTableOfContents();
    setupArchiveFilters();
    setupBackToTop();
  });
})();
