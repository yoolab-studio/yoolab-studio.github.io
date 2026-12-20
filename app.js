/* YOOLAB STUDIO portfolio renderer (v2.1, Korean-first, copy-first cards: copy above image, footer below).
   All content comes from ./data/portfolio.json — edit that file to add or replace items.
   DOM is built with createElement + textContent only (no HTML injection). */

(function () {
  'use strict';

  var DATA_URL = './data/portfolio.json';
  var STATUS_FALLBACK = {
    live: '판매 중',
    free: '무료',
    'in-review': '심사 중',
    prototype: '프로토타입',
    approved: '승인',
    internal: '스튜디오 시스템',
    contact: '이메일 문의'
  };
  var state = { active: 'all', sections: [] };

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function safeUrl(value) {
    if (typeof value !== 'string') return null;
    var url = value.trim();
    if (!url) return null;
    if (/^https?:\/\//i.test(url) || /^mailto:/i.test(url)) return url;
    return null;
  }

  function safeAsset(value) {
    if (typeof value !== 'string') return null;
    var path = value.trim();
    if (!/^\.\/assets\/[A-Za-z0-9._\-\/]+$/.test(path)) return null;
    if (path.indexOf('..') !== -1) return null;
    return path;
  }

  function slug(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setMetaText(key, value) {
    if (value === undefined || value === null) return;
    $$('[data-meta="' + key + '"]').forEach(function (node) { node.textContent = String(value); });
  }

  function renderMeta(meta) {
    if (!meta) return;
    if (meta.pageTitle) document.title = meta.pageTitle;
    ['name', 'eyebrow', 'tagline', 'description', 'copyright', 'updated', 'footNote'].forEach(function (key) {
      setMetaText(key, meta[key]);
    });
    if (meta.cta) {
      setMetaText('ctaPrimary', meta.cta.primary);
      setMetaText('ctaSecondary', meta.cta.secondary);
    }
    if (typeof meta.email === 'string' && meta.email.trim()) {
      var email = meta.email.trim();
      var mailto = 'mailto:' + email;
      var ctaEmail = document.getElementById('cta-email');
      if (ctaEmail) ctaEmail.setAttribute('href', mailto);
      var footEmail = document.getElementById('footer-email');
      if (footEmail) {
        footEmail.setAttribute('href', mailto);
        footEmail.textContent = email;
      }
    }
  }

  function renderTabs(sections) {
    var tabs = document.getElementById('tabs');
    if (!tabs) return;
    tabs.replaceChildren();

    function makeTab(id, label, pressed) {
      var btn = el('button', 'tab');
      btn.type = 'button';
      btn.setAttribute('data-filter', id);
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      btn.appendChild(el('span', 'tab-label', label));
      return btn;
    }

    var all = makeTab('all', '전체', true);
    all.addEventListener('click', function () { setFilter('all', false); });
    tabs.appendChild(all);

    sections.forEach(function (section) {
      var btn = makeTab(section.id, section.tabLabel || section.title || section.id, false);
      btn.setAttribute('aria-controls', section.id);
      btn.addEventListener('click', function () { setFilter(section.id, false); });
      tabs.appendChild(btn);
    });
  }

  function renderItem(section, item) {
    var li = el('li');
    var statusClass = slug(item.status || '');
    var card = el('article', 'card' + (item.featured ? ' is-featured' : ''));
    if (item.id) card.setAttribute('data-item-id', slug(item.id));
    if (statusClass) card.setAttribute('data-status', statusClass);

    var titleId = 'item-' + slug(section.id) + '-' + slug(item.id || item.title || 'item');
    card.setAttribute('aria-labelledby', titleId);

    // 1) Top copy: badge · title · description · price/meta (read first on mobile)
    var body = el('div', 'card-body');

    var top = el('div', 'card-top');
    if (item.tag) top.appendChild(el('span', 'chip', item.tag));
    var statusText = item.statusLabel || STATUS_FALLBACK[item.status] || item.status;
    if (statusText) top.appendChild(el('span', 'status' + (statusClass ? ' status-' + statusClass : ''), statusText));
    body.appendChild(top);

    var title = el('h3', 'card-title', item.title || '');
    title.id = titleId;
    body.appendChild(title);

    if (item.description) body.appendChild(el('p', 'card-desc', item.description));

    if (item.price || item.meta) {
      var metaRow = el('p', 'card-meta');
      if (item.price) metaRow.appendChild(el('span', 'price', item.price));
      if (item.meta) metaRow.appendChild(el('span', 'meta-text', item.meta));
      body.appendChild(metaRow);
    }

    card.appendChild(body);

    // 2) Middle: full-width product image directly under the Korean title and copy
    var imagePath = safeAsset(item.image);
    if (imagePath) {
      var is43 = item.aspect === '4/3';
      var media = el('div', 'card-media' + (is43 ? ' is-4x3' : ''));
      var img = el('img');
      img.setAttribute('src', imagePath);
      img.setAttribute('alt', item.alt || item.title || '');
      img.setAttribute('width', '1600');
      img.setAttribute('height', is43 ? '1200' : '1000');
      media.appendChild(img);
      card.appendChild(media);
    }

    // 3) Bottom: link · updated date
    var url = safeUrl(item.url);
    var showFoot = !!(url || item.updated || item.status === 'in-review');
    if (showFoot) {
      var foot = el('div', 'card-foot');
      if (url) {
        var isHttp = /^https?:\/\//i.test(url);
        var link = el('a', 'card-link');
        link.setAttribute('href', url);
        link.appendChild(el('span', 'link-text', item.linkLabel || '열어 보기'));
        var arrow = el('span', 'arrow', isHttp ? '\u2197' : '\u2192');
        arrow.setAttribute('aria-hidden', 'true');
        link.appendChild(arrow);
        if (isHttp) {
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener');
        }
        foot.appendChild(link);
      } else if (item.status === 'in-review') {
        foot.appendChild(el('span', 'card-pending', '승인 후 링크 공개'));
      }
      if (item.updated) foot.appendChild(el('span', 'card-updated', item.updated + ' 업데이트'));
      card.appendChild(foot);
    }

    li.appendChild(card);
    return li;
  }

  function renderSections(sections) {
    var container = document.getElementById('sections');
    if (!container) return;
    container.replaceChildren();

    sections.forEach(function (section) {
      var sec = el('section', 'section');
      sec.id = section.id;
      sec.setAttribute('data-section-id', section.id);
      sec.setAttribute('aria-labelledby', section.id + '-title');

      var head = el('header', 'section-head');
      if (section.index) head.appendChild(el('p', 'section-index', section.index));

      var h2 = el('h2', 'section-title', section.title || '');
      h2.id = section.id + '-title';
      head.appendChild(h2);
      if (section.lead) head.appendChild(el('p', 'section-lead', section.lead));
      sec.appendChild(head);

      var list = el('ul', 'grid');
      list.setAttribute('role', 'list');
      (section.items || []).forEach(function (item) {
        list.appendChild(renderItem(section, item));
      });
      sec.appendChild(list);
      container.appendChild(sec);
    });
  }

  function setFilter(id, shouldScroll) {
    var sections = $$('#sections .section');
    var exists = sections.some(function (sec) { return sec.id === id; });
    var target = exists ? id : 'all';
    state.active = target;

    $$('#tabs .tab').forEach(function (tab) {
      tab.setAttribute('aria-pressed', tab.getAttribute('data-filter') === target ? 'true' : 'false');
    });

    var hero = document.getElementById('hero');
    if (hero) hero.hidden = target !== 'all';
    sections.forEach(function (sec) {
      sec.hidden = target !== 'all' && sec.id !== target;
    });

    var container = document.getElementById('sections');
    if (container) container.classList.toggle('is-filtered', target !== 'all');

    if (shouldScroll !== false) window.scrollTo(0, 0);

    var activeTab = $('#tabs .tab[aria-pressed="true"]');
    if (activeTab && activeTab.scrollIntoView) {
      activeTab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function init() {
    var status = document.getElementById('app-status');
    fetch(DATA_URL, { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.sections)) throw new Error('Invalid portfolio data');
        state.sections = data.sections;
        renderMeta(data.meta || {});
        renderTabs(state.sections);
        renderSections(state.sections);

        if (status) {
          status.hidden = true;
          status.textContent = '';
        }

        var hash = (window.location.hash || '').replace(/^#/, '');
        if (hash && state.sections.some(function (sec) { return sec.id === hash; })) {
          setFilter(hash, false);
        }

        var brand = document.getElementById('brand-home');
        if (brand) {
          brand.addEventListener('click', function (event) {
            var hero = document.getElementById('hero');
            if (hero && hero.hidden) {
              event.preventDefault();
              setFilter('all', false);
              window.scrollTo(0, 0);
            }
          });
        }

        document.documentElement.setAttribute('data-portfolio-ready', 'true');
      })
      .catch(function (error) {
        if (status) {
          status.textContent = '포트폴리오를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.';
          status.setAttribute('data-error', 'true');
        }
        if (window.console && console.error) console.error('Portfolio load failed:', error);
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
