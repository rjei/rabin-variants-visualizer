(() => {
  'use strict';

  // Minimal Section Bar & Bottom Ornaments
  const headerTemplate = (chip, num) => {
    const chipClass = chip.includes('Rabin-p')
      ? 'section-chip'
      : chip.includes('H-Rabin')
      ? 'section-chip section-chip--sky'
      : chip.includes('Demo') || chip.includes('Fondasi')
      ? 'section-chip section-chip--amber'
      : 'section-chip';

    return `
      <header class="slide-topbar">
        <span class="${chipClass}">${chip}</span>
        <span class="slide-num-badge">${num}</span>
      </header>
    `;
  };

  const ornamentsTemplate = () => `
    <svg class="ornament-bl" width="235" height="92" viewBox="0 0 235 92" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gLeaf" x1="62" y1="68" x2="235" y2="68" gradientUnits="userSpaceOnUse">
          <stop stop-color="#3BA744"/>
          <stop offset="0.55" stop-color="#84C82E"/>
          <stop offset="1" stop-color="#BCE033"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="62" height="46" fill="#F4B800"/>
      <path d="M0 46H208C223 46 235 56.3 235 69C235 81.7 223 92 208 92H0V46Z" fill="url(#gLeaf)"/>
      <g stroke="#086B2F" stroke-width="3.6" stroke-linecap="round" fill="none">
        <path d="M78 55L97 60L116 55"/>
        <path d="M78 65L97 70L116 65"/>
        <path d="M78 75L97 80L116 75"/>
        <path d="M78 85L97 90L116 85"/>
      </g>
      <circle cx="195" cy="69" r="11" stroke="#62B224" stroke-width="3"/>
      <circle cx="195" cy="69" r="3.5" fill="#62B224"/>
    </svg>

    <svg class="ornament-br" width="250" height="106" viewBox="0 0 250 106" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gTopFade" x1="175" y1="22" x2="250" y2="22" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1E7B42" stop-opacity="0"/>
          <stop offset="1" stop-color="#1E7B42" stop-opacity="0.85"/>
        </linearGradient>
      </defs>
      <rect x="175" y="0" width="75" height="36" fill="url(#gTopFade)"/>
      <rect x="64" y="66" width="44" height="40" fill="#156634"/>
      <circle cx="86" cy="86" r="12" stroke="#083B1E" stroke-width="4"/>
      <circle cx="86" cy="86" r="4" fill="#083B1E"/>
      <rect x="108" y="66" width="38" height="40" fill="#0B4F27"/>
      <rect x="108" y="34" width="38" height="32" fill="#2A9B3C"/>
      <rect x="115" y="39" width="10" height="10" rx="5" fill="#A7D828"/>
      <rect x="129" y="39" width="10" height="10" rx="5" fill="#A7D828"/>
      <rect x="115" y="53" width="10" height="10" rx="5" fill="#A7D828"/>
      <rect x="129" y="53" width="10" height="10" rx="5" fill="#A7D828"/>
      <rect x="146" y="34" width="104" height="72" fill="#A4D31D"/>
      <g fill="#FFFFFF" fill-opacity="0.95">
        <rect x="193" y="45" width="8" height="8"/>
        <rect x="183" y="55" width="8" height="8"/>
        <rect x="203" y="55" width="8" height="8"/>
        <rect x="173" y="65" width="8" height="8"/>
        <rect x="193" y="65" width="8" height="8"/>
        <rect x="213" y="65" width="8" height="8"/>
        <rect x="183" y="75" width="8" height="8"/>
        <rect x="203" y="75" width="8" height="8"/>
        <rect x="193" y="85" width="8" height="8"/>
        <rect x="171" y="45" width="7" height="7"/>
        <rect x="216" y="45" width="7" height="7"/>
        <rect x="171" y="87" width="7" height="7"/>
        <rect x="216" y="87" width="7" height="7"/>
      </g>
    </svg>
  `;

  document.querySelectorAll('.slide-header-slot').forEach((slot) => {
    slot.outerHTML = headerTemplate(slot.dataset.chip || '', slot.dataset.num || '');
  });
  document.querySelectorAll('.slide-ornaments-slot').forEach((slot) => {
    slot.outerHTML = ornamentsTemplate();
  });

  // Responsive 16:9 Stage Scaler
  function updateScale() {
    const isFs = !!document.fullscreenElement;
    document.body.classList.toggle('is-fullscreen', isFs);
    const isFluid = !isFs && (window.innerWidth < 900 || window.innerHeight < 520);
    if (isFluid) {
      document.documentElement.style.setProperty('--scale', '1');
      return;
    }
    const pad = isFs ? 0 : 28;
    const scale = Math.min((window.innerWidth - pad) / 1280, (window.innerHeight - pad) / 720);
    document.documentElement.style.setProperty('--scale', Math.max(0.2, scale).toFixed(4));
  }
  window.addEventListener('resize', updateScale);
  document.addEventListener('fullscreenchange', updateScale);
  updateScale();

  // Slide Navigation & Step Animations
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentIdx = 0;
  let stepState = {};
  let autoPlayTimer = null;

  const hudCounter = document.getElementById('hudCounter');
  const hudStepBtn = document.getElementById('hudStep');

  const keyPoints = {
    1: 'Tiga algoritma asimetris berbasis akar kuadrat modulo: Rabin klasik (n = pq), Rabin-p (N = p²q), dan H-Rabin (n = pqr).',
    2: 'Perbedaan inti ketiga varian terletak pada struktur modulus, jumlah kunci privat, dan jumlah kandidat akar saat dekripsi.',
    3: 'Prima Blum p ≡ 3 (mod 4) memungkinkan akar kuadrat dihitung langsung dengan c^((p+1)/4) mod p; setiap residu punya dua akar simetris (±m).',
    4: 'Rabin klasik hanya perlu satu kuadrat modular (m² mod n) untuk enkripsi, sehingga sangat ringan, tetapi dekripsinya bersifat 4-ke-1.',
    5: 'Ciphertext c = 16 dipecah ke mod 3 → {1, 2} dan mod 11 → {4, 7}, membentuk 4 pasangan sisa untuk CRT.',
    6: 'CRT menghasilkan empat akar valid {4, 7, 26, 29} mod 33; diperlukan redundansi/padding untuk memastikan m = 7 adalah pesan asli.',
    7: 'Rabin-p memakai modulus N = p²q, kunci privat tunggal p, dan syarat 0 < m < p sehingga menghilangkan ambiguitas tanpa padding.',
    8: 'Dekripsi Rabin-p mengangkat akar mod p ke mod p² melalui Hensel lifting, lalu memilih satu akar yang memenuhi m < p.',
    9: 'Pada p = 11, q = 13, m = 7 (c = 49): jalur m_p = 4 menghasilkan 114 (ditolak karena ≥ 11), sedangkan m\'_p = 7 menghasilkan 7 (unik dan sah).',
    10: 'H-Rabin memperluas modulus menjadi n = p·q·r untuk mempersulit serangan faktorisasi dua faktor.',
    11: 'Dekripsi H-Rabin mencari akar pada ketiga prima lalu menggabungkan 2³ = 8 kombinasi dengan CRT 3-moduli.',
    12: 'Pada p = 3, q = 7, r = 11, m = 17 (n = 231, c = 58): bobot CRT 154, 99, 210 merekonstruksi 8 akar dan menemukan m = 17.',
    13: 'Tiga prima menambah penghalang faktorisasi bertahap, namun menggandakan kandidat dekripsi menjadi 2^k dan tetap menuntut panjang bit prima yang memadai.',
    14: 'Rabin-p paling unggul pada determinisme (1 akar) dan efisiensi kunci privat (1 prima); H-Rabin fokus pada kompleksitas modulus 3-prima.',
    15: 'Simulator BigInt memvalidasi syarat prima 4k+3, menghitung enkripsi kuadrat, serta menampilkan akar parsial, Hensel lifting, dan CRT secara langsung.',
    16: 'Pilih Rabin klasik untuk dasar IFP sederhana, Rabin-p bila butuh dekripsi unik tanpa padding, dan H-Rabin untuk penguatan struktur modulus tiga prima.'
  };

  function getMaxSteps(slideEl) {
    return parseInt(slideEl.dataset.steps || '0', 10);
  }

  function applyStepVisibility(slideEl, revealed) {
    const items = slideEl.querySelectorAll('.anim-step');
    items.forEach((el) => {
      const s = parseInt(el.dataset.step || '1', 10);
      const isShown = s <= revealed;
      el.classList.toggle('is-revealed', isShown);
      el.classList.toggle('is-current', s === revealed);
      if (el.dataset.winner === 'true') {
        el.classList.toggle('highlight-winner', isShown);
      }
      if (el.dataset.rejected === 'true') {
        el.classList.toggle('highlight-rejected', isShown);
      }
    });

    const slideNum = slideEl.dataset.slide;
    const dotsWrap = slideEl.querySelector(`[data-dots-for="${slideNum}"]`);
    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll('.sim-dot');
      dots.forEach((d, idx) => {
        const stepIdx = idx + 1;
        d.classList.toggle('done', stepIdx < revealed);
        d.classList.toggle('active', stepIdx === revealed);
      });
    }
  }

  slides.forEach((slideEl) => {
    const maxSteps = getMaxSteps(slideEl);
    const num = slideEl.dataset.slide;
    if (maxSteps > 0) {
      stepState[num] = 1;
      const dotsWrap = slideEl.querySelector(`[data-dots-for="${num}"]`);
      if (dotsWrap) {
        for (let i = 1; i <= maxSteps; i++) {
          const dot = document.createElement('span');
          dot.className = 'sim-dot';
          dot.title = `Langkah ${i}`;
          dot.addEventListener('click', () => {
            stopAutoPlay();
            stepState[num] = i;
            applyStepVisibility(slideEl, i);
          });
          dotsWrap.appendChild(dot);
        }
      }
      applyStepVisibility(slideEl, 1);

      slideEl.querySelector('[data-action="replay"]')?.addEventListener('click', () => {
        stopAutoPlay();
        stepState[num] = 0;
        applyStepVisibility(slideEl, 0);
        setTimeout(() => {
          stepState[num] = 1;
          applyStepVisibility(slideEl, 1);
        }, 120);
      });

      slideEl.querySelector('[data-action="next-step"]')?.addEventListener('click', () => {
        stopAutoPlay();
        advanceStepOrSlide(false);
      });

      slideEl.querySelector('[data-action="autoplay"]')?.addEventListener('click', (e) => {
        if (autoPlayTimer) {
          stopAutoPlay();
        } else {
          startAutoPlay(slideEl, e.currentTarget);
        }
      });
    }
  });

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    document.querySelectorAll('[data-action="autoplay"]').forEach((btn) => {
      btn.textContent = '▶ Putar Otomatis';
      btn.classList.remove('btn-mini--primary');
    });
  }

  function startAutoPlay(slideEl, btn) {
    stopAutoPlay();
    const num = slideEl.dataset.slide;
    const max = getMaxSteps(slideEl);
    if ((stepState[num] || 0) >= max) {
      stepState[num] = 0;
      applyStepVisibility(slideEl, 0);
    }
    btn.textContent = '⏸ Jeda';
    btn.classList.add('btn-mini--primary');
    autoPlayTimer = setInterval(() => {
      const cur = stepState[num] || 0;
      if (cur < max) {
        stepState[num] = cur + 1;
        applyStepVisibility(slideEl, stepState[num]);
      } else {
        stopAutoPlay();
      }
    }, 1350);
  }

  function goToSlide(index) {
    stopAutoPlay();
    currentIdx = Math.max(0, Math.min(totalSlides - 1, index));
    slides.forEach((s, idx) => s.classList.toggle('active', idx === currentIdx));

    const active = slides[currentIdx];
    const num = parseInt(active.dataset.slide, 10);
    hudCounter.textContent = `${num} / ${totalSlides}`;

    const hasSteps = getMaxSteps(active) > 0;
    hudStepBtn.style.opacity = hasSteps ? '1' : '0.45';

    document.getElementById('notesSlideLabel').textContent = `Poin Penting · Slide ${num} (${active.dataset.title || ''})`;
    document.getElementById('notesBody').textContent = keyPoints[num] || '';

    document.querySelectorAll('.overview-item').forEach((item, idx) => {
      item.classList.toggle('current', idx === currentIdx);
    });

    if (window.innerWidth < 900 || window.innerHeight < 520) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function advanceStepOrSlide(allowSlideJump = true) {
    const active = slides[currentIdx];
    const max = getMaxSteps(active);
    const num = active.dataset.slide;
    if (max > 0) {
      const cur = stepState[num] || 0;
      if (cur < max) {
        stepState[num] = cur + 1;
        applyStepVisibility(active, stepState[num]);
        return;
      }
    }
    if (allowSlideJump && currentIdx < totalSlides - 1) {
      goToSlide(currentIdx + 1);
    }
  }

  // Slide 3: Modular Square Mapping (mod 11)
  const wheelButtonsEl = document.getElementById('modWheelButtons');
  const wheelSvg = document.getElementById('modWheelSvg');
  const wheelReadout = document.getElementById('wheelReadout');

  if (wheelButtonsEl && wheelSvg) {
    const pMod = 11;
    const residues = [1, 3, 4, 5, 9];
    let selectedM = 4;

    for (let m = 1; m <= 10; m++) {
      const btn = document.createElement('button');
      btn.className = 'mod-btn';
      btn.textContent = `m=${m}`;
      btn.dataset.m = String(m);
      btn.addEventListener('click', () => {
        selectedM = m;
        renderWheel();
      });
      wheelButtonsEl.appendChild(btn);
    }

    function renderWheel() {
      const twin = pMod - selectedM;
      const res = (selectedM * selectedM) % pMod;
      wheelReadout.textContent = `${selectedM}² ≡ ${twin}² ≡ ${res} (mod 11)`;

      wheelButtonsEl.querySelectorAll('.mod-btn').forEach((b) => {
        const val = parseInt(b.dataset.m, 10);
        b.classList.toggle('selected', val === selectedM);
        b.classList.toggle('twin', val === twin && val !== selectedM);
      });

      const leftX = 72;
      const rightX = 368;
      let svgHtml = `
        <text x="${leftX}" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0a5e42">Plaintext m (1..10)</text>
        <text x="${rightX}" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0a5e42">Residu c = m² mod 11</text>
      `;

      const leftY = (m) => 34 + (m - 1) * 25.5;
      const rightY = (r) => 56 + residues.indexOf(r) * 51;

      for (let m = 1; m <= 10; m++) {
        const r = (m * m) % pMod;
        if (m === selectedM || m === twin) continue;
        const y1 = leftY(m);
        const y2 = rightY(r);
        svgHtml += `<path d="M ${leftX + 20} ${y1} C 185 ${y1}, 255 ${y2}, ${rightX - 24} ${y2}" fill="none" stroke="#dbece2" stroke-width="1.6"/>`;
      }

      [selectedM, twin].forEach((mVal, i) => {
        const y1 = leftY(mVal);
        const y2 = rightY(res);
        const color = i === 0 ? '#0a6847' : '#d97706';
        svgHtml += `
          <path d="M ${leftX + 20} ${y1} C 185 ${y1}, 255 ${y2}, ${rightX - 24} ${y2}"
                fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"
                stroke-dasharray="420" stroke-dashoffset="0">
            <animate attributeName="stroke-dashoffset" from="420" to="0" dur="0.45s" fill="freeze"/>
          </path>
        `;
      });

      for (let m = 1; m <= 10; m++) {
        const y = leftY(m);
        const isPrimary = m === selectedM;
        const isTwin = m === twin;
        const fill = isPrimary ? '#0a6847' : isTwin ? '#fef3c7' : '#f4faf6';
        const stroke = isPrimary ? '#0a6847' : isTwin ? '#d97706' : '#b7dcc6';
        const textFill = isPrimary ? '#ffffff' : isTwin ? '#92400e' : '#1e293b';
        svgHtml += `
          <g style="cursor:pointer" data-wheel-m="${m}">
            <rect x="${leftX - 20}" y="${y - 10}" width="40" height="20" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
            <text x="${leftX}" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="${textFill}">${m}</text>
          </g>
        `;
      }

      residues.forEach((r) => {
        const y = rightY(r);
        const isHit = r === res;
        const fill = isHit ? '#0a6847' : '#eef5fb';
        const stroke = isHit ? '#0a6847' : '#bcd6ea';
        const textFill = isHit ? '#ffffff' : '#0f172a';
        svgHtml += `
          <g>
            <circle cx="${rightX}" cy="${y}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
            <text x="${rightX}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${textFill}">${r}</text>
          </g>
        `;
      });

      wheelSvg.innerHTML = svgHtml;
      wheelSvg.querySelectorAll('[data-wheel-m]').forEach((g) => {
        g.addEventListener('click', () => {
          selectedM = parseInt(g.dataset.wheelM, 10);
          renderWheel();
        });
      });
    }

    renderWheel();
  }

  // Slide 15: Live BigInt Simulator
  function isPrimeBig(n) {
    if (n < 2n) return false;
    if (n === 2n || n === 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n) {
      if (n % i === 0n || n % (i + 2n) === 0n) return false;
    }
    return true;
  }

  function modPow(base, exp, mod) {
    let res = 1n;
    let b = ((base % mod) + mod) % mod;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * b) % mod;
      b = (b * b) % mod;
      e >>= 1n;
    }
    return res;
  }

  function modInv(a, m) {
    let [oldR, r] = [((a % m) + m) % m, m];
    let [oldS, s] = [1n, 0n];
    while (r !== 0n) {
      const q = oldR / r;
      [oldR, r] = [r, oldR - q * r];
      [oldS, s] = [s, oldS - q * s];
    }
    if (oldR !== 1n) return null;
    return ((oldS % m) + m) % m;
  }

  function modNorm(x, m) {
    return ((x % m) + m) % m;
  }

  let labAlgo = 'rabin';
  const inP = document.getElementById('inP');
  const inQ = document.getElementById('inQ');
  const inR = document.getElementById('inR');
  const inM = document.getElementById('inM');
  const wrapR = document.getElementById('wrapR');
  const labOutput = document.getElementById('labOutput');
  const labError = document.getElementById('labError');

  function applyLabPreset(kind) {
    if (kind === 'basic') {
      if (labAlgo === 'rabin') { inP.value = 3; inQ.value = 11; inM.value = 7; }
      else if (labAlgo === 'rabinp') { inP.value = 11; inQ.value = 13; inM.value = 7; }
      else { inP.value = 3; inQ.value = 7; inR.value = 11; inM.value = 17; }
    } else {
      if (labAlgo === 'rabin') { inP.value = 19; inQ.value = 23; inM.value = 105; }
      else if (labAlgo === 'rabinp') { inP.value = 23; inQ.value = 31; inM.value = 19; }
      else { inP.value = 7; inQ.value = 11; inR.value = 19; inM.value = 123; }
    }
    runLabSimulation();
  }

  document.getElementById('labTabs')?.querySelectorAll('.lab-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lab-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      labAlgo = tab.dataset.algo;
      wrapR.style.display = labAlgo === 'hrabin' ? 'flex' : 'none';
      applyLabPreset('basic');
    });
  });

  document.getElementById('btnPreset1')?.addEventListener('click', () => applyLabPreset('basic'));
  document.getElementById('btnPreset2')?.addEventListener('click', () => applyLabPreset('medium'));
  document.getElementById('btnRunLab')?.addEventListener('click', runLabSimulation);

  function addLabStep(stepsHtml, title, body, delayIdx, isWin = false) {
    const border = isWin ? 'border-color:var(--emerald-700);background:#dff5e8;' : '';
    stepsHtml.push(`
      <div class="lab-step-item" style="animation-delay:${delayIdx * 0.14}s;${border}">
        <div style="font-weight:800;color:var(--emerald-900);margin-bottom:2px;">${title}</div>
        <div>${body}</div>
      </div>
    `);
  }

  function runLabSimulation() {
    if (!labOutput) return;
    labError.style.display = 'none';
    labOutput.innerHTML = '';

    try {
      const p = BigInt(inP.value);
      const q = BigInt(inQ.value);
      const m = BigInt(inM.value);
      const steps = [];

      if (!isPrimeBig(p) || p % 4n !== 3n) {
        throw new Error('Bilangan p harus prima dan memenuhi p ≡ 3 (mod 4), contoh: 3, 7, 11, 19, 23.');
      }
      if (!isPrimeBig(q)) {
        throw new Error('Bilangan q harus bilangan prima.');
      }

      if (labAlgo === 'rabin') {
        if (q % 4n !== 3n || p === q) throw new Error('Untuk Rabin klasik, p ≠ q dan keduanya harus prima ≡ 3 (mod 4).');
        const n = p * q;
        if (m <= 0n || m >= n) throw new Error(`Plaintext m harus memenuhi 0 < m < n (${n}).`);
        const c = modPow(m, 2n, n);
        addLabStep(steps, '1. Key Generation & Enkripsi (Rabin Klasik)',
          `Modulus publik <strong>n = ${p} × ${q} = ${n}</strong>. Ciphertext <strong>c = ${m}² mod ${n} = ${c}</strong>.`, 0);

        const mp = modPow(c, (p + 1n) / 4n, p);
        const mp2 = modNorm(p - mp, p);
        const mq = modPow(c, (q + 1n) / 4n, q);
        const mq2 = modNorm(q - mq, q);
        addLabStep(steps, '2. Akar Kuadrat Parsial',
          `mod ${p}: <strong>±${mp} → {${mp}, ${mp2}}</strong> &nbsp;|&nbsp; mod ${q}: <strong>±${mq} → {${mq}, ${mq2}}</strong>.`, 1);

        const qInv = modInv(q, p);
        const pInv = modInv(p, q);
        addLabStep(steps, '3. Bobot CRT 2-Moduli',
          `q⁻¹ mod p = ${qInv}, p⁻¹ mod q = ${pInv}. Rumus: <code>x = (a·${q}·${qInv} + b·${p}·${pInv}) mod ${n}</code>.`, 2);

        const roots = [];
        for (const a of [mp, mp2]) {
          for (const b of [mq, mq2]) {
            const x = modNorm(a * q * qInv + b * p * pInv, n);
            roots.push({ pair: `(${a}, ${b})`, x });
          }
        }
        const listStr = roots.map((r) =>
          `<span style="display:inline-block;padding:3px 9px;border-radius:7px;margin:2px;font-weight:800;${r.x === m ? 'background:#0a6847;color:#fff;' : 'background:#eef5ee;color:#0f172a;'}">${r.pair} → ${r.x}${r.x === m ? ' ✓' : ''}</span>`
        ).join(' ');
        addLabStep(steps, '4. 4 Kandidat Plaintext (Verifikasi x² mod n = c)',
          `${listStr}<div style="margin-top:4px;font-size:12px;color:#0a5e42;">Kandidat asli <strong>m = ${m}</strong> ditandai hijau.</div>`, 3, true);

      } else if (labAlgo === 'rabinp') {
        if (p === q) throw new Error('Untuk Rabin-p, pilih p ≠ q.');
        const N = p * p * q;
        if (m <= 0n || m >= p) throw new Error(`Syarat Rabin-p: plaintext m harus memenuhi 0 < m < p (${p}).`);
        const c = modPow(m, 2n, N);
        addLabStep(steps, '1. Key Generation & Enkripsi (Rabin-p)',
          `Modulus publik <strong>N = ${p}² × ${q} = ${N}</strong>, kunci privat <strong>p = ${p}</strong>. Ciphertext <strong>c = ${m}² mod ${N} = ${c}</strong>.`, 0);

        const mp = modPow(c, (p + 1n) / 4n, p);
        const mpPrime = modNorm(p - mp, p);
        addLabStep(steps, `2. Akar Modulo p = ${p}`,
          `c mod ${p} = ${c % p} → m<sub>p</sub> = <strong>${mp}</strong> dan m'<sub>p</sub> = ${p} − ${mp} = <strong>${mpPrime}</strong>.`, 1);

        const p2 = p * p;
        function henselLift(root) {
          const num = root * root - c;
          if (num === 0n) return { val: modNorm(root, p2), note: `(${root}² − ${c}) = 0 → suku koreksi 0` };
          const inv2r = modInv(2n * root, p2);
          const corr = modNorm(num * inv2r, p2);
          const lifted = modNorm(root - corr, p2);
          return { val: lifted, note: `num=${num}, (2·${root})⁻¹ mod ${p2}=${inv2r} → ${root} − ${corr} ≡ <strong>${lifted}</strong> (mod ${p2})` };
        }
        const r1 = henselLift(mp);
        const r2 = henselLift(mpPrime);
        addLabStep(steps, `3. Hensel Lifting ke mod p² = ${p2}`,
          `• Kandidat ${mp}: ${r1.note}<br/>• Kandidat ${mpPrime}: ${r2.note}`, 2);

        const winner = r1.val < p ? r1.val : r2.val;
        addLabStep(steps, `4. Seleksi Unik (Syarat 0 < m < ${p})`,
          `Hanya <strong>m = ${winner}</strong> yang memenuhi 0 &lt; m &lt; ${p} ✓`, 3, true);

      } else {
        const r = BigInt(inR.value);
        if (!isPrimeBig(r) || r % 4n !== 3n || q % 4n !== 3n || p === q || p === r || q === r) {
          throw new Error('Untuk H-Rabin, p, q, r harus 3 prima berbeda dan masing-masing ≡ 3 (mod 4).');
        }
        const n = p * q * r;
        if (m <= 0n || m >= n) throw new Error(`Plaintext m harus memenuhi 0 < m < n (${n}).`);
        const c = modPow(m, 2n, n);
        addLabStep(steps, '1. KeyGen & Enkripsi (H-Rabin 3-Prima)',
          `Modulus publik <strong>n = ${p} × ${q} × ${r} = ${n}</strong>. Ciphertext <strong>c = ${m}² mod ${n} = ${c}</strong>.`, 0);

        const mp = modPow(c, (p + 1n) / 4n, p);
        const mq = modPow(c, (q + 1n) / 4n, q);
        const mr = modPow(c, (r + 1n) / 4n, r);
        const rp = [mp, modNorm(p - mp, p)];
        const rq = [mq, modNorm(q - mq, q)];
        const rr = [mr, modNorm(r - mr, r)];
        addLabStep(steps, '2. Akar Parsial di 3 Moduli',
          `mod ${p}: <strong>{${rp.join(', ')}}</strong> | mod ${q}: <strong>{${rq.join(', ')}}</strong> | mod ${r}: <strong>{${rr.join(', ')}}</strong>.`, 1);

        const Np = q * r, Nq = p * r, Nr = p * q;
        const bp = modInv(Np, p), bq = modInv(Nq, q), br = modInv(Nr, r);
        addLabStep(steps, '3. Bobot CRT 3-Moduli',
          `N<sub>p</sub>b<sub>p</sub> = ${Np}·${bp} = <strong>${Np * bp}</strong> | N<sub>q</sub>b<sub>q</sub> = ${Nq}·${bq} = <strong>${Nq * bq}</strong> | N<sub>r</sub>b<sub>r</sub> = ${Nr}·${br} = <strong>${Nr * br}</strong>.`, 2);

        const branches = [];
        for (const ap of rp) {
          for (const aq of rq) {
            for (const ar of rr) {
              const x = modNorm(ap * Np * bp + aq * Nq * bq + ar * Nr * br, n);
              branches.push({ tup: `(${ap},${aq},${ar})`, x });
            }
          }
        }
        const badgeHtml = branches.map((b) =>
          `<span style="display:inline-block;padding:3px 8px;border-radius:7px;margin:2px;font-size:12.5px;font-weight:800;${b.x === m ? 'background:#0a6847;color:#fff;' : 'background:#eef5ee;color:#0f172a;'}">${b.tup} → ${b.x}${b.x === m ? ' ✓' : ''}</span>`
        ).join(' ');
        addLabStep(steps, '4. 8 Kandidat Plaintext H-Rabin', `${badgeHtml}`, 3, true);
      }

      labOutput.innerHTML = steps.join('');
    } catch (err) {
      labError.textContent = err.message || 'Input tidak valid.';
      labError.style.display = 'block';
    }
  }

  runLabSimulation();

  // Overview Grid, Stopwatch, Key Points & Keyboard Shortcuts
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const notesDrawer = document.getElementById('notesDrawer');
  const hudNotesBtn = document.getElementById('hudNotes');
  const hudTimer = document.getElementById('hudTimer');

  slides.forEach((s, idx) => {
    const item = document.createElement('button');
    item.className = 'overview-item';
    item.innerHTML = `
      <span class="overview-item-num">Slide ${s.dataset.slide}</span>
      <span class="overview-item-title">${s.dataset.title || ''}</span>
    `;
    item.addEventListener('click', () => {
      goToSlide(idx);
      overviewModal.classList.remove('open');
    });
    overviewGrid.appendChild(item);
  });

  let timerRunning = false;
  let elapsedSec = 0;
  let timerInterval = null;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        elapsedSec++;
        hudTimer.textContent = formatTime(elapsedSec);
      }, 1000);
    }
  }

  hudTimer.addEventListener('click', toggleTimer);
  document.getElementById('hudPrev').addEventListener('click', () => goToSlide(currentIdx - 1));
  document.getElementById('hudNext').addEventListener('click', () => goToSlide(currentIdx + 1));
  document.getElementById('hudStep').addEventListener('click', () => advanceStepOrSlide(true));
  document.getElementById('hudGrid').addEventListener('click', () => overviewModal.classList.toggle('open'));
  document.getElementById('closeOverview').addEventListener('click', () => overviewModal.classList.remove('open'));

  hudNotesBtn.addEventListener('click', () => {
    notesDrawer.classList.toggle('open');
    hudNotesBtn.classList.toggle('active', notesDrawer.classList.contains('open'));
  });

  document.getElementById('hudFs').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  document.getElementById('hudHide').addEventListener('click', () => {
    document.body.classList.toggle('hud-hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goToSlide(currentIdx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentIdx - 1);
    } else if (e.key === ' ') {
      e.preventDefault();
      advanceStepOrSlide(true);
    } else if (e.key === 'r' || e.key === 'R') {
      slides[currentIdx].querySelector('[data-action="replay"]')?.click();
    } else if (e.key === 'g' || e.key === 'G') {
      overviewModal.classList.toggle('open');
    } else if (e.key === 'n' || e.key === 'N') {
      notesDrawer.classList.toggle('open');
      hudNotesBtn.classList.toggle('active', notesDrawer.classList.contains('open'));
    } else if (e.key === 't' || e.key === 'T') {
      toggleTimer();
    } else if (e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (e.key === 'h' || e.key === 'H') {
      document.body.classList.toggle('hud-hidden');
    } else if (e.key === 'Escape') {
      overviewModal.classList.remove('open');
      document.body.classList.remove('hud-hidden');
    }
  });

  goToSlide(0);
})();
