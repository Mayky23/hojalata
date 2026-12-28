/* La web de Hojalata: la portada que se mueve, el huerto para dibujar rutas, la cuadrilla y la fila de la carretera. */
(function () {
  'use strict';
  const H = {"j_tosti":[156,214,80,195,5],"j_moka":[191,252,83,234,5],"j_tete":[144,170,66,155,5],"j_bombo":[158,213,70,200,5],"j_zumbon":[245,166,122,187,5],"j_casete":[260,221,126,208,5],"j_zas":[249,241,127,223,5],"j_trompa":[182,183,105,144,5],"j_paja":[251,294,119,285,5],"j_nevi":[152,228,77,205,5],"huerto":{"w_furgo":[2,2,447,250,211.1,200.8,153.5],"w_puesto":[451,2,161,189,80.5,121.9,153.8],"r_moka0_e1":[614,2,139,174,55.2,137.2,107.0],"r_moka0_w1":[755,2,137,174,52.2,137.2,107.4],"r_moka0_w3":[2,254,161,174,76.2,131.8,107.3],"r_moka0_w5":[165,254,163,174,78.4,130.8,107.1],"b_v0":[330,254,50,173,23.8,93.9,154.8],"b_v1":[382,254,51,173,23.5,93.9,153.0],"b_v2":[435,254,52,173,23.6,93.9,153.6],"r_moka0_s5":[489,254,157,170,72.2,126.2,107.3],"r_moka0_w0":[648,254,156,168,71.3,127.3,107.2],"r_moka0_w6":[806,254,156,166,71.3,128.4,107.2],"r_tosti0_w3":[2,430,137,165,56.2,126.6,107.4],"r_tosti0_w5":[141,430,138,165,55.9,126.6,106.9],"r_moka0_s3":[281,430,154,165,69.5,121.0,106.9],"r_moka0_w4":[437,430,154,165,69.1,123.4,107.5],"r_moka0_w7":[593,430,159,165,74.4,121.8,107.1],"r_moka0_s1":[754,430,160,164,75.3,137.7,107.2],"r_moka0_s4":[2,597,143,164,58.4,122.5,107.1],"r_tosti0_w1":[147,597,140,162,56.1,123.6,107.2],"r_tosti0_w4":[289,597,138,161,55.9,122.6,106.9],"c_rabano_4":[429,597,203,161,89.5,112.2,153.4],"r_tosti0_w0":[634,597,138,159,55.9,120.7,106.9],"r_moka0_s0":[774,597,150,159,65.1,121.5,107.5],"r_moka0_s2":[2,763,150,159,65.1,121.5,107.5],"r_tosti0_w7":[154,763,134,158,56.2,119.8,107.5],"r_tosti0_w6":[290,763,131,157,56.0,118.6,107.0],"r_moka0_s6":[423,763,155,155,70.4,113.5,107.1],"r_moka0_n3":[580,763,157,151,72.2,115.9,107.3],"r_moka0_e3":[739,763,148,150,63.3,106.8,107.2],"r_moka0_n5":[2,924,154,150,69.5,115.8,106.9],"r_moka0_e6":[158,924,153,149,68.2,107.4,107.3],"r_moka0_s7":[313,924,153,148,68.2,106.5,107.3],"r_moka0_e5":[468,924,146,147,61.0,103.9,107.5],"r_tosti0_s5":[616,924,136,145,52.9,116.2,107.2],"r_tosti0_s1":[754,924,137,144,53.0,115.3,107.4],"r_moka0_e0":[2,1076,156,144,71.3,102.5,107.2],"r_moka0_e4":[160,1076,144,144,59.3,106.5,107.2],"r_moka0_n1":[306,1076,162,144,77.5,112.9,106.9],"r_moka0_e7":[470,1076,144,143,59.3,99.9,107.2],"r_tosti0_s4":[616,1076,136,142,52.9,113.4,107.2],"r_tosti0_e1":[754,1076,136,142,55.3,103.0,107.2],"c_rabano_3":[2,1222,194,142,81.8,97.4,153.9],"r_tosti0_e4":[198,1222,136,139,55.3,99.9,107.2],"r_tosti0_e5":[336,1222,139,139,55.2,99.9,107.0],"r_tosti0_s0":[477,1222,134,138,53.0,109.2,107.5],"r_tosti0_s2":[613,1222,134,138,53.0,109.2,107.5],"r_tosti0_s3":[749,1222,136,138,52.9,109.4,107.2],"r_moka0_n0":[2,1366,150,138,65.1,100.6,107.5],"r_moka0_n4":[154,1366,156,138,71.3,103.6,107.2],"r_moka0_n6":[312,1366,143,138,58.4,103.6,107.1],"r_moka0_n7":[457,1366,153,138,68.2,111.0,107.3],"r_tosti0_e3":[612,1366,138,135,55.1,95.9,106.9],"r_tosti0_s7":[752,1366,136,133,52.9,104.2,107.2],"r_tosti0_e0":[890,1366,130,133,55.1,93.8,106.9],"r_tosti0_s6":[2,1506,130,131,52.7,102.3,106.9],"r_tosti0_e7":[134,1506,138,131,55.1,91.9,106.9],"t_seco2":[274,1506,146,127,73.0,65.9,154.0],"t_seco0":[422,1506,146,126,73.0,65.0,154.0],"t_seco1":[570,1506,146,126,73.0,65.0,154.0],"r_tosti0_e6":[718,1506,134,123,55.4,83.9,107.5],"c_rabano_2":[2,1639,175,119,69.5,79.9,153.4],"r_tosti0_n3":[179,1639,138,118,53.0,89.4,107.5],"r_tosti0_n5":[319,1639,138,118,53.0,89.2,107.5],"r_tosti0_n1":[459,1639,138,117,53.0,88.2,107.5],"c_rabano_1":[599,1639,195,117,97.5,63.4,153.4],"r_tosti0_n7":[796,1639,138,113,53.0,84.2,107.5],"c_rabano_0":[2,1760,105,111,49.7,59.2,153.9],"r_tosti0_n4":[109,1760,138,110,53.0,81.4,107.5],"r_tosti0_n6":[249,1760,138,107,53.0,78.3,107.5],"r_tosti0_n0":[389,1760,138,104,53.0,75.3,107.5],"g_rabano":[529,1760,73,99,50.1,96.6,104.3],"b_c0":[604,1760,67,77,25.5,56.9,153.1],"b_c2":[673,1760,77,71,38.5,42.3,154.0],"b_c1":[752,1760,66,70,25.4,50.1,152.7],"b_h2":[820,1760,174,49,86.6,32.1,153.2],"b_h1":[2,1873,175,46,86.7,29.1,153.4],"b_h3":[179,1873,175,44,86.7,27.2,153.4],"b_h0":[356,1873,174,43,86.6,26.3,153.2]},"fila":{"f_furgo":[2,2,423,241,221.9,241.5,155.9],"a_moka0_0":[427,2,80,141,40.0,124.5,98.7],"a_moka0_4":[509,2,108,140,68.3,124.5,99.1],"a_moka0_1":[619,2,80,139,40.0,122.4,98.7],"a_paja0_2":[701,2,90,139,39.3,132.8,98.3],"a_paja0_3":[793,2,86,139,43.0,132.8,98.4],"a_moka0_3":[881,2,103,138,61.6,122.0,98.3],"a_paja0_4":[2,245,84,137,49.6,130.8,99.1],"a_moka0_2":[88,245,89,136,48.1,119.5,98.3],"a_moka0_5":[179,245,102,136,62.6,120.5,98.4],"a_moka0_7":[283,245,85,136,45.1,120.0,98.5],"a_moka0_6":[370,245,89,134,49.4,117.9,98.9],"a_tosti0_0":[461,245,87,133,43.5,115.9,98.4],"a_tosti0_3":[550,245,87,133,43.5,116.4,98.4],"a_tosti0_4":[639,245,87,133,43.5,116.0,98.4],"a_tosti0_1":[728,245,87,132,43.5,115.5,98.4],"a_tosti0_2":[817,245,87,131,43.5,113.9,98.4],"a_paja0_1":[906,245,85,131,44.1,124.8,98.5],"a_tosti0_5":[2,384,88,127,44.3,110.4,98.9],"a_paja0_5":[92,384,80,127,49.2,120.8,99.3],"a_tosti0_7":[174,384,88,126,44.5,109.4,98.4],"a_bombo0_0":[264,384,89,126,41.4,117.8,98.3],"a_zas0_0":[355,384,66,126,39.3,113.7,99.5],"a_bombo0_4":[423,384,92,124,43.9,115.8,99.3],"a_zas0_1":[517,384,68,124,38.7,113.2,99.4],"a_tosti0_6":[587,384,89,123,45.5,105.9,98.3],"a_bombo0_5":[678,384,94,123,46.2,114.8,98.7],"a_bombo0_7":[774,384,94,123,46.0,114.8,99.2],"a_zas0_7":[870,384,67,122,41.6,117.4,98.7],"a_bombo0_1":[2,513,88,121,38.3,112.8,98.4],"a_bombo0_6":[92,513,95,120,47.2,111.8,98.6],"a_zas0_2":[189,513,73,120,40.7,113.4,99.1],"a_paja0_0":[264,513,77,120,46.3,113.3,98.9],"a_nevi0_5":[343,513,87,120,48.2,106.5,98.4],"a_nevi0_6":[432,513,89,120,50.2,106.0,98.3],"a_nevi0_7":[523,513,88,120,49.2,106.6,98.4],"a_bombo0_3":[613,513,90,119,40.3,110.8,98.3],"a_casete0_7":[705,513,113,119,64.8,103.0,98.9],"a_zas0_6":[820,513,72,119,44.0,119.6,98.4],"a_paja0_7":[894,513,75,119,46.4,111.8,99.0],"a_bombo0_2":[2,636,92,118,38.7,108.2,99.3],"a_zas0_5":[96,636,75,118,44.3,115.0,99.0],"a_paja0_6":[173,636,73,118,46.1,110.3,98.4],"a_nevi0_0":[248,636,83,118,44.1,104.1,98.6],"a_nevi0_4":[333,636,84,118,44.9,104.0,99.1],"a_casete0_6":[419,636,110,117,66.5,100.5,99.1],"a_casete0_0":[531,636,119,115,64.7,98.5,98.7],"a_zas0_4":[652,636,81,115,43.6,109.9,98.7],"a_casete0_5":[735,636,106,114,64.0,98.0,99.2],"a_trompa0_0":[843,636,83,114,39.9,85.2,98.6],"a_nevi0_1":[928,636,77,113,38.2,99.6,98.2],"a_nevi0_3":[2,756,79,113,39.8,99.6,99.4],"a_zas0_3":[83,756,75,112,41.9,110.0,98.3],"a_trompa0_7":[160,756,85,111,43.3,83.6,99.1],"a_nevi0_2":[247,756,76,111,37.0,97.0,98.9],"a_casete0_4":[325,756,103,109,59.0,92.4,98.8],"a_casete0_1":[430,756,121,103,63.1,87.0,98.7],"a_trompa0_1":[553,756,94,103,46.5,80.5,99.2],"a_zumbon0_2":[649,756,139,102,70.5,105.7,98.5],"a_casete0_3":[790,756,107,102,57.9,86.1,98.7],"a_zumbon0_1":[2,871,139,99,70.8,106.4,98.9],"a_zumbon0_3":[143,871,139,99,70.8,106.4,98.9],"a_casete0_2":[284,871,116,99,60.3,82.4,98.4],"a_trompa0_6":[402,871,95,99,50.9,79.6,98.6],"a_trompa0_5":[499,871,108,98,59.5,80.6,99.1],"a_trompa0_4":[609,871,121,96,69.6,81.7,98.7],"a_trompa0_2":[732,871,102,94,50.7,76.0,98.4],"a_trompa0_3":[836,871,120,94,67.3,78.1,99.1],"a_tete0_0":[2,972,85,93,47.2,82.2,98.5],"a_tete0_4":[89,972,99,93,50.8,82.2,98.5],"a_tete0_5":[190,972,97,93,52.7,82.1,99.1],"a_tete0_7":[289,972,87,92,50.5,81.1,99.0],"a_zumbon0_0":[378,972,138,92,70.8,105.6,98.9],"a_zumbon0_4":[518,972,138,92,70.8,105.6,98.9],"a_tete0_6":[658,972,92,89,52.3,78.2,99.3],"a_tete0_1":[752,972,88,87,44.3,76.2,98.9],"a_tete0_3":[842,972,97,86,47.2,75.2,98.6],"a_zumbon0_5":[2,1067,136,84,70.1,99.8,98.6],"a_zumbon0_7":[140,1067,136,84,70.1,99.8,98.6],"a_tete0_2":[278,1067,93,82,44.4,71.1,99.3],"a_zumbon0_6":[373,1067,136,81,70.3,96.3,99.0],"f_rd0":[511,1067,75,70,130.1,39.3,155.2],"f_rd1":[588,1067,76,70,131.5,39.3,156.2],"f_rd2":[666,1067,75,70,130.1,39.3,155.2],"f_rd3":[743,1067,76,70,131.5,39.3,156.2],"f_rd4":[821,1067,75,70,130.1,39.3,155.2],"f_rd5":[898,1067,76,70,131.5,39.3,156.2],"f_rd6":[2,1153,75,70,130.1,39.3,155.2],"f_rd7":[79,1153,76,70,131.5,39.3,156.2],"f_rt0":[157,1153,76,69,-86.3,57.3,156.2],"f_rt1":[235,1153,76,69,-86.3,57.3,156.2],"f_rt2":[313,1153,76,69,-86.3,57.3,156.2],"f_rt3":[391,1153,76,69,-86.3,57.3,156.2],"f_rt4":[469,1153,76,69,-86.3,57.3,156.2],"f_rt5":[547,1153,76,69,-86.3,57.3,156.2],"f_rt6":[625,1153,76,69,-86.3,57.3,156.2],"f_rt7":[703,1153,76,69,-86.3,57.3,156.2]},"furgo":{"z_furgo":[2,2,729,468,382.5,415.8,270.0]},"suelos":{"zt_furgo":[2,2,428,55,194.0,9.1,210.1],"zt_bombo":[432,2,174,46,74.1,26.8,188.7],"zt_tosti":[608,2,192,41,96.0,16.3,189.2],"zs_moka_0":[802,2,103,39,52.2,8.7,42.0],"zt_nevi":[2,59,186,39,92.7,19.9,188.8],"zt_moka":[190,59,176,38,89.1,15.1,189.3],"zt_tete":[368,59,158,38,82.2,17.6,189.6],"zt_casete":[528,59,180,38,90.4,19.0,189.1],"zt_trompa":[710,59,155,38,68.1,18.4,188.5],"zs_tosti_0":[867,59,81,35,49.9,6.0,41.9],"zs_paja_0":[2,100,90,34,52.3,3.2,41.9],"zs_nevi_0":[94,100,69,34,47.2,4.6,42.2],"zs_bombo_0":[165,100,61,33,38.2,6.7,42.1],"zs_casete_0":[228,100,74,31,42.2,4.5,41.9],"zs_tete_0":[304,100,57,29,37.9,4.6,41.7],"zs_trompa_0":[363,100,54,27,34.4,6.0,42.1],"zt_paja":[419,100,79,27,39.5,15.6,188.8]},"h_candela":[282,354,157.0,326.4,5,221.0],"h_ohmaira":[286,385,160.0,357.4,5,221.0],"h_tuercas":[290,364,163.0,336.4,5,221.0],"h_virtudes":[272,366,150.0,339.4,5,221.0],"h_nino":[248,293,133.0,267.4,5,221.0],"h_revi":[290,394,163.0,366.4,5,221.0],"h_lola":[278,365,154.0,337.4,5,221.0],"h_cachivache":[286,408,160.0,380.3,5,221.0]};
  const TAU = Math.PI * 2, GY = .84, raiz = document.documentElement.getAttribute('data-raiz') || '', quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = q => document.querySelector(q), rr = (a, b) => a + Math.random() * (b - a), suave = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

  // ---------- dibujos ----------
  const IM = {};
  function hoja(n) {
    if (IM[n]) return IM[n]; const im = new Image(), q = IM[n] = { im, ok: false }; im.decoding = 'async';
    q.p = new Promise(r => { const fin = () => { q.ok = true; r(q); }; im.onload = () => im.decode ? im.decode().then(fin, fin) : fin(); im.onerror = () => r(q); }); im.src = raiz + 'img/' + n + '.webp'; return q;
  }
  // de una hoja suelta, con el ancla en (x, y); T = puntos por casilla
  function dib(c, h, n, x, y, T, sx, sy, rot) {
    const q = H[h][n], s = hoja(h); if (!q || !s.ok) return; const e = T / q[6]; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(e * (sx || 1), e * (sy || 1)); c.drawImage(s.im, q[0], q[1], q[2], q[3], -q[4], -q[5], q[2], q[3]); c.restore();
  }
  const EJ = 176; // puntos por casilla de las hojas de la cuadrilla
  function dibJ(c, id, n, x, y, T, sx, sy, rot) {
    const q = H['j_' + id], s = hoja('j_' + id); if (!s.ok) return; const e = T / EJ; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(e * (sx || 1), e * (sy || 1)); c.drawImage(s.im, n % q[4] * q[0], Math.floor(n / q[4]) * q[1], q[0], q[1], -q[2], -q[3], q[0], q[1]); c.restore();
  }

  // ---------- un solo reloj; lo que no se ve en pantalla no se pinta ----------
  const ESC = []; let reloj = 0, ult = 0;
  function escena(el, mide, paso) {
    const e = { el, mide, paso, ve: false, t: 0 }; ESC.push(e);
    if ('IntersectionObserver' in window) new IntersectionObserver(L => { e.ve = L[L.length - 1].isIntersecting; arranca(); }, { rootMargin: '80px' }).observe(el); else e.ve = true; arranca(); return e;
  }
  function arranca() { if (!reloj && ESC.some(e => e.ve)) { ult = performance.now(); reloj = requestAnimationFrame(cuadro); } }
  function cuadro(ms) {
    const dt = Math.min(.05, Math.max(0, (ms - ult) / 1000)); ult = ms; let hay = false;
    for (const e of ESC) if (e.ve) { hay = true; e.t += dt; if (e.mide()) e.paso(dt, e.t); } reloj = hay ? requestAnimationFrame(cuadro) : 0;
  }
  // el lienzo sigue al tamano que le da la pagina
  function lienzo(cv, an, al) { // an y al: lo que mide por dentro, o nada para usar puntos de la pagina
    const c = cv.getContext('2d'), L = { c, W: 0, H: 0, k: 1 }; L.mide = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false; const d = Math.min(2.5, window.devicePixelRatio || 1), pw = Math.round(w * d), ph = Math.round(h * d); if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; L.nuevo = true; }
      L.W = an || w; L.H = al || h; L.k = pw / L.W; c.setTransform(L.k, 0, 0, L.k, 0, 0); c.imageSmoothingQuality = 'high'; c.clearRect(0, 0, L.W, L.H); return true;
    }; return L;
  }

  // ---------- vapor, notas, migas ----------
  function polvo() {
    const P = []; return {
      pon(q) { P.push(Object.assign({ t: 0, d: .8, vx: 0, vy: 0, g: 0, r: 2, r1: 0, k: 'm', c: '#fff', a: 1, v: 0 }, q)); if (P.length > 140) P.shift(); },
      vapor(x, y, n, r, col) { for (let i = 0; i < n; i++) this.pon({ k: 'n', x: x + rr(-r, r), y: y + rr(-r * .5, r * .5), vx: rr(-5, 5), vy: rr(-24, -13), r: r * rr(.7, 1.1), r1: r * 2.1, d: rr(.7, 1.2), c: col || '255,255,255', a: .5 }); },
      nota(x, y, n) { for (let i = 0; i < n; i++) this.pon({ k: 't', x: x + rr(-34, 34), y: y - rr(62, 84), vx: rr(-10, 10), vy: rr(-34, -20), r: rr(15, 20), d: rr(1, 1.5), c: ['#FFE27A', '#FFFFFF', '#7DE8D2'][i % 3], s: Math.random() < .5 ? '♪' : '♫', v: rr(-1, 1) }); },
      pinta(c, dt) {
        for (let i = P.length - 1; i >= 0; i--) {
          const p = P[i]; p.t += dt; if (p.t >= p.d) { P.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const u = p.t / p.d;
          if (p.k === 'n') { const r = p.r + (p.r1 - p.r) * u, g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r), a = p.a * Math.min(1, u * 5) * (1 - u); g.addColorStop(0, `rgba(${p.c},${a})`); g.addColorStop(.5, `rgba(${p.c},${a * .55})`); g.addColorStop(1, `rgba(${p.c},0)`); c.fillStyle = g; c.fillRect(p.x - r, p.y - r, r * 2, r * 2); continue; }
          c.save(); c.fillStyle = p.c; c.globalAlpha = p.k === 'l' ? Math.sin(u * Math.PI) * .8 : Math.min(1, (1 - u) * 2.4);
          if (p.k === 't') { c.translate(p.x + Math.sin(p.t * 4 + p.v * 5) * 4, p.y); c.rotate(p.v * .25); c.font = `800 ${p.r}px "Saira Semi Condensed",sans-serif`; c.textAlign = 'center'; c.lineWidth = 2.6; c.lineJoin = 'round'; c.strokeStyle = '#29272D'; c.strokeText(p.s, 0, 0); c.fillText(p.s, 0, 0); }
          else if (p.k === 'p') { c.translate(p.x, p.y); c.rotate(p.t * p.v + p.v); c.fillRect(-p.r, -.7, p.r * 2, 1.4); }
          else { c.beginPath(); c.arc(p.x + (p.k === 'l' ? Math.sin(p.t * 1.3 + p.r * 7) * 5 : 0), p.y, p.r, 0, TAU); c.fill(); } c.restore();
        }
      }
    };
  }

  // ---------- un robot de la cuadrilla: 0-7 en bucle, 8-13 su gracia, 14 con los ojos cerrados ----------
  const COMPAS = { tosti: .92, moka: 1.08, tete: 1.22, bombo: 1.14, zumbon: .98, casete: .86, zas: 1.05, trompa: 1.26, paja: 1.02, nevi: 1.32 }, AIRE = { zumbon: 1, zas: 1 };
  const SALTO = [[0, 0, 1, 1], [.16, 0, 1.09, .87], [.40, 25, .95, 1.07], [.54, 27, .97, 1.04], [.68, 22, .98, 1.03], [.84, 0, 1.08, .90], [1, 0, 1, 1]];
  const SUELTA = {
    tosti: (P, x, y, n) => { if (n === 1) for (let i = 0; i < 9; i++) P.pon({ x: x + rr(-18, 20), y: y - 78, vx: rr(-42, 42), vy: rr(-95, -40), g: 260, r: rr(1, 2), d: rr(.45, .8), c: i % 3 ? '#C9803A' : '#7A4420' }); },
    moka: (P, x, y, n) => { if (n > 0 && n < 5) P.vapor(x, y - 104, 2, 5); }, tete: (P, x, y, n) => { if (n > 0 && n < 4) P.vapor(x, y - 78, 2, 4); }, bombo: (P, x, y, n) => { if (n > 0 && n < 5) P.vapor(x, y - 84, 2, 4, '255,238,196'); },
    nevi: (P, x, y, n) => { if (n > 0 && n < 5) P.pon({ k: 'n', x: x + rr(-24, 6), y: y - rr(20, 58), vx: rr(-16, 2), vy: rr(4, 14), r: rr(4, 7), r1: 13, d: rr(.6, 1), c: '214,240,255', a: .5 }); }, casete: (P, x, y, n) => { if (n % 2) P.nota(x, y, 2); },
    paja: (P, x, y, n) => { if (n === 1 || n === 4) for (let i = 0; i < 5; i++) P.pon({ k: 'p', x: x + rr(-20, 20), y: y - rr(22, 50), vx: rr(-40, 40), vy: rr(-60, -10), g: 150, r: rr(3, 5), d: rr(.6, 1), c: '#F2CE6A', v: rr(-6, 6) }); }
  };
  function robot(id, k) {
    const a = { id, k, n: 0, f: k * .37 % 1, ac: -1, prox: 1.6 + k * 1.15 % 7 + Math.random() * 1.5, sal: -9, bl: false, t: 0 };
    a.saluda = () => { if (a.t - a.sal < .9) return; a.sal = a.t; if (a.ac < 0) { a.ac = a.t; a.n = 8; } };
    a.avanza = (dt, P, x, y) => {
      a.t += dt; const t = a.t; if (a.ac >= 0) { const n = Math.floor((t - a.ac) * 10); if (n >= 6) { a.ac = -1; a.f = 0; a.n = 0; a.prox = t + rr(4.5, 10); } else { if (a.n !== 8 + n || n === 0 && !a.ya) { a.n = 8 + n; if (SUELTA[id]) SUELTA[id](P, x, y, n); } a.ya = true; } return; }
      a.ya = false; const f0 = a.f; a.f += dt / COMPAS[id]; if (a.f >= 1) { a.f -= 1; a.bl = Math.random() < .34; if (t >= a.prox) { a.ac = t; a.n = 8; return; } } const n = Math.floor(a.f * 8) % 8; if (id === 'casete' && n % 4 === 0 && Math.floor(f0 * 8) !== n) P.nota(x, y, 1); a.n = n === 3 && a.bl ? 14 : n;
    };
    // lo que se estira, sube y ladea: [subida, ancho, alto, giro, dx, dy]
    a.gesto = () => {
      const t = a.t; let sx = 1, sy = 1, ro = 0, dx = 0, dy = 0, sube = 0; if (AIRE[id]) { const w = t * (id === 'zas' ? .95 : .8) + k; dx = Math.sin(w) * 11 + Math.sin(w * 2.3) * 3; dy = Math.sin(w * 1.7 + 1) * 6 + Math.sin(w * 3.1) * 1.6; ro = Math.cos(w) * .085; } else if (a.ac < 0) { const b = Math.cos(a.f * TAU * 2); sy = 1 - .012 * b; sx = 1 + .009 * b; }
      const u = (t - a.sal) / .9; if (u >= 0 && u < 1) { let i = 0; while (i < SALTO.length - 2 && u > SALTO[i + 1][0]) i++; const A = SALTO[i], B = SALTO[i + 1], v = suave((u - A[0]) / (B[0] - A[0])), m = j => A[j] + (B[j] - A[j]) * v; sube = m(1); sx *= m(2); sy *= m(3); } return [sube, sx, sy, ro, dx, dy];
    }; return a;
  }

  // ---------- portada ----------
  (function () {
    const cv = $('.cuadrilla'); if (!cv) return; const X0 = -44, Y0 = -112, L = lienzo(cv, 478, 474), P = polvo(), port = $('.hero');
    const GRUPO = [['zumbon', 55, 32, 84], ['zas', 334, 22, 84], ['paja', 38, 226, 92], ['nevi', 352, 226, 94], ['trompa', 112, 244, 90], ['bombo', 288, 240, 94], ['tete', 62, 300, 104], ['casete', 330, 304, 100], ['moka', 146, 316, 112], ['tosti', 240, 318, 116]];
    const A = GRUPO.map((q, k) => Object.assign(robot(q[0], k), { x: q[1], y: q[2], e: q[3] })); hoja('furgo'); hoja('suelos'); A.forEach(a => hoja('j_' + a.id));
    const entra = u => { if (quieto) return [1, 0, 1]; u = Math.max(0, Math.min(1, u)); const v = suave(u / .6), w = suave((u - .6) / .4); return u < .6 ? [v, 30 * (1 - v) - 5 * v, .85 + .18 * v] : [1, -5 * (1 - w), 1.03 - .03 * w]; };
    let tF = -1;
    function pinta(c, a, t) {
      if (!hoja('j_' + a.id).ok) return; if (a.t0 === undefined) a.t0 = t; const [op, ba, es] = entra((t - a.t0) / .5), [sube, sx, sy, ro, dx, dy] = quieto ? [0, 1, 1, 0, 0, 0] : a.gesto(), T = a.e;
      c.globalAlpha = op * .72 * (1 - sube * .016); if (!AIRE[a.id]) dib(c, 'suelos', 'zs_' + a.id + '_0', a.x, a.y, T); c.globalAlpha = op; dibJ(c, a.id, a.n, a.x + dx, a.y + dy - sube + ba, T, sx, sy * es, ro); if (!AIRE[a.id]) dib(c, 'suelos', 'zt_' + a.id, a.x, a.y, T); c.globalAlpha = 1;
    }
    escena(cv, L.mide, (dt, t) => {
      const c = L.c; c.translate(-X0, -Y0); if (!quieto) A.forEach(a => { if (a.t0 !== undefined) a.avanza(dt, P, a.x, a.y); });
      A.filter(a => AIRE[a.id]).forEach(a => pinta(c, a, t));
      if (hoja('furgo').ok) { if (tF < 0) tF = t; const [op, ba] = entra((t - tF) / .5), tr = quieto ? 0 : Math.max(0, Math.sin(t * 2.1) * .5); c.globalAlpha = op; dib(c, 'furgo', 'z_furgo', 196, 168 + ba - tr, 98); dib(c, 'suelos', 'zt_furgo', 196, 168, 98); c.globalAlpha = 1; if (!quieto && Math.random() < dt * 5) P.pon({ k: 'n', x: 306, y: 150, vx: rr(10, 26), vy: rr(-16, -6), r: rr(2.4, 4), r1: rr(9, 14), d: rr(.9, 1.6), c: '250,236,220', a: .42 }); }
      A.filter(a => !AIRE[a.id]).forEach(a => pinta(c, a, t)); if (quieto) return;
      if (Math.random() < dt * 4) P.pon({ k: 'l', x: rr(0, 390), y: rr(120, 330), vx: rr(-9, 9), vy: rr(-9, -2), r: rr(.6, 1.5), d: rr(3, 6), c: '#FFE3A0' }); if (Math.random() < dt * 1.4) P.vapor(rr(142, 150), 208, 1, 3); P.pinta(c, dt);
    });
    port.addEventListener('pointerdown', ev => { const r = cv.getBoundingClientRect(), k = 478 / r.width, x = (ev.clientX - r.left) * k + X0, y = (ev.clientY - r.top) * k + Y0; let b = null, d = 46; for (const a of A) { const q = Math.hypot(a.x - x, a.y - a.e * .4 - y); if (q < d) { d = q; b = a; } } if (b) b.saluda(); });
  })();

  // ---------- la cuadrilla, uno por uno ----------
  document.querySelectorAll('.robot').forEach((bt, k) => {
    const id = bt.getAttribute('data-r'), cv = bt.querySelector('canvas'), L = lienzo(cv, 190, 178), P = polvo(), a = robot(id, k + 3), aire = AIRE[id], x = id === 'paja' ? 88 : id === 'trompa' ? 104 : 95, y = aire ? 138 : 158;
    escena(cv, L.mide, dt => {
      hoja('j_' + id); const c = L.c; if (!quieto || a.ac >= 0 || a.t - a.sal < .9) a.avanza(dt, P, x, y); const [sube, sx, sy, ro, dx, dy] = quieto ? [0, 1, 1, 0, 0, 0] : a.gesto(); c.fillStyle = `rgba(20,40,38,${(aire ? .16 : .26) - sube * .004})`; c.beginPath(); c.ellipse(x + dx * .6, 160, (aire ? 34 : 44) - sube * .4, aire ? 6 : 8, 0, 0, TAU); c.fill(); dibJ(c, id, a.n, x + dx * .6, y + dy - sube, 106, sx, sy, ro); P.pinta(c, dt);
    }); bt.addEventListener('click', a.saluda);
  });

  // ---------- los vecinos: levantan el brazo, saludan dos veces y lo bajan ----------
  (function () {
    const SEC = []; for (let n = 0; n < 5; n++) SEC.push(n); for (let v = 0; v < 2; v++) { for (let n = 5; n < 13; n++) SEC.push(n); for (let n = 11; n > 5; n--) SEC.push(n); } SEC.push(5); for (let n = 4; n >= 0; n--) SEC.push(n);
    document.querySelectorAll('.vecino').forEach((bt, k) => {
      const id = 'h_' + bt.getAttribute('data-v'), cv = bt.querySelector('canvas'), L = lienzo(cv, 200, 232); let t = -1, prox = 1.2 + k * .55;
      const va = () => { if (t < 0) t = 0; };
      escena(cv, L.mide, dt => {
        const q = H[id], s = hoja(id); if (!s.ok) return; if (t >= 0) { t += dt; if (t * 26 >= SEC.length) { t = -1; prox = rr(5, 12); } } else if (!quieto && (prox -= dt) < 0) va();
        const n = t < 0 ? 0 : SEC[Math.min(SEC.length - 1, Math.floor(t * 26))], z = 118 / q[5]; L.c.drawImage(s.im, n % q[4] * q[0], Math.floor(n / q[4]) * q[1], q[0], q[1], 96 - q[2] * z, 208 - q[3] * z, q[0] * z, q[1] * z);
      }); bt.addEventListener('click', va);
    });
  })();

  // ---------- el huerto: se dibuja una ruta, Tosti siembra y Moka recoge ----------
  (function () {
    const cv = $('.huerto canvas'); if (!cv) return; const N = 5, L = lienzo(cv), P = polvo(), di = $('#dice'), cu = $('#cuenta b'), M = JSON.parse(di.getAttribute('data-m')); let T = 60, cam = [], est = 'espera', plan = {}, total = 0, llevo = 0, esp = quieto ? 1e9 : 1.2, fant = null, dedo = false, capa = null, turno = 0, hist = 0, ico = [];
    const px = x => (x + .95) * T, py = y => (2.05 + y * GY) * T, I = (x, y) => y * N + x, PU = { tosti: [2.92, -1.02], moka: [4, -1.02] }, FU = [.72, -1.0];
    const R = {}; for (const id in PU) R[id] = { id, x: PU[id][0], y: PU[id][1], cola: [], cara: 's', f: 0, st: 'casa', tr: 0, t: rr(0, 3) };
    const dice = (k, n) => { const s = M[k].replace('#', n); if (di.textContent !== s) di.textContent = s; };
    // rutas de muestra: en zigzag, en espiral, en ese y en corazon
    const MUESTRA = [
      [0, 1, 2, 3, 4, 9, 8, 7, 6, 5, 10, 11, 12, 13, 14, 19, 18, 17, 16, 15, 20, 21, 22, 23, 24],
      [0, 5, 10, 15, 20, 21, 22, 23, 24, 19, 14, 9, 4, 3, 2, 1, 6, 11, 16, 17, 18, 13, 8, 7, 12],
      [22, 21, 16, 15, 10, 5, 0, 1, 6, 7, 2, 3, 4, 9, 14, 19, 18, 23],
      [4, 3, 8, 9, 14, 13, 12, 7, 2, 1, 0, 5, 6, 11, 10, 15, 20, 21, 16, 17, 22, 23, 18, 19, 24]
    ].map(r => r.map(i => [i % N, Math.floor(i / N)]));
    function limpia() { cam = []; plan = {}; llevo = 0; for (const id in R) { const r = R[id]; r.cola = []; if (r.st !== 'casa') vuelve(r); } }
    function vuelve(r) { r.st = 'vuelta'; r.cola = [PU[r.id].slice()]; }
    function empieza() { if (cam.length < 2) { cam = []; est = 'espera'; esp = 6; dice('dibuja'); return; } est = 'siembra'; const r = R.tosti; r.st = 'curra'; r.cola = cam.map(p => p.slice()); dice('siembra'); }
    function anade(x, y) { // casilla a casilla; volver atras borra el ultimo tramo
      if (!cam.length) { cam.push([x, y]); return; } let g = 0; while (g++ < 9) { const u = cam[cam.length - 1], dx = x - u[0], dy = y - u[1]; if (!dx && !dy) return; const p = Math.abs(dx) >= Math.abs(dy) ? [u[0] + Math.sign(dx), u[1]] : [u[0], u[1] + Math.sign(dy)], a = cam.length > 1 && cam[cam.length - 2]; if (a && a[0] === p[0] && a[1] === p[1]) { cam.pop(); continue; } if (cam.some(q => q[0] === p[0] && q[1] === p[1])) return; cam.push(p); }
    }
    const casilla = ev => { const r = cv.getBoundingClientRect(), x = Math.round((ev.clientX - r.left) / T - .95), y = Math.round(((ev.clientY - r.top) / T - 2.05) / GY); return x >= 0 && y >= 0 && x < N && y < N ? [x, y] : null; };
    cv.addEventListener('pointerdown', ev => { const q = casilla(ev); if (!q || ev.button > 0) return; ev.preventDefault(); try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* sin captura tambien vale */ } dedo = true; fant = null; limpia(); est = 'traza'; anade(q[0], q[1]); dice('sigue'); });
    cv.addEventListener('pointermove', ev => { if (!dedo) return; const L2 = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev]; for (const e of L2.length ? L2 : [ev]) { const q = casilla(e); if (q) anade(q[0], q[1]); } });
    const suelta = () => { if (!dedo) return; dedo = false; empieza(); }; cv.addEventListener('pointerup', suelta); cv.addEventListener('pointercancel', suelta);
    function muestra() { limpia(); est = 'traza'; fant = { r: MUESTRA[turno++ % MUESTRA.length], u: 0 }; dice('mira'); }
    $('#solos').addEventListener('click', muestra);

    function mueve(r, dt) { // devuelve true al pisar una casilla de la ruta
      r.t += dt; r.va = false; if (r.tr > 0) { r.tr -= dt; return false; } if (!r.cola.length) return false; const [a, b] = r.cola[0], dx = a - r.x, dy = b - r.y, d = Math.hypot(dx, dy), v = r.st === 'curra' && r.dentro ? 3.1 : 5.2, s = v * dt; if (d > .02) r.cara = Math.abs(dx) >= Math.abs(dy) ? dx > 0 ? 'e' : 'w' : dy > 0 ? 's' : 'n'; r.va = true; r.f = (r.f + s / .75) % 1; if (d <= s) { r.x = a; r.y = b; r.cola.shift(); return true; } r.x += dx / d * s; r.y += dy / d * s; return false;
    }
    function vida(dt, t) {
      if (est === 'espera') { esp -= dt; if (esp <= 0) muestra(); }
      if (fant) { fant.u += dt * 9; cam = fant.r.slice(0, Math.min(fant.r.length, 1 + Math.floor(fant.u))); if (fant.u > fant.r.length + 3) { fant = null; empieza(); } }
      const a = R.tosti, b = R.moka;
      if (mueve(a, dt) && a.st === 'curra') { a.dentro = true; plan[I(a.x, a.y)] = { t }; a.tr = .11; for (let i = 0; i < 4; i++) P.pon({ x: px(a.x) + rr(-6, 6), y: py(a.y) + T * .1, vx: rr(-26, 26), vy: rr(-50, -20), g: 220, r: rr(1.4, 2.6), d: rr(.3, .5), c: '#7A4A2C' }); if (!a.cola.length) { a.dentro = false; vuelve(a); } } else if (a.st === 'vuelta' && !a.cola.length) { a.st = 'casa'; a.cara = 's'; }
      if (est === 'siembra' && b.st === 'casa') { const p = plan[I(cam[0][0], cam[0][1])]; if (p && t - p.t > 3.5) { est = 'cosecha'; b.st = 'curra'; b.cola = cam.map(q => q.slice()); dice('cosecha'); } }
      const pisa = mueve(b, dt); if (pisa && b.st === 'curra') { b.dentro = true; const i = I(b.x, b.y); if (plan[i]) { delete plan[i]; llevo++; b.tr = .13; ico.push({ x: px(b.x), y: py(b.y) - T * .3, t: 0 }); P.vapor(px(b.x), py(b.y) - T * .6, 1, 3); } if (!b.cola.length) { b.dentro = false; b.st = 'lleva'; b.cola = [[FU[0] + 1.35, FU[1] + .42]]; } }
      else if (pisa && b.st === 'lleva') { b.tr = .5; b.cara = 'w'; b.st = 'deja'; total += llevo; cu.textContent = total; for (let i = 0; i < 6; i++) P.pon({ k: 'l', x: px(FU[0] + 1) + rr(-14, 14), y: py(FU[1]) - rr(4, 34), vx: rr(-8, 8), vy: rr(-30, -10), r: rr(1.4, 2.6), d: rr(.5, .9), c: '#FFE27A' }); dice('fin', llevo); est = 'espera'; esp = quieto ? 1e9 : hist++ ? 4.2 : 3.4; vuelve(b); } else if (b.st === 'vuelta' && !b.cola.length) { b.st = 'casa'; b.cara = 's'; }
    }
    function suelo() { // la tierra y la chapa oxidada no cambian: se pintan una vez
      if (!hoja('huerto').ok) return; if (!capa) capa = document.createElement('canvas'); capa.width = cv.width; capa.height = cv.height; const c = capa.getContext('2d'); c.setTransform(L.k, 0, 0, L.k, 0, 0); c.imageSmoothingQuality = 'high'; const D = (n, x, y, z) => dib(c, 'huerto', n, x, y, T * (z || 1));
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) D('t_seco' + (x * 5 + y * 3) % 3, px(x), py(y)); for (let x = 0; x < N; x++) D('b_h' + (x * 7 + 2) % 4, px(x), py(-.55)); for (const id in PU) { const [x, y] = PU[id]; D('w_puesto', px(x), py(y) + T * .06, .98); c.globalAlpha = .7; c.strokeStyle = id === 'tosti' ? '#35C6B2' : '#FFC02B'; c.lineWidth = T * .055; c.beginPath(); c.ellipse(px(x) + T * .02, py(y) + T * .08, T * .27, T * .19, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; } D('w_furgo', px(FU[0]), py(FU[1])); capa.T = T;
    }
    const pose = r => r.tr > 0 ? r.tr > .06 ? 1 : 7 : r.va ? 3 + Math.floor(r.f * 4) % 4 : r.cara === 's' && r.t % 3.7 < .13 ? 2 : 0;
    function traza(c, t) { if (!cam.length) return; const X = q => px(q[0]), Y = q => py(q[1]) + T * .2, al = est === 'traza' ? 1 : .34; c.save(); c.globalAlpha = al; c.lineJoin = c.lineCap = 'round'; c.beginPath(); cam.forEach((q, i) => i ? c.lineTo(X(q), Y(q)) : c.moveTo(X(q), Y(q))); if (cam.length === 1) c.lineTo(X(cam[0]) + .1, Y(cam[0])); c.strokeStyle = '#1E1A20'; c.lineWidth = T * .13; c.stroke(); c.strokeStyle = '#FFC02B'; c.lineWidth = T * .075; c.stroke();
      if (est === 'traza') { for (let i = 1; i < cam.length; i++) { const a = cam[i - 1], b = cam[i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.save(); c.translate(X(m), Y(m)); c.rotate(Math.atan2((b[1] - a[1]) * GY, b[0] - a[0])); c.beginPath(); c.moveTo(T * .11, 0); c.lineTo(-T * .07, -T * .09); c.lineTo(-T * .07, T * .09); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = 'rgba(30,26,32,.6)'; c.lineWidth = 1.5; c.stroke(); c.fill(); c.restore(); }
        const u = cam[cam.length - 1], b = .5 + .5 * Math.sin(t * 5); c.fillStyle = '#fff'; c.globalAlpha = .35; c.beginPath(); c.arc(X(u), Y(u), T * (.22 + .06 * b), 0, TAU); c.fill(); c.globalAlpha = 1; c.beginPath(); c.arc(X(u), Y(u), T * .13, 0, TAU); c.fill(); c.strokeStyle = '#1E1A20'; c.lineWidth = T * .05; c.stroke(); } c.restore(); }
    escena(cv, () => { hoja('huerto'); const ok = L.mide(); if (ok) { T = L.W / 5.9; if (hoja('huerto').ok && (L.nuevo || !capa || capa.T !== T)) { suelo(); L.nuevo = false; } } return ok; }, (dt, t) => {
      const c = L.c; if (!hoja('huerto').ok) return; vida(dt, t); if (capa) c.drawImage(capa, 0, 0, L.W, L.H); if (est !== 'traza') traza(c, t); const Q = [];
      for (const i in plan) { const x = i % N, y = Math.floor(i / N), p = plan[i], ed = t - p.t, n = Math.min(4, Math.floor(ed / .85)), u = Math.min(1, (ed - n * .85) / .22), g = n < 4 || u < 1 ? .72 + .28 * u + .10 * Math.sin(u * Math.PI) : 1; Q.push([y, () => dib(c, 'huerto', 'c_rabano_' + n, px(x), py(y) + T * .14, T * .92, g, g, quieto ? 0 : Math.sin(t * 1.3 + x + y * 1.7) * .018)]); }
      for (const id in R) { const r = R[id]; Q.push([r.y + .13, () => dib(c, 'huerto', `r_${id}0_${r.cara}${pose(r)}`, px(r.x), py(r.y) + T * .12, T * .74, 1, r.va ? 1 : 1 + .012 * Math.sin(r.t * 2.4))]); }
      Q.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
      if (!hoja('huerto').lados) { /* la chapa de los lados y de abajo tapa lo que pisa el borde */ for (let y = 0; y < N; y++) { dib(c, 'huerto', 'b_v' + y % 3, px(-.545), py(y), T); dib(c, 'huerto', 'b_v' + (y + 1) % 3, px(N - .455), py(y), T); } for (let x = 0; x < N; x++) dib(c, 'huerto', 'b_h' + (x * 3 + 1) % 4, px(x), py(N - .42), T); [['b_c0', -.55, -.55], ['b_c1', N - .45, -.55], ['b_c2', -.55, N - .42], ['b_c1', N - .45, N - .42]].forEach(q => dib(c, 'huerto', q[0], px(q[1]), py(q[2]), T)); }
      if (est === 'traza') traza(c, t); ico = ico.filter(q => (q.t += dt) < .8); for (const q of ico) { const u = q.t / .8; c.globalAlpha = Math.min(1, (1 - u) * 2.5); dib(c, 'huerto', 'g_rabano', q.x, q.y - T * .55 * suave(u), T * (.55 + .2 * Math.sin(Math.min(1, u * 3) * Math.PI / 2))); c.globalAlpha = 1; } P.pinta(c, dt);
    });
  })();

  // ---------- la fila que cruza la carretera ----------
  (function () {
    const cv = $('.fila'); if (!cv) return; const L = lienzo(cv), P = polvo(), FILA = ['moka', 'tosti', 'tete', 'casete', 'bombo', 'zas', 'trompa', 'nevi', 'paja', 'zumbon'], PASO = 88, V = 62, UR = { nevi: 72, zumbon: 64, casete: 66 }; let d = -1;
    escena(cv, () => { hoja('fila'); return L.mide(); }, (dt, t) => {
      if (!hoja('fila').ok) return; const c = L.c, k = Math.min(1, .72 + L.W / 4200), Y = L.H - 26 * k, largo = (250 + FILA.length * PASO) * k, vuelta = L.W + largo + 120; if (d < 0) d = L.W * .74; if (!quieto) d = (d + V * k * dt) % vuelta; const X = L.W + 130 * k - d, sombra = (x, r) => { c.fillStyle = 'rgba(10,8,14,.38)'; c.beginPath(); c.ellipse(x, Y - 2 * k, r * k, r * .16 * k, 0, 0, TAU); c.fill(); };
      if (X > -200 * k) { sombra(X + 4 * k, 112); const bo = quieto ? 0 : Math.sin(t * 5.2) * .9 + Math.sin(t * 2.3) * .7, U = 90 * k, g = -d / (.215 * U), f = ((Math.floor(g / (TAU / 5) * 8) % 8) + 8) % 8; dib(c, 'fila', 'f_furgo', X, Y + bo * k, U, 1, 1, quieto ? 0 : Math.sin(t * 2.6) * .004); dib(c, 'fila', 'f_rd' + f, X, Y, U); dib(c, 'fila', 'f_rt' + f, X, Y, U); if (!quieto && Math.random() < dt * 6) P.pon({ k: 'n', x: X + 122 * k, y: Y - 14 * k, vx: rr(14, 34), vy: rr(-14, -4), r: 3, r1: rr(9, 15), d: rr(.8, 1.4), c: '240,232,224', a: .4 }); }
      FILA.forEach((id, i) => { const x = X + (190 + i * PASO) * k; if (x < -70 || x > L.W + 70) return; const aire = id === 'zumbon', bota = id === 'paja', ph = quieto ? 0 : t * (aire ? 1.6 : 1.15) + i * .3, n = ((Math.floor(ph * 8) % 8) + 8) % 8; sombra(x, 26); dib(c, 'fila', `a_${id}0_${n}`, x, Y - (aire ? (26 + (quieto ? 0 : Math.sin(t * 2 + i) * 4)) * k : bota ? 0 : 0), (UR[id] || 68) * k); }); P.pinta(c, dt);
    });
  })();
})();
