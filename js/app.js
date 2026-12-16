(function () {
  'use strict';

  var MS = window.MedScores;
  var NotesData = window.MedNotesData || {};

  var state = {
    news2Scale: 1,
    news2O2: 'air',
    news2Mode: 'buttons',
    mews2O2: 'air',
    mews2Mode: 'buttons',
    sofaUnit: 'mg',
    sofa2Unit: 'mg',
    sofa2RespMetric: 'pf',
    roxHours: '2',
    abgChronic: 'acute'
  };

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove('show');
    }, 2200);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Đã copy nhanh!');
    } catch (e) {
      showToast('Không thể copy tự động, hãy bôi đen và copy.');
    }
    document.body.removeChild(ta);
  }

  function setSubscorePill(el, score, suffix) {
    if (!el) return;
    el.textContent = score + (suffix || ' đ');
    el.className = 'subscore-pill s-' + Math.min(4, Math.max(0, score));
  }

  function setRiskUI(cardEl, badgeEl, riskLevel, riskLabel) {
    if (cardEl) {
      cardEl.classList.remove('border-low', 'border-lowmed', 'border-med', 'border-high');
      cardEl.classList.add('border-' + riskLevel);
    }
    if (badgeEl) {
      badgeEl.className = 'risk-badge risk-' + riskLevel;
      badgeEl.textContent = riskLabel;
    }
  }

  function makeChip(text, type) {
    var span = document.createElement('span');
    span.className = 'chip' + (type ? ' chip-' + type : '');
    span.textContent = text;
    return span;
  }

  function setSegmentedActive(container, attr, value) {
    if (!container) return;
    var btns = container.querySelectorAll('.seg-btn');
    btns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute(attr) === String(value));
    });
  }

  /* ==================== TAB NAVIGATION ==================== */
  function initTabs() {
    var tabs = document.querySelectorAll('.nav-tab');
    var panels = document.querySelectorAll('.module-panel');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.id === 'panel-' + target);
        });
        if (tab.scrollIntoView) {
          tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    });
  }

  /* ==================== THEME & REFERENCE SECTIONS ==================== */
  function initTheme() {
    var saved = localStorage.getItem('medscore_theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      $('themeIcon').textContent = '☀️';
    }
    $('themeToggle').addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        $('themeIcon').textContent = '🌙';
        localStorage.setItem('medscore_theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        $('themeIcon').textContent = '☀️';
        localStorage.setItem('medscore_theme', 'dark');
      }
    });
  }

  function initRefs() {
    ['news2', 'mews2', 'sofa', 'sofa2', 'rox', 'abg', 'sirs'].forEach(function (mod) {
      var refEl = $('ref-' + mod);
      if (refEl && NotesData[mod]) {
        refEl.innerHTML = NotesData[mod];
      }
    });

    document.querySelectorAll('.toggle-ref').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.ref-card');
        var content = card && card.querySelector('.ref-content');
        if (content) content.classList.toggle('collapsed');
      });
    });

    document.querySelectorAll('.copy-summary-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mod = btn.getAttribute('data-module');
        var summaryEl = $(mod + '-summary');
        if (!summaryEl) return;
        var text = summaryEl.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('Đã copy ' + mod.toUpperCase() + '!');
          }).catch(function () {
            fallbackCopy(text);
          });
        } else {
          fallbackCopy(text);
        }
      });
    });
  }

  /* ==================== 1. NEWS2 ==================== */
  var NEWS2_QUICK_CONFIG = [
    {
      key: 'o2',
      label: 'Hỗ trợ Oxy',
      options: [
        { label: 'Khí trời (0đ)', val: 'air', type: 'o2' },
        { label: 'Thở Oxy (+2đ)', val: 'oxygen', type: 'o2' }
      ]
    },
    {
      key: 'rr',
      label: 'Nhịp thở (/phút)',
      options: [
        { label: '≤8 (3đ)', val: 8 },
        { label: '9–11 (1đ)', val: 10 },
        { label: '12–20 (0đ)', val: 16 },
        { label: '21–24 (2đ)', val: 22 },
        { label: '≥25 (3đ)', val: 26 }
      ]
    },
    {
      key: 'spo2',
      label: 'SpO₂ (%)',
      getOptions: function (scale, o2) {
        if (scale === 1) {
          return [
            { label: '≤91% (3đ)', val: 90 },
            { label: '92–93% (2đ)', val: 92 },
            { label: '94–95% (1đ)', val: 94 },
            { label: '≥96% (0đ)', val: 98 }
          ];
        }
        if (o2 === 'air') {
          return [
            { label: '≤83% (3đ)', val: 82 },
            { label: '84–85% (2đ)', val: 84 },
            { label: '86–87% (1đ)', val: 86 },
            { label: '88–92% (0đ)', val: 90 },
            { label: '≥93% khí trời (0đ)', val: 95 }
          ];
        }
        return [
          { label: '≤83% (3đ)', val: 82 },
          { label: '84–85% (2đ)', val: 84 },
          { label: '86–87% (1đ)', val: 86 },
          { label: '88–92% (0đ)', val: 90 },
          { label: '93–94% O₂ (1đ)', val: 93 },
          { label: '95–96% O₂ (2đ)', val: 95 },
          { label: '≥97% O₂ (3đ)', val: 98 }
        ];
      }
    },
    {
      key: 'sbp',
      label: 'Huyết áp tâm thu (mmHg)',
      options: [
        { label: '≤90 (3đ)', val: 85 },
        { label: '91–100 (2đ)', val: 95 },
        { label: '101–110 (1đ)', val: 105 },
        { label: '111–219 (0đ)', val: 120 },
        { label: '≥220 (3đ)', val: 225 }
      ]
    },
    {
      key: 'hr',
      label: 'Mạch (lần/phút)',
      options: [
        { label: '≤40 (3đ)', val: 38 },
        { label: '41–50 (1đ)', val: 46 },
        { label: '51–90 (0đ)', val: 76 },
        { label: '91–110 (1đ)', val: 100 },
        { label: '111–130 (2đ)', val: 120 },
        { label: '≥131 (3đ)', val: 135 }
      ]
    },
    {
      key: 'avpu',
      label: 'Tri giác (ACVPU)',
      options: [
        { label: 'A — Tỉnh (0đ)', val: 'A', type: 'avpu' },
        { label: 'C — Lú lẫn (3đ)', val: 'C', type: 'avpu' },
        { label: 'V — Lời nói (3đ)', val: 'V', type: 'avpu' },
        { label: 'P — Đau (3đ)', val: 'P', type: 'avpu' },
        { label: 'U — Hôn mê (3đ)', val: 'U', type: 'avpu' }
      ]
    },
    {
      key: 'temp',
      label: 'Nhiệt độ (°C)',
      options: [
        { label: '≤35.0 (3đ)', val: 34.8 },
        { label: '35.1–36.0 (1đ)', val: 35.6 },
        { label: '36.1–38.0 (0đ)', val: 36.8 },
        { label: '38.1–39.0 (1đ)', val: 38.5 },
        { label: '≥39.1 (2đ)', val: 39.4 }
      ]
    }
  ];

  function checkNEWS2QuickMatch(key, sampleVal) {
    var v = Number($('n2-' + key).value);
    if (key === 'rr') {
      if (sampleVal <= 8) return v <= 8;
      if (sampleVal <= 11) return v >= 9 && v <= 11;
      if (sampleVal <= 20) return v >= 12 && v <= 20;
      if (sampleVal <= 24) return v >= 21 && v <= 24;
      return v >= 25;
    }
    if (key === 'sbp') {
      if (sampleVal <= 90) return v <= 90;
      if (sampleVal <= 100) return v >= 91 && v <= 100;
      if (sampleVal <= 110) return v >= 101 && v <= 110;
      if (sampleVal <= 219) return v >= 111 && v <= 219;
      return v >= 220;
    }
    if (key === 'hr') {
      if (sampleVal <= 40) return v <= 40;
      if (sampleVal <= 50) return v >= 41 && v <= 50;
      if (sampleVal <= 90) return v >= 51 && v <= 90;
      if (sampleVal <= 110) return v >= 91 && v <= 110;
      if (sampleVal <= 130) return v >= 111 && v <= 130;
      return v >= 131;
    }
    if (key === 'temp') {
      if (sampleVal <= 35.0) return v <= 35.0;
      if (sampleVal <= 36.0) return v >= 35.1 && v <= 36.0;
      if (sampleVal <= 38.0) return v >= 36.1 && v <= 38.0;
      if (sampleVal <= 39.0) return v >= 38.1 && v <= 39.0;
      return v >= 39.1;
    }
    return false;
  }

  function checkNEWS2SpO2Match(sampleVal) {
    var v = Number($('n2-spo2').value);
    if (state.news2Scale === 1) {
      if (sampleVal <= 91) return v <= 91;
      if (sampleVal <= 93) return v >= 92 && v <= 93;
      if (sampleVal <= 95) return v >= 94 && v <= 95;
      return v >= 96;
    }
    if (sampleVal <= 83) return v <= 83;
    if (sampleVal <= 85) return v >= 84 && v <= 85;
    if (sampleVal <= 87) return v >= 86 && v <= 87;
    if (sampleVal <= 92) return v >= 88 && v <= 92;
    if (state.news2O2 === 'air') return v >= 93;
    if (sampleVal <= 94) return v >= 93 && v <= 94;
    if (sampleVal <= 96) return v >= 95 && v <= 96;
    return v >= 97;
  }

  function renderNEWS2QuickButtons(currentSubscores) {
    var container = $('news2-buttons-view');
    if (!container) return;
    container.innerHTML = '';

    var scaleBar = document.createElement('div');
    scaleBar.className = 'quick-group scale-quick-group';
    scaleBar.innerHTML = '<div class="quick-group-head"><span>Thang đo SpO₂</span><span class="param-hint">Đang chọn: <strong>Thang ' + state.news2Scale + '</strong></span></div>';
    var sRow = document.createElement('div');
    sRow.className = 'quick-btn-row';
    [1, 2].forEach(function (sc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'qbtn scale-btn-' + sc + (state.news2Scale === sc ? ' active' : '');
      b.textContent = sc === 1 ? 'Thang 1 (Chuẩn ≥96%)' : 'Thang 2 (COPD 88–92%)';
      b.addEventListener('click', function () {
        state.news2Scale = sc;
        setSegmentedActive($('news2ScaleToggle'), 'data-scale', sc);
        updateNEWS2();
      });
      sRow.appendChild(b);
    });
    scaleBar.appendChild(sRow);
    container.appendChild(scaleBar);

    NEWS2_QUICK_CONFIG.forEach(function (group) {
      var box = document.createElement('div');
      box.className = 'quick-group';
      var head = document.createElement('div');
      head.className = 'quick-group-head';
      head.innerHTML = '<span>' + group.label + '</span><span class="subscore-pill s-' + currentSubscores[group.key] + '">' + currentSubscores[group.key] + ' đ</span>';
      box.appendChild(head);

      var row = document.createElement('div');
      row.className = 'quick-btn-row';
      var opts = group.getOptions ? group.getOptions(state.news2Scale, state.news2O2) : group.options;
      opts.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qbtn';
        btn.textContent = opt.label;
        var isActive = false;
        if (opt.type === 'o2') isActive = state.news2O2 === opt.val;
        else if (opt.type === 'avpu') isActive = $('n2-avpu').value === opt.val;
        else if (group.key === 'spo2') isActive = checkNEWS2SpO2Match(opt.val);
        else isActive = checkNEWS2QuickMatch(group.key, opt.val);

        if (isActive) btn.classList.add('active');
        btn.addEventListener('click', function () {
          if (opt.type === 'o2') {
            state.news2O2 = opt.val;
            setSegmentedActive($('news2O2Toggle'), 'data-o2', opt.val);
          } else if (opt.type === 'avpu') {
            $('n2-avpu').value = opt.val;
          } else {
            $('n2-' + group.key).value = opt.val;
          }
          updateNEWS2();
        });
        row.appendChild(btn);
      });
      box.appendChild(row);
      container.appendChild(box);
    });
  }

  function getNEWS2Input() {
    return {
      rr: $('n2-rr').value,
      spo2: $('n2-spo2').value,
      scale: state.news2Scale,
      o2: state.news2O2,
      sbp: $('n2-sbp').value,
      hr: $('n2-hr').value,
      avpu: $('n2-avpu').value,
      temp: $('n2-temp').value
    };
  }

  function updateNEWS2() {
    var inp = getNEWS2Input();
    var res = MS.calcNEWS2(inp);

    $('n2-spo2-hint').textContent = state.news2Scale === 1
      ? 'Thang 1: ≥96% (0đ) · 94–95 (1đ) · 92–93 (2đ) · ≤91 (3đ)'
      : 'Thang 2: 88–92% hoặc ≥93% khí trời (0đ)';

    setSubscorePill($('n2-sub-rr'), res.subscores.rr);
    setSubscorePill($('n2-sub-spo2'), res.subscores.spo2);
    setSubscorePill($('n2-sub-o2'), res.subscores.o2);
    setSubscorePill($('n2-sub-sbp'), res.subscores.sbp);
    setSubscorePill($('n2-sub-hr'), res.subscores.hr);
    setSubscorePill($('n2-sub-avpu'), res.subscores.avpu);
    setSubscorePill($('n2-sub-temp'), res.subscores.temp);

    $('news2-total').textContent = res.total;
    $('mini-news2').textContent = res.total;
    setRiskUI($('news2-result-card'), $('news2-risk-badge'), res.riskLevel, res.riskLabel);
    $('news2-action').textContent = res.action;

    var chips = $('news2-breakdown');
    chips.innerHTML = '';
    var mapNames = { rr: 'Nhịp thở', spo2: 'SpO₂', o2: 'Oxy', sbp: 'HATT', hr: 'Mạch', avpu: 'Tri giác', temp: 'Nhiệt độ' };
    Object.keys(mapNames).forEach(function (k) {
      var val = res.subscores[k];
      chips.appendChild(makeChip(mapNames[k] + ': ' + val + 'đ', val === 3 ? 'alert' : val === 2 ? 'warn' : ''));
    });

    $('news2-summary').textContent =
      'NEWS2: ' + res.total + 'đ || Cảnh báo nguy cơ: ' + res.riskShort + ' || ' + res.monitorText + ' || ' + res.escalateText;

    if (state.news2Mode === 'buttons') {
      renderNEWS2QuickButtons(res.subscores);
    }
  }

  /* ==================== 2. MEWS2 (SẢN KHOA) ==================== */
  var MEWS2_QUICK_CONFIG = [
    {
      key: 'rr',
      label: 'Nhịp thở (/phút)',
      options: [
        { label: '≤6 (2đ)', val: 6 },
        { label: '7–8 (1đ)', val: 8 },
        { label: '9–21 (0đ)', val: 18 },
        { label: '22–24 (1đ)', val: 23 },
        { label: '≥25 (2đ)', val: 26 }
      ]
    },
    {
      key: 'spo2',
      label: 'SpO₂ (%)',
      options: [
        { label: '≤92% (2đ)', val: 91 },
        { label: '93–94% (1đ)', val: 93 },
        { label: '≥95% (0đ)', val: 98 }
      ]
    },
    {
      key: 'temp',
      label: 'Nhiệt độ (°C)',
      options: [
        { label: '≤34.8 (2đ)', val: 34.5 },
        { label: '34.9–35.5 (1đ)', val: 35.2 },
        { label: '35.6–37.2 (0đ)', val: 36.6 },
        { label: '37.3–37.5 (1đ)', val: 37.4 },
        { label: '≥37.6 (2đ)', val: 38.0 }
      ]
    },
    {
      key: 'hr',
      label: 'Mạch (lần/phút)',
      options: [
        { label: '≤62 (2đ)', val: 60 },
        { label: '63–70 (1đ)', val: 68 },
        { label: '71–112 (0đ)', val: 88 },
        { label: '113–121 (1đ)', val: 116 },
        { label: '≥122 (2đ)', val: 126 }
      ]
    },
    {
      key: 'sbp',
      label: 'Huyết áp tâm thu (mmHg)',
      options: [
        { label: '≤93 (2đ)', val: 90 },
        { label: '94–100 (1đ)', val: 96 },
        { label: '101–135 (0đ)', val: 115 },
        { label: '136–144 (1đ)', val: 140 },
        { label: '≥145 (2đ)', val: 150 }
      ]
    },
    {
      key: 'dbp',
      label: 'Huyết áp tâm trương (mmHg)',
      options: [
        { label: '≤56 (2đ)', val: 54 },
        { label: '57–61 (1đ)', val: 59 },
        { label: '62–88 (0đ)', val: 72 },
        { label: '89–96 (1đ)', val: 92 },
        { label: '≥97 (2đ)', val: 100 }
      ]
    },
    {
      key: 'o2',
      label: 'Hỗ trợ Oxy bổ sung',
      options: [
        { label: 'Khí trời', val: 'air', type: 'o2' },
        { label: 'Thở Oxy (Kích hoạt)', val: 'oxygen', type: 'o2' }
      ]
    },
    {
      key: 'avpu',
      label: 'Tri giác (AVPU)',
      options: [
        { label: 'A — Tỉnh táo', val: 'A', type: 'avpu' },
        { label: 'V — Lời nói (Khẩn)', val: 'V', type: 'avpu' },
        { label: 'P — Đau (Khẩn)', val: 'P', type: 'avpu' },
        { label: 'U — Hôn mê (Khẩn)', val: 'U', type: 'avpu' }
      ]
    },
    {
      key: 'obsAlert',
      label: 'Báo động sản khoa trực tiếp',
      options: [
        { label: 'Không', val: false, type: 'obs' },
        { label: 'Ra huyết nhiều / Co giật / Đau dữ dội', val: true, type: 'obs' }
      ]
    }
  ];

  function checkMEWS2QuickMatch(key, sampleVal) {
    var v = Number($('m2-' + key).value);
    if (key === 'rr') {
      if (sampleVal <= 6) return v <= 6;
      if (sampleVal <= 8) return v >= 7 && v <= 8;
      if (sampleVal <= 21) return v >= 9 && v <= 21;
      if (sampleVal <= 24) return v >= 22 && v <= 24;
      return v >= 25;
    }
    if (key === 'spo2') {
      if (sampleVal <= 92) return v <= 92;
      if (sampleVal <= 94) return v >= 93 && v <= 94;
      return v >= 95;
    }
    if (key === 'temp') {
      if (sampleVal <= 34.8) return v <= 34.8;
      if (sampleVal <= 35.5) return v >= 34.9 && v <= 35.5;
      if (sampleVal <= 37.2) return v >= 35.6 && v <= 37.2;
      if (sampleVal <= 37.5) return v >= 37.3 && v <= 37.5;
      return v >= 37.6;
    }
    if (key === 'hr') {
      if (sampleVal <= 62) return v <= 62;
      if (sampleVal <= 70) return v >= 63 && v <= 70;
      if (sampleVal <= 112) return v >= 71 && v <= 112;
      if (sampleVal <= 121) return v >= 113 && v <= 121;
      return v >= 122;
    }
    if (key === 'sbp') {
      if (sampleVal <= 93) return v <= 93;
      if (sampleVal <= 100) return v >= 94 && v <= 100;
      if (sampleVal <= 135) return v >= 101 && v <= 135;
      if (sampleVal <= 144) return v >= 136 && v <= 144;
      return v >= 145;
    }
    if (key === 'dbp') {
      if (sampleVal <= 56) return v <= 56;
      if (sampleVal <= 61) return v >= 57 && v <= 61;
      if (sampleVal <= 88) return v >= 62 && v <= 88;
      if (sampleVal <= 96) return v >= 89 && v <= 96;
      return v >= 97;
    }
    return false;
  }

  function renderMEWS2QuickButtons(res) {
    var container = $('mews2-buttons-view');
    if (!container) return;
    container.innerHTML = '';

    MEWS2_QUICK_CONFIG.forEach(function (group) {
      var box = document.createElement('div');
      box.className = 'quick-group';
      var head = document.createElement('div');
      head.className = 'quick-group-head';

      var badgeHtml = '';
      if (res.subscores[group.key] !== undefined) {
        badgeHtml = '<span class="subscore-pill s-' + res.subscores[group.key] + '">' + res.subscores[group.key] + ' đ</span>';
      } else if (group.key === 'o2') {
        badgeHtml = '<span class="param-hint">' + (state.mews2O2 === 'oxygen' ? 'Đang thở O₂' : 'Khí trời') + '</span>';
      } else if (group.key === 'avpu') {
        badgeHtml = '<span class="param-hint">' + $('m2-avpu').value + '</span>';
      } else if (group.key === 'obsAlert') {
        badgeHtml = '<span class="param-hint">' + ($('m2-obs-alert').checked ? 'Có báo động' : 'Không') + '</span>';
      }

      head.innerHTML = '<span>' + group.label + '</span>' + badgeHtml;
      box.appendChild(head);

      var row = document.createElement('div');
      row.className = 'quick-btn-row';
      group.options.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qbtn';
        btn.textContent = opt.label;
        var isActive = false;
        if (opt.type === 'o2') isActive = state.mews2O2 === opt.val;
        else if (opt.type === 'avpu') isActive = $('m2-avpu').value === opt.val;
        else if (opt.type === 'obs') isActive = $('m2-obs-alert').checked === opt.val;
        else isActive = checkMEWS2QuickMatch(group.key, opt.val);

        if (isActive) btn.classList.add('active');
        btn.addEventListener('click', function () {
          if (opt.type === 'o2') {
            state.mews2O2 = opt.val;
            setSegmentedActive($('mews2O2Toggle'), 'data-o2', opt.val);
          } else if (opt.type === 'avpu') {
            $('m2-avpu').value = opt.val;
          } else if (opt.type === 'obs') {
            $('m2-obs-alert').checked = opt.val;
          } else {
            $('m2-' + group.key).value = opt.val;
          }
          updateMEWS2();
        });
        row.appendChild(btn);
      });
      box.appendChild(row);
      container.appendChild(box);
    });
  }

  function updateMEWS2() {
    var inp = {
      rr: $('m2-rr').value,
      spo2: $('m2-spo2').value,
      temp: $('m2-temp').value,
      hr: $('m2-hr').value,
      sbp: $('m2-sbp').value,
      dbp: $('m2-dbp').value,
      o2: state.mews2O2,
      avpu: $('m2-avpu').value,
      obsAlert: $('m2-obs-alert').checked
    };
    var res = MS.calcMEWS2(inp);

    setSubscorePill($('m2-sub-rr'), res.subscores.rr);
    setSubscorePill($('m2-sub-spo2'), res.subscores.spo2);
    setSubscorePill($('m2-sub-temp'), res.subscores.temp);
    setSubscorePill($('m2-sub-hr'), res.subscores.hr);
    setSubscorePill($('m2-sub-sbp'), res.subscores.sbp);
    setSubscorePill($('m2-sub-dbp'), res.subscores.dbp);

    $('mews2-total').textContent = res.total;
    $('mini-mews2').textContent = res.total;
    setRiskUI($('mews2-result-card'), $('mews2-risk-badge'), res.riskLevel, res.riskLabel);
    $('mews2-action').textContent = res.action;

    var chips = $('mews2-breakdown');
    chips.innerHTML = '';
    var mapNames = { rr: 'Nhịp thở', spo2: 'SpO₂', temp: 'Nhiệt độ', hr: 'Mạch', sbp: 'HATT', dbp: 'HATTr' };
    Object.keys(mapNames).forEach(function (k) {
      var val = res.subscores[k];
      chips.appendChild(makeChip(mapNames[k] + ': ' + val + 'đ', val === 2 ? 'alert' : val === 1 ? 'warn' : ''));
    });
    res.flags.forEach(function (f) {
      chips.appendChild(makeChip(f, 'alert'));
    });

    $('mews2-summary').textContent =
      'MEWS2 (Sản khoa): ' + res.total + '/12đ || Cảnh báo nguy cơ: ' + res.riskShort +
      ' || ' + res.monitorText + ' || ' + res.escalateText +
      (res.flags.length ? ' || Kích hoạt: ' + res.flags.join(', ') : '');

    if (state.mews2Mode === 'buttons') {
      renderMEWS2QuickButtons(res);
    }
  }

  /* ==================== 2. SOFA-1 ==================== */
  function updateSOFA1() {
    var inp = {
      unit: state.sofaUnit,
      resp: $('s1-resp').value,
      plt: $('s1-plt').value,
      bili: $('s1-bili').value,
      cv: $('s1-cv').value,
      gcs: $('s1-gcs').value,
      cr: $('s1-cr').value,
      uo: $('s1-uo').value
    };
    var res = MS.calcSOFA1(inp);

    setSubscorePill($('s1-sub-resp'), res.subscores.resp);
    setSubscorePill($('s1-sub-coag'), res.subscores.coag);
    setSubscorePill($('s1-sub-liver'), res.subscores.liver);
    setSubscorePill($('s1-sub-cv'), res.subscores.cv);
    setSubscorePill($('s1-sub-cns'), res.subscores.cns);
    setSubscorePill($('s1-sub-renal'), res.subscores.renal);

    $('sofa-total').textContent = res.total;
    $('mini-sofa').textContent = res.total;
    setRiskUI($('sofa-result-card'), $('sofa-risk-badge'), res.riskLevel, res.riskLabel);
    $('sofa-action').textContent = res.action;

    var chips = $('sofa-breakdown');
    chips.innerHTML = '';
    var names = { resp: 'Hô hấp', coag: 'Đông máu', liver: 'Gan', cv: 'Tim mạch', cns: 'Thần kinh', renal: 'Thận' };
    Object.keys(names).forEach(function (k) {
      var v = res.subscores[k];
      chips.appendChild(makeChip(names[k] + ': ' + v + 'đ', v >= 3 ? 'alert' : v >= 2 ? 'warn' : ''));
    });

    var unitLbl = state.sofaUnit === 'mg' ? 'mg/dL' : 'µmol/L';
    var respSel = $('s1-resp');
    var cvSel = $('s1-cv');
    var respLabel = respSel.options[respSel.selectedIndex].text.replace(/^\d+đ:\s*/, '');
    var cvLabel = cvSel.options[cvSel.selectedIndex].text.replace(/^\d+đ:\s*/, '');
    $('sofa-summary').textContent =
      'SOFA: ' + res.total + 'đ (' + res.riskLabel + ')' +
      '\n- Hô hấp: ' + res.subscores.resp + 'đ (' + respLabel + ')' +
      '\n- Đông máu: ' + res.subscores.coag + 'đ (Tiểu cầu ' + inp.plt + ' ×10³/µL)' +
      '\n- Gan: ' + res.subscores.liver + 'đ (Bilirubin ' + inp.bili + ' ' + unitLbl + ')' +
      '\n- Tim mạch: ' + res.subscores.cv + 'đ (' + cvLabel + ')' +
      '\n- Thần kinh: ' + res.subscores.cns + 'đ (GCS ' + inp.gcs + ')' +
      '\n- Thận: ' + res.subscores.renal + 'đ (Creatinine ' + inp.cr + ' ' + unitLbl + ', Nước tiểu ' + inp.uo + ' mL/24h)';
  }

  function updateSOFA1PFHelper() {
    var pao2 = Number($('s1-pao2-calc').value);
    var fio2 = Number($('s1-fio2-calc').value);
    if (pao2 > 0 && fio2 >= 21) {
      var pf = Math.round(pao2 / (fio2 / 100));
      $('s1-pf-out').textContent = 'P/F = ' + pf + ' mmHg';
    } else {
      $('s1-pf-out').textContent = 'P/F = —';
    }
  }

  /* ==================== 3. SOFA-2 (JAMA 2025) ==================== */
  function updateSOFA2() {
    var inp = {
      unit: state.sofa2Unit,
      gcs: $('s2-gcs').value,
      delirium: $('s2-delirium').checked,
      myoclonus: $('s2-myoclonus').checked,
      respMetric: state.sofa2RespMetric,
      ratio: $('s2-ratio').value,
      advResp: $('s2-adv-resp').checked,
      ecmo: $('s2-ecmo').checked,
      map: $('s2-map').value,
      neEpi: $('s2-ne-epi').value,
      otherVaso: $('s2-other-vaso').checked,
      mcs: $('s2-mcs').checked,
      bili: $('s2-bili').value,
      cr: $('s2-cr').value,
      uoTier: $('s2-uo').value,
      rrt: $('s2-rrt').checked,
      plt: $('s2-plt').value
    };
    var res = MS.calcSOFA2(inp);

    setSubscorePill($('s2-sub-brain'), res.subscores.brain);
    setSubscorePill($('s2-sub-resp'), res.subscores.resp);
    setSubscorePill($('s2-sub-cv'), res.subscores.cv);
    setSubscorePill($('s2-sub-liver'), res.subscores.liver);
    setSubscorePill($('s2-sub-kidney'), res.subscores.kidney);
    setSubscorePill($('s2-sub-hemo'), res.subscores.hemo);

    $('sofa2-total').textContent = res.total;
    $('mini-sofa2').textContent = res.total;
    setRiskUI($('sofa2-result-card'), $('sofa2-risk-badge'), res.riskLevel, res.riskLabel);
    $('sofa2-action').textContent = res.action + (res.cappedBySupport ? ' (Lưu ý: Điểm Hô hấp bị giới hạn trần ở 2đ do chưa đánh dấu hỗ trợ hô hấp nâng cao HFNC/NIV/Thở máy).' : '');

    var chips = $('sofa2-breakdown');
    chips.innerHTML = '';
    var names = { brain: 'Não', resp: 'Hô hấp', cv: 'Tim mạch', liver: 'Gan', kidney: 'Thận', hemo: 'Cầm máu' };
    Object.keys(names).forEach(function (k) {
      var v = res.subscores[k];
      chips.appendChild(makeChip(names[k] + ': ' + v + 'đ', v >= 3 ? 'alert' : v >= 2 ? 'warn' : ''));
    });

    var unitLbl = state.sofa2Unit === 'mg' ? 'mg/dL' : 'µmol/L';
    var ratioLbl = state.sofa2RespMetric === 'pf' ? 'P/F' : 'S/F';
    var uoSel = $('s2-uo');
    var uoLabel = uoSel.options[uoSel.selectedIndex].text;
    $('sofa2-summary').textContent =
      'SOFA-2: ' + res.total + 'đ (' + res.riskLabel + ')' +
      '\n- Não: ' + res.subscores.brain + 'đ (GCS ' + inp.gcs + (inp.delirium ? ', thuốc sảng' : '') + (inp.myoclonus ? ', rung giật cơ toàn thể' : '') + ')' +
      '\n- Hô hấp: ' + res.subscores.resp + 'đ (' + ratioLbl + ' ' + inp.ratio + (inp.advResp ? ', hỗ trợ nâng cao' : '') + (inp.ecmo ? ', ECMO' : '') + ')' +
      '\n- Tim mạch: ' + res.subscores.cv + 'đ (MAP ' + inp.map + ' mmHg, NE+Epi ' + inp.neEpi + ' µg/kg/ph' + (inp.otherVaso ? ', vận mạch/inotrope khác' : '') + (inp.mcs ? ', MCS' : '') + ')' +
      '\n- Gan: ' + res.subscores.liver + 'đ (Bilirubin ' + inp.bili + ' ' + unitLbl + ')' +
      '\n- Thận: ' + res.subscores.kidney + 'đ (Creatinine ' + inp.cr + ' ' + unitLbl + ', UO: ' + uoLabel + (inp.rrt ? ', RRT' : '') + ')' +
      '\n- Cầm máu: ' + res.subscores.hemo + 'đ (Tiểu cầu ' + inp.plt + ' ×10³/µL)';
  }

  /* ==================== 4. ROX INDEX (HFNC) ==================== */
  function updateROX() {
    var inp = {
      spo2: $('rox-spo2').value,
      fio2: $('rox-fio2').value,
      rr: $('rox-rr').value,
      hours: state.roxHours,
      flow: $('rox-flow').value,
      prevRox: $('rox-prev').value
    };
    var res = MS.calcROX(inp);

    $('rox-total').textContent = res.rox.toFixed(2);
    $('rox-sf-tag').textContent = '(S/F: ' + res.sfRatio + ')';
    $('mini-rox').textContent = res.rox.toFixed(2);
    setRiskUI($('rox-result-card'), $('rox-risk-badge'), res.riskLevel, res.riskLabel);
    $('rox-prognosis').textContent = res.prognosis;
    $('rox-action').textContent = res.action;

    var trendBox = $('rox-trend-box');
    if (res.trendText) {
      trendBox.classList.remove('hidden');
      $('rox-trend-text').textContent = res.trendText;
    } else {
      trendBox.classList.add('hidden');
    }

    var chips = $('rox-breakdown');
    chips.innerHTML = '';
    chips.appendChild(makeChip('Mốc đánh giá: ' + res.timeLabel));
    chips.appendChild(makeChip('Ngưỡng thất bại: < ' + res.failCutoff, res.rox < res.failCutoff ? 'alert' : ''));
    chips.appendChild(makeChip('Ngưỡng thành công: ≥ 4.88', res.rox >= 4.88 ? '' : 'warn'));
    chips.appendChild(makeChip('Flow: ' + inp.flow + ' L/ph · FiO₂ ' + inp.fio2 + '%'));

    $('rox-summary').textContent =
      'ROX (HFNC - ' + res.timeLabel + '): ' + res.rox.toFixed(2) + ' || ' + res.riskLabel +
      ' || SpO₂ ' + inp.spo2 + '%, FiO₂ ' + inp.fio2 + '% (S/F ' + res.sfRatio + '), Nhịp thở ' + inp.rr + '/phút, Flow ' + inp.flow + ' L/phút' +
      (res.trendText ? ' || ' + res.trendText : '');
  }

  /* ==================== 5. ABG ANALYZER ==================== */
  function updateABG() {
    var inp = {
      ph: $('abg-ph').value,
      paco2: $('abg-paco2').value,
      hco3: $('abg-hco3').value,
      pao2: $('abg-pao2').value,
      fio2: $('abg-fio2').value,
      lactate: $('abg-lactate').value,
      na: $('abg-na').value,
      cl: $('abg-cl').value,
      alb: $('abg-alb').value,
      age: $('abg-age').value,
      chronic: state.abgChronic
    };
    var res = MS.analyzeABG(inp);

    $('abg-primary-title').textContent = res.primaryTitle;
    $('mini-abg').textContent = 'pH ' + inp.ph;
    setRiskUI($('abg-result-card'), $('abg-risk-badge'), res.riskLevel, res.riskLabel);

    var alertEl = $('abg-consistency-alert');
    if (!res.consistent) {
      alertEl.classList.remove('hidden');
      alertEl.innerHTML = '<strong>Cảnh báo tính nhất quán:</strong> pH, PaCO₂ và HCO₃⁻ lệch nhau theo phương trình Henderson-Hasselbalch (Δ[H⁺] = ' + res.hDiff + ' nmol/L; pH tính toán ≈ ' + res.predictedPH + '). Kiểm tra lại lỗi nhập số hoặc mẫu máu.';
    } else {
      alertEl.classList.add('hidden');
    }

    var steps = $('abg-steps-out');
    steps.innerHTML =
      '<div class="abg-step-item"><strong>1. Rối loạn Toan – Kiềm</strong>' + res.disorderDesc + '</div>' +
      '<div class="abg-step-item"><strong>2. Đánh giá bù trừ &amp; Rối loạn phối hợp</strong>' + res.compDesc + '</div>' +
      '<div class="abg-step-item"><strong>3. Khoảng trống Anion (AG) &amp; Delta Ratio</strong>' + res.agDesc + '</div>' +
      '<div class="abg-step-item"><strong>4. Oxy hóa máu &amp; A-a Gradient</strong>' + res.o2Status + ' · ' + res.pfText + '<br>' + res.aaText + '</div>' +
      (res.lactText ? '<div class="abg-step-item"><strong>5. Lactate máu</strong>' + res.lactText + '</div>' : '');

    $('abg-summary').textContent =
      'Khí máu ĐM: pH ' + inp.ph + ' | PaCO₂ ' + inp.paco2 + ' mmHg | HCO₃⁻ ' + inp.hco3 + ' mmol/L | PaO₂ ' + inp.pao2 + ' mmHg (FiO₂ ' + inp.fio2 + '%)' +
      '\n- Kết luận: ' + res.primaryTitle +
      '\n- Bù trừ: ' + res.compDesc +
      '\n- Anion Gap: AG = ' + res.ag + ' | AG hiệu chỉnh = ' + res.agCorr + ' mEq/L' +
      '\n- Oxy hóa: P/F = ' + res.pf + ' mmHg | A-a = ' + res.aaGrad + ' mmHg' + (inp.lactate !== '' ? ' | Lactate ' + inp.lactate + ' mmol/L' : '');
  }

  /* ==================== 6. SIRS ==================== */
  function updateSIRS() {
    var inp = {
      temp: $('sirs-temp').value,
      hr: $('sirs-hr').value,
      rr: $('sirs-rr').value,
      paco2: $('sirs-paco2').value,
      wbc: $('sirs-wbc').value,
      bands: $('sirs-bands').value,
      infection: $('sirs-infection').checked
    };
    var res = MS.calcSIRS(inp);

    setSubscorePill($('sirs-sub-temp'), res.subscores.temp, '');
    setSubscorePill($('sirs-sub-hr'), res.subscores.hr, '');
    setSubscorePill($('sirs-sub-resp'), res.subscores.resp, '');
    setSubscorePill($('sirs-sub-wbc'), res.subscores.wbc, '');

    $('sirs-total').textContent = res.total;
    $('mini-sirs').textContent = res.total + '/4';
    setRiskUI($('sirs-result-card'), $('sirs-risk-badge'), res.riskLevel, res.riskLabel);
    $('sirs-action').textContent = res.action;

    var chips = $('sirs-breakdown');
    chips.innerHTML = '';
    chips.appendChild(makeChip('Nhiệt độ: ' + (res.subscores.temp ? 'Đạt (1)' : 'Không (0)'), res.subscores.temp ? 'alert' : ''));
    chips.appendChild(makeChip('Nhịp tim: ' + (res.subscores.hr ? 'Đạt (1)' : 'Không (0)'), res.subscores.hr ? 'alert' : ''));
    chips.appendChild(makeChip('Hô hấp/PaCO₂: ' + (res.subscores.resp ? 'Đạt (1)' : 'Không (0)'), res.subscores.resp ? 'alert' : ''));
    chips.appendChild(makeChip('Bạch cầu: ' + (res.subscores.wbc ? 'Đạt (1)' : 'Không (0)'), res.subscores.wbc ? 'alert' : ''));

    var sirsStatus = res.positive
      ? ('Dương tính (' + res.total + '/4 tiêu chuẩn)' + (inp.infection ? ' kèm nghi ngờ/bằng chứng nhiễm khuẩn' : ''))
      : 'Âm tính (< 2 tiêu chuẩn)';
    $('sirs-summary').textContent =
      'SIRS: ' + res.total + '/4đ || ' + sirsStatus +
      ' || Nhiệt độ ' + inp.temp + '°C, Mạch ' + inp.hr + '/ph, Nhịp thở ' + inp.rr + '/ph' + (inp.paco2 !== '' ? ' (PaCO₂ ' + inp.paco2 + ' mmHg)' : '') + ', WBC ' + inp.wbc + ' G/L';
  }

  /* ==================== UNIT CONVERSION & RESET ==================== */
  function convertUnitFields(biliEl, crEl, toUnit) {
    var b = Number(biliEl.value);
    var c = Number(crEl.value);
    if (toUnit === 'umol') {
      biliEl.value = (b * 17.1).toFixed(1);
      crEl.value = Math.round(c * 88.4);
      biliEl.step = '1';
      crEl.step = '5';
    } else {
      biliEl.value = (b / 17.1).toFixed(1);
      crEl.value = (c / 88.4).toFixed(1);
      biliEl.step = '0.1';
      crEl.step = '0.1';
    }
  }

  function resetModule(mod) {
    if (mod === 'news2') {
      state.news2Scale = 1;
      state.news2O2 = 'air';
      setSegmentedActive($('news2ScaleToggle'), 'data-scale', 1);
      setSegmentedActive($('news2O2Toggle'), 'data-o2', 'air');
      $('n2-rr').value = 16;
      $('n2-spo2').value = 98;
      $('n2-sbp').value = 120;
      $('n2-hr').value = 76;
      $('n2-avpu').value = 'A';
      $('n2-temp').value = 36.8;
      updateNEWS2();
    } else if (mod === 'mews2') {
      state.mews2O2 = 'air';
      setSegmentedActive($('mews2O2Toggle'), 'data-o2', 'air');
      $('m2-rr').value = 18;
      $('m2-spo2').value = 98;
      $('m2-temp').value = 36.6;
      $('m2-hr').value = 88;
      $('m2-sbp').value = 115;
      $('m2-dbp').value = 72;
      $('m2-avpu').value = 'A';
      $('m2-obs-alert').checked = false;
      updateMEWS2();
    } else if (mod === 'sofa') {
      if (state.sofaUnit !== 'mg') {
        state.sofaUnit = 'mg';
        setSegmentedActive($('sofaUnitToggle'), 'data-unit', 'mg');
        document.querySelectorAll('.s1-unit-label').forEach(function (el) { el.textContent = 'mg/dL'; });
      }
      $('s1-resp').value = '0';
      $('s1-plt').value = 220;
      $('s1-bili').value = 0.8;
      $('s1-bili').step = '0.1';
      $('s1-cv').value = '0';
      $('s1-gcs').value = 15;
      $('s1-cr').value = 0.9;
      $('s1-cr').step = '0.1';
      $('s1-uo').value = 1500;
      $('s1-pao2-calc').value = '';
      $('s1-fio2-calc').value = 21;
      $('s1-pf-out').textContent = 'P/F = —';
      updateSOFA1();
    } else if (mod === 'sofa2') {
      if (state.sofa2Unit !== 'mg') {
        state.sofa2Unit = 'mg';
        setSegmentedActive($('sofa2UnitToggle'), 'data-unit', 'mg');
        document.querySelectorAll('.s2-unit-label').forEach(function (el) { el.textContent = 'mg/dL'; });
      }
      state.sofa2RespMetric = 'pf';
      setSegmentedActive($('s2RespMetricToggle'), 'data-metric', 'pf');
      $('s2-ratio-unit').textContent = 'P/F (mmHg)';
      $('s2-gcs').value = 15;
      $('s2-delirium').checked = false;
      $('s2-myoclonus').checked = false;
      $('s2-ratio').value = 420;
      $('s2-adv-resp').checked = false;
      $('s2-ecmo').checked = false;
      $('s2-map').value = 82;
      $('s2-ne-epi').value = 0;
      $('s2-other-vaso').checked = false;
      $('s2-mcs').checked = false;
      $('s2-bili').value = 0.8;
      $('s2-bili').step = '0.1';
      $('s2-cr').value = 0.9;
      $('s2-cr').step = '0.1';
      $('s2-uo').value = '0';
      $('s2-rrt').checked = false;
      $('s2-plt').value = 220;
      updateSOFA2();
    } else if (mod === 'rox') {
      state.roxHours = '2';
      setSegmentedActive($('roxHoursToggle'), 'data-hours', '2');
      $('rox-spo2').value = 94;
      $('rox-fio2').value = 60;
      $('rox-rr').value = 24;
      $('rox-flow').value = 50;
      $('rox-prev').value = '';
      updateROX();
    } else if (mod === 'abg') {
      state.abgChronic = 'acute';
      setSegmentedActive($('abgRespChronicity'), 'data-chronic', 'acute');
      $('abg-ph').value = '7.40';
      $('abg-paco2').value = 40;
      $('abg-hco3').value = 24;
      $('abg-pao2').value = 95;
      $('abg-fio2').value = 21;
      $('abg-lactate').value = 1.1;
      $('abg-na').value = 140;
      $('abg-cl').value = 104;
      $('abg-alb').value = 4.0;
      $('abg-age').value = 50;
      updateABG();
    } else if (mod === 'sirs') {
      $('sirs-temp').value = 37.0;
      $('sirs-hr').value = 80;
      $('sirs-rr').value = 16;
      $('sirs-paco2').value = 40;
      $('sirs-wbc').value = 7.5;
      $('sirs-bands').value = 2;
      $('sirs-infection').checked = false;
      updateSIRS();
    }
  }

  /* ==================== BIND EVENTS ==================== */
  function bindEvents() {
    $('news2InputMode').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.news2Mode = btn.getAttribute('data-mode');
      setSegmentedActive($('news2InputMode'), 'data-mode', state.news2Mode);
      $('news2-numeric-view').classList.toggle('hidden', state.news2Mode !== 'numeric');
      $('news2-buttons-view').classList.toggle('hidden', state.news2Mode !== 'buttons');
      updateNEWS2();
    });

    $('news2ScaleToggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.news2Scale = Number(btn.getAttribute('data-scale'));
      setSegmentedActive($('news2ScaleToggle'), 'data-scale', state.news2Scale);
      updateNEWS2();
    });

    $('news2O2Toggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.news2O2 = btn.getAttribute('data-o2');
      setSegmentedActive($('news2O2Toggle'), 'data-o2', state.news2O2);
      updateNEWS2();
    });

    ['n2-rr', 'n2-spo2', 'n2-sbp', 'n2-hr', 'n2-avpu', 'n2-temp'].forEach(function (id) {
      $(id).addEventListener('input', updateNEWS2);
      $(id).addEventListener('change', updateNEWS2);
    });

    $('mews2InputMode').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.mews2Mode = btn.getAttribute('data-mode');
      setSegmentedActive($('mews2InputMode'), 'data-mode', state.mews2Mode);
      $('mews2-numeric-view').classList.toggle('hidden', state.mews2Mode !== 'numeric');
      $('mews2-buttons-view').classList.toggle('hidden', state.mews2Mode !== 'buttons');
      updateMEWS2();
    });

    $('mews2O2Toggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.mews2O2 = btn.getAttribute('data-o2');
      setSegmentedActive($('mews2O2Toggle'), 'data-o2', state.mews2O2);
      updateMEWS2();
    });

    ['m2-rr', 'm2-spo2', 'm2-temp', 'm2-hr', 'm2-sbp', 'm2-dbp', 'm2-avpu', 'm2-obs-alert'].forEach(function (id) {
      $(id).addEventListener('input', updateMEWS2);
      $(id).addEventListener('change', updateMEWS2);
    });

    $('sofaUnitToggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      var nextUnit = btn.getAttribute('data-unit');
      if (nextUnit === state.sofaUnit) return;
      state.sofaUnit = nextUnit;
      setSegmentedActive($('sofaUnitToggle'), 'data-unit', nextUnit);
      document.querySelectorAll('.s1-unit-label').forEach(function (el) {
        el.textContent = nextUnit === 'mg' ? 'mg/dL' : 'µmol/L';
      });
      convertUnitFields($('s1-bili'), $('s1-cr'), nextUnit);
      updateSOFA1();
    });

    ['s1-resp', 's1-plt', 's1-bili', 's1-cv', 's1-gcs', 's1-cr', 's1-uo'].forEach(function (id) {
      $(id).addEventListener('input', updateSOFA1);
      $(id).addEventListener('change', updateSOFA1);
    });

    ['s1-pao2-calc', 's1-fio2-calc'].forEach(function (id) {
      $(id).addEventListener('input', updateSOFA1PFHelper);
    });

    $('sofa2UnitToggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      var nextUnit = btn.getAttribute('data-unit');
      if (nextUnit === state.sofa2Unit) return;
      state.sofa2Unit = nextUnit;
      setSegmentedActive($('sofa2UnitToggle'), 'data-unit', nextUnit);
      document.querySelectorAll('.s2-unit-label').forEach(function (el) {
        el.textContent = nextUnit === 'mg' ? 'mg/dL' : 'µmol/L';
      });
      convertUnitFields($('s2-bili'), $('s2-cr'), nextUnit);
      updateSOFA2();
    });

    $('s2RespMetricToggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.sofa2RespMetric = btn.getAttribute('data-metric');
      setSegmentedActive($('s2RespMetricToggle'), 'data-metric', state.sofa2RespMetric);
      $('s2-ratio-unit').textContent = state.sofa2RespMetric === 'pf' ? 'P/F (mmHg)' : 'S/F (SpO₂<97%)';
      updateSOFA2();
    });

    ['s2-gcs', 's2-delirium', 's2-myoclonus', 's2-ratio', 's2-adv-resp', 's2-ecmo',
     's2-map', 's2-ne-epi', 's2-other-vaso', 's2-mcs', 's2-bili', 's2-cr', 's2-uo', 's2-rrt', 's2-plt'].forEach(function (id) {
      $(id).addEventListener('input', updateSOFA2);
      $(id).addEventListener('change', updateSOFA2);
    });

    $('roxHoursToggle').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.roxHours = btn.getAttribute('data-hours');
      setSegmentedActive($('roxHoursToggle'), 'data-hours', state.roxHours);
      updateROX();
    });

    ['rox-spo2', 'rox-fio2', 'rox-rr', 'rox-flow', 'rox-prev'].forEach(function (id) {
      $(id).addEventListener('input', updateROX);
      $(id).addEventListener('change', updateROX);
    });

    $('abgRespChronicity').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.abgChronic = btn.getAttribute('data-chronic');
      setSegmentedActive($('abgRespChronicity'), 'data-chronic', state.abgChronic);
      updateABG();
    });

    ['abg-ph', 'abg-paco2', 'abg-hco3', 'abg-pao2', 'abg-fio2', 'abg-lactate',
     'abg-na', 'abg-cl', 'abg-alb', 'abg-age'].forEach(function (id) {
      $(id).addEventListener('input', updateABG);
      $(id).addEventListener('change', updateABG);
    });

    ['sirs-temp', 'sirs-hr', 'sirs-rr', 'sirs-paco2', 'sirs-wbc', 'sirs-bands', 'sirs-infection'].forEach(function (id) {
      $(id).addEventListener('input', updateSIRS);
      $(id).addEventListener('change', updateSIRS);
    });

    document.querySelectorAll('[data-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        resetModule(btn.getAttribute('data-reset'));
      });
    });
  }

  /* ==================== INIT ==================== */
  document.addEventListener('DOMContentLoaded', function () {
    initTabs();
    initTheme();
    initRefs();
    bindEvents();
    updateNEWS2();
    updateMEWS2();
    updateSOFA1();
    updateSOFA2();
    updateROX();
    updateABG();
    updateSIRS();
  });
})();
