/* RockNova audio engine: synthesized SFX + adaptive music. Web Audio only, no assets.
   Exposes window.SFX. Every call is a safe no-op if audio is unavailable. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : {};
  var NAMES = ['init', 'startMusic', 'setVolumes', 'setMuted', 'setIntensity', 'setZone',
    'hit', 'boom', 'ping', 'laser', 'fanfare', 'buy', 'siren', 'whiff', 'comet',
    'supernova', 'trophy', 'hazard', 'zap', 'warp', 'tnt'];
  function noopApi() { var o = {}; NAMES.forEach(function (n) { o[n] = function () {}; }); return o; }

  try {
    var ctx = null, master, comp, musicBus, sfxBus, musicFilter, noiseBuf, layers = {};
    var vol = { music: 0.55, sfx: 0.8 }, muted = false;
    var wantMusic = false, musicOn = false, timer = null;
    var intensity = 0, pendInt = 0, zone = 0, pendZone = 0;
    var step = 0, bar = 0, loop = 0, nextTime = 0;
    var voices = [], last = {}, sleepTm = null;
    var MAX_VOICES = 24, LOOKAHEAD = 0.12, TICK_MS = 25, LAYER_KEYS = ['drums', 'hats', 'bass', 'arp', 'pad'];
    var PENTA = [0, 2, 4, 7, 9];

    // ---------- music data ----------
    // root: MIDI root of the key. prog: scale-degree per bar (chords stacked in thirds of the scale).
    var ZONES = [
      { name: 'stone',   root: 45, scale: [0, 3, 5, 7, 10],          prog: [0, 3, 2, 1], lead: 'triangle', bass: 'sawtooth', pad: 'sawtooth', cut: 1300, det: 6,  tempo: 0 },
      { name: 'ice',     root: 50, scale: [0, 2, 4, 6, 7, 9, 11],    prog: [0, 1, 4, 1], lead: 'sine',     bass: 'triangle', pad: 'triangle', cut: 2600, det: 4,  tempo: 0, bell: 2.76 },
      { name: 'crystal', root: 52, scale: [0, 2, 4, 5, 7, 9, 11],    prog: [0, 4, 5, 3], lead: 'triangle', bass: 'sawtooth', pad: 'sawtooth', cut: 2200, det: 7,  tempo: 2, bell: 2 },
      { name: 'magma',   root: 40, scale: [0, 1, 3, 5, 7, 8, 10],    prog: [0, 1, 0, 6], lead: 'sawtooth', bass: 'square',   pad: 'sawtooth', cut: 900,  det: 12, tempo: 0 },
      { name: 'gold',    root: 48, scale: [0, 2, 4, 5, 7, 9, 11],    prog: [0, 5, 3, 4], lead: 'square',   bass: 'sawtooth', pad: 'sawtooth', cut: 1800, det: 8,  tempo: 4 },
      { name: 'toxic',   root: 43, scale: [0, 2, 3, 5, 7, 9, 10],    prog: [0, 3, 0, 6], lead: 'square',   bass: 'square',   pad: 'triangle', cut: 1100, det: 14, tempo: -2, wobble: 1 },
      { name: 'void',    root: 46, scale: [0, 2, 3, 5, 6, 8, 9, 11], prog: [0, 1, 4, 3], lead: 'sine',     bass: 'sawtooth', pad: 'sine',     cut: 800,  det: 18, tempo: -4, eerie: 1 },
      { name: 'prism',   root: 49, scale: [0, 2, 4, 5, 7, 9, 11],    prog: [0, 3, 5, 3], lead: 'sine',     bass: 'triangle', pad: 'sawtooth', cut: 2000, det: 9,  tempo: 0, bell: 3, seventh: 1 }
    ];
    var INT = [
      { bpm: 100, cut: 5000,  lv: { drums: 0,    hats: 0,    bass: 0.45, arp: 0.45, pad: 1 } },
      { bpm: 106, cut: 9000,  lv: { drums: 0.85, hats: 0.45, bass: 0.8,  arp: 0.55, pad: 0.65 } },
      { bpm: 117, cut: 14000, lv: { drums: 0.9,  hats: 0.75, bass: 0.85, arp: 0.75, pad: 0.55 } },
      { bpm: 118, cut: 2800,  lv: { drums: 1,    hats: 0.6,  bass: 1,    arp: 0.4,  pad: 0.5 } }
    ];
    var DRUMS = [null,
      { k: 'x.......x.......', k2: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', fill: '....x.......x.xx' },
      { k: 'x...x...x...x...', k2: 'x...x...x...x.x.', s: '....x.......x...', h: 'xxxxxxxxxxxxxxxx', fill: '....x.......xxxx' },
      { k: 'x..x..x.x..x..x.', k2: 'x..x..x.x..x.xx.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', fill: '....x...x...xxxx' }
    ];
    var BASS = ['x.......x.......', 'x..x..o.x..x..o.', 'x.ox.xo.x.ox.xox', 'xxoxxxoxxxoxxxox'];
    var BASS_LEN = [7, 2.5, 1.6, 0.9];
    var ARP = [[0, 1, 2, 3, 2, 1, 0, 1], [0, 2, 1, 3, 4, 3, 2, 1], [0, 1, 2, 4, 3, 2, 1, 2], [4, 3, 2, 1, 2, 3, 4, 3]];

    // ---------- helpers ----------
    function clamp(v, a, b) { v = +v; if (v !== v) v = a; return v < a ? a : v > b ? b : v; }
    function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
    function nowMs() { return (W.performance && W.performance.now) ? W.performance.now() : Date.now(); }
    function isHidden() { return !!(W.document && W.document.hidden); }
    function quiet(p) { if (p && typeof p.catch === 'function') p.catch(function () {}); }
    function setP(param, v, t, tc) {
      if (!param || !ctx) return;
      try { t = Math.max(t || 0, ctx.currentTime); param.cancelScheduledValues(t); param.setTargetAtTime(v, t, tc || 0.05); }
      catch (e) { try { param.value = v; } catch (e2) {} }
    }
    function env(p, t, a, peak, dur) {
      peak = Math.max(peak, 0.0002); a = Math.min(Math.max(a, 0.001), dur * 0.95);
      p.setValueAtTime(0.0001, t); p.linearRampToValueAtTime(peak, t + a); p.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    function cleanup(src, nodes) {
      src.onended = function () { for (var i = 0; i < nodes.length; i++) { try { nodes[i].disconnect(); } catch (e) {} } };
    }

    // tone: oscillator -> [lowpass] -> gain -> dest
    // o: {type, f, f2, glide, t, dur, g, a, lp, q, lpTo, detune, dest, freqFn}
    function tone(o) {
      var t = o.t, dur = o.dur, osc = ctx.createOscillator(), g = ctx.createGain(), nodes = [osc, g], head = osc;
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(o.f, t);
      if (o.freqFn) o.freqFn(osc.frequency, t);
      else if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(o.f2, 1), t + (o.glide || dur));
      if (o.detune) osc.detune.setValueAtTime(o.detune, t);
      if (o.lp) {
        var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = o.q || 0.7;
        f.frequency.setValueAtTime(o.lp, t);
        if (o.lpTo) f.frequency.exponentialRampToValueAtTime(Math.max(o.lpTo, 30), t + dur);
        osc.connect(f); head = f; nodes.push(f);
      }
      head.connect(g); g.connect(o.dest || sfxBus);
      env(g.gain, t, o.a || 0.004, o.g, dur);
      osc.start(t); osc.stop(t + dur + 0.03);
      cleanup(osc, nodes);
      return osc;
    }
    // noise: shared buffer -> filter -> gain -> dest. o: {t, dur, ft, f, f2, q, g, a, dest}
    function noise(o) {
      var t = o.t, dur = o.dur, src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noiseBuf; src.loop = true;
      flt.type = o.ft || 'lowpass'; flt.Q.value = o.q || 0.8;
      flt.frequency.setValueAtTime(o.f, t);
      if (o.f2) flt.frequency.exponentialRampToValueAtTime(Math.max(o.f2, 20), t + dur);
      src.connect(flt); flt.connect(g); g.connect(o.dest || sfxBus);
      env(g.gain, t, o.a || 0.002, o.g, dur);
      src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.03);
      cleanup(src, [src, flt, g]);
    }
    // throttle + voice cap. Returns start time or -1.
    function begin(name, gapMs, dur) {
      if (!ctx || !sfxBus || isHidden() || muted || vol.sfx <= 0) return -1;
      if (gapMs) { var n = nowMs(); if (last[name] && n - last[name] < gapMs) return -1; last[name] = n; }
      var now = ctx.currentTime, keep = [];
      for (var i = 0; i < voices.length; i++) if (voices[i] > now) keep.push(voices[i]);
      voices = keep;
      if (voices.length >= MAX_VOICES) return -1;
      voices.push(now + dur);
      return now + 0.003;
    }
    function crackle(t, span, count, g) {
      for (var i = 0; i < count; i++) noise({ t: t + Math.random() * span, dur: rnd(0.015, 0.045), ft: 'highpass', f: rnd(2200, 5500), q: 1.5, g: g * rnd(0.5, 1) });
    }

    // ---------- graph ----------
    function build() {
      master = ctx.createGain(); master.gain.value = muted ? 0 : 1;
      comp = ctx.createDynamicsCompressor();
      try { comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.2; } catch (e) {}
      master.connect(comp); comp.connect(ctx.destination);
      musicBus = ctx.createGain(); sfxBus = ctx.createGain();
      musicBus.gain.value = vol.music * 0.5; sfxBus.gain.value = vol.sfx;
      musicBus.connect(master); sfxBus.connect(master);
      musicFilter = ctx.createBiquadFilter(); musicFilter.type = 'lowpass'; musicFilter.frequency.value = INT[0].cut; musicFilter.Q.value = 0.5;
      musicFilter.connect(musicBus);
      LAYER_KEYS.forEach(function (k) { var g = ctx.createGain(); g.gain.value = INT[0].lv[k]; g.connect(musicFilter); layers[k] = g; });
      var len = Math.floor(ctx.sampleRate * 2) || 88200;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate || 44100);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }

    // ---------- music ----------
    function bpm() { return intensity === 3 ? 118 : INT[intensity].bpm + ZONES[zone].tempo; }
    function stepDur() { return 60 / bpm() / 4; }
    function chordOf(Z, deg) {
      var n = Z.scale.length, out = [], k = Z.seventh ? 4 : 3;
      for (var i = 0; i < k; i++) { var d = deg + 2 * i; out.push(Z.scale[d % n] + 12 * Math.floor(d / n)); }
      return out;
    }
    function chordTone(ch, i) { return ch[i % ch.length] + 12 * Math.floor(i / ch.length); }
    function applyLayers(t) {
      var I = INT[intensity];
      LAYER_KEYS.forEach(function (k) { setP(layers[k].gain, I.lv[k], t, 0.35); });
      setP(musicFilter.frequency, I.cut, t, 0.4);
    }

    function kick(t, g) { tone({ type: 'sine', f: 160, f2: 42, glide: 0.11, t: t, dur: 0.3, g: 0.9 * g, dest: layers.drums }); }
    function snare(t, g) {
      noise({ t: t, dur: 0.16, ft: 'bandpass', f: 1900, q: 0.7, g: 0.5 * g, dest: layers.drums });
      tone({ type: 'triangle', f: 210, f2: 140, t: t, dur: 0.08, g: 0.22 * g, dest: layers.drums });
    }
    function hat(t, g, open) { noise({ t: t, dur: open ? 0.18 : 0.035, ft: 'highpass', f: 7500, q: 1, g: 0.22 * g, dest: layers.hats }); }
    function bassNote(t, m, dur, Z) {
      var cut = Z.cut * (intensity === 3 ? 0.7 : 1);
      var o = tone({ type: Z.bass, f: mtof(m), t: t, dur: dur, g: 0.3, a: 0.006, lp: cut * 2.2, lpTo: cut * 0.5, q: 5, dest: layers.bass });
      if (Z.wobble) { // toxic: pitch wobble
        var lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = bpm() / 60 * 2; lg.gain.value = 25;
        lfo.connect(lg); lg.connect(o.detune); lfo.start(t); lfo.stop(t + dur + 0.03); cleanup(lfo, [lfo, lg]);
      }
    }
    function leadNote(t, m, dur, g, Z) {
      var f = mtof(m), dest = layers.arp;
      tone({ type: Z.lead, f: f, t: t, dur: dur, g: g, a: 0.006, lp: Z.lead === 'sine' ? 0 : Z.cut * 3, dest: dest });
      if (Z.bell) tone({ type: 'sine', f: f * Z.bell, t: t, dur: dur * 0.5, g: g * 0.3, dest: dest });
      if (Z.eerie) tone({ type: 'sine', f: f * 1.5, t: t, dur: dur, g: g * 0.25, detune: rnd(-30, 30), a: dur * 0.3, dest: dest });
    }
    function pad(t, notes, dur, Z) {
      var flt = ctx.createBiquadFilter(), g = ctx.createGain(), att = Math.min(0.6, dur * 0.3), end = t + dur + 0.4, oscs = [];
      flt.type = 'lowpass'; flt.frequency.value = Z.cut * (intensity === 3 ? 0.6 : 1); flt.Q.value = 0.6;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + att);
      g.gain.setValueAtTime(0.05, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, end);
      flt.connect(g); g.connect(layers.pad);
      notes.forEach(function (m) {
        [-1, 1].forEach(function (s) {
          var o = ctx.createOscillator(); o.type = Z.pad; o.frequency.value = mtof(m); o.detune.value = s * Z.det;
          o.connect(flt); o.start(t); o.stop(end + 0.03); oscs.push(o);
        });
      });
      cleanup(oscs[0], oscs.concat([flt, g]));
      for (var i = 1; i < oscs.length; i++) cleanup(oscs[i], [oscs[i]]);
    }

    function playStep(s, t) {
      if (s === 0) {
        if (pendInt !== intensity || pendZone !== zone) { intensity = pendInt; zone = pendZone; applyLayers(t); }
      }
      var Z = ZONES[zone], I = intensity, sd = stepDur(), ch = chordOf(Z, Z.prog[bar]);
      var root = Z.root + ch[0];
      // drums
      if (I >= 1) {
        var D = DRUMS[I], kp = (bar % 2) ? D.k2 : D.k;
        var sp = (bar === 3 && (loop % 2 === 1 || I >= 2)) ? D.fill : D.s;
        if (kp[s] === 'x') kick(t, s === 0 ? 1 : 0.85);
        if (sp[s] === 'x') snare(t, (bar === 3 && s > 12) ? 0.55 + 0.15 * (s - 12) : 1);
        if (D.h[s] === 'x') hat(t, s % 2 ? 0.55 : 1, s === 14 && bar === 1);
      }
      // bass
      var bp = BASS[I][s];
      if (bp !== '.') {
        var bm = root - 12 + (bp === 'o' ? 12 : 0);
        if (I === 3 && bar === 3 && s >= 8) bm += 1; // boss tension: b2 approach
        bassNote(t, bm, sd * BASS_LEN[I], Z);
      }
      // arp / lead
      var pat = ARP[(bar + loop) % 4], base = Z.root + 12 + (Z.seventh ? 12 : 0);
      if (I === 0) {
        if (s === 0 || s === 6 || s === 10) leadNote(t, base + chordTone(ch, pat[(s / 2) | 0]), sd * 5, 0.07, Z);
      } else if (s % 2 === 0) {
        var idx = pat[s / 2], m = base + chordTone(ch, idx);
        if (Z.eerie && Math.random() < 0.2) m += 12;
        if (!(I === 3 && s % 4 === 2)) leadNote(t, m, sd * 1.6, I === 3 ? 0.06 : 0.075, Z);
      } else if (I === 2) { // frenzy: extra sparkle arp on the off-16ths
        leadNote(t, base + 12 + chordTone(ch, pat[7 - ((s / 2) | 0)]), sd * 0.9, 0.04, Z);
      }
      // pad
      if (s === 0) {
        var pn = ch.map(function (c) { return Z.root + c + (I === 3 ? 0 : 12); });
        pad(t, pn, sd * 16, Z);
      }
    }

    function tick() {
      try {
        if (!ctx || !musicOn) return;
        var now = ctx.currentTime;
        if (nextTime < now - 0.2) nextTime = now + 0.05; // fell behind (tab throttled): resync
        var guard = 0;
        while (nextTime < now + LOOKAHEAD && guard++ < 32) {
          playStep(step, nextTime);
          nextTime += stepDur();
          if (++step >= 16) { step = 0; if (++bar >= 4) { bar = 0; loop++; } }
        }
      } catch (e) {}
    }
    function startTimer() { if (!timer && musicOn && !isHidden() && !silent() && vol.music > 0) timer = setInterval(tick, TICK_MS); }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    // Nothing to hear (muted, or both volumes at 0): stop the music scheduler and put the audio engine to sleep
    // instead of generating silent sound. It sleeps 0.4s after going quiet so the fade and note tails finish.
    function silent() { return muted || (vol.music <= 0 && vol.sfx <= 0); }
    function power() {
      try {
        if (!ctx) return;
        if (sleepTm) { clearTimeout(sleepTm); sleepTm = null; }
        if (isHidden()) { stopTimer(); if (ctx.suspend) quiet(ctx.suspend()); return; }
        if (silent()) {
          stopTimer();
          sleepTm = setTimeout(function () { sleepTm = null; try { if (ctx && silent() && ctx.suspend) quiet(ctx.suspend()); } catch (e) {} }, 400);
          return;
        }
        if (ctx.state !== 'running' && ctx.resume) quiet(ctx.resume());
        if (vol.music > 0) { if (!timer) { nextTime = ctx.currentTime + 0.06; startTimer(); } }
        else stopTimer();
      } catch (e) {}
    }
    function onVisibility() { power(); }
    try { if (W.document && W.document.addEventListener) W.document.addEventListener('visibilitychange', onVisibility); } catch (e) {}

    // ---------- public API ----------
    var api = {
      init: function () {
        if (!ctx) {
          var AC = W.AudioContext || W.webkitAudioContext;
          if (!AC) return;
          try { ctx = new AC(); build(); } catch (e) { ctx = null; return; }
          if (wantMusic) api.startMusic();
        }
        if (silent()) { if (ctx.state === 'running' && !sleepTm) power(); }
        else if (ctx.state === 'suspended' && ctx.resume) quiet(ctx.resume());
      },
      startMusic: function () {
        wantMusic = true;
        if (!ctx || musicOn) return;
        musicOn = true; step = 0; bar = 0; loop = 0;
        intensity = pendInt; zone = pendZone;
        nextTime = ctx.currentTime + 0.06;
        applyLayers(ctx.currentTime);
        startTimer();
      },
      setVolumes: function (v) {
        if (!v) return;
        if (v.music != null) vol.music = clamp(v.music, 0, 1);
        if (v.sfx != null) vol.sfx = clamp(v.sfx, 0, 1);
        if (ctx) { setP(musicBus.gain, vol.music * 0.5, 0, 0.05); setP(sfxBus.gain, vol.sfx, 0, 0.03); power(); }
      },
      setMuted: function (m) { muted = !!m; if (ctx) { setP(master.gain, muted ? 0 : 1, 0, 0.03); power(); } },
      setIntensity: function (n) { pendInt = Math.round(clamp(n, 0, 3)); },
      setZone: function (i) { pendZone = Math.round(clamp(i, 0, 7)); },

      hit: function (crit, combo) {
        var t = begin('hit', 25, crit ? 0.45 : 0.2); if (t < 0) return;
        var c = clamp(combo || 0, 0, 60) / 60;
        noise({ t: t, dur: 0.1 - 0.03 * c, ft: 'bandpass', f: 900 + 2800 * c, f2: 400 + 900 * c, q: 1.1, g: 0.55 });
        tone({ type: 'sine', f: 150 + 90 * c, f2: 48, glide: 0.1, t: t, dur: 0.16, g: 0.7, a: 0.002 });
        tone({ type: 'triangle', f: 320 + 500 * c, f2: 120, glide: 0.05, t: t, dur: 0.06, g: 0.18 });
        if (crit) {
          var rf = 1500 + 900 * c;
          tone({ type: 'square', f: rf, t: t, dur: 0.35, g: 0.04, lp: 6000 });
          tone({ type: 'sine', f: rf * 1.51, t: t, dur: 0.3, g: 0.08 });
          tone({ type: 'sine', f: rf * 2.27, t: t, dur: 0.22, g: 0.06 });
          noise({ t: t, dur: 0.05, ft: 'highpass', f: 5000, g: 0.22 });
        }
      },
      boom: function (size) {
        var s = Math.round(clamp(size || 1, 1, 4)), d = 0.35 + 0.25 * s;
        var t = begin('boom', 15, d + 0.1); if (t < 0) return;
        noise({ t: t, dur: d, ft: 'lowpass', f: 3400 - 450 * s, f2: 160, q: 0.8, g: 0.55 + 0.08 * s });
        tone({ type: 'sine', f: 115 - 14 * s, f2: 28, glide: d * 0.7, t: t, dur: d * 0.8, g: 0.75 });
        crackle(t + 0.04, d * 0.8, 2 + 2 * s, 0.18);
      },
      ping: function () {
        var t = begin('ping', 35, 0.35); if (t < 0) return;
        var m = 84 + pick(PENTA) + (Math.random() < 0.3 ? 12 : 0), f = mtof(m);
        tone({ type: 'sine', f: f, t: t, dur: 0.26, g: 0.2 });
        tone({ type: 'sine', f: f * 2, t: t, dur: 0.1, g: 0.06 });
        tone({ type: 'triangle', f: mtof(m + 7), t: t + 0.05, dur: 0.2, g: 0.07 });
      },
      laser: function () {
        var t = begin('laser', 60, 0.16); if (t < 0) return;
        tone({ type: 'square', f: 1600, f2: 220, glide: 0.13, t: t, dur: 0.14, g: 0.08, lp: 4000 });
        tone({ type: 'sine', f: 900, f2: 140, glide: 0.12, t: t, dur: 0.12, g: 0.1 });
      },
      fanfare: function () {
        var t = begin('fanfare', 150, 1); if (t < 0) return;
        [72, 76, 79].forEach(function (m, i) {
          var held = i === 2, d = held ? 0.7 : 0.22, ti = t + i * 0.1;
          tone({ type: 'triangle', f: mtof(m), t: ti, dur: d, g: 0.22 });
          tone({ type: 'square', f: mtof(m), t: ti, dur: d, g: 0.05, lp: 3000 });
        });
        tone({ type: 'sine', f: mtof(91), t: t + 0.22, dur: 0.6, g: 0.05 });
      },
      buy: function () {
        var t = begin('buy', 60, 0.5); if (t < 0) return;
        tone({ type: 'sine', f: 988, t: t, dur: 0.32, g: 0.2 });
        tone({ type: 'sine', f: 1319, t: t + 0.07, dur: 0.4, g: 0.18 });
        tone({ type: 'sine', f: 1319 * 2.76, t: t + 0.07, dur: 0.15, g: 0.03 });
      },
      siren: function () {
        var t = begin('siren', 400, 1.4); if (t < 0) return;
        tone({ type: 'sawtooth', f: 420, t: t, dur: 1.35, g: 0.13, a: 0.05, lp: 2200, freqFn: function (p, t0) {
          p.linearRampToValueAtTime(880, t0 + 0.33); p.linearRampToValueAtTime(420, t0 + 0.66);
          p.linearRampToValueAtTime(880, t0 + 0.99); p.linearRampToValueAtTime(420, t0 + 1.32);
        } });
      },
      whiff: function () {
        var t = begin('whiff', 40, 0.15); if (t < 0) return;
        noise({ t: t, dur: 0.13, ft: 'bandpass', f: 2600, f2: 900, q: 0.8, g: 0.1, a: 0.02 });
      },
      comet: function () {
        var t = begin('comet', 100, 1); if (t < 0) return;
        for (var i = 0; i < 6; i++) tone({ type: 'sine', f: mtof(91 + pick(PENTA) + (i > 3 ? 12 : 0)), t: t + i * 0.07, dur: 0.4, g: 0.06 });
        noise({ t: t, dur: 0.7, ft: 'highpass', f: 6000, g: 0.05, a: 0.2 });
      },
      supernova: function () {
        var t = begin('supernova', 1500, 4); if (t < 0) return;
        var b = t + 2.4;
        noise({ t: t, dur: 2.45, ft: 'bandpass', f: 250, f2: 7000, q: 3, g: 0.35, a: 2.3 });
        tone({ type: 'sawtooth', f: 60, f2: 900, glide: 2.35, t: t, dur: 2.45, g: 0.09, a: 2.2, lp: 3000 });
        tone({ type: 'sawtooth', f: 61, f2: 905, glide: 2.35, t: t, dur: 2.45, g: 0.07, a: 2.2, lp: 3000, detune: 12 });
        noise({ t: b, dur: 1.6, ft: 'lowpass', f: 5000, f2: 150, q: 0.7, g: 0.9 });
        tone({ type: 'sine', f: 90, f2: 25, glide: 1.2, t: b, dur: 1.5, g: 0.9 });
        crackle(b + 0.05, 1.1, 10, 0.2);
      },
      trophy: function () {
        var t = begin('trophy', 300, 1.3); if (t < 0) return;
        [79, 84, 88, 91].forEach(function (m, i) { tone({ type: 'triangle', f: mtof(m), t: t + i * 0.08, dur: 0.3, g: 0.16 }); });
        [84, 88, 91, 96].forEach(function (m) { tone({ type: 'sine', f: mtof(m), t: t + 0.36, dur: 0.85, g: 0.07, a: 0.02 }); });
        tone({ type: 'sine', f: mtof(103), t: t + 0.4, dur: 0.4, g: 0.03 });
      },
      hazard: function () {
        var t = begin('hazard', 80, 0.8); if (t < 0) return;
        noise({ t: t, dur: 0.45, ft: 'lowpass', f: 1600, f2: 200, q: 0.9, g: 0.9 });
        tone({ type: 'sine', f: 85, f2: 30, glide: 0.3, t: t, dur: 0.4, g: 0.9 });
        [3150, 4720, 6230, 7900].forEach(function (f, i) { tone({ type: 'sine', f: f, t: t + 0.01 + i * 0.012, dur: 0.25, g: 0.05 }); });
        crackle(t, 0.2, 4, 0.22);
      },
      zap: function () {
        var t = begin('zap', 30, 0.15); if (t < 0) return;
        tone({ type: 'square', f: 2200, f2: 500, glide: 0.07, t: t, dur: 0.09, g: 0.07, lp: 5000 });
        noise({ t: t, dur: 0.05, ft: 'highpass', f: 3000, g: 0.12 });
      },
      warp: function () {
        var t = begin('warp', 300, 1); if (t < 0) return;
        noise({ t: t, dur: 0.85, ft: 'bandpass', f: 200, f2: 5000, q: 5, g: 0.5, a: 0.6 });
        tone({ type: 'sine', f: 110, f2: 700, glide: 0.8, t: t, dur: 0.85, g: 0.12, a: 0.6 });
        noise({ t: t + 0.75, dur: 0.2, ft: 'highpass', f: 4000, g: 0.1 });
      },
      tnt: function () {
        var t = begin('tnt', 40, 0.7); if (t < 0) return;
        noise({ t: t, dur: 0.6, ft: 'lowpass', f: 4000, f2: 250, q: 0.8, g: 0.85, a: 0.001 });
        tone({ type: 'square', f: 70, f2: 30, glide: 0.3, t: t, dur: 0.35, g: 0.3, lp: 400 });
        tone({ type: 'sine', f: 130, f2: 35, glide: 0.4, t: t, dur: 0.5, g: 0.8 });
        crackle(t + 0.02, 0.5, 8, 0.2);
      }
    };

    // Wrap every call so audio errors never reach the game.
    var safe = {};
    NAMES.forEach(function (n) { safe[n] = function () { try { return void api[n].apply(null, arguments); } catch (e) {} }; });
    W.SFX = safe;
  } catch (e) {
    W.SFX = noopApi();
  }
})();
